/* ============================================================
 * render.js — 渲染层：数据规范化 + 预计算 + 纯 HTML 构建器
 *
 * 职责：把 KR.data 规范化为 MODEL，并在启动时预计算所有
 *       头像/心情/对话块 HTML；对外只暴露纯字符串构建函数，
 *       不做任何 DOM 写入（DOM 写入由 app.js 负责）。
 * ============================================================ */
KR.render = (function () {
  "use strict";
  const U = KR.utils, esc = U.esc;

  const LEVEL = {
    pink:   { label: "♥", cls: "is-pink" },
    green:  { label: "♥", cls: "is-green" },
    blue:   { label: "♥", cls: "is-blue" },
    yellow: { label: "♥", cls: "is-yellow" },
    "-":    { label: "?", cls: "is-unknown" },
  };
  const COLOR = { pink: "pink", green: "green", blue: "blue", yellow: "yellow" };
  const MAX_HEARTS = 7;
  const HEART = {
    pink:   '<span class="mood-heart-pink">♥</span>',
    green:  '<span class="mood-heart-green">♥</span>',
    blue:   '<span class="mood-heart-blue">♥</span>',
    yellow: '<span class="mood-heart-yellow">♥</span>',
    empty:  '<span class="mood-heart-empty">♡</span>',
  };

  function levelIcon(lv) {
    const info = LEVEL[lv];
    return info
      ? `<span class="option-level ${info.cls}">${info.label}</span>`
      : '<span class="option-level"></span>';
  }

  function optionHTML(item, textHTML) {
    const levels = Array.isArray(item.level) ? item.level : [item.level];
    const icons = levels.map(levelIcon).join("");
    // 取首个有效心情，为选项光条着色（多心情取主色）
    const first = levels.find((l) => l && l !== "-" && l !== "") || "";
    const lvCls = first ? ` is-lv-${first}` : "";
    return `<div class="dialog-option${lvCls}"><span class="option-level-group">${icons}</span><span class="option-text">${textHTML || esc(item.text)}</span><span class="option-hearts" aria-hidden="true">♡♡♡</span></div>`;
  }

  function dialogBlock(dialog, i) {
    const badge = `对话 ${String(i + 1).padStart(2, "0")}`;
    const opts = dialog.map((it) => optionHTML(it)).join("");
    return {
      badge,
      dialog,
      search: `${badge} ${dialog.map((o) => o.text).join(" ")}`.toLowerCase(),
      html: `<article class="dialog-block"><div class="dialog-badge">${badge}</div><div class="option-list">${opts}</div></article>`,
    };
  }

  function moodHTML(role) {
    return (role.moodRatings || []).map((row) => {
      const filled = Math.max(0, Math.min(row.count || 0, MAX_HEARTS));
      const color = COLOR[row.color] || "pink";
      const hearts = HEART[color].repeat(filled) + HEART.empty.repeat(MAX_HEARTS - filled);
      return `<div class="mood-row"><span class="mood-name">${esc(row.name)}</span><span class="mood-hearts">${hearts}</span></div>`;
    }).join("");
  }

  function avatarHTML(role) {
    return role.avatar
      ? `<span class="avatar"><img ${U.imgAttrs(role.avatar, role.name + "头像", 54, 54)}></span>`
      : '<span class="avatar"></span>';
  }

  function roleButton(role, active) {
    return `<button class="role-button${active ? " is-active" : ""}" type="button" data-role="${esc(role.id)}">` +
      avatarHTML(role) +
      `<span><span class="role-name">${esc(role.name)}</span><span class="role-meta">${role.scenes.length} 个场景</span></span></button>`;
  }

  function sceneButton(scene, active) {
    const n = scene.dialogs.length;
    return `<button class="scene-button${active ? " is-active" : ""}" type="button" data-scene="${esc(scene.id)}">` +
      `<span class="scene-name">${esc(scene.name)}</span>` +
      `<span class="scene-meta">${n ? `${n} 组对话` : "待补充"}</span></button>`;
  }

  /* ---------- 规范化 + 预计算（启动时一次性完成） ---------- */
  const MODEL = KR.data.map((r) => {
    const role = {
      id: r.id,
      name: r.name,
      avatar: r.avatar,
      illustration: r.illustration,
      moodRatings: r.moodRatings || [],
      scenes: (r.scenes || []).map((s) => ({
        id: s.id,
        name: s.name,
        dialogs: (s.dialogs || []).map((d) =>
          d.map((it) => ({ text: it.text, level: Array.isArray(it.level) ? it.level : [it.level] }))
        ),
      })),
    };
    role._avatar = avatarHTML(role);
    role._mood = moodHTML(role);
    for (const scene of role.scenes) scene._blocks = scene.dialogs.map((d, i) => dialogBlock(d, i));
    return role;
  });

  return { MODEL, LEVEL, COLOR, MAX_HEARTS, levelIcon, optionHTML, dialogBlock, moodHTML, avatarHTML, roleButton, sceneButton };
})();
