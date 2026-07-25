const roles = [
  {
    id: "youxi",
    name: "游希",
    avatar: "./static/游希.png",
    scenes: [
      {
        id: "amusement-park",
        name: "游乐园",
        dialogs: [
          [
            { text: "换购幽幽梦兰票", level: "-" },
            { text: "购买炫彩钻石票", level: "pink" },
            { text: "购买幻梦奇遇票", level: "" },
          ],
          [
            { text: "投喂给她", level: "green" },
            { text: "等待她的投喂", level: "-" },
            { text: "用苹果糖碰杯", level: "yellow" },
          ],
          [
            { text: "-", level: "-" },
            { text: "不用很急，我会等你", level: "" },
            { text: "担心她的安全", level: "" },
          ],
          [
            { text: "是一种试炼", level: "-" },
            { text: "是一种营销", level: "-" },
            { text: "实践出真知", level: "-" },
          ],
          [
            { text: "采用凸显氛围感的远景", level: "pink" },
            { text: "采用专注人物的特写", level: "blue" },
            { text: "抓住灵光一闪的巧思", level: "green" },
          ],
          [
            { text: "啊----", level: "pink" },
            { text: "-", level: "-" },
            { text: "采用肢体语言", level: "blue" },
          ],
          [
            { text: "最前排", level: "pink" },
            { text: "中间排", level: "green" },
            { text: "最后排", level: "-" },
          ],
          [
            { text: "去国巫女", level: "pink" },
            { text: "月海骑士", level: "-" },
            { text: "我并不擅长跳舞", level: "-" },
          ],
          [
            { text: "点点自己的嘴角", level: "-" },
            { text: "帮她擦去", level: "blue" },
            { text: "拍照留念", level: "yellow" },
          ],
          [
            { text: "樱花水音铃", level: "yellow" },
            { text: "梅花御守", level: "green" },
            { text: "铃兰御守", level: "blue" },
          ],
          [
            { text: "要不要看姐姐的魔术", level: "" },
            { text: "要不要吃冰淇淋", level: "pink" },
            { text: "-", level: "-" },
          ],
          [
            { text: "掠过天空的鸽群", level: "" },
            { text: "高速运行的过山车", level: "-" },
            { text: "左右摇晃的充气人偶", level: "" },
          ],
          [
            { text: "在入口等她", level: "-" },
            { text: "进迷宫找她", level: "blue" },
            { text: "寻找制高点", level: "yellow" },
          ],
          [
            { text: "带回家", level: "yellow" },
            { text: "邮寄更有仪式感", level: "blue" },
            { text: "永久存放更浪漫", level: "" },
          ],
          [
            { text: "-", level: "-" },
            { text: "关于摩天轮......", level: "yellow" },
            { text: "说到鬼屋......", level: "-" },
          ],
          [
            { text: "带后座的自行车", level: "blue" },
            { text: "双人自行车", level: "pink" },
            { text: "单人自行车", level: "-" },
          ],
        ],
      },
      {
        id: "commercial-plaza",
        name: "商业广场",
        dialogs: [],
      },
    ],
  },
  {
    id: "misiti",
    name: "米斯提",
    avatar: "",
    scenes: [
      {
        id: "retro-street",
        name: "复古街",
        dialogs: [
          [
            { text: "高喊乐队的名字", level: "yellow" },
            { text: "用掌声鼓励他们", level: "pink" },
          ],
          [
            { text: "在照片的对比中感受时间", level: "pink" },
            { text: "十年之后,我会在你身边", level: "blue" },
            { text: "先拍一张再说", level: "yellow" },
          ],
          [
            { text: "替她整理碎发", level: "-" },
            { text: "为她披上外套", level: "-" },
            { text: "站在上风向", level: "blue" },
          ],
          [
            { text: "我们再看看", level: "green" },
            { text: "全都要了", level: "yellow" },
            { text: "选中其中的一款", level: "pink" },
          ],
          [
            { text: "完全即兴", level: "-" },
            { text: "Numb", level: "blue" },
            { text: "延续刚才的段落", level: "-" },
          ],
          [
            { text: "你觉得他们会重逢吗", level: "yellow" },
            { text: "结局停在这里也不错", level: "-" },
            { text: "下次再来看下半部吧", level: "-" },
          ],
          [
            { text: "把刚才她看的胸针买下", level: "green" },
            { text: "为她戴上发卡", level: "-" },
            { text: "随她一起离开", level: "-" },
          ],
          [
            { text: "没想到你这么爱书", level: "yellow" },
            { text: "有乐谱之类的书吗", level: "-" },
            { text: "工程师前辈留了很多书吧", level: "-" },
          ],
          [
            { text: "敬好天气", level: "green" },
            { text: "敬今天的你", level: "-" },
            { text: "不说话，直接喝", level: "-" },
          ],
          [
            { text: "没发生什么事吧", level: "blue" },
            { text: "断裂也是一种风格", level: "blue" },
            { text: "写自己和他的名字", level: "blue" },
            { text: "想办法塞给摊主", level: "blue" },
            { text: "创意至上,味道第二", level: "blue" },
            { text: "伤感的旋律", level: "blue" },
            { text: "我负责摄影", level: "blue" },
            { text: "在照片的对比中感受时间", level: "pink" },
            { text: "明亮的旋律", level: "pink" },
          ],
        ],
      },
    ],
  },
];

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
            const level = getLevelInfo(item.level);
            const levelClass = level ? `option-level is-${level.name}` : "option-level";
            return `
              <div class="dialog-option">
                <span class="${levelClass}">${level ? level.label : ""}</span>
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
