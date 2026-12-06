
(function () {
  "use strict";

  // ==========================================
  // 看山小｜共用生態詳細頁面 V1.0
  // ==========================================

  const system = window.KanShanXiaoEcology;

  // 取得頁面元素

  const messageArea =
    document.getElementById("detailMessage");

  const messageTitle =
    document.getElementById("messageTitle");

  const messageText =
    document.getElementById("messageText");

  const speciesContent =
    document.getElementById("speciesContent");

  // 顯示提示訊息

  function showMessage(title, message) {

    messageTitle.textContent = title;
    messageText.textContent = message;

    messageArea.hidden = false;
    speciesContent.hidden = true;

  }

  // 確認資料庫已載入

  if (!system) {

    showMessage(
      "生態資料暫時無法載入",
      "請重新整理頁面，或返回山林生態總覽。"
    );

    return;

  }

  // 取得網址中的物種 ID

  const params = new URLSearchParams(
    window.location.search
  );

  const id = (params.get("id") || "").trim();

  // 未指定物種

  if (!id) {

    showMessage(
      "尚未選擇生態物種",
      "請返回山林生態總覽，選擇想要認識的物種。"
    );

    return;

  }

  // 讀取物種資料

  const species = system.getSpeciesById(id);

  // 無效物種 ID

  if (!species) {

    showMessage(
      "找不到此生態資料",
      "此物種可能不存在，請返回山林生態總覽。"
    );

    return;

  }

  // 取得分類名稱

  const categories = system.getCategories();

  const category = categories.find(item => {
    return item.id === species.group;
  });

  const categoryName = category
    ? category.name
    : "其他生態";

  // 更新網頁標題

  document.title =
    species.name + "｜山林生態｜看山小";

  // 更新麵包屑導覽

  const breadcrumbCategory =
    document.getElementById("breadcrumbCategory");

  const breadcrumbSpecies =
    document.getElementById("breadcrumbSpecies");

  breadcrumbCategory.textContent =
    "/ " + categoryName;

  breadcrumbSpecies.textContent =
    "/ " + species.name;

  breadcrumbCategory.hidden = false;
  breadcrumbSpecies.hidden = false;

  breadcrumbSpecies.setAttribute(
    "aria-current",
    "page"
  );

  // 尚未完成的物種

  if (species.ready !== true) {

    showMessage(
      species.name + "｜籌備中",
      "此物種的生態介紹正在整理中，敬請期待。"
    );

    return;

  }

  // ==========================================
  // 物種標題
  // ==========================================

  document.getElementById(
    "speciesCategory"
  ).textContent = categoryName;

  document.getElementById(
    "speciesName"
  ).textContent = species.name;

  const scientificName =
    document.getElementById("scientificName");

  scientificName.textContent =
    species.scientificName || "";

  scientificName.hidden =
    !species.scientificName;

  // ==========================================
  // 後續詳細內容建置
  // ==========================================

  // 基本資料、介紹區塊、照片及參考資料
  // 將於下一階段加入。

  showMessage(
    species.name + "｜詳細頁面建置中",
    "物種資料已成功讀取，詳細介紹功能正在建置。"
  );

})();
