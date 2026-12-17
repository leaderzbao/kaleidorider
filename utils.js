/* ============================================================
 * utils.js — KR 命名空间与通用工具（最先加载）
 *
 * 职责：提供全局命名空间 KR 与无副作用的纯工具函数；
 *       同时注册 webp→png 图片回退监听。
 * ============================================================ */
window.KR = window.KR || {};
KR.data = KR.data || [];

KR.utils = (function () {
  "use strict";

  const ESC = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ESC[c]);

  // 一次性探测 WebP；图片优先加载 .webp，缺失时回退 .png
  const webp = (() => {
    try {
      const c = document.createElement("canvas");
      return !!c.toDataURL && c.toDataURL("image/webp").startsWith("data:image/webp");
    } catch (e) { return false; }
  })();

  const asset = (p) => (webp ? p.replace(/\.png$/i, ".webp") : p);
  const imgAttrs = (src, alt, w, h) =>
    `src="${asset(src)}"${webp ? ` data-png="${esc(src)}"` : ""} alt="${esc(alt)}" width="${w}" height="${h}" loading="lazy" decoding="async"`;

  // .webp 加载失败 → 回退 .png（捕获阶段，仅触发一次）
  document.addEventListener("error", (e) => {
    const img = e.target;
    if (!img || img.tagName !== "IMG") return;
    const png = img.dataset.png;
    if (png) { img.removeAttribute("data-png"); img.src = png; }
  }, true);

  // 搜索高亮：基于 indexOf，天然支持特殊字符，无需正则
  function highlight(text, q) {
    if (!q) return esc(text);
    const tl = text.toLowerCase(), ql = q.toLowerCase();
    let out = "", i = 0;
    while (i < text.length) {
      const idx = tl.indexOf(ql, i);
      if (idx === -1) { out += esc(text.slice(i)); break; }
      out += esc(text.slice(i, idx)) + "<mark>" + esc(text.slice(idx, idx + q.length)) + "</mark>";
      i = idx + q.length;
    }
    return out;
  }

  // rAF 合并同一帧内的多次输入，避免逐字符重排
  function onFrame(fn) {
    let pending = false, last;
    return function (...a) {
      last = a;
      if (pending) return;
      pending = true;
      requestAnimationFrame(() => { pending = false; fn.apply(null, last); });
    };
  }

  return { esc, webp, asset, imgAttrs, highlight, onFrame };
})();
