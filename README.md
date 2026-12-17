# 追逐卡蕾多角色心情表

按角色与场景查询对话选项与心情喜好的纯静态站点，无框架、无构建，双击 `index.html` 即可运行。

## 目录结构

```
index.html     页面骨架 + 脚本加载顺序
styles.css     全部样式
utils.js       命名空间 KR + 工具函数（转义 / 高亮 / WebP 探测 / rAF 节流）
render.js      数据规范化 + 启动预计算 + 纯 HTML 构建器
app.js         状态 / 视图切换 / 事件委托 / 哈希路由 / 键盘快捷键
data/*.js      各角色数据（一角色一文件，顺序即展示顺序）
```

## 加载顺序

经典 `<script defer>`：并行下载、按文档顺序执行，保证 `file://` 直接打开也能用。

```
utils.js → data/*.js → render.js → app.js
```

## 数据格式

每个 `data/<角色>.js` 向全局 `KR.data` 追加一个角色对象：

```js
KR.data.push({
  id: "youxi",                    // 唯一 id，同时决定头像/立绘路径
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

`level` 取值：`pink` / `green` / `blue` / `yellow` / `-`（未知，显示 `?`）/ `""`（空），
数组可写多个表示同时提升多种心情。心情数量上限 7。

## 新增角色

1. 新建 `data/<新角色>.js`，按上面格式 `KR.data.push({...})`；
2. 在 `index.html` 中按展示顺序插入一行 `<script defer src="data/<新角色>.js"></script>`；
3. 头像放 `static/list/<id>.png`，立绘放 `static/dialog/<id>.png`（建议同时提供 `.webp`）。

## 快捷键

- `/` 或 `Ctrl/Cmd + K`：聚焦搜索框
- `Esc`：返回场景 / 清空搜索
- URL 哈希深链接：`#游希id/场景id`，如 `#youxi/amusement-park`
