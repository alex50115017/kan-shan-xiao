
(() => {

  /* ==================================
     看山小｜活動資料管理中心
     未來新增活動，只需修改下方資料
  ================================== */

  const activities = [

    /* ==================================
       白姑大山｜2027/04/30－05/02
    ================================== */

    {
      id: "baigu-20270430",

      name: "白姑大山｜三天兩夜",

      startDate: "2027-04-30",
      endDate: "2027-05-02",

      difficulty: "高級挑戰",
      description: "重裝全自理自主團",
      status: "籌備中",

      duration: "三天兩夜",
      accommodation: "司晏池營地（自行搭帳）",
      capacity: "8人（含主辦人）",
      fee: "依實際費用共同分攤，金額待確認",

      registrationDeadline: "2027-04-01",

      image: "",

      introduction: `白姑大山，海拔3,341公尺，為台灣百岳之一。沿途穿越茂密的原始森林、箭竹林及起伏不斷的山稜，漫長的山徑與陡峭的地形，考驗著登山者的體能、耐力及意志力。

本次活動採三天兩夜重裝全自理自主團形式，預計於司晏池營地連續紮營兩晚，體驗高山野營的寧靜與純粹。從背負裝備、搭設帳篷到自行炊煮，每一段旅程都是對自身登山能力的磨練。期盼與志同道合的山友相互扶持，在安全優先的原則下，共同探索白姑大山的原始之美。`,

      itinerary: [
        {
          title: "DAY 1｜重裝前往司晏池營地",
          content: "台北車站西三門 → 包車接駁 → 紅香部落 → 最後農家登山口 → 三錐山 → 沼澤營地 → 松林營地 → 草坡營地 → 司晏池營地（紮營）"
        },
        {
          title: "DAY 2｜輕裝登頂白姑大山",
          content: "司晏池營地 → 白姑大山東南峰 → 吉他營地 → 一線天 → 草青池 → 石瀑區 → 白姑大山三角點 → 原路返回司晏池營地（宿）"
        },
        {
          title: "DAY 3｜重裝下山及返程",
          content: "司晏池營地（拆帳） → 草坡營地 → 松林營地 → 沼澤營地 → 三錐山 → 最後農家登山口 → 包車接駁 → 團體聚餐 → 返回台北"
        }
      ],

      requirements: `【參加資格】

1. 年滿20歲。
2. 至少具備10座百岳登山經驗。
3. 近3個月內具備高強度登山紀錄。
4. 曾完成單日累積爬升1,500公尺以上的登山行程。
5. 曾完成單日10小時以上的登山行程。
6. 至少具備一次兩天一夜以上重裝野營經驗。
7. 具備獨立搭帳、炊煮及野外淨水能力。
8. 能背負本次完整重裝裝備持續行走。
9. 具備基本離線地圖及定位能力。
10. 具備個人自理能力及團隊合作精神。
11. 配合團隊安全決策及無痕山林原則。
12. 採人工綜合審核，必要時安排GPX紀錄審查或行前訓練。

報名截止日期：2027/04/01。

送出報名申請不代表正式錄取。`,

      equipment: `【基本登山裝備】

・重裝登山背包及防水措施
・登山鞋及登山杖
・排汗衣物及備用衣物
・保暖衣物及防風防雨外層
・頭燈及備用電源
・離線地圖及導航設備
・個人急救用品及常用藥品
・緊急保暖及求生用品
・垃圾回收袋

【野營及睡眠裝備】

・個人帳篷及營釘、營繩
・適合高山低溫環境的睡袋
・具足夠隔熱能力的睡墊
・睡眠保暖衣物
・防水收納裝備

【炊煮及飲水裝備】

・爐頭及足量燃料
・個人炊煮器具
・三天兩夜個人餐食
・行動糧及緊急備用糧食
・足夠容量的飲水容器
・適當的野外淨水裝備

完整裝備清單及飲水攜帶量將於行前確認。`,

      transport: `【集合及交通】

集合日期：2027/04/30
集合地點：台北車站西三門
集合時間：待確認
交通方式：包車接駁
接駁費用：待報價

【住宿安排】

本次活動預計於司晏池營地連續紮營兩晚，參加者須自行準備帳篷、睡袋、睡墊、炊煮器具、個人餐食及相關重裝登山裝備。

實際紮營安排須視營地容量、環境狀況及適用規定而定。

【取水安排】

白姑大山沿途缺乏穩定活水水源，預計視沼澤營地附近水源狀況安排補水。

參加者須具備足夠的飲水攜帶及野外淨水能力，實際取水安排將於出發前確認。

若無法確認可靠水源，且無法安全攜帶足量飲水，將調整或取消行程。

【下山後聚餐】

下山後預計安排團體聚餐，依個人點餐金額付款。`,

      notes: `【活動性質】

本活動為非營利登山自主團，主辦人與隊員共同分攤實際費用，不收取主辦服務費。

【登山風險告知】

高山活動具有一定程度的風險，包括但不限於高山症、失溫、脫水、體力透支、滑倒、墜落、落石、雷擊、強風、迷途、通訊中斷及緊急救援困難。

重裝野營另須注意負重造成的體能消耗、野外水源不足、低溫及營地環境變化。

參加者應如實評估自身身體狀況，準備完整裝備，並配合團隊安全決策。

活動期間若因天候、路況、隊員身體狀況或其他安全因素影響行程，得調整路線、提前折返或取消登頂計畫。

本活動以全體隊員安全返程為最高原則，不以成功登頂為唯一目標。

參加者同意風險告知，不代表免除主辦人或其他參加者依法應負之責任。

【個人登山保險】

參加者須自行投保涵蓋本次登山活動的保險。

預定最低保障要求：
・意外身故及失能：100萬元。
・意外傷害醫療：20萬元。
・緊急搜救費用：50萬元。

投保證明須於出發前7天提供。

實際保險要求及適用規範將於正式開放報名前確認。

【環境保護】

遵守無痕山林七大原則，所有個人垃圾自行帶下山，不破壞營地及自然環境。

目前行程為籌備版本，實際路線、水源、營地及交通狀況將於行前確認。`,

      cancellation: `【費用分攤及付款規劃】

・主辦人與隊員共同分攤實際團體費用。
・不收取主辦服務費。
・錄取通知後3天內繳交30%訂金。
・出發前7天繳清尾款。
・團體支出依實際金額結算，多退少補。

【預定取消及退款比例】

・出發前30天以上：100%。
・出發前15至29天：80%。
・出發前7至14天：50%。
・出發前1至6天：20%。
・出發當日或未出席：0%。

候補人員成功遞補時，依實際可追回及承接費用辦理退款。

因天候、道路中斷、水源不足、營地狀況或其他安全因素，活動可能延期、調整或取消。

目前活動仍在籌備中，實際費用、退款計算方式及完整付款規定將於正式開放報名前公布。`

    },

    /* ==================================
       屏風山｜2027/05/15－05/16
    ================================== */

    {
      id: "pingfeng-20270515",

      name: "屏風山｜兩天一夜",

      startDate: "2027-05-15",
      endDate: "2027-05-16",

      difficulty: "高級挑戰",
      description: "山屋住宿・百岳自主團",
      status: "籌備中",

      duration: "兩天一夜",
      accommodation: "屏風避難山屋",
      capacity: "8人（含主辦人）",
      fee: "依實際費用共同分攤，金額待確認",

      registrationDeadline: "2027-02-28",

     
      image: "pingfeng-20270515.jpg",

      imageCredit: {
        title: "合歡山 陳錦偉 13.jpg",
        author: "陳錦偉",
        source: "Wikimedia Commons",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:合歡山_陳錦偉_13.jpg",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        changes: "僅調整網頁顯示尺寸"
      },


      introduction: `屏風山，海拔3,250公尺，為台灣百岳之一。沿途穿梭於原始森林、溪谷與陡峭山徑，充滿山林的原始氣息，也考驗著登山者的體能與耐力。

本次活動採兩天一夜自主團形式，預計入住屏風山山屋，餐食及個人裝備皆採自理。期盼與志同道合的山友一同踏入山林，在相互照應、團隊合作及安全優先的原則下，享受攀登屏風山的過程，感受台灣高山獨有的魅力。`,

      itinerary: [
        {
          title: "DAY 1｜重裝前往屏風避難山屋",
          content: "台北車站西三門 → 包車接駁 → 屏風山新登山口 → 塔次基里溪 → 鐵線吊橋 → 松針營地 → 屏風避難山屋（宿）"
        },
        {
          title: "DAY 2｜登頂屏風山及返程",
          content: "屏風避難山屋（輕裝） → 塔次基里溪 → 巨木區 → 裸岩攀爬區 → 屏風山三角點 → 原路返回屏風避難山屋（取重裝） → 鐵線吊橋 → 塔次基里溪 → 屏風山新登山口 → 包車返回台北"
        }
      ],

      requirements: `【參加資格】

1. 年滿20歲。
2. 至少具備3座百岳登山經驗。
3. 近3個月內具備高強度登山紀錄。
4. 曾完成單日累積爬升1,500公尺以上的登山行程。
5. 曾完成單日10小時以上的登山行程。
6. 具備過夜裝備負重經驗。
7. 具備基本離線地圖及定位能力。
8. 具備個人自理能力及團隊合作精神。
9. 配合團隊安全決策及無痕山林原則。
10. 採人工綜合審核，必要時安排GPX紀錄審查或行前訓練。

報名截止日期：2027/02/28。

送出報名申請不代表正式錄取。`,

      equipment: `【基本裝備】

・登山背包及防水措施
・登山鞋及登山杖
・排汗衣物及保暖衣物
・防風防雨外層
・頭燈及備用電源
・睡袋及個人過夜裝備
・爐頭、炊煮器具及個人餐食
・飲水容器及適當淨水裝備
・個人急救用品及常用藥品
・離線地圖及導航設備
・緊急保暖及求生用品
・垃圾回收袋

完整裝備清單將於行前確認。`,

      transport: `【集合及交通】

集合日期：2027/05/15
集合地點：台北車站西三門
集合時間：待確認
交通方式：包車接駁
接駁費用：待報價

【住宿安排】

本次活動預計入住屏風避難山屋，實際成行須視山屋床位及入園申請結果而定。參加者須自行準備睡袋、個人餐食、炊煮器具及相關過夜裝備。

若未取得所需床位或入園許可，將另行通知活動調整或取消。

下山後預計安排團體聚餐，依個人點餐金額付款。`,

      notes: `【活動性質】

本活動為非營利登山自主團，主辦人與隊員共同分攤實際費用，不收取主辦服務費。

【登山風險告知】

高山活動具有一定程度的風險，包括但不限於高山症、失溫、脫水、體力透支、滑倒、墜落、落石、雷擊、強風、迷途、通訊中斷及緊急救援困難。

參加者應如實評估自身身體狀況，準備完整裝備，並配合團隊安全決策。

活動期間若因天候、路況、隊員身體狀況或其他安全因素影響行程，得調整路線、提前折返或取消登頂計畫。

本活動以全體隊員安全返程為最高原則，不以成功登頂為唯一目標。

參加者同意風險告知，不代表免除主辦人或其他參加者依法應負之責任。

【個人登山保險】

參加者須自行投保涵蓋本次登山活動的保險。

預定最低保障要求：
・意外身故及失能：100萬元。
・意外傷害醫療：20萬元。
・緊急搜救費用：50萬元。

投保證明須於出發前7天提供。

實際保險要求及適用規範將於正式開放報名前確認。

【環境保護】

遵守無痕山林七大原則，所有個人垃圾自行帶下山。`,

      cancellation: `【費用分攤及付款規劃】

・主辦人與隊員共同分攤實際團體費用。
・不收取主辦服務費。
・錄取通知後3天內繳交30%訂金。
・出發前7天繳清尾款。
・團體支出依實際金額結算，多退少補。

【預定取消及退款比例】

・出發前30天以上：100%。
・出發前15至29天：80%。
・出發前7至14天：50%。
・出發前1至6天：20%。
・出發當日或未出席：0%。

候補人員成功遞補時，依實際可追回及承接費用辦理退款。

因天候、道路中斷、山屋申請結果或其他安全因素，活動可能延期、調整或取消。

目前活動仍在籌備中，實際費用、退款計算方式及完整付款規定將於正式開放報名前公布。`

    }

  ];

  /* 取得台灣當地日期 */

  function getTaiwanDate() {

    const parts = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Taipei",
      year: "numeric",
      month: "2-digit",
      day: "2-digit"
    }).formatToParts(new Date());

    const values = {};

    parts.forEach(part => {
      values[part.type] = part.value;
    });

    return values.year + "-" +
           values.month + "-" +
           values.day;

  }

  /* 所有活動依日期排序 */

  function getAllActivities() {

    return [...activities].sort((a, b) =>
      a.startDate.localeCompare(b.startDate)
    );

  }

  /* 篩選尚未結束的活動 */

  function getUpcomingActivities() {

    const today = getTaiwanDate();

    return getAllActivities().filter(activity => {

      const endDate =
        activity.endDate || activity.startDate;

      return endDate >= today &&
        activity.status !== "已結束" &&
        activity.status !== "已取消";

    });

  }

  /* 建立單筆活動清單及自動連結 */

  function createActivityItem(activity) {

    const item = document.createElement("a");

    item.className = "activity-item";

    item.href = "activity.html?id=" +
      encodeURIComponent(activity.id);

    item.style.textDecoration = "none";
    item.style.color = "inherit";

    /* 日期方塊 */

    const [year, month, day] =
      activity.startDate.split("-");

    const date = document.createElement("div");
    date.className = "activity-date";

    const monthText = document.createElement("span");
    monthText.className = "activity-month";

    monthText.textContent =
      year + " / " + month + "月";

    const dayText = document.createElement("span");
    dayText.className = "activity-day";
    dayText.textContent = day;

    date.append(monthText, dayText);

    /* 活動資訊 */

    const info = document.createElement("div");
    info.className = "activity-info";

    const name = document.createElement("p");
    name.className = "activity-name";
    name.textContent = activity.name;

    const description = document.createElement("p");
    description.className = "activity-description";

    description.textContent = [
      activity.difficulty,
      activity.description
    ].filter(Boolean).join("・");

    const status = document.createElement("span");
    status.className = "activity-status";
    status.textContent = activity.status;

    info.append(name, description, status);

    item.append(date, info);

    /* 活動詳細頁面箭頭 */

    const arrow = document.createElement("span");

    arrow.className = "activity-arrow";
    arrow.textContent = "›";
    arrow.setAttribute("aria-hidden", "true");

    item.appendChild(arrow);

    return item;

  }

  /* 首頁最多顯示五場活動 */

  function renderHomepageActivities() {

    const list = document.getElementById("activityList");

    if (!list) return;

    const upcoming =
      getUpcomingActivities().slice(0, 5);

    list.replaceChildren();

    if (upcoming.length === 0) {

      const empty = document.createElement("p");

      empty.className = "activity-empty";

      empty.textContent =
        "近期活動籌備中，敬請期待。";

      list.appendChild(empty);

      return;

    }

    upcoming.forEach(activity => {

      list.appendChild(
        createActivityItem(activity)
      );

    });

  }

  /* 提供其他頁面共用活動資料 */

  window.KanShanXiaoActivities = {
    getAllActivities,
    getUpcomingActivities,
    createActivityItem
  };

  /* 網頁載入後自動執行 */

  if (document.readyState === "loading") {

    document.addEventListener(
      "DOMContentLoaded",
      renderHomepageActivities
    );

  } else {

    renderHomepageActivities();

  }

})();
