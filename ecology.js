
(function () {
  "use strict";

  // ==========================================
  // 看山小｜共用山林生態資料庫 V1.0
  // ==========================================

  // 生態分類
  // 未來新增分類，可在此處擴充

  const categories = [
    { id: "mammals", name: "哺乳類" },
    { id: "birds", name: "鳥類" },
    { id: "plants", name: "危險植物" }
  ];

  // 建立統一的生態資料格式

  function createSpecies(id, name, group, image) {
    return {
      id: id,
      name: name,
      group: group,
      scientificName: "",
      aliases: [],
      image: image,

      // 照片授權管理
      photoApproved: false,
      imageCredit: {
        title: "",
        author: "",
        sourceUrl: "",
        license: "",
        licenseUrl: "",
        changes: ""
      },

      // 詳細介紹頁面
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
      references: []
    };
  }

  // ==========================================
  // 生態資料
  // ==========================================

  const species = [

    // 哺乳類

    createSpecies(
      "sambar",
      "台灣水鹿",
      "mammals",
      "ecology-sambar.jpg"
    ),

    createSpecies(
      "muntjac",
      "台灣山羌",
      "mammals",
      "ecology-muntjac.jpg"
    ),

    createSpecies(
      "blackbear",
      "台灣黑熊",
      "mammals",
      "ecology-blackbear.jpg"
    ),

    createSpecies(
      "macaque",
      "台灣獼猴",
      "mammals",
      "ecology-macaque.jpg"
    ),

    createSpecies(
      "serow",
      "台灣長鬃山羊",
      "mammals",
      "ecology-serow.jpg"
    ),

    createSpecies(
      "marten",
      "黃喉貂",
      "mammals",
      "ecology-marten.jpg"
    ),

    createSpecies(
      "wildboar",
      "台灣野山豬",
      "mammals",
      "ecology-wildboar.jpg"
    ),

    createSpecies(
      "weasel",
      "台灣黃鼠狼",
      "mammals",
      "ecology-weasel.jpg"
    ),

    // 鳥類

    createSpecies(
      "mikado",
      "帝雉",
      "birds",
      "ecology-mikado.jpg"
    ),

    createSpecies(
      "swinhoe",
      "藍腹鷴",
      "birds",
      "ecology-swinhoe.jpg"
    ),

    // 危險植物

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

  // 關鍵字搜尋及分類篩選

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

  // 建立共用詳細頁面連結

  function getDetailUrl(id) {
    return "ecology-detail.html?id=" +
      encodeURIComponent(id);
  }

  // 提供其他頁面使用

  window.KanShanXiaoEcology = {
    getCategories,
    getAllSpecies,
    getSpeciesById,
    getSpeciesByCategory,
    searchSpecies,
    getDetailUrl
  };

})();
