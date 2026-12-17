/* ============================================================
 * app.js — 应用层：状态、路由、事件、启动（最后加载）
 *
 * 职责：持有 UI 状态；负责 DOM 引用、视图切换、事件委托、
 *       哈希路由与键盘快捷键；只做 DOM 写入，不拼 HTML 字符串。
 * ============================================================ */
(function () {
  "use strict";
  const R = KR.render, U = KR.utils;
  const MODEL = R.MODEL;
  const roleById = new Map(MODEL.map((r) => [r.id, r]));
  const DEFAULT = MODEL[0];
  const esc = U.esc;

  const state = { roleId: DEFAULT.id, sceneId: null, roleQuery: "", dialogQuery: "" };

  const $ = (id) => document.getElementById(id);
  const el = {
    roleList: $("roleList"), roleSearch: $("roleSearch"), roleCount: $("roleCount"),
    sceneList: $("sceneList"), sceneView: $("sceneView"), selectedRoleName: $("selectedRoleName"),
    dialogView: $("dialogView"), dialogList: $("dialogList"), dialogSearch: $("dialogSearch"),
    dialogRoleName: $("dialogRoleName"), dialogSceneName: $("dialogSceneName"),
    backToScenes: $("backToScenes"), asideIllustration: $("asideIllustration"), moodRatings: $("moodRatings"),
  };

  const currentRole = () => roleById.get(state.roleId) || DEFAULT;
  const currentScene = () => currentRole().scenes.find((s) => s.id === state.sceneId);

  /* ---------- 视图渲染（只写 DOM） ---------- */
  function renderRoles() {
    const q = state.roleQuery.trim().toLowerCase();
    const list = q ? MODEL.filter((r) => r.name.toLowerCase().includes(q)) : MODEL;
    el.roleCount.textContent = `${list.length}/${MODEL.length}`;
    el.roleList.innerHTML = list.length
      ? list.map((r) => R.roleButton(r, r.id === state.roleId)).join("")
      : '<div class="empty-state compact">没有找到角色</div>';
  }

  function renderScenes() {
    const role = currentRole();
    el.selectedRoleName.textContent = role.name;
    document.title = `${role.name} · 追逐卡蕾多`;
    el.sceneList.innerHTML = role.scenes.map((s) => R.sceneButton(s, s.id === state.sceneId)).join("");
  }

  // 立绘与心情只在角色变化时更新
  let asideRoleId = null;
  function renderAside(role) {
    if (asideRoleId === role.id) return;
    asideRoleId = role.id;
    const img = el.asideIllustration;
    const src = role.illustration || role.avatar;
    if (src) {
      if (U.webp) img.dataset.png = src; else img.removeAttribute("data-png");
      img.src = U.asset(src);
      img.alt = `${role.name}${role.illustration ? "立绘" : "头像"}`;
    } else {
      img.removeAttribute("src"); img.removeAttribute("data-png"); img.alt = "";
    }
    el.moodRatings.innerHTML = role._mood;
  }

  function renderDialogs() {
    const role = currentRole();
    const scene = currentScene();
    if (!scene) return;
    el.dialogRoleName.textContent = role.name;
    el.dialogSceneName.textContent = scene.name;
    renderAside(role);

    if (!scene.dialogs.length) {
      el.dialogList.innerHTML = `<div class="empty-state">${esc(scene.name)} 的对话暂未添加。</div>`;
      return;
    }

    const q = state.dialogQuery.trim().toLowerCase();
    if (!q) {
      el.dialogList.innerHTML = scene._blocks.map((b) => b.html).join("");
      return;
    }

    // 搜索路径：只重建命中块并高亮关键词
    const hits = [];
    for (const b of scene._blocks) {
      if (!b.search.includes(q)) continue;
      const opts = b.dialog.map((it) => R.optionHTML(it, U.highlight(it.text, q))).join("");
      hits.push(`<article class="dialog-block"><div class="dialog-badge">${b.badge}</div><div class="option-list">${opts}</div></article>`);
    }
    el.dialogList.innerHTML = hits.length ? hits.join("") : '<div class="empty-state">没有找到匹配的对话。</div>';
  }

  /* ---------- 视图切换 ---------- */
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

  /* ---------- 行为 ---------- */
  function clearDialogSearch() { state.dialogQuery = ""; el.dialogSearch.value = ""; }

  function selectRole(id) {
    if (id === state.roleId || !roleById.has(id)) return;
    state.roleId = id; state.sceneId = null; clearDialogSearch();
    renderRoles(); renderScenes(); showSceneView(); writeHash();
  }

  function selectScene(id) {
    const scene = currentRole().scenes.find((s) => s.id === id);
    if (!scene) return;
    state.sceneId = id; clearDialogSearch();
    renderScenes(); showDialogView(); renderDialogs(); writeHash();
  }

  function goBack() {
    state.sceneId = null; clearDialogSearch();
    renderScenes(); showSceneView(); writeHash();
  }

  /* ---------- 哈希路由（深链接 / 刷新还原） ---------- */
  function writeHash() {
    const h = state.sceneId ? `${state.roleId}/${state.sceneId}` : state.roleId;
    const target = "#" + h;
    if (location.hash !== target) history.replaceState(null, "", target);
  }
  function applyRoute() {
    const h = location.hash.replace(/^#\/?/, "");
    if (!h) return;
    const [rid, sid] = h.split("/");
    if (rid && roleById.has(rid)) {
      state.roleId = rid;
      const scene = roleById.get(rid).scenes.find((s) => s.id === sid);
      state.sceneId = scene ? scene.id : null;
    }
  }

  /* ---------- 事件（委托 + 键盘） ---------- */
  el.roleList.addEventListener("click", (e) => {
    const b = e.target.closest("[data-role]");
    if (b) selectRole(b.dataset.role);
  });
  el.sceneList.addEventListener("click", (e) => {
    const b = e.target.closest("[data-scene]");
    if (b) selectScene(b.dataset.scene);
  });
  el.roleSearch.addEventListener("input", U.onFrame((v) => { state.roleQuery = v; renderRoles(); }));
  el.dialogSearch.addEventListener("input", U.onFrame((v) => { state.dialogQuery = v; renderDialogs(); }));
  el.backToScenes.addEventListener("click", goBack);
  window.addEventListener("hashchange", () => {
    applyRoute();
    renderRoles(); renderScenes();
    if (state.sceneId) { showDialogView(); renderDialogs(); } else { showSceneView(); }
  });

  const isTyping = (t) => t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable);
  document.addEventListener("keydown", (e) => {
    if (e.key === "/" && !isTyping(e.target)) {
      e.preventDefault();
      (state.sceneId ? el.dialogSearch : el.roleSearch).focus();
    } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      (state.sceneId ? el.dialogSearch : el.roleSearch).focus();
    } else if (e.key === "Escape") {
      if (state.sceneId) goBack();
      else if (state.dialogQuery) { clearDialogSearch(); renderDialogs(); }
      else if (state.roleQuery) { state.roleQuery = ""; el.roleSearch.value = ""; renderRoles(); }
    }
  });

  /* ---------- 启动 ---------- */
  applyRoute();
  renderRoles();
  renderScenes();
  if (state.sceneId) { showDialogView(); renderDialogs(); } else { showSceneView(); }
})();
