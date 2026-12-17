/*
 * 追逐卡蕾多 - 静态渲染引擎
 *
 * 性能设计（相对旧版的关键改动）：
 *  1. 事件委托：列表容器只绑定一次 click，不再为每个按钮新建闭包监听器
 *  2. 分层增量渲染：搜索/切角色/切场景各司其职，杜绝 render() 全量重建
 *  3. 一次性 innerHTML：整块生成后再插入，避免逐节点 createElement + append
 *  4. rAF 合并连续输入：高频 input 每帧最多渲染一次
 *  5. 惰性缓存：对话 HTML 与搜索文本只解析一次（WeakMap）
 *  6. 图片 WebP 自动切换 + 失败回退 PNG；img 标注宽高避免 CLS
 *  7. 文本转义，避免数据中的特殊字符破坏 DOM 结构
 */
(function () {
  "use strict";

  /* ---------- 数据：由 data/*.js 提供的全局角色对象 ---------- */
  const roles = [youxiRole, misitiRole, pulomiRole, aidongdongRole, nanaRole, yajiziRole].filter(Boolean);
  const roleById = new Map(roles.map((role) => [role.id, role]));

  const state = {
    roleId: roles[0].id,
    sceneId: null,
    searchQuery: "",
    dialogQuery: "",
  };

  const LEVELS = {
    "-": { label: "?", cls: "is-unknown" },
    pink: { label: "♥", cls: "is-pink" },
    green: { label: "♥", cls: "is-green" },
    blue: { label: "♥", cls: "is-blue" },
    yellow: { label: "♥", cls: "is-yellow" },
  };

  const MAX_HEARTS = 7;
  const HEARTS = {
    pink: '<span class="mood-heart-pink">♥</span>',
    green: '<span class="mood-heart-green">♥</span>',
    blue: '<span class="mood-heart-blue">♥</span>',
    yellow: '<span class="mood-heart-yellow">♥</span>',
    empty: '<span class="mood-heart-empty">♡</span>',
  };

  /* ---------- DOM 引用一次性缓存 ---------- */
  const $ = (id) => document.getElementById(id);
  const el = {
    roleList: $("roleList"),
    roleSearch: $("roleSearch"),
    roleCount: $("roleCount"),
    sceneList: $("sceneList"),
    sceneView: $("sceneView"),
    selectedRoleName: $("selectedRoleName"),
    dialogView: $("dialogView"),
    dialogList: $("dialogList"),
    dialogSearch: $("dialogSearch"),
    dialogRoleName: $("dialogRoleName"),
    dialogSceneName: $("dialogSceneName"),
    backToScenes: $("backToScenes"),
    asideIllustration: $("asideIllustration"),
    moodRatings: $("moodRatings"),
  };

  /* ---------- 工具函数 ---------- */
  const ESCAPES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  const esc = (value) => String(value).replace(/[&<>"']/g, (ch) => ESCAPES[ch]);

  // 一次性探测 WebP，之后所有图片自动用优化版；若优化文件缺失则回退 PNG
  const supportsWebP = (() => {
    try {
      const canvas = document.createElement("canvas");
      return !!canvas.toDataURL && canvas.toDataURL("image/webp").startsWith("data:image/webp");
    } catch (_) {
      return false;
    }
  })();
  const asset = (path) => (supportsWebP ? path.replace(/\.png$/i, ".webp") : path);

  function imageAttrs(src, alt, width, height) {
    const fallback = supportsWebP ? ` data-png="${esc(src)}"` : "";
    return `src="${asset(src)}"${fallback} alt="${esc(alt)}" width="${width}" height="${height}" loading="lazy" decoding="async"`;
  }

  document.addEventListener(
    "error",
    (event) => {
      const img = event.target;
      if (!img || img.tagName !== "IMG" || !img.dataset.png) return;
      const png = img.dataset.png;
      img.removeAttribute("data-png");
      img.src = png;
    },
    true
  );

  // 用 rAF 合并同一帧内的多次输入，避免逐字符重排
  function onFrame(fn) {
    let scheduled = false;
    let latest;
    return function (...args) {
      latest = args;
      if (scheduled) return;
      scheduled = true;
      requestAnimationFrame(() => {
        scheduled = false;
        fn.apply(null, latest);
      });
    };
  }

  // 对话 HTML 惰性解析一次并缓存；搜索文本也预计算，避免每次输入重复遍历
  const dialogCache = new WeakMap();
  function getDialogMeta(dialog, index) {
    const cached = dialogCache.get(dialog);
    if (cached) return cached;

    const badge = `对话 ${String(index + 1).padStart(2, "0")}`;
    const optionHTML = dialog
      .map((item) => {
        const levels = Array.isArray(item.level) ? item.level : [item.level];
        const icons = levels
          .map((lv) => {
            const info = LEVELS[lv];
            return info
              ? `<span class="option-level ${info.cls}">${info.label}</span>`
              : '<span class="option-level"></span>';
          })
          .join("");
        return (
          '<div class="dialog-option">' +
          `<span class="option-level-group">${icons}</span>` +
          `<span class="option-text">${esc(item.text)}</span>` +
          '<span class="option-hearts" aria-hidden="true">♡♡♡</span>' +
          "</div>"
        );
      })
      .join("");

    const meta = {
      badge,
      searchText: `对话 ${index + 1} ${dialog.map((item) => item.text).join(" ")}`.toLowerCase(),
      html: `<article class="dialog-block"><div class="dialog-badge">${badge}</div><div class="option-list">${optionHTML}</div></article>`,
    };
    dialogCache.set(dialog, meta);
    return meta;
  }

  /* ---------- 数据访问 ---------- */
  const getRole = () => roleById.get(state.roleId) || roles[0];
  const getScene = () => getRole().scenes.find((scene) => scene.id === state.sceneId);

  /* ---------- 分层渲染：每个函数只负责一块，互不牵连 ---------- */
  function renderRoles() {
    const query = state.searchQuery.trim().toLowerCase();
    const list = query ? roles.filter((role) => role.name.toLowerCase().includes(query)) : roles;
    el.roleCount.textContent = `${list.length}/${roles.length}`;

    if (!list.length) {
      el.roleList.innerHTML = '<div class="empty-state compact">没有找到角色</div>';
      return;
    }

    el.roleList.innerHTML = list
      .map((role) => {
        const avatar = role.avatar
          ? `<span class="avatar"><img ${imageAttrs(role.avatar, `${role.name}头像`, 54, 54)}></span>`
          : '<span class="avatar"></span>';
        const active = role.id === state.roleId ? " is-active" : "";
        return (
          `<button class="role-button${active}" type="button" data-role="${esc(role.id)}">` +
          avatar +
          `<span><span class="role-name">${esc(role.name)}</span>` +
          `<span class="role-meta">${role.scenes.length} 个场景</span></span></button>`
        );
      })
      .join("");
  }

  function renderScenes() {
    const role = getRole();
    el.selectedRoleName.textContent = role.name;
    el.sceneList.innerHTML = role.scenes
      .map((scene) => {
        const active = scene.id === state.sceneId ? " is-active" : "";
        const count = scene.dialogs.length;
        return (
          `<button class="scene-button${active}" type="button" data-scene="${esc(scene.id)}">` +
          `<span class="scene-name">${esc(scene.name)}</span>` +
          `<span class="scene-meta">${count ? `${count} 组对话` : "待补充"}</span></button>`
        );
      })
      .join("");
  }

  // 立绘与心情只在角色真正变化时更新，搜索对话时完全跳过
  let asideRoleId = null;
  function renderAside(role) {
    if (asideRoleId === role.id) return;
    asideRoleId = role.id;

    const src = role.illustration || role.avatar;
    if (src) {
      if (supportsWebP) el.asideIllustration.dataset.png = src;
      else el.asideIllustration.removeAttribute("data-png");
      el.asideIllustration.src = asset(src);
      el.asideIllustration.alt = `${role.name}${role.illustration ? "立绘" : "头像"}`;
    } else {
      el.asideIllustration.removeAttribute("src");
      el.asideIllustration.removeAttribute("data-png");
      el.asideIllustration.alt = "";
    }

    el.moodRatings.innerHTML = (role.moodRatings || [])
      .map((row) => {
        const filled = Math.max(0, Math.min(row.count || 0, MAX_HEARTS));
        const color = HEARTS[row.color] ? row.color : "pink";
        const hearts = HEARTS[color].repeat(filled) + HEARTS.empty.repeat(MAX_HEARTS - filled);
        return `<div class="mood-row"><span class="mood-name">${esc(row.name)}</span><span class="mood-hearts">${hearts}</span></div>`;
      })
      .join("");
  }

  function renderDialogs() {
    const role = getRole();
    const scene = getScene();
    if (!scene) return;

    el.dialogRoleName.textContent = role.name;
    el.dialogSceneName.textContent = scene.name;
    renderAside(role);

    if (!scene.dialogs.length) {
      el.dialogList.innerHTML = `<div class="empty-state">${esc(scene.name)} 的对话暂未添加。</div>`;
      return;
    }

    const query = state.dialogQuery.trim().toLowerCase();
    const matched = [];
    for (let i = 0; i < scene.dialogs.length; i++) {
      const meta = getDialogMeta(scene.dialogs[i], i);
      if (!query || meta.searchText.includes(query)) matched.push(meta.html);
    }
    el.dialogList.innerHTML = matched.length
      ? matched.join("")
      : '<div class="empty-state">没有找到匹配的对话。</div>';
  }

  function showSceneView() {
    el.sceneView.classList.remove("is-hidden");
    el.dialogView.classList.add("is-hidden");
    el.dialogView.style.display = "";
  }

  function showDialogView() {
    el.sceneView.classList.add("is-hidden");
    el.dialogView.classList.remove("is-hidden");
    el.dialogView.style.display = "flex";
  }

  // 只切换 active 类，不重建按钮
  function syncActive() {
    el.roleList.querySelectorAll(".role-button").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.role === state.roleId);
    });
    el.sceneList.querySelectorAll(".scene-button").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.scene === state.sceneId);
    });
  }

  function clearDialogSearch() {
    state.dialogQuery = "";
    el.dialogSearch.value = "";
  }

  function selectRole(id) {
    if (id === state.roleId || !roleById.has(id)) return;
    state.roleId = id;
    state.sceneId = null;
    clearDialogSearch();
    syncActive();
    renderScenes();
    showSceneView();
  }

  function selectScene(id) {
    if (!getRole().scenes.some((scene) => scene.id === id)) return;
    state.sceneId = id;
    clearDialogSearch();
    syncActive();
    showDialogView();
    renderDialogs();
  }

  /* ---------- 事件委托：容器上各绑定一次，永久复用 ---------- */
  el.roleList.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-role]");
    if (btn) selectRole(btn.dataset.role);
  });

  el.sceneList.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-scene]");
    if (btn) selectScene(btn.dataset.scene);
  });

  const onRoleInput = onFrame((value) => {
    state.searchQuery = value;
    renderRoles();
  });
  el.roleSearch.addEventListener("input", (event) => onRoleInput(event.target.value));

  const onDialogInput = onFrame((value) => {
    state.dialogQuery = value;
    renderDialogs();
  });
  el.dialogSearch.addEventListener("input", (event) => onDialogInput(event.target.value));

  el.backToScenes.addEventListener("click", () => {
    state.sceneId = null;
    clearDialogSearch();
    syncActive();
    showSceneView();
  });

  /* ---------- 首屏：仅必要的一次性渲染 ---------- */
  renderRoles();
  renderScenes();
  if (state.sceneId) {
    showDialogView();
    renderDialogs();
  } else {
    showSceneView();
  }
})();
