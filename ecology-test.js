
(function () {
  "use strict";

  // ==========================================
  // 看山小｜生態資料庫獨立擴充測試 V1.0
  // 不修改正式 ecology.js
  // ==========================================
  

  const original = window.KanShanXiaoEcology;

  if (!original) {
    throw new Error("正式生態資料庫尚未載入");
  }

  // 複製正式分類

  const categories = original.getCategories();

  // 新增測試分類

  categories.push(
    { id: "insects", name: "昆蟲類（測試）" },
    { id: "amphibians", name: "兩棲類（測試）" }
  );

  // 複製正式物種資料

  const species = original.getAllSpecies();

  // 建立模擬物種資料

  function createTestSpecies(id, name, group) {

    return {
      id: id,
      name: name,
      group: group,
      scientificName: "",
      aliases: ["擴充測試"],
      image: "",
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
      references: []
    };

  }

  // 新增5筆測試資料

  species.push(

    createTestSpecies(
      "test-mammal-01",
      "【測試】哺乳類01",
      "mammals"
    ),

    createTestSpecies(
      "test-insect-01",
      "【測試】昆蟲01",
      "insects"
    ),

    createTestSpecies(
      "test-insect-02",
      "【測試】昆蟲02",
      "insects"
    ),

    createTestSpecies(
      "test-amphibian-01",
      "【測試】兩棲類01",
      "amphibians"
    ),

    createTestSpecies(
      "test-amphibian-02",
      "【測試】兩棲類02",
      "amphibians"
    )

  );

// ==========================================
// 大量資料分頁測試
// 自動產生100筆虛擬生態資料
// ==========================================

const testGroups = [
  "mammals",
  "birds",
  "plants",
  "insects",
  "amphibians"
];

for (let i = 1; i <= 100; i++) {

  const number = String(i).padStart(3, "0");

  const group =
    testGroups[(i - 1) % testGroups.length];

  species.push(

    createTestSpecies(
      "bulk-test-" + number,
      "【大量測試】物種" + number,
      group
    )

  );

}

  // 共用資料讀取功能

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

  function getDetailUrl(id) {
    return original.getDetailUrl(id);
  }

  // 僅在載入本測試檔案的頁面使用

  window.KanShanXiaoEcology = {
    getCategories,
    getAllSpecies,
    getSpeciesById,
    getSpeciesByCategory,
    searchSpecies,
    getDetailUrl
  };

  console.info(
    "生態擴充測試環境已載入",
    {
      originalSpecies: original.getAllSpecies().length,
     testSpecies: 105,
      totalSpecies: species.length,
      totalCategories: categories.length
    }
  );

})();
