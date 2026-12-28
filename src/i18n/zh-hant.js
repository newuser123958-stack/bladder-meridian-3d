/**
 * Display-layer Traditional Chinese (Taiwan) localization for the standalone web app.
 * Source data and filter keys stay in Simplified Chinese (tests, JSON and SDK depend on
 * them); only what the user sees is converted. Safe to apply repeatedly.
 */
const CHAR_PAIRS = [
  '观觀 东東 体體 经經 络絡 图圖 谱譜 传傳 统統 医醫 内內 针針 铜銅 学學 与與 现現 维維 数數 视視 开開 组組 库庫 赖賴 脉脈',
  '标標 悬懸 压壓 拨撥 盘盤 时時 览覽 质質 风風 汉漢 隐隱 签簽 测測 准準 键鍵 侧側 栏欄 宽寬 仓倉 简簡 阵陣 检檢 录錄 寻尋',
  '筛篩 选選 据據 围圍 编編 码碼 状狀 换換 触觸 阳陽 胆膽 动動 轮輪 转轉 当當 实實 关關 闭閉 择擇 连連 胜勝 线線 过過 验驗',
  '紧緊 凑湊 术術 长長 气氣 导導 温溫 红紅 晕暈 节節 条條 强強 调調 结結 预預 设設 头頭 颈頸 别別 叠疊 认認 释釋 间間 点點',
  '仅僅 缩縮 纬緯 顺順 运運 镜鏡 礼禮 环環 启啟 档檔 复復 达達 链鏈 进進 块塊 发發 热熱 径徑 轻輕 暂暫 页頁 击擊 纪紀 详詳',
  '诀訣 训訓 练練 献獻 说說 阅閱 资資 来來 临臨 诊診 疗療 无無 试試 双雙 单單 邻鄰 联聯 继繼 续續 躯軀 题題 误誤 静靜 钮鈕',
  '阴陰 顶頂 肠腸 肾腎 贯貫 属屬 脑腦 总總 诸諸 会會 荥滎 输輸 跷蹺 带帶 脏臟 门門 齿齒 瘫癱 觉覺 痒癢 湿濕 举舉 项項 肿腫',
  '胀脹 泻瀉 虚虛 劳勞 鸣鳴 绕繞 脐臍 颊頰 痉痙 挛攣 聋聾 睑瞼 妇婦 呕嘔 荨蕁 梦夢 烦煩 虑慮 恶惡 车車 闷悶 疮瘡 伤傷 遗遺',
  '补補 难難 产產 泪淚 盗盜 贫貧 胁脅 归歸 频頻 习習 惯慣 痈癰 软軟 脱脫 盐鹽 疟瘧 闪閃 渊淵 机機 为為 畅暢 对對 纲綱 领領',
  '摄攝 见見 适適 区區 孙孫 宁寧 养養 缓緩 绷繃 仑侖 远遠 应應 圆圓 满滿 国國 际際 绝絕 该該 锚錨 参參 请請 侠俠 泽澤 鱼魚',
  '历歷 户戶 枢樞 犊犢 丰豐 厉厲 兑兌 横橫 窦竇 乡鄉 荣榮 极極 灵靈 贞貞 颧顴 听聽 宫宮 两兩 攒攢 处處 却卻 边邊 飞飛 扬揚',
  '钟鐘 宾賓 沟溝 渎瀆 泺濼 颅顱 丝絲 颔頷 厌厭 鬓鬢 窍竅 营營 辄輒 辅輔 哑啞 龈齦 颏頦 阙闕 鸠鳩 华華 盖蓋 玑璣 浆漿 额額',
  '缘緣 纹紋 桡橈 胫脛 锁鎖 冈岡 颌頜 髌髕 韧韌 窝窩 鹰鷹 髋髖 离離 颞顳 拢攏 剑劍 耻恥 贴貼 张張 则則 几幾 显顯 缝縫 称稱',
  '卧臥 个個 将將 约約 这這 从從 计計 茎莖 叶葉 着著 竖豎 尽盡 记記 翘翹 倾傾 烟煙 壶壺 类類 壮壯 义義 规規 势勢 弯彎 样樣',
  '衔銜 夹夾 刚剛 随隨 迹跡 牵牽 锐銳 脚腳 肤膚 较較 许許 严嚴 齐齊 钩鉤 耸聳 儿兒 皱皺 让讓 黄黃 层層 浅淺 抠摳 场場 挟挾',
  '眦眥 嘱囑 脍膾 裤褲 润潤 细細 断斷 画畫 讲講 确確 须須 贲賁 汇匯 证證 绍紹 态態 纳納 冲衝 后後 于於 并並 云雲 松鬆 余餘',
  '腘膕 杆桿 范範 圣聖',
].join(' ').split(' ');

