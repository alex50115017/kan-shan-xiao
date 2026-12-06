
(function () {
  "use strict";

  // ==========================================
  // 看山小｜共用生態詳細頁面 V1.3
  // 完整整合版本
  // ==========================================

  const system = window.KanShanXiaoEcology;

  const messageArea =
    document.getElementById("detailMessage");

  const messageTitle =
    document.getElementById("messageTitle");

  const messageText =
    document.getElementById("messageText");

  const speciesContent =
    document.getElementById("speciesContent");

  // ==========================================
  // 提示訊息
  // ==========================================

  function showMessage(title, message) {

    messageTitle.textContent = title;
    messageText.textContent = message;

    messageArea.hidden = false;
    speciesContent.hidden = true;

  }

  try {

    // ==========================================
    // 確認資料庫
    // ==========================================

    if (
      !system ||
      typeof system.getSpeciesById !== "function" ||
      typeof system.getCategories !== "function"
    ) {

      showMessage(
        "生態資料暫時無法載入",
        "請重新整理頁面，或返回山林生態總覽。"
      );

      return;

    }

    // ==========================================
    // 取得網址 ID
    // ==========================================

    const params = new URLSearchParams(
      window.location.search
    );

    const id = (params.get("id") || "").trim();

    if (!id) {

      showMessage(
        "尚未選擇生態物種",
        "請返回山林生態總覽，選擇想要認識的物種。"
      );

      return;

    }

    const species = system.getSpeciesById(id);

    if (!species) {

      showMessage(
        "找不到此生態資料",
        "此物種可能不存在，請返回山林生態總覽。"
      );

      return;

    }

    // ==========================================
    // 取得分類名稱
    // ==========================================

    const categories = system.getCategories();

    const category = categories.find(item => {
      return item.id === species.group;
    });

    const categoryName = category
      ? category.name
      : "其他生態";

    const isPlant = species.group === "plants";

    // ==========================================
    // 網頁標題及麵包屑
    // ==========================================

    document.title =
      species.name + "｜山林生態｜看山小";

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

    // ==========================================
    // 尚未完成的物種
    // ==========================================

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
    // 基本資料表格
    // ==========================================

    const basicInfoBody =
      document.getElementById("basicInfoBody");

    function addInfoRow(label, value) {

      const cleanLabel =
        String(label ?? "").trim();

      const cleanValue =
        String(value ?? "").trim();

      if (!cleanLabel || !cleanValue) {
        return;
      }

      const row =
        document.createElement("tr");

      const heading =
        document.createElement("th");

      heading.scope = "row";
      heading.textContent = cleanLabel;

      const content =
        document.createElement("td");

      content.textContent = cleanValue;

      row.appendChild(heading);
      row.appendChild(content);

      basicInfoBody.appendChild(row);

    }

    basicInfoBody.replaceChildren();

    addInfoRow("中文名稱", species.name);

    addInfoRow("學名", species.scientificName);

    addInfoRow("分類", categoryName);

    if (Array.isArray(species.aliases)) {

      addInfoRow(
        "別名",
        species.aliases.join("、")
      );

    }

    if (Array.isArray(species.basicInfo)) {

      species.basicInfo.forEach(item => {

        if (!item || typeof item !== "object") {
          return;
        }

        addInfoRow(item.label, item.value);

      });

    }

    // ==========================================
    // 動態介紹區塊
    // ==========================================

    const sections =
      document.getElementById("speciesSections");

    sections.replaceChildren();

    function createSection(title, content) {

      if (
        typeof content !== "string" ||
        !content.trim()
      ) {
        return;
      }

      const details =
        document.createElement("details");

      details.className = "species-section";

      const summary =
        document.createElement("summary");

      summary.textContent = title;

      const body =
        document.createElement("div");

      body.className = "section-content";
      body.textContent = content.trim();

      details.appendChild(summary);
      details.appendChild(body);

      sections.appendChild(details);

    }

    // 動物及植物共用區塊

    createSection(
      "物種簡介",
      species.introduction
    );

    createSection(
      "外觀辨識",
      species.identification
    );

    createSection(
      isPlant ? "生長環境" : "棲息環境",
      species.habitat
    );

    // 植物專屬區塊

    if (isPlant) {

      createSection(
        "植物危害說明",
        species.hazards
      );

      createSection(
        "登山防範措施",
        species.prevention
      );

      createSection(
        "緊急處理及就醫時機",
        species.firstAid
      );

    } else {

      // 動物專屬區塊

      createSection(
        "生活習性",
        species.behavior
      );

      createSection(
        "山林活動痕跡",
        species.traces
      );

      createSection(
        "山友遭遇指南",
        species.encounter
      );

    }

    createSection(
      isPlant ? "生態價值" : "生態保育",
      species.conservation
    );

    // ==========================================
    // 安全外部連結
    // ==========================================

    function getSafeUrl(value) {

      if (typeof value !== "string") {
        return "";
      }

      try {

        const url = new URL(value.trim());

        if (
          url.protocol === "https:" ||
          url.protocol === "http:"
        ) {
          return url.href;
        }

      } catch (error) {
        return "";
      }

      return "";

    }

    function createExternalLink(label, url) {

      const safeUrl = getSafeUrl(url);

      if (!safeUrl) {
        return null;
      }

      const link =
        document.createElement("a");

      link.textContent = label;
      link.href = safeUrl;
      link.target = "_blank";
      link.rel = "noopener noreferrer";

      return link;

    }

    // ==========================================
    // 照片授權管理
    // ==========================================

    const speciesImage =
      document.getElementById("speciesImage");

    const photoPlaceholder =
      document.getElementById("photoPlaceholder");

    const photoCredit =
      document.getElementById("photoCredit");

    const credit = species.imageCredit || {};

    const creditComplete = Boolean(

      String(credit.title || "").trim() &&
      String(credit.author || "").trim() &&
      String(credit.license || "").trim() &&
      getSafeUrl(credit.sourceUrl) &&
      getSafeUrl(credit.licenseUrl)

    );

    const validImage = (

      typeof species.image === "string" &&

      /^[a-zA-Z0-9_-]+\.(jpg|jpeg|png|webp)$/i
        .test(species.image)

    );

    function hideSpeciesPhoto() {

      speciesImage.hidden = true;
      photoCredit.hidden = true;
      photoPlaceholder.hidden = false;

    }

    hideSpeciesPhoto();

    if (
      species.photoApproved === true &&
      creditComplete &&
      validImage
    ) {

      photoCredit.replaceChildren();

      photoCredit.appendChild(
        document.createTextNode(
          "照片：" + credit.title +
          "｜作者：" + credit.author +
          "｜"
        )
      );

      const sourceLink = createExternalLink(
        "照片來源",
        credit.sourceUrl
      );

      if (sourceLink) {
        photoCredit.appendChild(sourceLink);
      }

      photoCredit.appendChild(
        document.createTextNode("｜授權：")
      );

      const licenseLink = createExternalLink(
        credit.license,
        credit.licenseUrl
      );

      if (licenseLink) {
        photoCredit.appendChild(licenseLink);
      }

      if (credit.changes) {

        photoCredit.appendChild(
          document.createTextNode(
            "｜修改：" + credit.changes
          )
        );

      }

      speciesImage.alt = species.name;

      speciesImage.addEventListener(
        "load",
        function () {

          speciesImage.hidden = false;
          photoCredit.hidden = false;
          photoPlaceholder.hidden = true;

        },
        { once: true }
      );

      speciesImage.addEventListener(
        "error",
        hideSpeciesPhoto,
        { once: true }
      );

      speciesImage.src = species.image;

    }

    // ==========================================
    // 動態參考資料
    // ==========================================

    function renderReferences() {

      if (!Array.isArray(species.references)) {
        return;
      }

      const validReferences =
        species.references.filter(item => {

          return (

            item &&
            typeof item.title === "string" &&
            item.title.trim() &&
            getSafeUrl(item.url)

          );

        });

      if (!validReferences.length) {
        return;
      }

      const details =
        document.createElement("details");

      details.className = "species-section";

      const summary =
        document.createElement("summary");

      summary.textContent =
        "參考資料及照片授權";

      const body =
        document.createElement("div");

      body.className = "section-content";
      body.style.whiteSpace = "normal";

      const list =
        document.createElement("ol");

      list.className = "reference-list";

      validReferences.forEach(item => {

        const li =
          document.createElement("li");

        const link = createExternalLink(
          item.title,
          item.url
        );

        if (!link) {
          return;
        }

        li.appendChild(link);

        const metadata = [
          item.source,
          item.date
        ].filter(Boolean).join("｜");

        if (metadata) {

          const description =
            document.createElement("div");

          description.textContent = metadata;
          description.style.fontSize = "13px";
          description.style.color = "#647568";

          li.appendChild(description);

        }

        list.appendChild(li);

      });

      body.appendChild(list);

      details.appendChild(summary);
      details.appendChild(body);

      sections.appendChild(details);

    }

    renderReferences();

    // ==========================================
    // 單一展開控制
    // ==========================================

    const collapsibleSections =
      sections.querySelectorAll(".species-section");

    collapsibleSections.forEach(current => {

      current.addEventListener(
        "toggle",
        function () {

          if (!current.open) {
            return;
          }

          collapsibleSections.forEach(other => {

            if (other !== current && other.open) {

              other.open = false;

            }

          });

        }
      );

    });

    // ==========================================
    // 安全提醒
    // ==========================================

    const reminderTitle =
      document.getElementById("reminderTitle");

    const reminderText =
      document.getElementById("reminderText");

    if (isPlant) {

      reminderTitle.textContent =
        "認識植物，安全探索山林";

      reminderText.textContent =
        "不任意觸摸、採摘或食用不熟悉的植物，" +
        "留意山徑旁的尖刺、刺毛及有毒植物。" +
        "尊重植物的生態價值，保護自己與山林環境。";

    } else {

      reminderTitle.textContent =
        "尊重山林，保持適當距離";

      reminderText.textContent =
        "不餵食、不追逐、不干擾野生動物，" +
        "讓野生動物保有自然的生活空間。";

    }

    // ==========================================
    // 顯示正式物種內容
    // ==========================================

    messageArea.hidden = true;
    speciesContent.hidden = false;

  } catch (error) {

    console.error(
      "生態詳細頁面載入失敗",
      error
    );

    showMessage(
      "生態資料暫時無法顯示",
      "請重新整理頁面，或返回山林生態總覽。"
    );

  }

})();
