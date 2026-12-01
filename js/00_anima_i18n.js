(function (w) {
    var _assetBase = "";
    function _takeAssetBase(text) {
        var found = String(text || "").match(/https?:\/\/[^)\s'"]+?\.js(?:\?[^)\s'"]*)?/g) || [];
        for (var i = 0; i < found.length; i++) {
            if (found[i].indexOf("/extensions/") >= 0) return found[i];
        }
        return "";
    }
    try {
        if (document.currentScript && document.currentScript.src) _assetBase = document.currentScript.src;
    } catch (e0) {}
    if (!_assetBase) {
        try { _assetBase = _takeAssetBase(new Error().stack); } catch (e1) {}
    }
    function animaAsset(file) {
        var here = _assetBase;
        if (!here) {
            try { here = _takeAssetBase(new Error().stack); } catch (e2) {}
        }
        if (!here) return String(file || "");
        try { return new URL(String(file || ""), here).href; } catch (e3) { return String(file || ""); }
    }
    w.animaAsset = animaAsset;

    w.animaOpenViewer = function (url) {
        var electron = false;
        try { electron = /Electron/i.test(navigator.userAgent || ""); } catch (e) {}
        if (!electron) {
            var win = null;
            try { win = w.open(url, "anima-opv"); } catch (e2) { win = null; }
            if (win) { try { win.focus(); } catch (e3) {} return win; }
        }
        var old = document.getElementById("anima-viewer-frame-mask");
        if (old) old.remove();
        var mask = document.createElement("div");
        mask.id = "anima-viewer-frame-mask";
        mask.style.cssText = "position:fixed;inset:0;z-index:100000;background:#111;display:flex;flex-direction:column;";
        var bar = document.createElement("div");
        bar.style.cssText = "height:36px;flex:0 0 auto;display:flex;align-items:center;justify-content:flex-end;padding:0 8px;background:#1b1b1b;";
        var close = document.createElement("button");
        close.type = "button";
        close.textContent = (typeof w.animaTxt === "function") ? w.animaTxt("关闭") : "关闭";
        close.style.cssText = "padding:4px 12px;border:0;border-radius:6px;background:#333;color:#eee;cursor:pointer;";
        close.onclick = function () { mask.remove(); };
        bar.appendChild(close);
        var frame = document.createElement("iframe");
        frame.src = url;
        frame.style.cssText = "flex:1 1 auto;width:100%;border:0;background:#111;";
        mask.appendChild(bar);
        mask.appendChild(frame);
        document.body.appendChild(mask);
        return null;
    };

    if (w.__animaI18nV1) return;
    w.__animaI18nV1 = true;

    var EN = {
        "关闭": "Close",
        "✕ 关闭": "✕ Close",
        "取消": "Cancel",
        "确定": "OK",
        "保存": "Save",
        "💾 保存": "💾 Save",
        "删除": "Delete",
        "编辑": "Edit",
        "收藏": "Favorite",
        "取消收藏": "Unfavorite",
        "⭐ 收藏": "⭐ Favorite",
        "★ 已置顶": "★ Pinned",
        "⭐ 收藏置顶": "⭐ Pin favorite",
        "收藏画师标签": "Pin artist tags",
        "未置顶": "Not pinned",
        "收藏失败": "Favorite failed",
        "画师评分": "Artist rating",
        "点星评分，5星排最前": "Star to rate; 5 stars sort first",
        "星": " star",
        "未评分": "Unrated",
        "评分失败": "Rating failed",
        "收藏夹": "Favorites",
        "搜索": "Search",
        "加载中...": "Loading...",
        "加载失败": "Load failed",
        "搜索中...": "Searching...",
        "搜索失败": "Search failed",
        "会弹出一个 Chrome 窗口。里面如果是勾选或者「请稍候」，就在那个窗口里做完，不要关掉。做完以后窗口里会出现图，这里会自己继续。如果窗口里已经是一排图，不用点。": "A Chrome window will open. If it shows a checkbox or \"Just a moment\", finish it in that window and don't close it. When pictures appear there, results will continue here. If pictures are already there, you don't need to click anything.",
        "无结果": "No results",
        "就绪": "Ready",
        "未知错误": "Unknown error",
        "页": "page",
        "第": "",
        "已选": "Selected",
        "多选": "Multi-select",
        "☐ 多选": "☐ Multi",
        "☐多选": "☐ Multi",
        "☑ 多选(0)": "☑ Multi (0)",
        "☑多选(开)": "☑ Multi (on)",
        "☐逐张": "☐ Each",
        "☑逐张(开)": "☑ Each (on)",
        "选中几张，点一次运行，按顺序各排一个任务。每次只出这一张和它自己的标签。": "Select several images, run once, and queue one job per image in order. Each job outputs that image and its own tags.",
        "多选模式": "Multi-select",
        "▲ 收起": "▲ Collapse",
        "▼ 展开": "▼ Expand",
        "⬡ 标签模式": "⬡ Tags",
        "📋 原文模式": "📋 Raw text",
        "🌐 翻译": "🌐 Translate",
        "🗘 翻译": "🗘 Translate",
        "⏳ 翻译中...": "⏳ Translating...",
        "个未翻译标签": " untranslated tags",
        "请先在顶栏 Anima 图标弹窗中设置翻译": "Set translation in the Anima toolbar popup first",
        "请先在总设置里填写百度大模型 API Key": "Enter the Baidu LLM API Key in Anima settings",
        "请先在总设置里填写百度 APP ID。大模型翻译要 APP ID 和 API Key，不是通用翻译的 appid:密钥": "Baidu LLM needs an APP ID and an API Key, not the appid:secret pair used by general translation",
        "请先在总设置里点「获取模型」，再选一个模型": "Fetch the model list in Anima settings, then pick a model",
        "🔥 热门": "🔥 Popular",
        "🔀 随机": "🔀 Random",
        "🃏 角色卡": "🃏 Character card",
        "💾 保存组合": "💾 Save preset",
        "组合名称": "Preset name",
        "📤 导出": "📤 Export",
        "📥 导入": "📥 Import",
        "📥 一键导入所有数据": "📥 Import all data",
        "📥 输入": "📥 Input",
        "📥 查看原图": "📥 Original image",
        "分类": "Category",
        "评分": "Rating",
        "⭐ 评分": "⭐ Score",
        "角色": "Character",
        "👤 角色": "👤 Character",
        "画师": "Artist",
        "🎨 画师": "🎨 Artist",
        "系列": "Series",
        "📺 系列": "📺 Series",
        "计数": "Count",
        "服装": "Clothing",
        "表情": "Expression",
        "背景": "Background",
        "姿势": "Pose",
        "配饰": "Accessories",
        "其他": "Other",
        "自定义": "Custom",
        "封面": "Cover",
        "设置缩略图": "Set thumbnail",
        "收藏图片": "Favorite image",
        "取消收藏图片": "Unfavorite image",
        "在D站搜索": "Search on Danbooru",
        "在G站搜索": "Search on Gelbooru",
        "这张图没有画师": "This image has no artist",
        "这张图没有角色": "This image has no character",
        "这张图没有系列": "This image has no series",
        "正在读取这张图的标签…": "Reading this image's tags…",
        "添加书签": "Add bookmark",
        "书签": "Bookmarks",
        "还没有书签。在图片上右键，选「添加书签」。": "No bookmarks yet. Right-click an image and choose Add bookmark.",
        "（未填标签，从这张图继续）": "(No tags, continue from this image)",
        "已添加书签": "Bookmark added",
        "改名": "Rename",
        "给书签起个名字": "Name this bookmark",
        "无图": "No image",
        "搜索标签": "Search tags",
        "书签名称": "Bookmark name",
        "新建分类": "New folder",
        "或新建分类": "Or create a folder",
        "分类名称": "Folder name",
        "删除分类": "Delete folder",
        "确认删除分类": "Confirm delete folder",
        "移到分类": "Move to folder",
        "这个分类里还没有书签": "No bookmarks in this folder",
        "拖拽移动": "Drag to move",
        "拖拽调整大小": "Drag to resize",
        "输出目录": "Output",
        "含当前筛选": "With the current filters",
        "从这张图继续往下看": "Continue downward from this image",
        "已跳到这张图": "Jumped to this image",
        "这张图已经不在这个列表里": "This image is no longer in this list",
        "删除书签": "Delete bookmark",
        "加入收藏夹": "Add to favorites",
        "移出收藏夹": "Remove from favorites",
        "已加入收藏夹": "Added to favorites",
        "已移出收藏夹": "Removed from favorites",
        "查看已收藏的图片": "View favorite images",
        "返回全部图片": "Back to all images",
        "💾 收藏提示词": "💾 Save prompt",
        "★ 收藏夹": "★ Favorites",
        "收藏夹里还没有图片": "No images in favorites yet",
        "收藏的图片": "Favorite images",
        "接口不存在，请重启 ComfyUI": "API missing — restart ComfyUI",
        "📋 全部": "📋 All",
        "🏷 通用": "🏷 General",
        "🖼 图片": "🖼 Images",
        "📂 未分类": "📂 Uncategorized",
        "D站": "Danbooru",
        "G站": "Gelbooru",
        "语义搜索（E5-Small）": "Semantic search (E5-Small)",
        "逗号分隔": "comma-separated",
        "搜索画师...": "Search artists...",
        "搜索画师名...": "Search artist name...",
        "搜索此标签": "Search this tag",
        "复位 1.0": "Reset 1.0",
        "隐藏": "Hide",
        "显示": "Show",
        "拆解": "Split",
        "清空角色": "Clear character",
        "角色名": "Character name",
        "角色名+特征，逗号分隔": "Name + traits, comma-separated",
        "搜角色 (Animadex)": "Search characters (Animadex)",
        "输入中文，点右边 🌐 译成英文": "Type Chinese, then click the 🌐 on the right",
        "输入中文，点左边 🌐 译成英文": "Type Chinese, then click the 🌐 on the left",
        "🔍 搜 tag（中文也行）": "🔍 Search tags (CN/EN)",
        "🌐 输入中文翻译 · 英文tag直接添加": "🌐 Chinese translation, or add an English tag",
        "输入文字后按回车键即可模糊搜索": "Type and press Enter to search",
        "🔮 输入中文/英文，语义匹配标签...": "🔮 Chinese/English semantic tag search...",
        "搜索标签（空格分隔，中英文均可）": "Search tags (space-separated, CN/EN)",
        "搜索角色（支持中文）...": "Search characters (CN/EN)...",
        "🔄 更新中文索引": "🔄 Refresh CN index",
        "从 D 站画廊同步最新中文数据": "Sync latest Chinese tag data from Danbooru gallery",
        "云端翻译无中文的标签": "Cloud-translate tags missing Chinese",
        "中文翻译": "Chinese translation",
        "中文翻译（如 金发）": "Chinese (e.g. blonde hair)",
        "中文翻译（可选）": "Chinese translation (optional)",
        "输入中文翻译": "Enter Chinese translation",
        "总设置": "Anima Settings",
        "备份": "Backup",
        "Anima 总设置：备份/导入、翻译 API、D站凭据、G站凭据、颜色主题、弹窗背景、模糊特效": "Anima settings: backup/import, translation, Danbooru credentials, Gelbooru credentials, theme, popup background, blur",
        "✏️ 提示词创作器": "✏️ Prompt Composer",
        "🎨 NewBie 提示词创作器": "🎨 NewBie Prompt Composer",
        "🎲 随机提示词": "🎲 Random Prompt",
        "AnimaDex 浏览器 (AnimaDex Browser)": "AnimaDex Browser",
        "D站浏览器 (Danbooru Browser)": "Danbooru Browser",
        "G站浏览器 (Gelbooru Browser)": "Gelbooru Browser",
        "🔒 安全": "🔒 Safety",
        "📋 元标签": "📋 Meta tags",
        "🔢 计数": "🔢 Count",
        "+自定义": "+custom",
        "（不填）": "(none)",
        "(无)": "(none)",
        "全部标签": "All Tags",
        "质量/元标签": "Quality/Meta Tags",
        "数量标签": "Count Tags",
        "角色标签": "Character Tags",
        "系列标签": "Series Tags",
        "画师标签": "Artist Tags",
        "常规标签": "General Tags",
        "通用标签": "General Tags",
        "未分类标签": "Unclassified Tags",
        "计数标签": "Count Tags",
        "身体特征标签": "Body Tags",
        "服装标签": "Clothing Tags",
        "姿势标签": "Pose Tags",
        "表情标签": "Expression Tags",
        "背景标签": "Background Tags",
        "配饰标签": "Accessory Tags",
        "其他标签": "Other Tags",
        "状态": "Status",
        "全部映射": "All mappings",
        "剩余未分类": "Still unclassified",
        "质量/元": "Quality/Meta",
        "数量": "Count",
        "常规": "General",
        "通用": "General",
        "image": "image",
        "All Tags": "All Tags",
        "Quality/Meta Tags": "Quality/Meta Tags",
        "Count Tags": "Count Tags",
        "Character Tags": "Character Tags",
        "Series Tags": "Series Tags",
        "Artist Tags": "Artist Tags",
        "General Tags": "General Tags",
        "Unclassified Tags": "Unclassified Tags",
        "Danbooru Browser": "Danbooru Browser",
        "— 不分类 —": "— none —",
        "身体特征": "Body",
        "高清": "highres",
        "超高分辨率": "absurdres",
        "动画截图": "anime screenshot",
        "JPEG伪影": "JPEG artifacts",
        "官方美术": "official art",
        "草图": "sketch",
        "黑白": "monochrome",
        "怀旧色调": "sepia",
        "水印": "watermark",
        "灰度": "greyscale",
        "3D": "3D",
        "照片": "photo",
        "动画上色": "anime coloring",
        "漫画": "comic",
        "油画": "oil painting",
        "水彩": "watercolor",
        "单人筛选：开": "Solo filter: on",
        "单人筛选：关": "Solo filter: off",
        "🟢 普通": "🟢 General",
        "🟡 敏感": "🟡 Sensitive",
        "确定删除": "Confirm delete",
        "开启后隐藏列表中的已收藏画师": "Hide favorited artists in the list",
        "折叠/展开置顶栏": "Collapse/expand pin bar",
        "暂无保存的组合": "No saved presets",
        "暂无角色卡": "No character cards",
        "暂无系列/角色数据。请到设置里一键为旧收藏补全标签。": "No series/character data. Backfill tags from Settings.",
        "点击图片进入裁剪": "Click image to crop",
        "没有需要补全的旧收藏": "No old favorites to backfill",
        "无法读取旧收藏状态": "Could not read favorites status",
        "已处理": "Done",
        "导入失败:": "Import failed:",
        "保存失败:": "Save failed:",
        "失败:": "Failed:",
        "请求失败:": "Request failed:",
        "加载失败:": "Load failed:",
        "收藏加载失败": "Failed to load favorites",
        "加载收藏...": "Loading favorites...",
        "错误: ": "Error: ",
        "无法连接 AnimaDex：": "Cannot reach AnimaDex: ",
        "浏览器能打开网站时，多半是插件走了已关闭的本地代理。重启 ComfyUI 后再试。": "If the site opens in a browser, ComfyUI is likely using a dead local proxy. Restart ComfyUI and retry.",
        "开着梯子时插件走系统代理，超时会自动再试。还不行就再点一次「热门」。": "With the proxy on, the plugin uses the system proxy and retries a timeout once. If it still fails, click Hot again.",
        "系统代理端口没有响应。梯子关掉时请一并关掉系统代理，插件会改走直连。": "The system proxy port is not responding. Turn the system proxy off with the VPN; the plugin will connect directly.",
        "输入关键词搜索": "Type a keyword to search",
        "网站在 Cloudflare 上。浏览器能打开，插件仍可能被拦。看 ComfyUI 控制台 [AnimaDex] 日志。": "The site is on Cloudflare. The browser may work while the plugin is blocked. Check [AnimaDex] in the ComfyUI console.",
        "分类模式": "Source",
        "原始标签": "Raw tags",
        "启用API查询": "Use API lookup",
        "使用本地数据库": "Use local DB",
        "D站模式": "Danbooru",
        "G站模式": "Gelbooru",
        "标签列表": "Tag list",
        "来自AnimaDex": "From AnimaDex",
        "↩ 撤回 (": "↩ Undo (",
        "🗑 删除(": "🗑 Delete (",
        "删除文件夹「": "Delete folder \"",
        "删除子分类「": "Delete subcategory \"",
        "收藏 第": "Fav page ",
        "收藏 0": "Favs 0",
        "共": "Total ",
        "个": "",
        "🔀分序号": "🔀 Split #",
        "AnimaDex 浏览器收藏": "AnimaDex browser favorites",
        "设置": "Settings",
        "主题": "Theme",
        "翻译": "Translate",
        "凭据": "Credentials",
        "备份/导入": "Backup / import",
        "颜色主题": "Color theme",
        "弹窗背景": "Popup background",
        "模糊特效": "Blur",
        "免费": "Free",
        "自定义接口": "Custom API",
        "测试": "Test",
        "保存设置": "Save settings",
        "黑名单": "Blacklist",
        "排序": "Sort",
        "最新加入": "Newest first",
        "最早加入": "Oldest first",
        "按加入时间排序": "Sort by date added",
        "跳转": "Go",
        "跳转到页": "Jump to page",
        "画师/标签缩略图缓存": "Artist/tag thumbnail cache",
        "🖼 画师/标签缩略图缓存": "🖼 Artist/tag thumbnail cache",
        "一键缓存收藏缩略图": "Cache favorite thumbnails",
        "开启默认缓存缩略图": "Auto-cache new favorite thumbs",
        "新收藏的画师/标签缩略图自动存到本地（默认关闭）": "When favoriting a tag, save its thumbnail locally (off by default)",
        "清理图片缓存": "Clear thumbnail cache",
        "正在缓存收藏缩略图": "Caching favorite thumbnails",
        "收藏缩略图已全部缓存": "All favorite thumbnails are cached",
        "还有未缓存的收藏缩略图": "Some favorite thumbnails are not cached yet",
        "确定清理已缓存的收藏缩略图？下次打开会重新从网上加载。": "Clear cached favorite thumbnails? They will load from the network again.",
        "已清理缩略图缓存": "Thumbnail cache cleared",
        "缓存收藏缩略图不会改你手裁的图": "This does not touch hand-cropped thumbnails",
        "缓存画质": "Cache quality",
        "低": "Low",
        "中": "Medium",
        "高": "High",
        "低：更糊、更省空间（默认）": "Low: smaller and softer (default)",
        "中：较清晰": "Medium: clearer",
        "高：缓存大图，接近点开「大图」时的清晰度": "High: caches the large sample image, close to the HD grid view",
        "改画质后请再点一键缓存": "After changing quality, cache again",
        "名称 A-Z": "Name A-Z",
        "名称 Z-A": "Name Z-A",
        "手动排序": "Manual",
        "首页": "First",
        "时间": "Time",
        "热门": "Popular",
        "随机": "Random",
        "上一页": "Prev",
        "下一页": "Next",
        "尾页": "Last",
        "跳页": "Go",
        "刷新": "Refresh",
        "已刷新": "Refreshed",
        "发现新图片": "New images",
        "刷新当前文件夹": "Refresh this folder",
        "清空": "Clear",
        "复制": "Copy",
        "粘贴": "Paste",
        "预览": "Preview",
        "运行": "Queue",
        "锁定": "Lock",
        "换装": "Change outfit",
        "身份锁定": "Identity lock",
        "G站上下文": "Gelbooru context",
        "全随机": "Fully random",
        "光影": "Lighting",
        "视觉": "Visual",
        "物品": "Object",
        "脸红": "Blush",
        "互动": "Interaction",
        "原创": "Original",
        "📝 质量词": "📝 Quality",
        "🕐 时间": "🕐 Time",
        "💬 自然语言": "💬 Natural language",
        "🏷 通用标签": "🏷 General tags",
        "⚙ Anima 总设置": "⚙ Anima Settings",
        "备份 / 导入、颜色主题、翻译与 D 站 / G 站凭据、弹窗背景与透明度、模糊特效": "Backup / import, theme, translation, Danbooru and Gelbooru credentials, popup background, blur",
        "🎨 颜色主题": "🎨 Color theme",
        "🎨 弹窗外观（所有弹窗实时生效）": "🎨 Popup look (applies live)",
        "抽一次后，标签会出现在这里": "Tags appear here after a roll",
        "抽取中…": "Rolling…",
        "🎲 抽一次": "🎲 Roll",
        "➕ 添加角色": "➕ Add character",
        "✨ 本次结果": "✨ This roll",
        "👔 自动": "👔 Auto",
        "👔 原装": "👔 Original",
        "👔 换装": "👔 Change outfit",
        "身体": "Body",
        "🌐 翻译设置（全局生效）": "🌐 Translation (global)",
        "🌐 Gelbooru API 凭据": "🌐 Gelbooru API credentials",
        "D 站 API 凭据": "Danbooru API credentials",
        "登录名": "Login name",
        "到 Danbooru 个人页点 Generate API Key。用户名填登录名，两个都要填。填上后，搜索按你的账号等级执行：不填或普通会员，一次最多 2 个标签、1000 页；Gold 是 6 个标签、5000 页，并能看被打码的标签；白金及以上标签数不限。Key 不会提高全站大约每秒 10 次的读取速度。两项都留空则继续匿名。": "On your Danbooru profile, click Generate API Key. Enter the login name and the key. Searches then follow your account level. With no key, or with a free Member account, a search allows 2 tags and 1000 pages. Gold allows 6 tags and 5000 pages, and can see censored tags. Platinum and above have no tag limit. A key does not raise the site-wide read speed of about 10 requests per second. Leave both blank to stay anonymous.",
        "测试连接": "Test connection",
        "测试中…": "Testing…",
        "已登录：": "Signed in: ",
        "。之后的搜索和翻页会用这个账号。": ". Searches and paging now use this account.",
        "请求失败: ": "Request failed: ",
        "还没读到已保存的凭据。请先重启 ComfyUI，再打开总设置。": "Saved credentials are not loaded yet. Restart ComfyUI, then open settings again.",
        "无": "None",
        "📦 一键备份所有数据": "📦 Backup all data",
        "备份时包含": "Include in backup",
        "全选": "Select all",
        "取消勾选的不会打进压缩包。翻译密钥和登录凭据始终不备份。": "Unchecked items stay out of the zip. Translation keys and login credentials are never included.",
        "D站收藏": "Danbooru favorites",
        "G站收藏": "Gelbooru favorites",
        "提示词收藏夹": "Prompt favorites",
        "查看器收藏": "Viewer favorites",
        "查看器分级": "Viewer grades",
        "查看器回收站": "Viewer trash",
        "角色卡、标签和译文": "Character cards, tags, and translations",
        "界面设置和弹窗背景": "Interface settings and popup backgrounds",
        "⏳ 打包中...": "⏳ Packing...",
        "选择导入方式": "Choose import mode",
        "合并：两边都留，同名条目以备份为准。": "Merge: keep both; same-name entries use the backup.",
        "覆盖：备份里有的按备份写入，本机多出来的不删。": "Overwrite: backup keys replace local; extra local keys stay.",
        "⏳ 恢复中...": "⏳ Restoring...",
        "✅ 恢复成功！请刷新页面": "✅ Restored. Please refresh.",
        "导入时可选合并或覆盖。自定义音效、翻译密钥、以及节点里填写的提示词内容不会打进备份。": "Import can merge or overwrite. Custom sounds, translation keys, and prompt text typed in nodes are not in the backup.",
        "无硬件加速时仍使用模糊特效": "Use blur even without hardware acceleration",
        "当前已检测到硬件加速，模糊特效正常开启。此项仅在没有硬件加速时生效。": "Hardware acceleration detected; blur is on. This option only applies without acceleration.",
        "🧪 测试翻译": "🧪 Test translation",
        "🗑 清除缓存": "🗑 Clear cache",
        "API Key（可选，不填为匿名模式）": "API Key (optional; blank = anonymous)",
        "User ID（可选）": "User ID (optional)",
        "✓ 保存设置": "✓ Save settings",
        "备份失败: ": "Backup failed: ",
        "恢复失败: ": "Restore failed: ",
        "未知错误": "Unknown error",
        "如果没有开启浏览器硬件加速，可能会遇到卡顿的情况，所以开启该选项时，建议开启浏览器硬件加速。\n\n确定仍要开启模糊特效吗？": "Without browser hardware acceleration this can stutter. Enable GPU acceleration first.\n\nTurn on blur anyway?",
        "删除失败，若刚更新请先重启 ComfyUI": "Delete failed. Restart ComfyUI if you just updated.",
        "删除失败，请先重启 ComfyUI": "Delete failed. Restart ComfyUI first.",
        "上传失败，若刚更新请先重启 ComfyUI": "Upload failed. Restart ComfyUI if you just updated.",
        "上传失败，请先重启 ComfyUI": "Upload failed. Restart ComfyUI first.",
        "测试成功:\n": "Test OK:\n",
        "确定清除所有云端翻译缓存？": "Clear all cloud translation cache?",
        "已清除": "Cleared",
        "节点外形": "Node shape",
        "收起或展开右侧输出口。只改节点外形，不是搜索工具。": "Collapse or expand right-side ports. Shape only, not a search tool.",
        "展开右侧端口": "Expand ports",
        "收起右侧端口": "Collapse ports",
        "还有 ": " ",
        " 条旧收藏缺少系列/角色标签": " old favorites missing series/character tags",
        "一键为旧收藏补全角色/系列标签": "Backfill series/character tags on old favorites",
        "仅处理还没有系列/角色字段的旧收藏": "Only favorites that still lack series/character fields",
        "开启默认缓存": "Auto-cache on favorite",
        "收藏时自动把画师、角色、系列存到本地（默认关闭）": "When favoriting, save artist/character/series locally (off by default)",
        "收藏夹图片的角色/系列/画师已全部缓存": "All favorite images already have artist/character/series cached",
        "没有需要缓存的收藏缩略图": "No favorite thumbnails to cache",
        "缓存失败": "Cache failed",
        "这批缩略图都没拉下来，已停止": "Could not download this batch of thumbnails, stopped",
        "部分缩略图未能缓存": "Some thumbnails could not be cached",
        "无法读取缓存状态": "Could not read cache status",
        "清理失败": "Clear failed",
        "设置备注": "Set nickname",
        "原名": "Original",
        "留空则显示原名": "Leave empty to show the original name",
        "清除备注": "Clear nickname",
        "右键设置备注": "Right-click to set a nickname",
        "右键角色或系列可设备注": "Right-click a character or series to set a nickname",
        "正在为旧收藏补全标签": "Backfilling favorite tags",
        "正在读取旧收藏…": "Reading old favorites…",
        "完成": "Done",
        "已停止": "Stopped",
        "已处理 ": "Processed ",
        " 条": "",
        "抽卡失败": "Roll failed",
        "抽卡失败: ": "Roll failed: ",
        "按当前设置抽一次，结果立刻显示": "Roll once with current settings",
        "未找到 Animadex 弹窗模块": "Animadex popup module not found",
        "未找到 G站 角色弹窗模块": "Gelbooru character popup not found",
        "未找到 AnimaDex 画师弹窗模块": "AnimaDex artist popup not found",
        "未找到画师收藏弹窗模块": "Artist favorites popup not found",
        "未找到角色卡保存模块": "Character-card save module not found",
        "🔍 G站": "🔍 Gelbooru",
        "G站": "Gelbooru",
        "✕ 同时清空角色与系列": "✕ Clear character and series",
        "同时清空角色栏与系列栏": "Clear both character and series fields",
        "🗑 清除全部": "🗑 Clear all",
        "💾 收藏": "💾 Favorite",
        "已保存到 ✏️ 创作器": "Saved to Prompt Composer",
        "✏️ 编辑": "✏️ Edit",
        "删除自定义标签": "Delete custom tags",
        "分类到...": "Move to...",
        "↩ 恢复": "↩ Restore",
        "恢复该分类已删除的预置标签": "Restore deleted preset tags in this category",
        "⚪ 全部": "⚪ All",
        "📁 本地上传": "📁 Upload local",
        "从本地选择图片作为缩略图": "Pick a local image as thumbnail",
        "点击添加翻译": "Click to add translation",
        "➕ 添加自然语言": "➕ Add natural language",
        "输出": "Apply",
        "输出到节点": "Apply to node",
        "请先输入标签名": "Enter a tag name first",
        "确认删除选中的 ": "Delete the selected ",
        " 个标签？": " tags?",
        "删除子分类「": "Delete subcategory \"",
        "」？其中的标签会移到「未分类」": "\"? Tags move to Uncategorized",
        "请输入子分类名称：": "Subcategory name:",
        "确定删除标签「": "Delete tag \"",
        "」？": "\"?",
        "删除角色卡 ": "Delete character card ",
        "确定删除 ": "Delete ",
        " ？": " ?",
        "管理/加载角色卡": "Manage / load character cards",
        "画师收藏夹": "Artist favorites",
        "搜角色 (G站)": "Search characters (Gelbooru)",
        "排序：评分/最新": "Sort: score / newest",
        "🔀融合(开)": "🔀 Merge (on)",
        "☑多选(开)": "☑ Multi (on)",
        "已选: #": "Selected: #",
        "筛选 ": "Filter ",
        "⏳ 加载中...": "⏳ Loading...",
        "✅ 原图": "✅ Original",
        "❌ 原图加载失败": "❌ Failed to load original",
        "⏳ 搜索中...": "⏳ Searching...",
        "✅ 已强制刷新最新图片": "✅ Forced refresh of latest images",
        "↩ 返回预览": "↩ Back to preview",
        "⏳ 启动中...": "⏳ Starting...",
        "⏳ 更新中...": "⏳ Updating...",
        "❌ 更新失败": "❌ Update failed",
        "⏳ 正在加载下一页...": "⏳ Loading next page...",
        "⚠️ 加载失败：": "⚠️ Load failed: ",
        "等待数据...": "Waiting for data...",
        "❌ 网络错误": "❌ Network error",
        "⚠️ 没有需要保存的映射": "⚠️ Nothing to save",
        "⏳ 保存中...": "⏳ Saving...",
        "❌ 保存失败: ": "❌ Save failed: ",
        "⏳ 导出中...": "⏳ Exporting...",
        "✅ 导出完成": "✅ Export done",
        "❌ 导出失败": "❌ Export failed",
        "⏳ 导入中...": "⏳ Importing...",
        "❌ 导入失败: ": "❌ Import failed: ",
        "📑 收藏": "📑 Favorites",
        "点击收藏可搜索": "Click a favorite to search",
        "暂无收藏，快去浏览页点 ☆ 收藏吧": "No favorites yet. Star items while browsing.",
        "全部": "All",
        "✕ 清除": "✕ Clear",
        "💡 点击结果选中并输出 · 筛选下拉选择后自动刷新": "💡 Click a result to select · filters refresh automatically",
        "🔀 随机一页 · 再点「随机」换一批": "🔀 Random page · click Random again for another batch",
        "🚫 跳过收藏": "🚫 Skip favorites",
        "开启后，点随机不会出现已收藏的画师或角色": "When on, Random skips artists/characters you already favorited",
        "🔀 随机一页 · 已跳过收藏 · 再点「随机」换一批": "🔀 Random page · favorites skipped · click Random again for another batch",
        "这批都是已收藏项，再点「随机」或关闭跳过收藏": "This batch was all favorites. Click Random again or turn off Skip favorites",
        "◀ 上一页": "◀ Prev",
        "下一页 ▶": "Next ▶",
        "🔍 去D站": "🔍 Danbooru",
        "🔍 去G站": "🔍 Gelbooru",
        "去D站搜": "Search Danbooru",
        "去G站搜": "Search Gelbooru",
        "当前工作流的D站": "Danbooru node in this workflow",
        "D站网站": "Danbooru website",
        "当前工作流没有D站节点": "No Danbooru node in this workflow",
        "当前工作流的G站": "Gelbooru node in this workflow",
        "G站网站": "Gelbooru website",
        "当前工作流没有G站节点": "No Gelbooru node in this workflow",
        "右键去D站或G站": "Right-click for Danbooru or Gelbooru",
        "✅ 已发送": "✅ Sent",
        "(点击展开/折叠)": "(click to expand/collapse)",
        "📦 通用标签": "📦 General tags",
        "翻译为英文": "Translate to English",
        "输出到哪个角色？": "Apply to which character?",
        "👤 角色 ": "👤 Character ",
        "🎴 角色卡 · 输出到角色 ": "🎴 Character card · apply to character ",
        "输出到角色 ": "Apply to character ",
        "未命名": "Untitled",
        "打开角色卡管理": "Open character cards",
        "折叠/展开": "Collapse/expand",
        "删除角色 ": "Delete character ",
        "➕ 添加角色": "➕ Add character",
        "🔍 缩略图：": "🔍 Thumbnail: ",
        "切换排序": "Toggle sort",
        "🕒 最新": "🕒 Newest",
        "本地图片作为缩略图": "Local image as thumbnail",
        "单人筛选": "Solo filter",
        "🖼 不裁剪": "🖼 Skip crop",
        "✅ 确认": "✅ Confirm",
        "确认": "Confirm",
        "+ 自定义标签": "+ Custom tag",
        " - 标签管理": " - tag manager",
        "📋 多tag": "📋 Multi-tag",
        "切换多tag模式（点击追加不替换）": "Multi-tag: click appends instead of replacing",
        "🧩 合并块": "🧩 Merge blocks",
        "🧩 合并选中": "🧩 Merge selected",
        "☑ 批量": "☑ Batch",
        "▶ 试听": "▶ Preview",
        "✓ 确定": "✓ OK",
        "❤️ 喜欢": "❤️ Like",
        "📦 General Tags": "📦 General tags",
        "1号:": "Slot 1:",
        " | 2号:": " | Slot 2:",
        " | 3号:": " | Slot 3:",
        "🔒 锁定结果": "🔒 Lock result",
        "🎲 每次重抽": "🎲 Reroll each time",
        "🪪 身份锁": "🪪 Identity lock",
        "🪪 不锁身份": "🪪 Identity unlocked",
        "请先添加至少一个角色": "Add at least one character first",
        "未分类": "Uncategorized",
        "角色名": "Name",
        "类型": "Type",
        "外貌": "Appearance",
        "姿势/动作": "Pose / action",
        "画面位置": "Position",
        "风格": "Style",
        "背景类型": "Background",
        "视角": "Camera",
        "氛围": "Mood",
        "光照": "Lighting",
        "质量": "Quality",
        "请先切换到 CHIP 模式（📋）再使用翻译": "Switch to CHIP mode first, then translate",
        "请先切换到 CHIP 模式（📋）": "Switch to CHIP mode first",
        "请先切换到 CHIP 模式（⬡）": "Switch to CHIP mode first",
        "所有标签已翻译 ✓": "All tags are already translated",
        "所有标签已翻译": "All tags are already translated",
        "只能合并相邻的芯片，请重新选择": "Only adjacent chips can be merged",
        "未找到预制 Tag 弹窗模块": "Preset tag popup not found",
        "未找到 Animadex 画师弹窗。请先在画布中添加「提示词创作器」节点后再使用 A 搜索。": "Animadex artist popup not found. Add a Prompt Composer node first.",
        "请至少选中2个相邻标签": "Select at least 2 adjacent tags",
        "只能合并相邻标签": "Only adjacent tags can be merged",
        "🖼 输出提示词查看器": "🖼 Output prompt viewer",
        "输出提示词查看器": "Output prompt viewer",
        "新标签页打开，不离开 ComfyUI": "Opens in a new tab; ComfyUI stays put",
        "只读查看 output 目录里已生成的图和正向提示词，不会改工作流。": "Read-only: browse output images and the positive prompt. Does not change the workflow.",
        "复制全部画师": "Copy all artists",
        "复制画师标签": "Copy artist tags",
        "复制文件名": "Copy filename",
        "新标签页打开": "Open in new tab",
        "下载图片": "Download image",
        "空白处框选，拖动已选标签可一起改顺序": "Drag empty space to box-select; drag selected chips to regroup them",
        "在本地文件夹中打开": "Show in folder",
        "打开失败": "Could not open folder",
        "删除图片": "Delete image",
        "确定把这张图片移到回收站吗？": "Move this image to the Recycle Bin?",
        "已移到回收站": "Moved to Recycle Bin",
        "删除选中": "Delete selected",
        "确定把选中的图片移到回收站吗？": "Move the selected images to the Recycle Bin?",
        "一次最多选 400 张": "Up to 400 images at a time",
        "点选或框选都会累加，点空白处取消，再批量移动或删除": "Click or drag to keep adding. Click empty space to clear, then move or delete.",
        "删除失败": "Could not delete",
        "新建文件夹": "New folder",
        "新建": "New",
        "新建文件夹名称:": "New folder name:",
        "已新建文件夹": "Folder created",
        "新建失败": "Could not create folder",
        "不能在这里新建文件夹": "Cannot create a folder here",
        "移动到文件夹": "Move to folder",
        "将图片移到文件夹": "Move images to folder",
        "新建文件夹并移动…": "New folder and move…",
        "已移动图片": "Moved images",
        "没有可移动的图片": "No images to move",
        "移动失败": "Could not move",
        "还没有选中图片": "No images selected",
        "清除选择": "Clear selection",
        "点选或从空白处框选，再批量移动": "Click tiles, or drag on empty space to box-select, then move them",
        "点选可勾选，按住 Shift 连选": "Click to select. Shift-click selects a range",
        "一次最多移动 400 张": "Up to 400 images at a time",
        "还没有其它文件夹": "No other folders yet",
        "查看器回收站": "Viewer trash",
        "查看器回收站（不是系统回收站）": "Viewer trash (not the system Recycle Bin)",
        "移到查看器回收站": "Move folder to viewer trash",
        "将把文件夹移到查看器回收站。这不是系统回收站，7 天后会自动删除。确定？": "Move this folder to viewer trash? This is not the system Recycle Bin. Items are deleted after 7 days.",
        "已移到查看器回收站": "Moved to viewer trash",
        "移入回收站失败": "Could not move to viewer trash",
        "还原文件夹": "Restore folder",
        "还原所在文件夹": "Restore its folder",
        "已还原文件夹": "Folder restored",
        "还原失败": "Could not restore",
        "清空回收站": "Empty trash",
        "清空查看器回收站": "Empty viewer trash",
        "清空查看器回收站后无法恢复（不是系统回收站）。确定？": "Empty viewer trash? This cannot be undone, and it is not the system Recycle Bin.",
        "已清空查看器回收站": "Viewer trash emptied",
        "清空失败": "Could not empty trash",
        "查看器回收站是空的": "Viewer trash is empty",
        "收藏备份目录": "Favorites backup folder",
        "默认": "Default",
        "贴纸": "Sticker",
        "玻璃": "Glass",
        "画廊": "Gallery",
        "涂鸦": "Doodle",
        "磨砂": "Frosted",
        "工坊": "Workshop",
        "水色": "Aqua",
        "评分透明度": "Score opacity",
        "鼠标还没移到评分上时的浓淡。0% 只留淡边；打过分的会露出爱心虚影。": "How strong the score bar is before the pointer reaches it. At 0% only a faint edge remains; rated images still show faint hearts.",
        "设置收藏备份目录": "Set favorites backup folder",
        "收藏图会复制到这个文件夹（不是剪切）": "Starred images are copied here (not moved).",
        "文件夹路径": "Folder path",
        "浏览…": "Browse…",
        "选择中…": "Picking…",
        "请在弹出的窗口里选择文件夹": "Pick a folder in the window that just opened",
        "已选择文件夹，点确定保存": "Folder selected. Click OK to save.",
        "没有选择文件夹": "No folder selected",
        "已经打开了选择窗口": "A folder window is already open",
        "选择文件夹失败": "Could not open the folder picker",
        "使用默认位置": "Use default",
        "打开该目录": "Open this folder",
        "已改收藏备份目录": "Backup folder updated",
        "已复制到新目录": "Copied to the new folder",
        "右键设置备份目录": "Right-click to set backup folder",
        "默认：输出目录/收藏图备份": "Default: output / 收藏图备份",
        "当前使用默认位置": "Using the default folder",
        "当前使用自定义位置": "Using a custom folder",
        "正在读取备份目录": "Loading backup folder",
        "不能使用输出根目录": "Cannot use the output root",
        "不能设在查看器回收站里": "Cannot put this inside viewer trash",
        "这是文件，请填文件夹路径": "That is a file. Enter a folder path.",
        "无法创建文件夹": "Could not create the folder",
        "写入设置失败": "Could not save the setting",
        "操作失败": "That failed",
        "加入对比": "Add to compare",
        "移出对比": "Remove from compare",
        "这张图没有画师": "No artist tags on this image",
        "这张图没有角色标签": "No character tags on this image",
        "这张图没有系列标签": "No series tags on this image",
        "🔍 搜索": "🔍 Search",
        "去D站": "Danbooru",
        "去G站": "Gelbooru",
        "已发送到D站": "Sent to Danbooru",
        "已发送到G站": "Sent to Gelbooru",
        "当前工作流没有 D站或 G站浏览器": "No Danbooru or Gelbooru browser in this workflow",
        "查看同画师图片": "Same artists",
        "查看同角色图片": "Same character",
        "查看同系列图片": "Same series",
        "使用某个画师生成同款图像": "Generate same image with an artist",
        "保存为画师组合": "Save as artist combo",
        "保存画师组合": "Save artist combo",
        "组合名称（不影响实际输出标签）": "Name only — does not change the tags",
        "已保存画师组合": "Artist combo saved",
        "设为画师组合缩略图": "Set as combo thumbnail",
        "已设为画师组合缩略图": "Combo thumbnail saved",
        "组合缩略图": "Combo thumbnail",
        "没有对应的画师组合": "No matching artist combo",
        "当前筛选没有对应的画师组合": "This filter doesn't match a saved combo",
        "这张图没有对应的画师组合": "This image doesn't match a saved combo",
        "没有可设为缩略图的图片": "No image to use as a thumbnail",
        "未命名组合": "Unnamed combo",
        "搜索画师": "Search artists",
        "添加": "Add",
        "从收藏添加": "Add from favorites",
        "添加画师": "Add artists",
        "手动": "Type in",
        "例如 wanke 或 ask_(skeb)": "Example: wanke or ask_(skeb)",
        "输入后回车添加。没有缩略图时显示占位形象，多个用逗号分开": "Type a tag and press Enter. A placeholder is shown when there is no thumbnail. Separate several with commas",
        "输入后回车添加。和收藏是同一人就用收藏缩略图，没有就用占位形象。多个用逗号分开": "Type a tag and press Enter. A saved favorite uses its thumbnail. Otherwise a placeholder is shown. Separate several with commas",
        "搜索 AnimaDex 画师": "Search AnimaDex artists",
        "正在搜索 AnimaDex…": "Searching AnimaDex…",
        "AnimaDex 没有找到这位画师": "No artist found on AnimaDex",
        "还没有 AnimaDex 收藏": "No AnimaDex favorites yet",
        "AnimaDex 暂时打不开": "AnimaDex is unavailable",
        "加载更多": "Load more",
        "AnimaDex": "AnimaDex",
        "还没有画师组合": "No artist combos yet",
        "没有匹配的画师": "No matching artists",
        "名单上还没有画师。点「添加」从收藏放入，或在上面搜索名字。": "No artists on this list yet. Use Add, or search a name above.",
        "已选": "Selected",
        "未选择": "None selected",
        "未找到画师": "No artists found",
        "收藏里": "Favorites",
        "其他画师": "Other artists",
        "组合": "Combo",
        "折叠组合": "Collapse combos",
        "展开组合": "Expand combos",
        "给组合改名": "Rename this combo",
        "删除这个组合": "Delete this combo",
        "这个名字已经有了": "That name is already used",
        "请先写一个组合名称": "Enter a combo name first",
        "隐藏具体画师缩略图": "Hide artist thumbnails",
        "显示具体画师缩略图": "Show artist thumbnails",
        "看这个组合的成图": "See images with this combo",
        "只看这位画师的单画师图": "See this artist's solo images",
        "这次输出": "This output",
        "只抽帖子数至少 1000 的画师。D站用 Animadex 已经统计好的数，G站用本地帖子数，合在一起抽。人多的更容易抽到。": "Only artists with at least 1000 posts. Danbooru totals come from Animadex, Gelbooru from the local list, and both are pooled. Higher counts are more likely.",
        "抽几个。随机个数会在 2 到 5 之间": "How many. Random picks from 2 to 5",
        "随机个数": "Random count",
        "只抽收藏": "Favorites only",
        "抽样中": "Drawing",
        "抽样太慢，已停下。再点一次。": "That draw was too slow and was stopped. Click again.",
        "这次没有抽到画师": "No artists drawn",
        "钉住这位画师": "Pin this artist",
        "取消钉住": "Unpin",
        "钉住的人还在，这次只打乱顺序": "Pinned artists stayed. Only the order changed",
        "钉住的人比个数多，这次只打乱顺序": "More artists are pinned than the count. Only the order changed",
        "帖子": "posts",
        "收藏里没有画师": "No favorite artists",
        "保存画师串": "Save artist string",
        "G站收藏里还没有画师": "No Gelbooru favorite artists yet",
        "清空这次输出": "Clear this output",
        "名单": "List",
        "从下面点一位画师": "Pick an artist below",
        "拖动可调整顺序": "Drag to reorder",
        "移出这次输出": "Remove from this output",
        "已在候选区": "Already in the list",
        "暂时隐藏": "Hide for now",
        "显示这个画师": "Show this artist",
        "这次没有输出": "Nothing will be output",
        "从名单移除": "Remove from this list",
        "把这个画师放到最前面": "Move this artist to the front",
        "名单是空的": "This list is empty",
        "保存失败": "Save failed",
        "选择画师生成同款": "Pick an artist for the same image",
        "将替换这张图里的全部画师标签，其余参数保持不变。": "Replaces every artist tag on this image; other parameters stay the same.",
        "正在提交生成任务…": "Queuing generation…",
        "已加入队列": "Queued",
        "已开始生成": "Generation started",
        "前面还有任务，将排队执行": "A job is running; this one will wait in the queue",
        "还没有收藏画师": "No favorite artists yet",
        "未用过收藏": "Unused favorites",
        "从未出现": "Never used",
        "未单独出现": "Never solo",
        "当前文件夹": "This folder",
        "含子文件夹": "Include subfolders",
        "最新在前": "Newest first",
        "最旧在前": "Oldest first",
        "高分在前": "Highest rated first",
        "低分在前": "Lowest rated first",
        "正在按评分筛选…": "Filtering by rating…",
        "没有这个评分的图片": "No images with this rating",
        "没有未评分的图片": "No unrated images",
        "正在筛选未评分的图片…": "Filtering unrated images…",
        "本文件夹：": "This folder: ",
        "颗爱心": " hearts",
        "给这张图打爱心，最多5颗": "Rate this image, up to 5 hearts",
        "评分失败": "Could not save rating",
        "当前文件夹：最新的图在最前。再点切换排序。每个文件夹单独记住。": "This folder: newest first. Click to change. Saved per folder.",
        "当前文件夹：最旧的图在最前。再点切换排序。每个文件夹单独记住。": "This folder: oldest first. Click to change. Saved per folder.",
        "当前文件夹：爱心多的在最前。再点切换排序。每个文件夹单独记住。": "This folder: more hearts first. Click to change. Saved per folder.",
        "当前文件夹：爱心少的在最前。再点切换排序。每个文件夹单独记住。": "This folder: fewer hearts first. Click to change. Saved per folder.",
        "不含子文件夹": "This folder only",
        "含子文件夹模式": "Including subfolders",
        "不含子文件夹模式": "This folder only",
        "当前显示本文件夹及子文件夹里的图": "Showing this folder and its subfolders",
        "当前只显示本文件夹里的图，不含子文件夹": "Showing this folder only, no subfolders",
        "其它画师": "Other artists",
        "单击筛选，放大镜看大图，右键去D站/G站": "Click to filter; magnifier for large thumb; right-click for Danbooru/Gelbooru",
        "输入中文或英文，点选后筛选当前文件夹": "Type Chinese or English, then pick a tag in this folder",
        "范围": "Scope",
        "多选": "Multi-select",
        "画师串模式": "Artist chain",
        "单画师多选": "Solo batch",
        "生成画师串": "Generate artist string",
        "生成单画师图": "Queue solo-artist images",
        "点选画师，按点击顺序组成画师串": "Click artists; order is the click order",
        "点选画师，每位各生成一张单画师图": "Click artists; each one queues its own image",
        "每位各出一张": "one image each",
        "张单画师图": "solo-artist images",
        "正在提交": "Submitting",
        "部分任务提交失败": "Some jobs failed to queue",
        "多选后合成一条画师串，生成一张图": "Select several artists and generate one image with all of them",
        "多选后每位画师各生成一张图": "Select several artists and generate one image per artist",
        "正在统计已用画师…": "Checking used artists…",
        "没有未用过的收藏画师": "No unused favorite artists",
        "最多选 8 个画师": "Up to 8 artists",
        "画师串最多 8 个": "Artist chain is capped at 8",
        "选前100个": "Select first 100",
        "个画师": "artists",
        "当前列表没有可选手": "Nothing to select in this list",
        "任务结束自动关机": "Auto shutdown when idle",
        "自动关机已开": "Auto shutdown ON",
        "等待任务开始…": "Waiting for a job…",
        "任务进行中，结束后将关机": "Jobs running — will shut down after they finish",
        "队列已空，确认空闲中": "Queue empty, confirming idle",
        "即将关机": "Shutting down soon",
        "取消自动关机": "Cancel auto shutdown",
        "自动关机已取消": "Auto shutdown cancelled",
        "自动关机仅支持 Windows": "Auto shutdown is Windows only",
        "请先重启 ComfyUI": "Restart ComfyUI first",
        "电脑将在 30 秒后关机": "The PC will shut down in 30 seconds",
        "已选": "Selected",
        "本文件夹画师": "Artists in this folder",
        "生成失败": "Generation failed",
        "请选择画师": "Pick an artist",
        "复制全部标签": "Copy all tags",
        "已复制": "Copied",
        "复制失败": "Copy failed",
        "没有可复制的内容": "Nothing to copy",
        "请选择一张图片": "Select an image",
        "该文件夹没有图片": "No images in this folder",
        "没有可显示的标签": "No tags to show",
        "提取路径": "Extract path",
        "正面提示词来源": "Positive prompt source",
        "负面提示词": "Negative prompt",
        "展开": "Expand",
        "没有负面提示词": "No negative prompt",
        "自动（按连线抽取）": "Auto (follow links)",
        "点击标签复制": "Click a tag to copy it",
        "output 根目录": "output root",
        "上级目录": "Parent folder",
        "同一张图的元数据里有多路存图，已尽量按文件名匹配。": "This metadata has more than one SaveImage path; matched by filename as well as possible.",
        "请从 ComfyUI 总设置打开本页": "Open this page from ComfyUI Anima settings",
        "请先重启 ComfyUI，再打开本页": "Restart ComfyUI first, then open this page",
        "请先重启 ComfyUI，再从总设置打开本页": "Restart ComfyUI, then open this from Anima settings",
        "只读浏览 output 里的生成图。按原比例显示，点图看大图。": "Read-only gallery of output images. Original aspect ratio. Click again for full view.",
        "查看大图": "View full image",
        "点击查看大图": "Click to view full image",
        "单击选择，再点一次查看大图": "Click to select, click again for full view",
        "在左侧点一张图。再点一次打开大图。": "Pick an image on the left. Click it again for full view.",
        "上一张": "Previous",
        "下一张": "Next",
        "实际像素": "Actual pixels",
        "适应窗口": "Fit window",
        "跳转页面": "Jump to page",
        "张": "images",
        "对比": "Compare",
        "对比中": "Comparing",
        "开始对比": "Start compare",
        "关闭对比": "Close compare",
        "清空": "Clear",
        "滑动": "Wipe",
        "叠图": "Overlay",
        "并排": "Side by side",
        "滚轮同时放大，拖动同时移动，双击复位": "Scroll to zoom both, drag to pan both, double-click to reset",
        "闪切": "Blink",
        "差值": "Difference",
        "宫格": "Grid",
        "叠图透明度": "Overlay opacity",
        "闪切速度": "Blink speed",
        "复制参数": "Copy parameters",
        "点击复制这项": "Click to copy this",
        "点击勾选，用于对比": "Click to select for compare",
        "点图勾选，选满两张即可对比": "Click images to pick them, then compare",
        "点图勾选": "Click images to pick",
        "再选一张": "Pick one more",
        "至少选两张图才能对比": "Pick at least two images to compare",
        "最多对比 8 张": "Up to 8 images",
        "左键设为 A，右键设为 B": "Left click = A, right click = B",
        "点设为 A，右键设为 B": "Click = A, right-click = B",
        "只对比 A 和 B 两张": "Compares only A and B",
        "一次看全部已选图": "Shows every picked image",
        "宫格显示全部已选图": "Grid shows every picked image",
        "当前只比 A / B，点缩略图可换上": "This view only compares A / B. Click a thumb to swap A in",
        "点缩略图换 A，右键换 B": "Click a thumb for A, right-click for B",
        "无画师": "No artist",
        "悬停查看画师缩略图": "Hover to see the artist thumbnail",
        "尺寸": "Size",
        "种子": "Seed",
        "步数": "Steps",
        "采样器": "Sampler",
        "调度器": "Scheduler",
        "降噪": "Denoise",
        "差值图无法绘制（跨域或图片加载失败）": "Could not draw the difference (image load failed)",
        "无缩略图": "No thumbnail",
        "悬停查看大图，单击查看标签": "Hover for a large preview, click for tags",
        "移到放大镜查看大图，单击查看标签": "Hover the magnifier for a large preview, click for tags",
        "按住拖到其他软件": "Drag into another app",
        "拖出失败": "Could not drag the file out",
        "拖出失败，请重启 ComfyUI 后再试": "Could not drag the file out. Restart ComfyUI and try again.",
        "不是图片文件": "Not an image file",
        "文件不存在": "File not found",
        "正在拖出另一张图": "Already dragging another image",
        "当前只支持在 Windows 里拖出": "Dragging out is only available on Windows",
        "缺少文件名": "Missing file name",
        "单独窗口": "Own window",
        "在没有书签栏的窗口中打开当前文件夹": "Open this folder in a window without the bookmarks bar",
        "浏览器拦住了单独窗口，请允许本站弹出窗口": "The browser blocked the window. Allow pop-ups for this site.",
        "悬停缩略图看大图。单击后，标签和参数出现在下方。": "Hover a thumbnail for a large preview. Click, and tags appear below.",
        "移到放大镜查看大图。单击后，标签和参数出现在下方。": "Hover the magnifier for a large preview. Click, and tags appear below.",
        "每页": "Per page",
        "图大小": "Size",
        "调整图片显示大小。越大每行越少，本机记住。": "Image display size. Larger means fewer per row. Saved on this computer.",
        "瀑布流": "Waterfall",
        "分页": "Pages",
        "当前：分页浏览": "Now: page mode",
        "当前：瀑布流浏览": "Now: waterfall",
        "点击切换到瀑布流": "Click for infinite waterfall",
        "点击切换到分页": "Click for page mode",
        "已加载": "Loaded",
        "正在加载更多…": "Loading more…",
        "已经到底了": "End of folder",
        "低性能模式": "Low-power mode",
        "动画：自动优化": "Motion: auto",
        "动画：流畅（强制开）": "Motion: full (forced on)",
        "动画：低性能": "Motion: low-power",
        "点击切换动画模式": "Click to change motion mode",
        "画面有点卡，已自动减弱动画": "The page was stuttering, so extra motion was turned down",
        "动效：开": "Motion: on",
        "动效：关": "Motion: off",
        "点击关闭动效": "Click to turn motion off",
        "点击开启动效": "Click to turn motion on",
        "拖拽调整信息栏高度，双击恢复默认": "Drag to resize the info dock. Double-click to reset.",
        "拖拽调整画师栏高度，双击恢复默认": "Drag to resize the artist dock. Double-click to reset.",
        "取消吸附": "Undock",
        "图像信息": "Image info",
        "浮窗": "Float",
        "收起": "Collapse",
        "展开图像信息": "Show image info",
        "收起成按钮，再点即可展开": "Collapse to a button. Click the button to expand again.",
        "点此展开画师筛选": "Expand artist filter",
        "点此展开角色筛选": "Expand character filter",
        "点此展开标签筛选": "Expand tag filter",
        "拖到边缘可吸附，点浮窗脱离停靠": "Drag to an edge to dock. Float undocks the panel.",
        "拖到左/右边缘、顶栏下或信息栏上可吸附": "Drag to the left/right edge, under the top bar, or onto the info bar to dock",
        "收藏到提示词收藏夹": "Save to prompt favorites",
        "保存提示词": "Save prompt",
        "模型": "Model",
        "浏览": "Browse",
        "筛选": "Filter",
        "出镜分级": "Video grade",
        "可出镜": "OK to show",
        "擦边": "Suggestive",
        "不出镜": "Don't show",
        "未识别": "No tags",
        "按提示词标签分级。裸露和性行为是不出镜，内衣和泳装是擦边。": "Graded from prompt tags. Nudity and sex are hidden. Underwear and swimsuits are suggestive.",
        "和 D/G 站一样可以多选。普通、敏感、擦边、深度按提示词标签判断。都不选就是全部。": "Multi-select, same as the Danbooru and Gelbooru browsers. General, sensitive, questionable and explicit come from the prompt tags. Nothing selected means all.",
        "所有": "All",
        "普通": "General",
        "敏感": "Sensitive",
        "深度": "Explicit",
        "正在按出镜分级筛选…": "Filtering by video grade…",
        "没有这个分级的图片": "No images in this grade",
        "筛选 ▾": "Filter",
        "清除": "Clear",
        "清除筛选": "Clear filters",
        "目录": "Directory",
        "文件夹": "Folder",
        "展开文件夹": "Show folders",
        "收起文件夹": "Hide folders",
        "— 不标记 —": "— None —",
        "— 未分类 —": "— Uncategorized —",
        "✏️ 自定义...": "✏️ Custom...",
        "新建文件夹": "New folder",
        "新建文件夹名称:": "New folder name:",
        "输入自定义模型标识:": "Custom model tag:",
        "已收藏": "Saved to favorites",
        "没有可收藏的提示词": "No prompt to save",
        "本文件夹其它画师": "Other artists in this folder",
        "正在读取本文件夹提示词…": "Reading prompts in this folder…",
        "点画师查看用过他的图": "Click an artist to see images that used them",
        "点作品图，按画师筛选": "Click a portrait to filter by artist",
        "画师筛选": "Artist filter",
        "画师串": "Artist combo",
        "画师头像": "Artist faces",
        "只显示画师串缩略图": "Show only the combo thumbnail",
        "同时显示画师串里的画师头像": "Also show the artists in the combo",
        "没有和这个画师串完全一致的图片": "No images whose artists match this combo exactly",
        "还没有保存的画师串": "No saved artist combos",
        "套用": "Use",
        "套用这个画师串": "Use this combo",
        "看成图": "View images",
        "从这个画师串拿走": "Remove from this combo",
        "拖动头像调整画师顺序。拖左边的把手调整画师串顺序。": "Drag a face to reorder artists. Drag the handle to reorder combos.",
        "点一条画师串，只看画师完全一致的图": "Click a combo to show images with exactly those artists",
        "正在读取画师串…": "Loading artist combos…",
        "角色筛选": "Character filter",
        "标签筛选": "Tag filter",
        "标签": "Tag",
        "输入中文或英文，点选后筛选当前文件夹及其子文件夹": "Type Chinese or English, then pick a tag to filter this folder and its subfolders",
        "例如：丝袜、smile": "e.g. stockings, smile",
        "正在读取本文件夹标签…": "Reading tags in this folder…",
        "正在按标签筛选…": "Filtering by tag…",
        "没有带该标签的图片": "No images with this tag",
        "点击取消该标签": "Click to clear this tag",
        "输入中文，例如：丝袜": "Type Chinese, e.g. stockings",
        "无系列": "No series",
        "先点系列，再点该系列里的角色。也可以直接搜角色（中文或英文）。": "Pick a series, then a character in it. You can also search characters in Chinese or English.",
        "搜索系列或角色": "Search series or character",
        "点系列，再点角色": "Click a series, then a character",
        "本系列角色": "Characters in this series",
        "正在读取本文件夹角色…": "Reading characters in this folder…",
        "没有该系列的图片": "No images in this series",
        "没有该角色的图片": "No images of this character",
        "没有该系列里这个角色的图片": "No images of this character in this series",
        "正在按角色筛选…": "Filtering by character…",
        "正在按系列筛选…": "Filtering by series…",
        "单画师": "Solo artist",
        "单画师模式": "Solo artist mode",
        "实景": "AI",
        "AI": "AI",
        "实景模式": "AI mode",
        "AI模式": "AI mode",
        "AI模式：用该画师的单画师生成图当缩略图。没指定时自动匹配。": "AI mode: use this artist's solo-artist gens as thumbs. Auto-picks one if you haven't assigned it.",
        "用阿尼玛生成图当画师缩略图。先在查看器里指定。": "AI mode: use this artist's solo-artist gens as thumbs. Auto-picks one if you haven't assigned it.",
        "设为实景缩略图": "Set as AI thumbnail",
        "设为AI缩略图": "Set as AI thumbnail",
        "已设为实景缩略图": "AI thumbnail saved",
        "已设为AI缩略图": "AI thumbnail saved",
        "指定失败": "Could not save thumbnail",
        "未指定实景缩略图": "No solo-artist thumbnail",
        "没有单画师缩略图": "No solo-artist thumbnail",
        "开": "On",
        "关": "Off",
        "只显示只有一个画师标签的图": "Show only images with a single artist tag",
        "没有只有一个画师标签的图片": "No images with a single artist tag",
        "没有该画师的单画师图": "No solo-artist images for this artist",
        "筛选中…": "Filtering…",
        "正在筛选单画师图片…": "Filtering images with a single artist tag…",
        "正在按画师筛选…": "Filtering by artist…",
        "正在筛选该画师的单画师图…": "Filtering this artist's solo-artist images…",
        "正在加载…": "Loading…",
        "这个画师在本文件夹没有图": "No images with this artist in this folder",
        "已索引 PNG": "Indexed PNGs",
        "组忽略管理": "Group Ignore",
        "组忽略管理器": "Group Ignore",
        "按颜色": "By color",
        "颜色过滤": "Color filter",
        "所有颜色": "All colors",
        "添加组": "Add group",
        "刷新": "Refresh",
        "画布上没有可管理的组": "No groups on the canvas",
        "切换忽略": "Toggle ignore",
        "联动": "Linkage",
        "跳转到组": "Jump to group",
        "从列表移除": "Remove from list",
        "联动配置": "Linkage",
        "组开启时": "When group turns on",
        "组关闭时": "When group turns off",
        "开启": "Enable",
        "参数绑定": "Parameter bind",
        "启用参数绑定": "Enable parameter bind",
        "（不绑定）": "(none)",
        "参数为真 → 组开启": "True → group on",
        "参数为真 → 组关闭": "True → group off",
        "双向同步": "Bidirectional",
        "单向同步（参数→组）": "One-way (param → group)",
        "红": "Red",
        "棕": "Brown",
        "绿": "Green",
        "蓝": "Blue",
        "淡蓝": "Pale blue",
        "青": "Cyan",
        "紫": "Purple",
        "黄": "Yellow",
        "黑": "Black",
        "组禁用管理": "Group Mute",
        "组禁用管理器": "Group Mute",
        "切换禁用": "Toggle mute",
        "用布尔值控制这个组": "Drive this group with a boolean",
        "这个布尔是算出来的，要等这一次排队跑完，开关才会跟着变。": "This boolean is computed. The switch follows it after this queue finishes.",
        "这个开关会跟着布尔值马上变。": "This switch follows the boolean immediately.",
        "（选择节点）": "Choose a node",
        "一次最多选 100 个画师": "Up to 100 artists at a time",
        "⭐ 收藏置顶（画师）": "⭐ Pin favorite (artist)",
        "按原始像素显示": "Show at original pixels",
        "缩回适应窗口": "Fit the window again",
        "其余功能。点加号放进主圈，主圈上的叉可拿下": "The rest. Plus moves one onto the main ring. The X on the ring takes it off.",
        "放到主圈": "Put on the main ring",
        "主圈最多放 7 个，先拿掉一个": "The main ring holds 7. Take one off first.",
        "移出主圈": "Take off the main ring",
        "同画师": "Same artist",
        "同角色": "Same character",
        "同系列": "Same series",
        "搜角色": "Search character",
        "搜系列": "Search series",
        "搜画师": "Search artist",
        "生成同款": "Generate a match",
        "复制画师": "Copy artist",
        "画师组合": "Artist combo",
        "复制标签": "Copy tags",
        "提示词收藏": "Prompt favorites",
        "画师置顶": "Pin artist",
        "AI缩略图": "AI thumbnail",
        "新标签页": "New tab",
        "本地打开": "Open locally",
        "更多": "More",
        "退出对比": "Exit compare",
        "退出对比，回到普通浏览": "Exit compare and return to browsing",
        "开启对比，点图勾选": "Start compare, then click images to select",
        "一次看全部已选图，滚轮可放大": "See every selected image at once. Scroll to zoom.",
        "已选 ": "Selected ",
        " 张都在画面里。滚轮放大，拖动移动，双击还原": " images are on screen. Scroll to zoom, drag to move, double-click to reset.",
        "这个模式只比 A / B。要一起看 ": "This mode compares A and B only. To see ",
        " 张，用并排或宫格": " images together, use side by side or a grid.",
        "点此展开模型筛选": "Click to open the model filter",
        "更多。主圈一圈最多 7 个，点「更多」看其余，加号可换上主圈。拖动换位置，点击可固定": "More. The main ring holds 7. Click More for the rest. Plus swaps one onto the ring. Drag to reorder, click to pin.",
        "滚轮放大，按住拖动查看": "Scroll to zoom, drag to look around",
        "模型筛选": "Model filter",
        "点一个主模型。可以多选。不选就是全部。和画师、角色、标签、评分一起生效。": "Click a checkpoint. You can pick more than one. None means all. This stacks with artist, character, tag, and score.",
        "拖拽调整大小，双击恢复默认": "Drag to resize. Double-click to restore.",
        "没有使用所选模型的图片": "No images use the selected model",
        "正在读取模型分类…": "Reading model groups…",
        "正在后台识别模型，还剩 ": "Identifying models in the background, ",
        " 张。图片和其它筛选可以先用。": " images left. You can browse and filter meanwhile.",
        "正在识别模型…": "Identifying models…",
        "这个范围里还没有分出模型": "No models grouped in this range yet",
        "读取失败": "Could not read",
        "需要重启 ComfyUI 后才能按模型分类": "Restart ComfyUI before model grouping works",
        "模型分类读取失败": "Could not read model groups",
        "点图勾选。要结束，点红色的「退出对比」": "Click images to select. To finish, click the red Exit compare.",
        "跳到最后一页": "Jump to the last page",
        "🌐 G站上下文": "🌐 Gelbooru context",
        "🌐 全随机": "🌐 Fully random"
    };

    function coerceLocale(raw) {
        var s = String(raw == null ? "" : raw).trim();
        if (!s || s.charAt(0) === "{" || s.charAt(0) === "[") return "";
        if (s.charAt(0) === "\"" || s.charAt(0) === "'") {
            try {
                var parsed = JSON.parse(s);
                if (typeof parsed === "string") s = parsed;
            } catch (e0) {
                s = s.replace(/^['"]+|['"]+$/g, "");
            }
        }
        return String(s || "").trim();
    }

    function rawLocale() {
        var raw = "";
        function take(v) {
            raw = coerceLocale(v);
            return !!raw;
        }
        try {
            if (w.app && w.app.ui && w.app.ui.settings && typeof w.app.ui.settings.getSettingValue === "function") {
                if (take(w.app.ui.settings.getSettingValue("Comfy.Locale"))) return raw;
            }
        } catch (e) {}
        try {
            if (w.app && w.app.extensionManager && w.app.extensionManager.setting && typeof w.app.extensionManager.setting.get === "function") {
                if (take(w.app.extensionManager.setting.get("Comfy.Locale"))) return raw;
            }
        } catch (e2) {}
        try {
            if (take(localStorage.getItem("Comfy.Settings.Comfy.Locale"))) return raw;
        } catch (e3) {}
        try {
            if (take(localStorage.getItem("Comfy.Locale"))) return raw;
        } catch (e3b) {}
        if (take(_serverLocale)) return raw;
        // Do not use html[lang] or navigator.language: this machine is en-US in the
        // browser while Comfy.Locale is zh. Those fallbacks were baking English
        // tooltips onto the top bar.
        return "";
    }

    var _serverLocale = "";

    function liveAppLocale() {
        try {
            if (w.app && w.app.ui && w.app.ui.settings && typeof w.app.ui.settings.getSettingValue === "function") {
                return !!coerceLocale(w.app.ui.settings.getSettingValue("Comfy.Locale"));
            }
        } catch (e) {}
        return false;
    }

    function rememberServerLocale(v) {
        var s = coerceLocale(v);
        if (!s || s === _serverLocale) return;
        _serverLocale = s;
        try { syncBackend(); } catch (e1) {}
        try { w.dispatchEvent(new CustomEvent("anima-locale")); } catch (e) {}
    }

    function pullServerLocale() {
        if (liveAppLocale()) return;
        fetch("/api/settings/Comfy.Locale", { cache: "no-store" })
            .then(function (r) { return r.ok ? r.json() : ""; })
            .then(function (v) { rememberServerLocale(typeof v === "string" ? v : ""); })
            .catch(function () {});
    }

    function animaLang() {
        var s = rawLocale().toLowerCase().replace(/_/g, "-");
        if (s.indexOf("zh") === 0) return "zh";
        if (s.indexOf("en") === 0) return "en";
        return s ? "en" : "zh";
    }

    function animaIsZh() {
        return animaLang() === "zh";
    }

    function animaTxt(zh) {
        if (zh == null || zh === "") return zh;
        if (animaIsZh()) return zh;
        if (Object.prototype.hasOwnProperty.call(EN, zh)) return EN[zh];
        return zh;
    }

    var PORT_ZH = {
        DanbooruBrowser: ["image", "全部标签", "质量/元标签", "数量标签", "角色标签", "系列标签", "画师标签", "常规标签", "未分类标签"],
        GelbooruBrowser: ["image", "全部标签", "质量/元标签", "数量标签", "角色标签", "系列标签", "画师标签", "常规标签", "未分类标签"],
        DanbooruTagClassifier: ["全部标签", "质量/元标签", "计数标签", "角色标签", "系列标签", "画师标签", "身体特征标签", "服装标签", "姿势标签", "表情标签", "背景标签", "配饰标签", "其他标签", "未分类标签"],
        TagMapper: ["状态", "全部映射", "剩余未分类"]
    };

    function animaPortDisplay(zh) {
        if (zh == null || zh === "") return zh;
        if (zh === "image") return "image";
        if (animaIsZh()) return zh;
        if (Object.prototype.hasOwnProperty.call(EN, zh)) return EN[zh];
        return zh;
    }

    function animaApplyOutputLabels(node, zhNames) {
        if (!node || !node.outputs || !zhNames) return;
        node._animaPortZhNames = zhNames;
        var collapsed = !!node._animaPortsCollapsed;
        for (var i = 0; i < zhNames.length && i < node.outputs.length; i++) {
            var o = node.outputs[i];
            var zh = zhNames[i];
            if (!o || zh == null || zh === "") continue;
            var cur = String(o.name || "");
            if (zh !== "image" && cur && cur !== zh && !/[\u4e00-\u9fff]/.test(cur)) {
                o.name = zh;
            } else if (!cur) {
                o.name = zh;
            }
            if (zh === "image") {
                o.label = "image";
                o.localized_name = "image";
                continue;
            }
            if (collapsed && i > 0) {
                o.label = " ";
                continue;
            }
            var display = animaPortDisplay(zh);
            o.label = display;
            o.localized_name = display;
        }
    }

    function animaReapplyAllPortLabels() {
        try {
            var graph = w.app && w.app.graph;
            if (!graph || !graph._nodes) return;
            for (var i = 0; i < graph._nodes.length; i++) {
                var node = graph._nodes[i];
                var zhNames = node._animaPortZhNames || PORT_ZH[node.type];
                if (zhNames) animaApplyOutputLabels(node, zhNames);
            }
        } catch (e) {}
    }

    function animaLocaleTag() {
        return animaIsZh() ? "zh-CN" : "en-US";
    }

    function syncBackend() {
        if (!rawLocale()) return;
        var tag = animaLocaleTag();
        var body = JSON.stringify({ language: tag });
        var hdr = { "Content-Type": "application/json" };
        try { fetch("/danbooru_anima/set_language", { method: "POST", headers: hdr, body: body }); } catch (e) {}
        try { fetch("/gelbooru_anima/set_language", { method: "POST", headers: hdr, body: body }); } catch (e2) {}
    }

    w.animaLang = animaLang;
    w.animaIsZh = animaIsZh;
    w.animaTxt = animaTxt;
    w.animaLocaleTag = animaLocaleTag;
    w.animaSyncUiLang = syncBackend;
    w.animaApplyOutputLabels = animaApplyOutputLabels;
    w.animaReapplyAllPortLabels = animaReapplyAllPortLabels;

    function boot() {
        var lastLocale = "";
        function onLocaleMaybeChanged() {
            if (!liveAppLocale()) pullServerLocale();
            var cur = rawLocale();
            if (cur === lastLocale) return;
            lastLocale = cur;
            syncBackend();
            animaReapplyAllPortLabels();
        }
        syncBackend();
        setTimeout(syncBackend, 800);
        setTimeout(onLocaleMaybeChanged, 400);
        setTimeout(onLocaleMaybeChanged, 1200);
        setTimeout(onLocaleMaybeChanged, 2500);
        setInterval(onLocaleMaybeChanged, 2000);
        try {
            if (w.app && typeof w.app.registerExtension === "function") {
                w.app.registerExtension({
                    name: "anima.i18n",
                    setup: function () {
                        syncBackend();
                        setTimeout(animaReapplyAllPortLabels, 300);
                        setTimeout(animaReapplyAllPortLabels, 1500);
                    },
                    async beforeRegisterNodeDef(nodeType, nodeData) {
                        var zhNames = PORT_ZH[nodeData && nodeData.name];
                        if (!zhNames) return;
                        var onCreated = nodeType.prototype.onNodeCreated;
                        nodeType.prototype.onNodeCreated = function () {
                            onCreated?.apply(this, arguments);
                            var node = this;
                            function apply() { animaApplyOutputLabels(node, zhNames); }
                            apply();
                            setTimeout(apply, 200);
                            setTimeout(apply, 600);
                            setTimeout(apply, 1500);
                        };
                    }
                });
            }
        } catch (e3) {}
    }

    pullServerLocale();
    if (w.app && typeof w.app.registerExtension === "function") boot();
    else if (document.readyState === "loading") w.addEventListener("DOMContentLoaded", boot);
    else boot();
})(window);

/* 模糊搜索排序：完全一致最前，整词延伸其次，粘连词缀（yellow_hairband）靠后。 */
(function (w) {
    function normTag(s) {
        s = String(s || "").trim().toLowerCase().replace(/\s+/g, "_");
        while (s.indexOf("__") >= 0) s = s.replace(/__/g, "_");
        return s;
    }
    function boundary(text, n) {
        return n >= text.length || text.charAt(n) === "_" || text.charAt(n) === "-";
    }
    function cnExact(cn, qRaw, q) {
        var qSp = q ? q.replace(/_/g, " ") : "";
        var parts = String(cn || "").split(/[,，、/|]/);
        var i, p, n;
        for (i = 0; i < parts.length; i++) {
            p = parts[i].trim();
            if (!p) continue;
            n = normTag(p);
            if (p === qRaw || (qSp && p === qSp) || n === q) return true;
        }
        return false;
    }
    w.animaFuzzyRank = function (query, tag, cn) {
        var qRaw = String(query || "").trim().toLowerCase();
        var q = normTag(qRaw);
        var t = normTag(tag);
        var c = String(cn || "").trim().toLowerCase();
        if (!q && !qRaw) return null;
        if (t && q && t === q) return [0, 0, t.length, t];
        if (c && cnExact(c, qRaw, q)) return [1, 0, (t || c).length, t || c];
        if (q && t.indexOf(q) === 0 && boundary(t, q.length)) return [2, t.length - q.length, t.length, t];
        if (qRaw && c.indexOf(qRaw) === 0) return [3, c.length - qRaw.length, t.length, t || c];
        if (q && t.indexOf(q) === 0) return [4, t.length - q.length, t.length, t];
        if (q && q.length >= 2) {
            var idx = t.indexOf(q);
            if (idx >= 0) {
                var beforeOk = idx === 0 || t.charAt(idx - 1) === "_" || t.charAt(idx - 1) === "-";
                var after = idx + q.length;
                var afterOk = after >= t.length || t.charAt(after) === "_" || t.charAt(after) === "-";
                if (beforeOk && afterOk) return [5, idx, t.length, t];
                if (beforeOk || afterOk) return [6, idx, t.length, t];
                return [7, idx, t.length, t];
            }
        }
        if (qRaw && c.indexOf(qRaw) >= 0) return [8, c.indexOf(qRaw), c.length, t || c];
        return null;
    };
    w.animaFuzzyCmp = function (query, a, b) {
        function pack(it) {
            it = it || {};
            return w.animaFuzzyRank(query, it.tag || it.key || it.name || "", it.cn || "");
        }
        var ra = pack(a);
        var rb = pack(b);
        if (!ra && !rb) return 0;
        if (!ra) return 1;
        if (!rb) return -1;
        var i;
        for (i = 0; i < ra.length; i++) {
            if (ra[i] < rb[i]) return -1;
            if (ra[i] > rb[i]) return 1;
        }
        return 0;
    };
})(window);
