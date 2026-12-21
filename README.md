# 追逐卡蕾多 · 角色心情表

按角色与场景查询对话选项与心情喜好的**纯静态站点**：无框架、无构建、无依赖，双击 `index.html` 即可运行。

## 特性

- **角色 / 场景两级浏览**：左侧选角色 → 中间选场景 → 查看该场景的对话选项与心情等级。
- **双重搜索**：角色名与对话内容分别搜索，输入按帧合并（`requestAnimationFrame`）避免逐字符重排，命中关键词高亮。
- **心情喜好表**：右侧栏展示当前角色的心情倾向，最多 7 颗心，支持粉 / 绿 / 蓝 / 黄四色。
- **WebP 优先 + PNG 回退**：自动探测 WebP，缺失或加载失败时回退到 PNG，兼顾体积与兼容性。
- **哈希深链接**：角色与场景写入 URL 哈希，可直接分享或刷新还原，例如 `#youxi/amusement-park`。
- **键盘操作**：`/` 或 `Ctrl/Cmd + K` 聚焦搜索，`Esc` 逐层返回或清空搜索。

## 快速开始

直接双击 `index.html`（支持 `file://` 协议）。如需本地服务器：

```bash
# 任选其一，在仓库根目录执行
python -m http.server 8080
# 或
npx serve .
```

然后访问 `http://localhost:8080/`。

## 目录结构

```
index.html       页面骨架 + 脚本加载顺序 + favicon
styles.css       全部样式（含响应式布局）
utils.js         全局命名空间 KR + 工具函数（转义 / 高亮 / WebP 探测 / rAF 节流）
render.js        数据规范化 + 启动预计算 + 纯 HTML 构建器
app.js           状态 / 视图切换 / 事件委托 / 哈希路由 / 键盘快捷键
data/*.js        各角色数据（一角色一文件，顺序即展示顺序）
static/
  logo.webp      顶栏 Logo
  bg.*           背景插画
  list/          角色头像 <id>.png / .webp
  dialog/        角色立绘 <id>.png / .webp
favicon.png      站点图标
```

## 架构与加载顺序

数据驱动、渲染与逻辑分离：`data/*.js` 只负责往全局 `KR.data` 追加数据，`render.js` 把它规范化为 `MODEL` 并预计算好 HTML 片段，`app.js` 只做状态管理与 DOM 写入，不拼 HTML 字符串。

经典 `<script defer>`：并行下载、按文档顺序执行，保证 `file://` 直接打开也能用。

```
utils.js → data/*.js → render.js → app.js
```

## 数据格式

每个 `data/<角色>.js` 向全局 `KR.data` 追加一个角色对象：

```js
KR.data.push({
  id: "youxi",                    // 唯一 id，同时决定头像/立绘文件名
  name: "游希",
  avatar: "./static/list/youxi.png",
  illustration: "./static/dialog/youxi.png",
  moodRatings: [
    { name: "欢欣", count: 3, color: "pink" },
  ],
  scenes: [
    {
      id: "commercial-plaza",
      name: "商业广场",
      dialogs: [
        [
          { text: "冲......出去?", level: ["-"] },      // 一组对话 = 一行数组
          { text: "分享一件不大的外套", level: ["green"] },
          { text: "一起等待雨停", level: ["-"] },
        ],
      ],
    },
  ],
});
```

- `level` 取值：`pink` / `green` / `blue` / `yellow` / `-`（未知，显示 `?`）/ `""`（空）；数组可写多个，表示同时提升多种心情。
- `moodRatings[].color` 取值：`pink` / `green` / `blue` / `yellow`，`count` 上限 7。

## 新增角色

1. 新建 `data/<新角色>.js`，按上面格式 `KR.data.push({...})`；
2. 在 `index.html` 中按展示顺序插入一行 `<script defer src="data/<新角色>.js"></script>`；
3. 头像放 `static/list/<id>.png`，立绘放 `static/dialog/<id>.png`（建议同时提供 `.webp`）。

## 图片资源约定

`utils.js` 启动时一次性探测 WebP：支持时把所有 `.png` 引用改写为 `.webp`，并通过 `data-png` 保留原路径；若 `.webp` 加载失败，全局 `error` 捕获阶段会回退到 `.png`。因此：

- 同时提供 `<id>.png` 和 `<id>.webp` 可获得最佳体验；
- 只提供 `.png` 也能正常工作（不支持 WebP 的浏览器直接用，支持的浏览器加载失败后回退）。

## 交互说明

- 点击左侧角色列表的其他角色：切换到该角色的场景列表。
- 点击场景卡片：进入该场景的对话页。
- **对话页中点击左侧列表里当前选中的角色头像**（或顶部"返回场景"按钮、`Esc`）：返回该角色的场景列表，同时清空对话搜索。
- `/` 或 `Ctrl/Cmd + K`：聚焦当前视图的搜索框；`Esc`：返回场景 / 清空对话搜索 / 清空角色搜索。

## 快捷键

| 按键 | 行为 |
| --- | --- |
| `/`、`Ctrl/Cmd + K` | 聚焦当前视图搜索框 |
| `Esc` | 返回场景 / 清空搜索 |

URL 哈希深链接格式：`#<角色id>/<场景id>`，如 `#youxi/amusement-park`；仅有角色时为 `#youxi`。
