/* 普罗米 */
KR.data.push({
  id: "puluomi",
  name: "普罗米",
  avatar: "./static/list/puluomi.png",
  illustration: "./static/dialog/puluomi.png",
  moodRatings: [
    { name: "欢欣", count: 6, color: "pink" },
    { name: "沉静", count: 2, color: "blue" },
    { name: "热切", count: 4, color: "yellow" },
    { name: "恬适", count: 4, color: "green" },
  ],
  scenes: [
    {
      id: "aquarium",
      name: "水族馆",
      dialogs: [
        [
          { text: "早已抵达", level: ["yellow","pink"] },
          { text: "恰好抵达", level: ["green"] },
          { text: "难道......还没到?", level: ["green","blue"] },
        ],
        [
          { text: "斥责插队现象", level: ["-"] },
          { text: "优先保护好她", level: ["yellow"] },
          { text: "协助维护秩序", level: ["pink"] },
        ],
        [
          { text: "在侧门的咖啡店享受阳光", level: ["-"] },
          { text: "好像不远处就是儿童游乐区......", level: ["pink"] },
          { text: "临时抱佛脚,再补点观光策略", level: ["green"] },
        ],
        [
          { text: "魔鬼鱼遮阳棚", level: ["pink","green"] },
          { text: "珊瑚礁长椅", level: ["-"] },
          { text: "小鲨鱼垃圾桶", level: ["-"] },
        ],
        [
          { text: "买!", level: ["-","-"] },
          { text: "询问普罗米的意见", level: ["pink","yellow"] },
          { text: "为了巴士的收支平衡", level: ["pink","green"] },
        ],
        [
          { text: "她会喜欢吗?", level: ["yellow","green"] },
          { text: "巴士里似乎也能制作", level: ["pink","yellow"] },
          { text: "询问女孩的生活情况", level: ["-","-"] },
        ],
        [
          { text: "站在原地等她", level: ["yellow"] },
          { text: "去服务站广播找人", level: ["pink","yellow"] },
          { text: "前往最近的地标处", level: ["pink"] },
        ],
        [
          { text: "把手伸进去", level: ["yellow","blue"] },
          { text: "求助地看向普罗米", level: ["pink","green"] },
        ],
        [
          { text: "饲养员的潜水装备", level: ["pink","green"] },
          { text: "投喂的食物", level: ["yellow","blue"] },
          { text: "拥挤的鱼群", level: ["pink","yellow"] },
        ],
        [
          { text: "虽然不知道发生了什么，但总之道歉就对了", level: ["green","blue"] },
          { text: "用一点美食治愈心情?", level: ["yellow","pink"] },
          { text: "不想开口的话，用文字交流试试?", level: ["pink","green"] },
        ],
        [
          { text: "关于白鲸的性格", level: ["blue","green"] },
          { text: "关于白鲸的微笑", level: ["pink"] },
          { text: "关于白鲸的歌声", level: ["yellow","green"] },
        ],
        [
          { text: "制作略单调，但成对的珊瑚钥匙扣", level: ["green","pink"] },
          { text: "做工精美，颇有分量的白鲸摆件", level: ["blue"] },
          { text: "决一胜负吧，企鹅盲盒", level: ["yellow"] },
        ],
        [
          { text: "后排划水的斑海豹员工", level: ["green"] },
          { text: "游在最前方的斑海豹员工", level: ["green","blue"] },
          { text: "缸底细砂间的海星.......等一下,她是装饰品吗?", level: ["pink"] },
        ],
        [
          { text: "不如让她自由发挥?", level: ["pink"] },
          { text: "拍下她在热带鱼缸前的照片", level: ["blue","yellow"] },
          { text: "拜托游客拍下两人的合照", level: ["pink"] },
        ],
        [
          { text: "8次", level: ["yellow","green"] },
          { text: "80余次", level: ["pink","blue"] },
          { text: ".......我寻求场外帮助", level: ["yellow","pink"] },
        ],
        [
          { text: "张开双臂", level: ["green"] },
          { text: "向他伸出手", level: ["pink","green"] },
        ],
        [
          { text: "领航员,有贼偷东西", level: ["blue","green"] },
          { text: "领航员,有贼偷小孩", level: ["pink","yellow"] },
          { text: "领航员,有贼偷女人", level: ["pink","green"] },
        ],
        [
          { text: "可不能错过海豚表演", level: ["yellow"] },
          { text: "“海底隧道”项目听起来更吸引人", level: ["green"] },
          { text: "随缘吧!", level: ["pink"] },
        ],
        [
          { text: "和她抢毯子", level: ["blue"] },
          { text: "给她盖被子", level: ["green"] },
          { text: "记录她的睡颜", level: ["yellow"] },
        ],
        [
          { text: "在想章鱼的眼睛?", level: ["green"] },
          { text: "在想RIDER的眼睛?", level: ["blue"] },
          { text: "在想我?", level: ["pink"] },
        ],
      ],
    },
    {
      id: "amusement-park",
      name: "游乐园",
      dialogs: [
        [
          { text: "率先提出给彼此打打气", level: ["pink"] },
          { text: "调侃一下缓和气氛", level: ["green"] },
          { text: "来都来了鼓起勇气往前冲", level: ["-"] },
        ],
        [
          { text: "与普罗米顺势谈论起眼前的过山车", level: ["pink"] },
          { text: "让我看看普罗米是不是在紧张", level: ["blue"] },
          { text: "拉着普罗米一起看娱乐设施上表情丰富的人们", level: ["-"] },
        ],
        [
          { text: "围绕迷宫外围走走", level: ["pink"] },
          { text: "同步定位一起行动", level: ["yellow"] },
          { text: "待普罗米来找自己", level: ["-"] },
        ],
        [
          { text: "全选", level: ["pink"] },
          { text: "双人套餐", level: ["green"] },
          { text: "实惠的单人套餐", level: ["-"] },
        ],
        [
          { text: "主动邀请它们互动", level: ["blue"] },
          { text: "确认普罗米感兴趣的是什么", level: ["pink"] },
          { text: "悄悄离开去买棉花糖", level: ["-"] },
        ],
        [
          { text: "先和蔷薇花墙合张影吧", level: ["green"] },
          { text: "让普罗米坐在肩上观察迷宫全貌", level: ["pink"] },
          { text: "零攻略探索为主", level: ["yellow"] },
        ],
        [
          { text: "与普罗米分享一份单人套餐", level: ["yellow"] },
          { text: "尝试最新上架的情侣套餐", level: ["green"] },
          { text: "按照攻略选择经济实惠的套餐", level: ["pink"] },
        ],
        [
          { text: "乖乖配合洗手", level: ["green"] },
          { text: "与普罗米猜测规则", level: ["yellow"] },
          { text: "劝说周围的游客一起洗手", level: ["pink"] },
        ],
        [
          { text: "按下红色的操控按钮", level: ["yellow"] },
          { text: "与普罗米扮演船长船员", level: ["green"] },
          { text: "用水枪进行装置互动", level: ["pink"] },
        ],
        [
          { text: "主动提出帮忙", level: ["-"] },
          { text: "好奇小样为何如此警觉", level: ["green"] },
          { text: "与普罗米悄悄靠近", level: ["blue"] },
        ],
        [
          { text: "和普罗米坐第一排", level: ["-"] },
          { text: "两人随便坐一排", level: ["-"] },
          { text: "吉祥物在哪我们做哪", level: ["pink"] },
        ],
        [
          { text: "和她买下一份松饼分食", level: ["pink"] },
          { text: "拿起神秘口味的巫女糖画", level: ["yellow"] },
          { text: "试喝巫女神秘特饮", level: ["-"] },
        ],
        [
          { text: "吐槽枭诈商贾的破产囧事", level: ["-"] },
          { text: "为普罗米买下一只氢气球", level: ["yellow"] },
          { text: "和普罗米探索枭诈商贾的牟利之道", level: ["pink"] },
        ],
        [
          { text: "斟酌一下价格", level: ["-"] },
          { text: "体验一下基础占卜", level: ["yellow"] },
          { text: "体验一下全套占卜", level: ["pink"] },
        ],
        [
          { text: "买下一对小鹿毛绒挂件", level: ["yellow"] },
          { text: "将小鹿玩偶放到普罗米头顶", level: ["-"] },
          { text: "和普罗米一起挑选一只小鹿玩偶", level: ["pink"] },
        ],
        [
          { text: "与小幽灵互动", level: ["green"] },
          { text: "观察地面摆饰", level: ["yellow"] },
          { text: "拉起她往出口冲", level: ["pink"] },
        ],
        [
          { text: "和普罗米试玩一下", level: ["-"] },
          { text: "争取获得闪闪亮的金币巧克力和美味柑橘", level: ["pink"] },
          { text: "一定要换到 特使的佩剑", level: ["yellow"] },
        ],
        [
          { text: "建议选择双人车厢", level: ["pink"] },
          { text: "选择并排的两只木马", level: ["yellow"] },
          { text: "让普罗米先选", level: ["green"] },
        ],
        [
          { text: "拿起被紫色绸布盖住的神秘水晶球", level: ["yellow"] },
          { text: "选中巫女同款洗手液", level: ["-"] },
          { text: "坚持原则只逛不买", level: ["pink"] },
        ],
        [
          { text: "和她聊聊今天的想法", level: ["-"] },
          { text: "拉她一起看飞翔的白鸽", level: ["pink"] },
          { text: "和她探讨城堡中的生活", level: ["-"] },
        ],
      ],
    },
    {
      id: "outdoor",
      name: "户外",
      dialogs: [
        [
          { text: "偷偷耍赖", level: ["blue"] },
          { text: "认真应战", level: ["yellow"] },
          { text: "绝对不玩!", level: ["-"] },
        ],
        [
          { text: "就这样看着她", level: ["pink"] },
          { text: "爬树也并非难事", level: ["yellow"] },
          { text: "呼唤普罗米!", level: ["green"] },
        ],
        [
          { text: "我喝,我大口喝", level: ["pink"] },
          { text: "分一半水给她", level: ["blue"] },
          { text: "让她拿备用矿泉水", level: ["-"] },
        ],
        [
          { text: "忍不住了,敲敲她的脑袋", level: ["pink"] },
          { text: "放手去做吧,普罗米!", level: ["yellow"] },
          { text: "我来教教你", level: ["-"] },
        ],
        [
          { text: "是人画的", level: ["-"] },
          { text: "是自然形成的", level: ["-"] },
          { text: "是神秘生物的标记", level: ["yellow"] },
        ],
        [
          { text: "普罗米---起床啦---", level: ["pink"] },
          { text: "晃晃她的肩膀", level: ["yellow"] },
          { text: "再休息一会也不错?", level: ["-"] },
        ],
        [
          { text: "呼唤她的名字", level: ["pink"] },
          { text: "向前走", level: ["yellow"] },
          { text: "假装受伤", level: ["green"] },
        ],
        [
          { text: "迟疑地道谢", level: ["pink"] },
          { text: "为什么是石头?", level: ["green"] },
          { text: "索要更多石头", level: ["-"] },
        ],
        [
          { text: "交给附近的工作人员", level: ["-"] },
          { text: "放回窝里", level: ["blue"] },
          { text: "寻找亲鸟", level: ["-"] },
        ],
        [
          { text: "到透光的洞口下", level: ["pink"] },
          { text: "拿出所有灯具", level: ["yellow"] },
          { text: "寻找萤火虫", level: ["blue"] },
        ],
        [
          { text: "依靠普罗米的直觉", level: ["-"] },
          { text: "一起分析地图", level: ["pink"] },
          { text: "从入门到...放弃?", level: ["green"] },
        ],
        [
          { text: "是人画的", level: ["pink"] },
          { text: "是自然形成的", level: ["-"] },
          { text: "是神秘生物的标记", level: ["yellow"] },
        ],
        [
          { text: "夹在她耳边", level: ["pink"] },
          { text: "做成手环", level: ["yellow"] },
          { text: "留在原处", level: ["-"] },
        ],
        [
          { text: "询问原因", level: ["-"] },
          { text: "翻出行李中的星星模具", level: ["pink"] },
          { text: "假装喂星星给她", level: ["yellow"] },
        ],
        [
          { text: "投喂零食", level: ["pink"] },
          { text: "发出鸟叫", level: ["green"] },
          { text: "抚摸她的头发", level: ["blue"] },
        ],
        [
          { text: "把钓竿给她", level: ["yellow"] },
          { text: "一起选新假饵", level: ["pink"] },
          { text: "询问她有何妙计", level: ["green"] },
        ],
        [
          { text: "和她一起向前探去", level: ["blue"] },
          { text: "递望远镜给她", level: ["-"] },
          { text: "抓住她的手", level: ["yellow"] },
        ],
        [
          { text: "安慰普罗米", level: ["green"] },
          { text: "和她交换签子", level: ["pink"] },
          { text: "我背负所有!拿走她的签子", level: ["-"] },
        ],
        [
          { text: "和她一起躺下吧", level: ["pink"] },
          { text: "教她辨认花朵的种类", level: ["green"] },
          { text: "将叶子盖在她的脸上", level: ["yellow"] },
        ],
        [
          { text: "拍浪漫的星空", level: ["-"] },
          { text: "拍闪烁的城市", level: ["-"] },
          { text: "拍下她的侧脸", level: ["pink"] },
        ],
        [
          { text: "立即道歉", level: ["-"] },
          { text: "解释迟到原因", level: ["-"] },
          { text: "极速前进", level: ["yellow"] },
        ],
        [
          { text: "是水下世界", level: ["-"] },
          { text: "只是倒影", level: ["-"] },
          { text: "万一我们才是倒影呢？", level: ["yellow"] },
        ],
      ],
    }
  ],
});
