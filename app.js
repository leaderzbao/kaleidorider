const roles = [youxiRole, misitiRole, pulomiRole, aidongdongRole, nanaRole,yajiziRole];

const state = {
  roleId: roles[0].id,
  sceneId: null,
  searchQuery: "",
  dialogQuery: "",
};

const levelMap = {
  "-": { label: "?", name: "unknown" },
  pink: { label: "♥", name: "pink" },
  green: { label: "♥", name: "green" },
  blue: { label: "♥", name: "blue" },
  yellow: { label: "♥", name: "yellow" },
};

const roleList = document.querySelector("#roleList");
const roleSearch = document.querySelector("#roleSearch");
const roleCount = document.querySelector("#roleCount");
const sceneList = document.querySelector("#sceneList");
const dialogList = document.querySelector("#dialogList");
const dialogSearch = document.querySelector("#dialogSearch");
const sceneView = document.querySelector("#sceneView");
const dialogView = document.querySelector("#dialogView");
const selectedRoleName = document.querySelector("#selectedRoleName");
const dialogRoleName = document.querySelector("#dialogRoleName");
const dialogSceneName = document.querySelector("#dialogSceneName");
const backToScenes = document.querySelector("#backToScenes");
const asideIllustration = document.querySelector("#asideIllustration");
const moodRatings = document.querySelector("#moodRatings");

function getSelectedRole() {
  return roles.find((role) => role.id === state.roleId) || roles[0];
}

function getSelectedScene() {
  return getSelectedRole().scenes.find((scene) => scene.id === state.sceneId);
}

function getLevelInfo(level) {
  return levelMap[level] || null;
}

function renderRoles() {
  roleList.innerHTML = "";
  const query = state.searchQuery.trim().toLowerCase();
  const filteredRoles = roles.filter((role) => role.name.toLowerCase().includes(query));

  roleCount.textContent = `${filteredRoles.length}/${roles.length}`;

  if (!filteredRoles.length) {
    roleList.innerHTML = `<div class="empty-state compact">没有找到角色</div>`;
    return;
  }

  filteredRoles.forEach((role) => {
    const button = document.createElement("button");
    button.className = `role-button${role.id === state.roleId ? " is-active" : ""}`;
    button.type = "button";
    button.addEventListener("click", () => {
      state.roleId = role.id;
      state.sceneId = null;
      render();
    });

    const avatar = document.createElement("span");
    avatar.className = "avatar";

    if (role.avatar) {
      const image = document.createElement("img");
      image.src = role.avatar;
      image.alt = `${role.name}头像`;
      avatar.append(image);
    }

    const copy = document.createElement("span");
    copy.innerHTML = `<span class="role-name">${role.name}</span><span class="role-meta">${role.scenes.length} 个场景</span>`;
    button.append(avatar, copy);
    roleList.append(button);
  });
}

function renderScenes() {
  const role = getSelectedRole();
  selectedRoleName.textContent = role.name;
  sceneList.innerHTML = "";

  role.scenes.forEach((scene) => {
    const button = document.createElement("button");
    button.className = `scene-button${scene.id === state.sceneId ? " is-active" : ""}`;
    button.type = "button";
    button.addEventListener("click", () => {
      state.sceneId = scene.id;
      render();
    });

    const count = scene.dialogs.length;
    button.innerHTML = `
      <span class="scene-name">${scene.name}</span>
      <span class="scene-meta">${count ? `${count} 组对话` : "待补充"}</span>
    `;
    sceneList.append(button);
  });
}

function renderDialogs() {
  const role = getSelectedRole();
  const scene = getSelectedScene();

  if (!scene) {
    return;
  }

  dialogRoleName.textContent = role.name;
  dialogSceneName.textContent = scene.name;
  dialogList.innerHTML = "";

  // 更新立绘
  if (role.illustration) {
    asideIllustration.src = role.illustration;
    asideIllustration.alt = `${role.name}立绘`;
  } else if (role.avatar) {
    asideIllustration.src = role.avatar;
    asideIllustration.alt = `${role.name}头像`;
  } else {
    asideIllustration.src = "";
  }

  // 更新心情评分
  moodRatings.innerHTML = "";
  if (role.moodRatings && role.moodRatings.length) {
    const MAX_HEARTS = 7;
    role.moodRatings.forEach((row) => {
      const filled = Math.min(row.count, MAX_HEARTS);
      const empty = MAX_HEARTS - filled;
      const color = row.color || "pink";
      const heartsHTML =
        "\u2665".repeat(filled).split("").map(() => `<span class="mood-heart-${color}">♥</span>`).join("") +
        "\u2661".repeat(empty).split("").map(() => `<span class="mood-heart-empty">♡</span>`).join("");
      moodRatings.insertAdjacentHTML("beforeend",
        `<div class="mood-row">
          <span class="mood-name">${row.name}</span>
          <span class="mood-hearts">${heartsHTML}</span>
        </div>`
      );
    });
  }

  if (!scene.dialogs.length) {
    dialogList.innerHTML = `<div class="empty-state">${scene.name} 的对话暂未添加。</div>`;
    return;
  }

  const query = state.dialogQuery.trim().toLowerCase();
  const filteredDialogs = scene.dialogs
    .map((dialog, index) => ({ dialog, index }))
    .filter(({ dialog, index }) => {
      const dialogIndex = `对话 ${index + 1}`;
      return (
        !query ||
        dialogIndex.toLowerCase().includes(query) ||
        dialog.some((item) => item.text.toLowerCase().includes(query))
      );
    });

  if (!filteredDialogs.length) {
    dialogList.innerHTML = `<div class="empty-state">没有找到匹配的对话。</div>`;
    return;
  }

  filteredDialogs.forEach(({ dialog, index }) => {
    const block = document.createElement("article");
    block.className = "dialog-block";
    block.innerHTML = `
      <div class="dialog-badge">对话 ${String(index + 1).padStart(2, "0")}</div>
      <div class="option-list">
        ${dialog
          .map((item) => {
            const levels = Array.isArray(item.level) ? item.level : [item.level];
            const levelIcons = levels
              .map((lv) => {
                const info = getLevelInfo(lv);
                const cls = info ? `option-level is-${info.name}` : "option-level";
                return `<span class="${cls}">${info ? info.label : ""}</span>`;
              })
              .join("");
            return `
              <div class="dialog-option">
                <span class="option-level-group">${levelIcons}</span>
                <span class="option-text">${item.text}</span>
                <span class="option-hearts" aria-hidden="true">♡♡♡</span>
              </div>
            `;
          })
          .join("")}
      </div>
    `;
    dialogList.append(block);
  });
}

function render() {
  renderRoles();
  renderScenes();

  const hasScene = Boolean(state.sceneId);
  sceneView.classList.toggle("is-hidden", hasScene);
  dialogView.classList.toggle("is-hidden", !hasScene);
  dialogView.style.display = hasScene ? "flex" : "";

  if (hasScene) {
    renderDialogs();
  }
}

roleSearch.addEventListener("input", (event) => {
  state.searchQuery = event.target.value;
  renderRoles();
});

dialogSearch.addEventListener("input", (event) => {
  state.dialogQuery = event.target.value;
  renderDialogs();
});

backToScenes.addEventListener("click", () => {
  state.sceneId = null;
  state.dialogQuery = "";
  dialogSearch.value = "";
  render();
});

render();
