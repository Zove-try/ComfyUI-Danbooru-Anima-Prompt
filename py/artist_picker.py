"""画师选择节点。

点选常用画师或已存的画师组合，把选中的画师标签输出成一条字符串。
名单和选中状态由前端写进 artist_tags / picker_state，这里只负责把字符串送出去。

随机画师串：D站用 Animadex 已经统计好的帖子数，G站用本地标签表，合在一起抽。
只抽帖子数至少 1000 的画师。人多的更容易被抽到，但不是只抽最大的那几个。一次抽出的人再打乱顺序。
"""

import csv
import math
import os
import random
import threading
import time

_DIR = os.path.dirname(os.path.abspath(__file__))
_ROOT = os.path.dirname(_DIR)
_GEL_CSV = os.path.join(_ROOT, "gelbooru_tags.csv")

_FLOOR_POST = 1000
_SKIP_NAMES = {
    "banned_artist",
    "avoid_posting",
    "artist_unknown",
    "unknown_artist",
    "artist_request",
    "commissioner_upload",
}

_cache = {}
_status = {}
_cache_lock = threading.Lock()
_bg_lock = threading.Lock()
_bg_started = False


class ArtistPicker:
    CATEGORY = "Danbooru Anima"
    FUNCTION = "pick"
    RETURN_TYPES = ("STRING",)
    RETURN_NAMES = ("画师标签",)
    DESCRIPTION = "点选常用画师或画师组合，输出画师标签。"

    @classmethod
    def INPUT_TYPES(cls):
        return {
            "required": {
                "artist_tags": ("STRING", {"default": "", "multiline": True}),
                "picker_state": ("STRING", {"default": "{}", "multiline": True}),
            }
        }

    def pick(self, artist_tags="", **kwargs):
        return (artist_tags or "",)


def _norm_key(raw):
    text = str(raw or "").strip().lower()
    while text.startswith("@"):
        text = text[1:]
    text = text.replace(" ", "_")
    text = text.strip("_")
    return text


def _put(bucket, name, count, thumb=""):
    key = _norm_key(name)
    if not key or key in _SKIP_NAMES:
        return
    try:
        count = int(count)
    except (TypeError, ValueError):
        return
    if count <= 0:
        return
    prev = bucket.get(key)
    if prev is None or count > prev["count"]:
        bucket[key] = {"tag": key, "key": key, "count": count, "cn": "", "thumb": thumb or ""}
    elif thumb and not prev.get("thumb"):
        prev["thumb"] = thumb


def _load_gel():
    path = _GEL_CSV
    if not os.path.isfile(path):
        raise RuntimeError("没有找到 G 站标签表，抽不了 G 站帖子数")
    bucket = {}
    with open(path, "r", encoding="utf-8-sig", newline="") as handle:
        reader = csv.DictReader(handle)
        for row in reader:
            try:
                cat = int((row.get("category") or "0").strip())
            except (TypeError, ValueError):
                continue
            if cat != 1:
                continue
            try:
                count = int(float(row.get("post_count") or 0))
            except (TypeError, ValueError):
                count = 0
            if count < _FLOOR_POST:
                continue
            _put(bucket, row.get("name"), count)
    if not bucket:
        raise RuntimeError("G 站标签表里没有够帖子数的画师")
    return list(bucket.values())


def _cache_get(name):
    with _cache_lock:
        hit = _cache.get(name)
        if not hit:
            return None
        return hit[1]


def _cache_put(name, rows):
    with _cache_lock:
        _cache[name] = (time.time(), list(rows))
        _status.pop(name, None)


def _warm_adex():
    """后台用 Animadex 已经统计好的 D站 图片数建池。点随机的时候不等这一步。"""
    try:
        from .animadex_browser import _search
    except Exception:
        _status["adex"] = "Animadex 没装上"
        return
    bucket = {}
    try:
        for page in range(1, 21):
            try:
                results, _total = _search("artists", "", 36, None, page, "count")
            except Exception:
                break
            if not results:
                break
            low = False
            for row in results:
                if not isinstance(row, dict):
                    continue
                try:
                    count = int(row.get("count") or 0)
                except (TypeError, ValueError):
                    count = 0
                if count < _FLOOR_POST:
                    low = True
                    continue
                _put(
                    bucket,
                    row.get("slug") or row.get("trigger") or row.get("name"),
                    count,
                    row.get("thumb_url") or "",
                )
            if len(bucket) >= 30:
                _cache_put("adex", list(bucket.values()))
            if low:
                break
    except Exception:
        if not bucket:
            _status["adex"] = "Animadex 没有返回 D站 图数。想马上抽就先改成G站。"
    if not _cache_get("adex") and "adex" not in _status:
        _status["adex"] = "Animadex 没有返回足够的画师。想马上抽就先改成G站。"


def _warm():
    try:
        _cache_put("gel", _load_gel())
    except Exception as exc:
        _status["gel"] = str(exc) or "G站标签表读失败"
    _warm_adex()