// Context-dependent characters and Taiwan usage; matched before single characters.
const PHRASES = {
  躯干: '軀幹', 咽干: '咽乾', 并拢: '併攏', 合并: '合併', 关系: '關係', 系鞋带: '繫鞋帶', 系腰带: '繫腰帶',
  复制: '複製', 采用: '採用', 郁闷: '鬱悶', 占总距: '佔總距', 标签: '標籤', 状标签: '狀標籤', 尽量: '儘量',
  发际: '髮際', 漫游: '漫遊', 食欲: '食慾', 恶心: '噁心', 这只手: '這隻手', 那里: '那裡', 凹陷里: '凹陷裡',
  昆仑: '崑崙', 涌泉: '湧泉', 筑宾: '築賓', 仆参: '僕參', 灵台: '靈臺',
  厘米: '公分', 默认: '預設', 数据: '資料', 搜索: '搜尋', 硬件: '硬體', 组件: '元件', 芯片: '標籤', 宽屏: '寬螢幕',
  可通过: '可透過', 当前环境: '目前環境', 当前经脉: '目前經脈', 当前真实: '目前真實', 当前时辰: '目前時辰',
  当前穴位: '目前穴位', 当前收录: '目前收錄',
  链接: '連結', 交互: '互動', 实时三维: '即時 3D', 仓库: '儲存庫', 拖动: '拖曳', 快捷: '快速', 滑块: '滑桿',
  可视化: '視覺化', 全息: '全像', 演示: '示範',
};

const EXTRA_REVERSE = '裡里 裏里 乾干 幹干 併并 係系 繫系 複复 鬱郁 佔占 採采 籤签 儘尽 髮发 遊游 慾欲 噁恶 隻只 崑昆 崙仑 湧涌 築筑 僕仆 臺台 沖冲 製制 癥症';

const S2T = new Map(CHAR_PAIRS.map(([s, t]) => [s, t]));
const T2S = new Map([...CHAR_PAIRS.map(([s, t]) => [t, s]), ...EXTRA_REVERSE.split(' ').map(([t, s]) => [t, s])]);
const PHRASE_RE = new RegExp(Object.keys(PHRASES).sort((a, b) => b.length - a.length).join('|'), 'g');

const mapChars = (text, table) => Array.from(text, (ch) => table.get(ch) || ch).join('');

export function toTraditional(text) {
  return mapChars(String(text ?? '').replace(PHRASE_RE, (m) => PHRASES[m]), S2T);
}

/** Lets Traditional Chinese search input match the Simplified Chinese dataset. */
export function toSimplified(text) {
  return mapChars(String(text ?? ''), T2S);
}

const TEXT_ATTRS = ['title', 'aria-label', 'placeholder'];

function localizeNode(node) {
  if (node.nodeType === Node.TEXT_NODE) {
    const next = toTraditional(node.data);
    if (next !== node.data) node.data = next;
    return;
  }
  if (node.nodeType !== Node.ELEMENT_NODE || node.id === 'leaderLines') return;
  for (const attr of TEXT_ATTRS) {
    const value = node.getAttribute(attr);
    if (!value) continue;
    const next = toTraditional(value);
    if (next !== value) node.setAttribute(attr, next);
  }
  node.childNodes.forEach(localizeNode);
}

/** Converts current and future text under `root` before it is painted. */
export function installTraditionalChinese(root = document.body) {
  localizeNode(root);
  const observer = new MutationObserver((records) => {
    for (const rec of records) {
      if (rec.target.id === 'leaderLines') continue; // SVG paths, rewritten every frame
      if (rec.type === 'childList') rec.addedNodes.forEach(localizeNode);
      else localizeNode(rec.target);
    }
  });
  observer.observe(root, {
    subtree: true,
    childList: true,
    characterData: true,
    attributes: true,
    attributeFilter: TEXT_ATTRS,
  });
  return observer;
}
