
(function () {
  "use strict";

  // ==========================================
  // 看山小｜共用山林生態資料庫 V2.0
  // 更新日期：2026/12/07
  // ==========================================

  const categories = [
    { id: "mammals", name: "哺乳類" },
    { id: "birds", name: "鳥類" },
    { id: "plants", name: "危險植物" }
  ];

  // ==========================================
  // 共用參考資料
  // ==========================================

  const sources = {
    zoo: {
      title: "臺灣動物區動物圖鑑",
      source: "臺北市立動物園",
      url: "https://www.zoo.gov.taipei/News.aspx?n=CC7DF0D6519201FD&sms=D5A439C2736D52BF"
    },

    yushan: {
      title: "生態教室－動物明星",
      source: "玉山國家公園",
      url: "https://www.ysnp.gov.tw/Child/Folder/AnimalKid"
    },

    sheipa: {
      title: "園區哺乳類名錄",
      source: "雪霸國家公園",
      url: "https://www.spnp.gov.tw/ch/florafauna/mammals"
    },

    forest: {
      title: "全臺野生動物監測",
      source: "林業及自然保育署",
      url: "https://www.forest.gov.tw/0010840"
    },

    taispecies: {
      title: "臺灣物種名錄",
      source: "TaiCOL",
      url: "https://taicol.tw/"
    }
  };

  // ==========================================
  // 統一物種資料格式
  // ==========================================

  function createSpecies(id, name, group, image, data = {}) {
    return {
      id: id,
      name: name,
      group: group,
      scientificName: "",
      aliases: [],
      image: image,

      // 保留照片授權管理欄位
      // 報告展示版本暫時不以此欄位限制顯示

      photoApproved: false,

      imageCredit: {
        title: "",
        author: "",
        sourceUrl: "",
        license: "",
        licenseUrl: "",
        changes: ""
      },

      ready: false,
      introduction: "",
      basicInfo: [],
      identification: "",
      habitat: "",
      behavior: "",
      traces: "",
      encounter: "",
      hazards: "",
      prevention: "",
      firstAid: "",
      conservation: "",
      references: [],

      ...data
    };
  }

  // 建立基本資料列

  function info(label, value) {
    return { label: label, value: value };
  }

  // ==========================================
  // 正式生態資料
  // ==========================================

  const species = [

    // ========================================
    // 01｜台灣水鹿
    // ========================================

    createSpecies(
      "sambar",
      "台灣水鹿",
      "mammals",
      "ecology-sambar.jpg",
      {
        ready: true,

        scientificName: "Rusa unicolor swinhoii",

        aliases: [
          "水鹿",
          "四目鹿",
          "Rusa unicolor swinhoei",
          "Cervus unicolor swinhoei",
          "Formosan Sambar"
        ],

        basicInfo: [
          info("英文名稱", "Formosan Sambar"),
          info("科別", "鹿科"),
          info("目別", "偶蹄目"),
          info("特有性", "台灣特有亞種"),
          info("體型", "大型草食性哺乳動物"),
          info("食性", "草食性"),
          info("分布海拔", "以中、高海拔山區為主，低海拔亦有紀錄")
        ],

        introduction:
          "台灣水鹿是台灣原生體型最大的草食性哺乳動物，也是台灣特有亞種。牠們具有強健的四肢與蹄部，能在森林、草坡及崎嶇山地活動，是台灣山林具有代表性的大型野生動物。",

        identification:
          "【體型】\n" +
          "體型高大，雄鹿通常比雌鹿大。\n\n" +
          "【毛色】\n" +
          "全身以褐色為主，毛色會隨季節及個體而有所差異。\n\n" +
          "【鹿角】\n" +
          "成年雄鹿具有分叉的鹿角，雌鹿通常沒有鹿角。\n\n" +
          "【辨識重點】\n" +
          "體型明顯大於山羌，成年個體通常沒有梅花鹿典型的白色斑點。眼睛下方具有發達的腺體，因此又有四目鹿之稱。",

        habitat:
          "主要活動於森林、灌叢、草坡及溪谷周邊。\n\n" +
          "台灣水鹿常見於中、高海拔山區，但部分族群也有向較低海拔擴張的紀錄。",

        behavior:
          "【活動時間】\n" +
          "晨昏及夜間均可能活動，實際活動時間會受到環境及人為干擾影響。\n\n" +
          "【食性】\n" +
          "主要攝食嫩葉、枝芽、草本植物及箭竹等植物。\n\n" +
          "【群體行為】\n" +
          "雄鹿可能單獨活動，雌鹿與幼鹿則可能形成小群體。\n\n" +
          "【磨角行為】\n" +
          "雄鹿會利用樹幹或枝條摩擦鹿角。",

        traces:
          "【蹄印】泥地上可能出現成對的分趾蹄印。\n\n" +
          "【排遺】常見粒狀排遺。\n\n" +
          "【磨角痕跡】樹幹可能出現摩擦及樹皮剝落。\n\n" +
          "【植物食痕】枝葉及嫩芽可能留下取食痕跡。\n\n" +
          "其他偶蹄類動物也可能留下相似痕跡，不宜單憑一項特徵確認物種。",

        encounter:
          "遇見水鹿時應保持距離、降低音量，不追逐、不餵食。\n\n" +
          "遇到雄鹿或帶著幼鹿的母鹿時，應保留足夠的退讓空間。\n\n" +
          "在山屋及營地應妥善收納食物與垃圾，避免野生動物受到人為食物吸引。",

        conservation:
          "水鹿族群曾受到獵捕及棲地變化影響。近年部分地區族群逐漸恢復，植被取食及磨角行為也成為森林管理的觀察議題。\n\n" +
          "維護自然棲地、持續監測族群，以及減少人為干擾，都是水鹿保育的重要工作。",

        references: [
          sources.zoo,
          sources.yushan,
          sources.forest
        ]
      }
    ),

    // ========================================
    // 02｜台灣山羌
    // ========================================

    createSpecies(
      "muntjac",
      "台灣山羌",
      "mammals",
      "ecology-muntjac.jpg",
      {
        ready: true,

        scientificName: "Muntiacus reevesi micrurus",

        aliases: [
          "山羌",
          "羌仔",
          "Reeves's Muntjac"
        ],

        basicInfo: [
          info("英文名稱", "Formosan Reeves's Muntjac"),
          info("科別", "鹿科"),
          info("目別", "偶蹄目"),
          info("特有性", "台灣特有亞種"),
          info("體型", "小型鹿科動物"),
          info("食性", "以植物為主"),
          info("分布海拔", "低至高海拔森林")
        ],

        introduction:
          "台灣山羌是台灣原生的小型鹿科動物，具有靈活的行動能力。牠們經常在森林底層及灌木叢活動，受到驚嚇或警戒時可能發出類似犬吠的叫聲。",

        identification:
          "【體型】\n" +
          "體型較水鹿小，四肢纖細。\n\n" +
          "【毛色】\n" +
          "全身多為黃褐色至深褐色。\n\n" +
          "【雄性特徵】\n" +
          "雄性具有短小鹿角及較發達的上犬齒。\n\n" +
          "【聲音辨識】\n" +
          "警戒叫聲短促而響亮，容易被誤認為狗叫聲。",

        habitat:
          "廣泛分布於台灣山區森林、次生林及灌木叢。\n\n" +
          "具有植被遮蔽及食物來源的環境，有利於山羌活動與躲藏。",

        behavior:
          "【活動方式】\n" +
          "多半單獨活動，警戒性高。\n\n" +
          "【食性】\n" +
          "攝食嫩葉、枝芽、果實及其他植物性食物。\n\n" +
          "【警戒行為】\n" +
          "受到干擾時可能發出叫聲，或迅速進入灌木叢躲避。",

        traces:
          "【叫聲】類似犬吠的警戒聲。\n\n" +
          "【蹄印】較小型的分趾蹄印。\n\n" +
          "【排遺】小型粒狀排遺。\n\n" +
          "【活動路徑】森林底層及灌木間可能出現動物通行形成的小徑。",

        encounter:
          "遇見山羌時應停止靠近，保持安靜並讓牠自行離開。\n\n" +
          "若聽見警戒叫聲，不必刻意循聲追尋。拍攝時避免使用會造成干擾的強光。",

        conservation:
          "山羌是台灣森林生態系的重要成員，也是大型食肉動物可能利用的食物來源。\n\n" +
          "棲地維護、避免非法獵捕，以及減少遊蕩犬隻干擾，有助於維持其族群。",

        references: [
          sources.zoo,
          sources.yushan,
          sources.forest
        ]
      }
    ),

    // ========================================
    // 03｜台灣黑熊
    // ========================================

    createSpecies(
      "blackbear",
      "台灣黑熊",
      "mammals",
      "ecology-blackbear.jpg",
      {
        ready: true,

        scientificName: "Ursus thibetanus formosanus",

        aliases: [
          "黑熊",
          "Formosan Black Bear"
        ],

        basicInfo: [
          info("英文名稱", "Formosan Black Bear"),
          info("科別", "熊科"),
          info("目別", "食肉目"),
          info("特有性", "台灣特有亞種"),
          info("體型", "大型哺乳動物"),
          info("食性", "雜食性"),
          info("分布海拔", "以山區森林為主要棲地")
        ],

        introduction:
          "台灣黑熊是台灣原生的大型食肉目哺乳動物，胸前具有醒目的淺色斑紋。雖然分類上屬於食肉目，實際食物包含大量植物性資源，也是台灣森林生態保育的重要代表物種。",

        identification:
          "【毛色】\n" +
          "全身大多為黑色。\n\n" +
          "【胸前斑紋】\n" +
          "胸前通常具有白色或淡黃色的V形或月牙形斑紋。\n\n" +
          "【耳朵】\n" +
          "耳朵圓而明顯。\n\n" +
          "【四肢】\n" +
          "四肢粗壯，具有強健的爪子，擅長攀爬。",

        habitat:
          "主要棲息於山區森林，包括闊葉林及針闊葉混合林。\n\n" +
          "活動範圍會隨季節、食物分布及人為干擾而改變，並非只出現在高海拔地區。",

        behavior:
          "【活動方式】\n" +
          "多半單獨活動，母熊育幼期間除外。\n\n" +
          "【食性】\n" +
          "攝食果實、堅果、嫩葉、昆蟲及其他動物性食物。\n\n" +
          "【攀爬能力】\n" +
          "具有良好的攀樹能力，可能在樹上尋找食物。",

        traces:
          "【足跡】可能留下具有五趾的足印。\n\n" +
          "【排遺】大小與內容物會隨食物種類改變。\n\n" +
          "【爪痕】樹幹可能出現攀爬留下的爪痕。\n\n" +
          "【取食痕跡】可能發現被翻動的木材或遭取食的果實。\n\n" +
          "若發現疑似新鮮黑熊活動痕跡，應提高警覺，不要循跡追蹤。",

        encounter:
          "【保持冷靜】\n" +
          "不要尖叫、奔跑或主動接近黑熊。\n\n" +
          "【緩慢退離】\n" +
          "在安全情況下緩慢拉開距離，避免阻擋黑熊的移動路線。\n\n" +
          "【幼熊警戒】\n" +
          "發現幼熊時不要靠近，母熊可能就在附近。\n\n" +
          "【營地管理】\n" +
          "妥善收納食物及垃圾，不餵食野生動物。\n\n" +
          "安全離開後，可向國家公園或林業保育相關單位通報。出發前應查閱管理單位最新的遇熊安全指引。",

        conservation:
          "台灣黑熊的保育面臨棲地破碎化、非法獵捕、誤中陷阱及人熊衝突等問題。\n\n" +
          "維護森林連結、降低人為干擾及推動野生動物監測，是黑熊保育的重要方向。",

        references: [
          sources.zoo,
          sources.yushan,
          sources.forest
        ]
      }
    ),

    // ========================================
    // 04｜台灣獼猴
    // ========================================

    createSpecies(
      "macaque",
      "台灣獼猴",
      "mammals",
      "ecology-macaque.jpg",
      {
        ready: true,

        scientificName: "Macaca cyclopis",

        aliases: [
          "獼猴",
          "台灣猴",
          "Formosan Rock Macaque"
        ],

        basicInfo: [
          info("英文名稱", "Formosan Rock Macaque"),
          info("科別", "猴科"),
          info("目別", "靈長目"),
          info("特有性", "台灣特有種"),
          info("體型", "中型靈長類"),
          info("食性", "雜食性"),
          info("分布海拔", "低至高海拔山區")
        ],

        introduction:
          "台灣獼猴是台灣原生的非人類靈長類，也是台灣特有種。牠們具有高度社會性，常以群體方式活動，在部分郊山及森林遊憩區也能觀察到。",

        identification:
          "【毛色】全身多為灰褐色。\n\n" +
          "【臉部】臉部裸露，顏色會因年齡及生理狀態而有所差異。\n\n" +
          "【尾巴】具有明顯尾巴。\n\n" +
          "【行動】擅長攀爬，也會在地面活動。",

        habitat:
          "分布於森林、岩壁、溪谷及部分人類活動區域附近。\n\n" +
          "具有食物來源及適合休息的樹木環境，有利於獼猴群體活動。",

        behavior:
          "【活動時間】主要於白天活動。\n\n" +
          "【群體行為】具有複雜的社會關係及群體階序。\n\n" +
          "【食性】攝食果實、種子、嫩葉、昆蟲等食物。\n\n" +
          "【適應能力】可能受到人為食物吸引，進而增加與人類接觸的機會。",

        traces:
          "可能觀察到群體叫聲、樹枝晃動、果實取食痕跡及地面足跡。\n\n" +
          "若聽見樹冠間有大量活動聲音，可以保持距離觀察，但不要刻意追逐猴群。",

        encounter:
          "【不餵食】不要主動提供任何食物。\n\n" +
          "【收好食物】避免在猴群附近展示食物或打開食物包裝。\n\n" +
          "【保持距離】不要挑釁、追逐、觸摸幼猴或長時間直視個體。\n\n" +
          "若獼猴靠近，應保持冷靜並逐步拉開距離，不與牠爭搶物品。",

        conservation:
          "獼猴在森林中具有種子傳播等生態功能。\n\n" +
          "人為餵食可能改變其自然行為，並增加人猴衝突。減少食物吸引及維持自然棲地，是友善共存的重要原則。",

        references: [
          sources.zoo,
          sources.yushan,
          sources.forest
        ]
      }
    ),

    // ========================================
    // 05｜台灣長鬃山羊
    // ========================================

    createSpecies(
      "serow",
      "台灣長鬃山羊",
      "mammals",
      "ecology-serow.jpg",
      {
        ready: true,

        scientificName: "Capricornis swinhoei",

        aliases: [
          "台灣野山羊",
          "長鬃山羊",
          "山羊",
          "Formosan Serow",
          "Naemorhedus swinhoei"
        ],

        basicInfo: [
          info("英文名稱", "Formosan Serow"),
          info("科別", "牛科"),
          info("目別", "偶蹄目"),
          info("特有性", "台灣特有種"),
          info("體型", "中型有蹄類動物"),
          info("食性", "草食性"),
          info("分布海拔", "低至高海拔山區")
        ],

        introduction:
          "台灣長鬃山羊又稱台灣野山羊，是台灣特有的牛科動物。牠們擅長在陡峭岩壁及崎嶇山地移動，具有適應山區地形的強健四肢與蹄部。",

        identification:
          "【毛色】全身多為深褐色至灰黑色。\n\n" +
          "【鬃毛】頸背部具有較長的毛髮。\n\n" +
          "【角】雌雄通常皆具有短而向後彎曲的角。\n\n" +
          "【體型】身體結實，外觀與鹿科動物不同。",

        habitat:
          "棲息於森林、岩壁、陡坡及植被茂密的山區。\n\n" +
          "崎嶇地形及隱蔽環境可提供休息與躲避干擾的空間。",

        behavior:
          "【活動方式】多半單獨活動。\n\n" +
          "【食性】攝食嫩葉、草本植物及灌木枝芽。\n\n" +
          "【地形適應】擅長在岩石及陡坡間移動。\n\n" +
          "【警戒】受到干擾時可能迅速離開或進入隱蔽環境。",

        traces:
          "可能在泥地發現分趾蹄印、粒狀排遺及植物取食痕跡。\n\n" +
          "部分陡坡或岩壁附近也可能出現動物通行的小徑，但不應將這類路徑視為登山路線。",

        encounter:
          "遇見長鬃山羊時應保持距離，不追逐或試圖靠近拍攝。\n\n" +
          "若動物位於上方陡坡或岩壁，應留意可能因動物移動而掉落的碎石。\n\n" +
          "不要為了觀察動物而離開安全登山路徑。",

        conservation:
          "長鬃山羊是台灣山區森林的重要原生有蹄類動物。\n\n" +
          "維護棲地、避免非法獵捕及減少人為干擾，有助於維持其族群及自然行為。",

        references: [
          sources.zoo,
          sources.yushan,
          sources.forest
        ]
      }
    ),

    // ========================================
    // 06｜黃喉貂
    // ========================================

    createSpecies(
      "marten",
      "黃喉貂",
      "mammals",
      "ecology-marten.jpg",
      {
        ready: true,

        scientificName: "Martes flavigula chrysospila",

        aliases: [
          "黃頸鼬",
          "黃葉貓",
          "Yellow-throated Marten"
        ],

        basicInfo: [
          info("英文名稱", "Yellow-throated Marten"),
          info("科別", "鼬科"),
          info("目別", "食肉目"),
          info("特有性", "台灣特有亞種"),
          info("體型", "中小型食肉目動物"),
          info("食性", "雜食性，包含動物性食物"),
          info("分布海拔", "山區森林")
        ],

        introduction:
          "黃喉貂是台灣森林中的鼬科動物，具有鮮明的黃色喉部及修長身體。牠們行動敏捷，能在地面及樹木間活動，有時可觀察到數隻個體共同移動。",

        identification:
          "【毛色】喉部及胸前常呈黃色或橙黃色。\n\n" +
          "【頭部】頭部及部分四肢毛色較深。\n\n" +
          "【體型】身體修長，尾巴明顯。\n\n" +
          "【辨識重點】相較於黃鼠狼，黃喉貂體型通常較大，毛色對比也較明顯。",

        habitat:
          "主要活動於山區森林，包括闊葉林及混合林。\n\n" +
          "也可能沿著林道、山徑及森林邊緣移動。",

        behavior:
          "【活動時間】白天也可能觀察到活動個體。\n\n" +
          "【群體行為】可能單獨、成對或以小群體活動。\n\n" +
          "【食性】攝食小型哺乳動物、鳥類、昆蟲及果實等食物。\n\n" +
          "【行動能力】具有良好的攀爬及快速移動能力。",

        traces:
          "可能發現小型食肉目動物的足跡、排遺及取食痕跡。\n\n" +
          "由於其他鼬科動物也可能留下相似痕跡，通常需要結合影像或多項特徵才能確認。",

        encounter:
          "遇見黃喉貂時應保持安靜，避免追逐及餵食。\n\n" +
          "若數隻黃喉貂共同活動，應讓牠們保有自然移動空間。\n\n" +
          "營地食物及垃圾應妥善收納，不應利用食物吸引野生動物拍照。",

        conservation:
          "黃喉貂是森林食物網中的重要成員，也可能藉由攝食果實參與種子傳播。\n\n" +
          "森林棲地維護及長期野生動物監測，有助於了解其族群變化。",

        references: [
          sources.yushan,
          sources.sheipa,
          sources.forest
        ]
      }
    ),

    // ========================================
    // 07｜台灣野山豬
    // ========================================

    createSpecies(
      "wildboar",
      "台灣野山豬",
      "mammals",
      "ecology-wildboar.jpg",
      {
        ready: true,

        scientificName: "Sus scrofa taivanus",

        aliases: [
          "台灣野豬",
          "野豬",
          "山豬",
          "Formosan Wild Boar"
        ],

        basicInfo: [
          info("英文名稱", "Formosan Wild Boar"),
          info("科別", "豬科"),
          info("目別", "偶蹄目"),
          info("特有性", "台灣特有亞種"),
          info("體型", "中大型哺乳動物"),
          info("食性", "雜食性"),
          info("分布海拔", "低至高海拔山區")
        ],

        introduction:
          "台灣野山豬是台灣原生的豬科動物，具有強健的身體與發達的嗅覺。牠們常利用鼻部翻動土壤尋找食物，因此即使沒有直接遇見，也可能在山徑附近發現活動痕跡。",

        identification:
          "【體型】身體粗壯，頭部較大。\n\n" +
          "【毛色】成年個體多為深褐色至黑色。\n\n" +
          "【鼻部】具有明顯且強健的吻部。\n\n" +
          "【幼豬】幼年個體通常具有縱向條紋。\n\n" +
          "【獠牙】成年雄豬可能具有明顯的犬齒。",

        habitat:
          "分布於森林、灌木叢、草地及農地周邊。\n\n" +
          "具有食物、水源及植被遮蔽的環境，可能成為野豬的活動區域。",

        behavior:
          "【活動時間】晨昏及夜間可能較活躍，但白天也可能活動。\n\n" +
          "【食性】攝食根莖、果實、種子、昆蟲及其他食物。\n\n" +
          "【翻土行為】利用吻部翻動土壤尋找食物。\n\n" +
          "【群體行為】母豬與幼豬可能共同活動，成年雄豬則可能單獨行動。",

        traces:
          "【翻土痕跡】地面出現大片遭翻動的土壤。\n\n" +
          "【蹄印】可能發現較寬厚的分趾蹄印。\n\n" +
          "【泥浴痕跡】潮濕泥地可能出現動物翻滾留下的痕跡。\n\n" +
          "上述痕跡應搭配環境及其他特徵綜合判斷。",

        encounter:
          "遇見野豬時應保持距離，不主動接近或阻擋其移動路線。\n\n" +
          "發現幼豬時應特別留意母豬可能就在附近。\n\n" +
          "若野豬出現警戒行為，應冷靜退離，必要時利用安全的堅固障礙物保持隔離，不要追逐或挑釁。",

        conservation:
          "野豬翻動土壤的行為會影響森林地表環境，也可能與農業活動產生衝突。\n\n" +
          "透過族群監測、棲地管理及適當的人獸衝突防治，可促進野生動物與人類共存。",

        references: [
          sources.zoo,
          sources.yushan,
          sources.forest
        ]
      }
    ),

    // ========================================
    // 08｜台灣黃鼠狼
    // ========================================

    createSpecies(
      "weasel",
      "台灣黃鼠狼",
      "mammals",
      "ecology-weasel.jpg",
      {
        ready: true,

        scientificName: "Mustela sibirica taivana",

        aliases: [
          "黃鼠狼",
          "華南鼬鼠",
          "Siberian Weasel"
        ],

        basicInfo: [
          info("英文名稱", "Siberian Weasel"),
          info("科別", "鼬科"),
          info("目別", "食肉目"),
          info("特有性", "台灣特有亞種"),
          info("體型", "小型食肉目動物"),
          info("食性", "以動物性食物為主"),
          info("分布海拔", "山區森林及草地等環境")
        ],

        introduction:
          "台灣黃鼠狼是體型修長、行動敏捷的鼬科動物。牠們能快速穿梭於草叢、岩石縫隙及森林底層，在野外通常不容易長時間觀察。",

        identification:
          "【體型】身體細長，四肢相對較短。\n\n" +
          "【毛色】多呈黃褐色至棕褐色。\n\n" +
          "【尾巴】具有明顯且細長的尾巴。\n\n" +
          "【辨識重點】與黃喉貂相比，黃鼠狼通常體型較小，身體更為細長。",

        habitat:
          "可能活動於森林底層、草地、灌木叢及岩石環境。\n\n" +
          "具有小型獵物及隱蔽空間的地點，有利於其覓食與休息。",

        behavior:
          "【活動方式】多半單獨活動。\n\n" +
          "【食性】以鼠類等小型動物為主要食物，也可能攝食其他動物性資源。\n\n" +
          "【行動】擅長快速穿越草叢及狹小空間。",

        traces:
          "可能留下小型足跡、細長排遺及獵物取食痕跡。\n\n" +
          "由於體型較小，活動痕跡通常不容易辨識。若只短暫看見尾巴或毛色，不能據此確定物種。",

        encounter:
          "遇見黃鼠狼時應保持距離，讓牠自行離開。\n\n" +
          "不要伸手捕捉，也不要將手伸入可能有野生動物藏身的岩縫或洞穴。",

        conservation:
          "黃鼠狼是森林食物網的一部分，具有捕食小型動物的生態功能。\n\n" +
          "維護自然棲地及減少可能傷害非目標野生動物的捕捉措施，有助於其生存。",

        references: [
          sources.sheipa,
          sources.forest,
          sources.taispecies
        ]
      }
    ),

    // ========================================
    // 09｜帝雉
    // ========================================

    createSpecies(
      "mikado",
      "帝雉",
      "birds",
      "ecology-mikado.jpg",
      {
        ready: true,

        scientificName: "Syrmaticus mikado",

        aliases: [
          "黑長尾雉",
          "Mikado Pheasant"
        ],

        basicInfo: [
          info("英文名稱", "Mikado Pheasant"),
          info("科別", "雉科"),
          info("目別", "雞形目"),
          info("特有性", "台灣特有種"),
          info("體型", "中大型地棲鳥類"),
          info("食性", "雜食性"),
          info("分布海拔", "以中、高海拔山區為主")
        ],

        introduction:
          "帝雉又稱黑長尾雉，是台灣特有的雉科鳥類。雄鳥具有深色羽毛與修長尾羽，是台灣高山森林具有代表性的野生鳥類。",

        identification:
          "【雄鳥】羽色以深藍黑色為主，具有金屬光澤，尾羽修長並帶有淺色橫紋。\n\n" +
          "【雌鳥】羽色以褐色為主，具有較好的環境隱蔽效果。\n\n" +
          "【臉部】雄鳥眼睛周圍具有明顯紅色裸露皮膚。\n\n" +
          "【辨識重點】雄鳥的長尾及橫紋是重要辨識特徵。",

        habitat:
          "主要棲息於中、高海拔森林、灌叢及森林邊緣。\n\n" +
          "具有茂密植被及適合地面覓食的環境，有利於帝雉活動。",

        behavior:
          "【活動時間】主要於白天活動。\n\n" +
          "【活動方式】經常在地面行走及覓食，受到驚嚇時也能飛行。\n\n" +
          "【食性】攝食種子、果實、嫩芽及昆蟲等食物。",

        traces:
          "可能發現鳥類足跡、掉落羽毛、地面翻動及覓食痕跡。\n\n" +
          "由於其他雉科鳥類也可能留下類似痕跡，應搭配外觀或影像確認。",

        encounter:
          "遇見帝雉時應降低音量，保持距離並避免突然移動。\n\n" +
          "不要餵食、追逐或為了拍照而進入植被區域。\n\n" +
          "若帝雉出現在山徑上，可停留等待牠自行離開。",

        conservation:
          "帝雉是台灣特有鳥類，森林棲地的完整性對其生存十分重要。\n\n" +
          "減少棲地干擾、不餵食及遵守野生鳥類觀察倫理，是登山者可以實踐的保育行動。",

        references: [
          sources.forest,
          sources.taispecies
        ]
      }
    ),

    // ========================================
    // 10｜藍腹鷴
    // ========================================

    createSpecies(
      "swinhoe",
      "藍腹鷴",
      "birds",
      "ecology-swinhoe.jpg",
      {
        ready: true,

        scientificName: "Lophura swinhoii",

        aliases: [
          "藍鷴",
          "Swinhoe's Pheasant"
        ],

        basicInfo: [
          info("英文名稱", "Swinhoe's Pheasant"),
          info("科別", "雉科"),
          info("目別", "雞形目"),
          info("特有性", "台灣特有種"),
          info("體型", "中大型地棲鳥類"),
          info("食性", "雜食性"),
          info("分布海拔", "以低、中海拔森林為主")
        ],

        introduction:
          "藍腹鷴是台灣特有的雉科鳥類。雄鳥具有鮮明的藍黑色羽毛、白色羽冠及紅色臉部，是台灣森林中外觀相當具有辨識度的野生鳥類。",

        identification:
          "【雄鳥】全身多為具有金屬光澤的藍黑色羽毛。\n\n" +
          "【頭部】具有白色羽冠及紅色臉部裸露皮膚。\n\n" +
          "【背部及尾羽】具有明顯白色羽毛區域。\n\n" +
          "【雌鳥】羽色多為褐色，具有斑紋及隱蔽效果。\n\n" +
          "【辨識重點】雄鳥的白色羽冠、白色背部及尾羽，可協助與帝雉區分。",

        habitat:
          "主要活動於低、中海拔森林，也可能出現在其他適合的山區環境。\n\n" +
          "森林底層、灌叢及具有遮蔽的林緣，是可能觀察到藍腹鷴的環境。",

        behavior:
          "【活動時間】主要於白天活動。\n\n" +
          "【活動方式】常在森林地面行走、翻找落葉及覓食。\n\n" +
          "【食性】攝食果實、種子、植物嫩芽及小型無脊椎動物。",

        traces:
          "可能觀察到鳥類足跡、掉落羽毛及落葉翻動痕跡。\n\n" +
          "部分林道及森林步道也可能出現正在覓食的個體。",

        encounter:
          "遇見藍腹鷴時應保持距離及安靜，不追逐、不餵食。\n\n" +
          "拍攝時應避免刻意驚擾、播放叫聲引誘或進入牠的躲藏區域。\n\n" +
          "若鳥類穿越山徑，應等待牠自行通過。",

        conservation:
          "藍腹鷴是台灣特有鳥類，也是森林生態的重要成員。\n\n" +
          "維護森林棲地、減少人為干擾及持續進行野生動物監測，有助於其族群延續。",

        references: [
          sources.forest,
          sources.taispecies
        ]
      }
    ),

    // ========================================
    // 危險植物｜保留原有資料
    // 後續完成介紹再開放點閱
    // ========================================

    createSpecies(
      "nettle",
      "咬人貓",
      "plants",
      "ecology-nettle.jpg"
    ),

    createSpecies(
      "stinging-tree",
      "咬人狗",
      "plants",
      "ecology-stinging-tree.jpg"
    ),

    createSpecies(
      "rattan",
      "黃藤",
      "plants",
      "ecology-rattan.jpg"
    ),

    createSpecies(
      "giant-nettle",
      "蠍子草",
      "plants",
      "ecology-giant-nettle.jpg"
    ),

    createSpecies(
      "bramble",
      "懸鉤子類",
      "plants",
      "ecology-bramble.jpg"
    ),

    createSpecies(
      "alocasia",
      "姑婆芋",
      "plants",
      "ecology-alocasia.jpg"
    )

  ];

  // ==========================================
  // 共用資料讀取功能
  // ==========================================

  function getCategories() {
    return categories.map(item => ({ ...item }));
  }

  function getAllSpecies() {
    return JSON.parse(JSON.stringify(species));
  }

  function getSpeciesById(id) {
    const item = species.find(item => item.id === id);

    return item
      ? JSON.parse(JSON.stringify(item))
      : null;
  }

  function getSpeciesByCategory(group) {
    return getAllSpecies().filter(item => {
      return group === "all" || item.group === group;
    });
  }

  // ==========================================
  // 關鍵字搜尋及分類篩選
  // ==========================================

  function searchSpecies(keyword = "", group = "all") {

    const query = String(keyword)
      .trim()
      .toLowerCase()
      .replace(/臺/g, "台");

    return getSpeciesByCategory(group).filter(item => {

      const text = [
        item.name,
        item.scientificName,
        ...item.aliases
      ]
        .join(" ")
        .toLowerCase()
        .replace(/臺/g, "台");

      return text.includes(query);

    });

  }

  // ==========================================
  // 建立共用詳細頁面連結
  // ==========================================

  function getDetailUrl(id) {
    return "ecology-detail.html?id=" +
      encodeURIComponent(id);
  }

  // ==========================================
  // 提供其他頁面使用
  // ==========================================

  window.KanShanXiaoEcology = {
    getCategories,
    getAllSpecies,
    getSpeciesById,
    getSpeciesByCategory,
    searchSpecies,
    getDetailUrl
  };

})();