def _ensure_bg():
    global _bg_started
    with _bg_lock:
        if _bg_started:
            return
        _bg_started = True
    threading.Thread(target=_warm, name="artist-roll-warm", daemon=True).start()


def _merge(left, right):
    out = {}
    for row in list(left or []) + list(right or []):
        cur = out.get(row["key"])
        if cur is None:
            out[row["key"]] = dict(row)
            continue
        cur["count"] = int(cur["count"]) + int(row["count"])
        if not cur.get("thumb") and row.get("thumb"):
            cur["thumb"] = row["thumb"]
    return [row for row in out.values() if int(row["count"]) >= _FLOOR_POST]


def _gel_rows():
    rows = _cache_get("gel")
    if rows:
        return rows
    rows = _load_gel()
    _cache_put("gel", rows)
    return rows


def _pool(source):
    """只读已经准备好的名单。Animadex 的 D站 图数在后台拉，不占用这一下点击。"""
    _ensure_bg()
    if source == "gelbooru":
        return _gel_rows(), ""
    if source in ("danbooru", "adex"):
        rows = _cache_get("adex")
        if not rows:
            return None, _status.get("adex") or "Animadex 上的 D站 图数还在拉，几秒后再点。想马上抽就先改成G站。"
        return [row for row in rows if int(row["count"]) >= _FLOOR_POST], ""
    gel = _gel_rows()
    dan = _cache_get("adex") or []
    if not dan:
        return list(gel), "Animadex 上的 D站 图数还没拉完，这次先按G站帖子数抽的。"
    return _merge(gel, dan), ""


def _log_weight(count):
    return math.log(max(int(count), 1) + 1.0)


def _choice(rows, banned):
    pool = []
    weights = []
    for row in rows:
        if row["key"] in banned:
            continue
        pool.append(row)
        weights.append(_log_weight(row["count"]))
    if not pool:
        return None
    return random.choices(pool, weights=weights, k=1)[0]


def _choose(rows, count, skip, recent):
    def run(use_recent):
        banned = set(skip)
        if use_recent:
            banned |= set(recent)
        chosen = []
        while len(chosen) < count:
            hit = _choice(rows, banned)
            if not hit:
                break
            chosen.append(hit)
            banned.add(hit["key"])
        return chosen

    chosen = run(True)
    if len(chosen) < count:
        chosen = run(False)
    random.shuffle(chosen)
    return chosen


def _roll(data):
    data = data if isinstance(data, dict) else {}
    source = "both"
    try:
        count = int(data.get("count") or 2)
    except (TypeError, ValueError):
        count = 2
    count = max(1, min(5, count))
    skip = set()
    for item in data.get("skip") or []:
        key = _norm_key(item)
        if key:
            skip.add(key)
    recent = set()
    for item in data.get("recent") or []:
        key = _norm_key(item)
        if key:
            recent.add(key)
    try:
        rows, pool_note = _pool(source)
    except Exception as exc:
        return {"success": False, "error": str(exc) or "抽样失败"}
    if not rows:
        return {"success": False, "error": pool_note or "这次没有抽到画师"}
    if data.get("fav_only"):
        want = []
        seen = set()
        for item in (data.get("favs") or [])[:4000]:
            key = _norm_key(item)
            if not key or key in seen:
                continue
            seen.add(key)
            want.append(key)
        if not want:
            return {"success": False, "error": "收藏里没有画师"}
        have = {row["key"]: row for row in rows if row["key"] in seen}
        for key in want:
            if key not in have:
                have[key] = {"tag": key, "key": key, "count": 1, "cn": "", "thumb": ""}
        rows = list(have.values())
    if not rows:
        return {"success": False, "error": "这次没有抽到画师"}
    chosen = _choose(rows, count, skip, recent)
    if not chosen:
        return {"success": False, "error": "这次没有抽到画师"}
    note = pool_note or ""
    if len(chosen) < count:
        extra = "池子不够，这次只有 %d 个" % len(chosen)
        note = (note + " " + extra).strip()
    return {
        "success": True,
        "source": source,
        "note": note,
        "artists": [
            {
                "tag": row["tag"],
                "count": int(row["count"]),
                "cn": row.get("cn") or "",
                "thumb": row.get("thumb") or "",
            }
            for row in chosen
        ],
    }


def register_routes():
    import asyncio

    from aiohttp import web
    from server import PromptServer

    @PromptServer.instance.routes.post("/danbooru_anima/artist_roll")
    async def artist_roll(request):
        try:
            data = await request.json()
        except Exception:
            data = {}
        loop = asyncio.get_running_loop()
        result = await loop.run_in_executor(None, _roll, data)
        return web.json_response(result)

    _ensure_bg()


NODE_CLASS_MAPPINGS = {
    "ArtistPicker": ArtistPicker,
}
NODE_DISPLAY_NAME_MAPPINGS = {
    "ArtistPicker": "画师选择",
}
