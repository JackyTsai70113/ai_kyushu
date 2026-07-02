import { ItineraryDay, Phrase, ChecklistItem } from "./types";

export const ITINERARY_DATA: ItineraryDay[] = [
  {
    dayNum: 1,
    date: "2026/07/04",
    weekday: "六",
    title: "大雨版：抵達熊本、ASO MILK FACTORY、MERUKORO、入住、湧水隧道七夕燈、山麓キッチン",
    subTitle: "第一天下大雨不排戶外景點：機場取車後去 ASO MILK FACTORY，買 MERUKORO 麵包，先 check-in，再到高森湧水トンネル公園看七夕裝飾，晚餐山麓キッチン",
    hotel: "南阿蘇 CAN LI ASSO 自炊包棟別墅",
    hotelUrl: "https://www.google.com/maps/search/?api=1&query=CAN%20LI%20ASSO%20%E5%8D%97%E9%98%BF%E8%98%87",
    hotelImageUrl: "https://owners-inn.com/wp/wp-content/uploads/2025/08/20250730_106-1-scaled.jpg",
    hotelImageSourceUrl: "https://owners-inn.com/?p=18895",
    hotelImageSourceName: "Owners-Inn 官方住宿頁",
    mainTheme: "熊本機場 ｜ ASO MILK FACTORY ｜ MERUKORO ｜ CAN LI ASSO ｜ 高森湧水トンネル七夕 ｜ 山麓キッチン",
    note: "住：南阿蘇 CAN LI ASSO。第一天確定大雨，正式改成室內與半室內動線：熊本機場取車後先去 ASO MILK FACTORY 午餐與甜點，再到 MERUKORO PAN-KOUBOU 買隔天早餐麵包，先回 CAN LI ASSO check-in 放行李。傍晚在閉園前到高森湧水トンネル公園看納涼七夕まつり裝飾，晚餐改山麓キッチン。草帽海賊團雕像不排入正式行程，只放旅行備註供臨時查地圖。",
    advisory: "🌧️ Day 1 大雨版：不去白川水源、不去草千里、不排娜美像與其他雕像，不讓鞋襪濕掉拖累全日。白川水源第一天不適合，因為大雨加上 18:00-19:00 才可能抵達，步道濕滑、光線變差，長輩、小孩與嬰兒車都很麻煩；改放 Day 3 午餐後短停。高森湧水トンネル公園 2026/07/03–07/07 有納涼七夕まつり，官方公告 9:00–18:00、閉園前 30 分鐘前入園；若抵達時已超過 18:00 或接近閉園，就直接取消不要去了。隧道內可看大型七夕裝飾、寫短冊、看湧水與水玉噴泉。外面キッチンカー或抓魚活動視雨勢，不當硬排。\n🌋 火山：砂千里ヶ浜因緊急工事 2026/06/15–07/31 立入禁止；阿蘇火山 Lv.2 相關管制維持，Day 1 不上山。",
    meals: {
      breakfast: "桃園機場簡單早餐或星宇航空機上早餐",
      lunch: "ASO MILK FACTORY 周邊午餐候選：IMAKIN いまきん食堂、あか牛丼いわさき、あか牛丼専門店 ごとう屋阿蘇店、Lion Curry、道の駅 阿蘇。現場依雨勢、排隊、停車與孩子狀況決定。",
      dinner: "山麓キッチン優先；若排隊或雨勢太大，依動線改 Frein 超市、丸福 高森店或南阿蘇迷你超市買熟食回 CAN LI ASSO"
    },
    weatherForecast: "7/4 以大雨情境處理：熊本機場約 24°C~27°C，阿蘇 / 南阿蘇約 21°C~23°C，有雨、雷雨、濃霧與視線不佳可能。正式行程避開白川水源、草千里、砂千里與雕像短停。高森湧水トンネル公園在隧道內，雨天可玩性比戶外景點穩；請準備雨傘、替換襪、薄外套、嬰兒車雨罩與可快速擦乾的鞋。",
    rainBackup: "本日已是大雨正式行程。若 ASO MILK FACTORY 停太久，就縮短 MERUKORO 採買；高森湧水トンネル公園只到 18:00，若抵達晚於 17:30、已超過 18:00 或雨勢太強，直接取消隧道，改回 CAN LI ASSO 休息後去山麓キッチン。若熊本縣或阿蘇周邊出現線狀降水帯、土砂災害警戒或道路通行止資訊，不進山路、不去水邊，直接入住與就近晚餐。若山麓キッチン排隊或不適合長輩小孩，依距離與營業改 Frein 超市、丸福 高森店或南阿蘇迷你超市買熟食回別墅。",
    gasStationTip: "熊本機場取車時 Toyota 租車已提供滿油狀態；第一天改走 ASO MILK FACTORY、MERUKORO、高森湧水トンネル公園與山麓キッチン，通常不需加油。若遇緊急狀況，阿蘇地區周邊即有 ENEOS 南阿蘇店等加油站。",
    items: [
      {
        time: "07:30 - 10:45",
        place: "熊本機場下飛機（星宇 JX846 抵達）",
        move: "桃園一航廈至熊本機場",
        plan: "依航班資訊：07:30 星宇桃機一航廈，10:45 熊本機場。請提早填妥 Visit Japan Web 方便流暢通關。",
        memo: "航班代號: EFGJC9。享用精緻機上早餐、預備好入境查驗與兒童護照。",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=%E7%86%8A%E6%9C%AC%E7%A9%BA%E6%B8%AF%20Kumamoto%20Airport",
        category: "flight",
      },
      {
        time: "10:45 - 12:45",
        place: "熊本機場 & TOYOTA 租車 (Toyota Rent-A-Car)",
        move: "入境、免費接駁、拿車",
        plan: "領行李、取 TOYOTA Rent a Car W3 等級車、裝行李、確認幼童安全座椅、ETC 卡與導航設定及右駕防呆說明。大雨版第一站直接去 ASO MILK FACTORY，用餐與甜點都在室內處理。",
        memo: "停車/導航：Toyota 熊本機場店。行李只放 1 台嬰兒車、3 個 29 寸大行李箱與 1 個大型手提旅行包；不要帶登機箱或其他行李箱，避免後車廂放不下。",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Toyota%20Rent%20a%20Car%20Kumamoto%20Airport",
        category: "car",
      },
      {
        time: "12:45 - 13:35",
        place: "熊本機場 → ASO MILK FACTORY",
        move: "自駕約 40-55 分鐘，雨天慢開",
        plan: "取車後直接前往 ASO MILK FACTORY。第一天剛右駕上路，不上山、不走戶外景點，先找好停車、上廁所、吃午餐。",
        memo: "若取車延誤，這段仍保留；ASO MILK FACTORY 比戶外景點更適合長輩、小孩和嬰兒車在雨天安定下來。",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=ASO%20MILK%20FACTORY%20%E7%86%8A%E6%9C%AC%E7%9C%8C%E9%98%BF%E8%98%87%E5%B8%82%E5%B0%8F%E9%87%8C781",
        category: "car",
      },
      {
        time: "13:35 - 14:35",
        place: "ASO MILK FACTORY 區域午餐、牛奶甜點、室內休息",
        move: "園區內用餐與採買",
        plan: "先抵達 ASO MILK FACTORY 區域，把車停好、上廁所、讓長輩小孩休息。午餐可在 ASO MILK FACTORY 吃，也可視排隊與雨勢改去旁邊幾個赤牛丼候選。",
        memo: "比較原則：最穩是 ASO MILK FACTORY / 道の駅 阿蘇；最名店是 IMAKIN いまきん食堂但排隊風險高；想吃赤牛丼又不想賭名店，優先看 いわさき 或 ごとう屋；小孩想吃口味熟悉可看 Lion Curry。",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=ASO%20MILK%20FACTORY%20%E7%86%8A%E6%9C%AC%E7%9C%8C%E9%98%BF%E8%98%87%E5%B8%82%E5%B0%8F%E9%87%8C781",
        category: "food",
      },
      {
        time: "13:35 - 14:35 候選",
        place: "午餐候選地圖點｜IMAKIN いまきん食堂 牛排丼 / あか牛丼",
        move: "ASO MILK FACTORY 周邊候選，實際是否前往看排隊",
        plan: "阿蘇內牧名店，代表菜是あか牛丼 / 牛排丼。若想吃最有名的一家，且 Google Maps / 現場排隊可接受，就選這裡。",
        memo: "優點：名氣最高、經典阿蘇赤牛丼。缺點：排隊與售完風險最高，雨天帶長輩小孩不一定舒服。建議只在等待時間合理時去。",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=%E3%81%84%E3%81%BE%E3%81%8D%E3%82%93%E9%A3%9F%E5%A0%82%20%E9%98%BF%E8%98%87%20%E3%81%82%E3%81%8B%E7%89%9B%E4%B8%BC",
        category: "food",
      },
      {
        time: "13:35 - 14:35 候選",
        place: "午餐候選地圖點｜あか牛丼いわさき",
        move: "ASO MILK FACTORY / 阿蘇周邊候選",
        plan: "國道 57 號線沿線的赤牛丼候選。想吃赤牛丼但不想完全押 IMAKIN，可把這家列為實用候選。",
        memo: "優點：停車與動線通常比名店好掌握，赤牛丼主題明確。缺點：仍需看當日營業、定休與售完狀況。",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=%E3%81%82%E3%81%8B%E7%89%9B%E4%B8%BC%E3%81%84%E3%82%8F%E3%81%95%E3%81%8D%20%E9%98%BF%E8%98%87",
        category: "food",
      },
      {
        time: "13:35 - 14:35 候選",
        place: "午餐候選地圖點｜あか牛丼専門店 ごとう屋 阿蘇店",
        move: "阿蘇神社 / 宮地方向候選",
        plan: "赤牛丼專門店，適合想吃赤牛丼、だご汁、高菜飯等阿蘇味比較完整的組合。",
        memo: "優點：赤牛丼專門、地方味完整。缺點：位置可能比 ASO MILK FACTORY 更往阿蘇神社 / 宮地方向，要看當天路線與雨勢。",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=%E3%81%82%E3%81%8B%E7%89%9B%E4%B8%BC%E5%B0%82%E9%96%80%E5%BA%97%20%E3%81%94%E3%81%A8%E3%81%86%E5%B1%8B%20%E9%98%BF%E8%98%87%E5%BA%97",
        category: "food",
      },
      {
        time: "13:35 - 14:35 候選",
        place: "午餐候選地圖點｜Lion Curry",
        move: "阿蘇周邊咖哩候選",
        plan: "如果赤牛丼排隊太長、孩子想吃比較熟悉的咖哩口味，可把 Lion Curry 當作保守備案。",
        memo: "優點：咖哩對小孩與長輩通常比較直覺，雨天用餐壓力較低。缺點：不是赤牛丼主線，想吃阿蘇名物時優先度較低。",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Lion%20Curry%20%E9%98%BF%E8%98%87",
        category: "food",
      },
      {
        time: "13:35 - 14:35 候選",
        place: "午餐候選地圖點｜道の駅 阿蘇",
        move: "阿蘇駅旁補給候選",
        plan: "最穩的雨天補給站：熟食、便當、伴手禮、廁所、停車一次處理。赤牛便當或阿蘇高菜類熟食可當午餐備案。",
        memo: "優點：雨天最省腦、廁所與停車穩、可順便買晚餐或隔天早餐。缺點：不是坐下來吃名店赤牛丼的體驗。",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=%E9%81%93%E3%81%AE%E9%A7%85%20%E9%98%BF%E8%98%87",
        category: "shop",
      },
      {
        time: "14:35 - 15:10",
        place: "ASO MILK FACTORY → MERUKORO PAN-KOUBOU",
        move: "自駕約 25-35 分鐘",
        plan: "吃完午餐與甜點後，轉往 MERUKORO 買隔天早餐麵包與車上點心。這段仍以雨天慢開、安全為先。",
        memo: "若 ASO MILK FACTORY 停太久，MERUKORO 只買重點品項，不在店內逗留。",
        category: "car",
      },
      {
        time: "15:10 - 15:35",
        place: "MERUKORO PAN-KOUBOU 買麵包",
        move: "車停店前、進店採買",
        plan: "採買現烘麵包、熱美式、車上點心與隔天早餐。今天雨大，不排店外散步，買完就去住宿。",
        memo: "停車：MERUKORO 店旁/店前專用停車場。高人氣優先點餐指引｜不限飲食：1. 可頌或奶油丹麥；2. 鮮乳夾心包；3. 無花果核桃歐包。無肉塊：原味、果乾、堅果或起司麵包；避開整片火腿、培根、明太子等明顯肉魚餡。",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=MERUKORO%20PAN-KOUBOU%20%E5%8D%97%E9%98%BF%E8%98%87",
        category: "food",
      },
      {
        time: "15:35 - 16:05",
        place: "MERUKORO PAN-KOUBOU → CAN LI ASSO",
        move: "自駕約 25-35 分鐘",
        plan: "買完麵包後先回住宿 check-in。雨天先把行李、長輩、小孩安頓好，比繼續硬跑點更重要。",
        memo: "若雨勢突然變強，後面的高森湧水トンネル公園可取消，直接在別墅休息到晚餐。",
        category: "car",
      },
      {
        time: "16:05 - 16:45",
        place: "入住 CAN LI ASSO、放行李、換乾襪",
        move: "辦理入住與短休息",
        plan: "先把行李搬進別墅，讓長輩、小孩上廁所、喝水、換乾襪或外套。晚上的隧道和晚餐都從住宿出發，比拖著行李移動舒服很多。",
        memo: "停車：住宿停車位，請依訂房指示停放。若大家已累，高森湧水トンネル公園取消，直接休息到晚餐。",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=CAN%20LI%20ASSO%20%E5%8D%97%E9%98%BF%E8%98%87",
        category: "hotel",
      },
      {
        time: "16:45 - 17:00",
        place: "CAN LI ASSO → 高森湧水トンネル公園",
        move: "自駕約 10-15 分鐘",
        plan: "傍晚趁閉園前前往高森湧水トンネル公園。官方七夕祭期間 9:00-18:00，最晚建議 17:30 前入園。",
        memo: "如果出發時雨勢很強或已晚於 17:20，就直接取消，不要踩閉園線。",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=%E9%AB%98%E6%A3%AE%E6%B9%A7%E6%B0%B4%E3%83%88%E3%83%B3%E3%83%8D%E3%83%AB%E5%85%AC%E5%9C%92",
        category: "rest",
      },
      {
        time: "17:00 - 17:45",
        place: "高森湧水トンネル公園 納涼七夕まつり",
        move: "隧道內步行、看七夕裝飾與湧水",
        plan: "雨天可以玩：在隧道內看大型七夕裝飾、拍燈飾、寫短冊、看湧水水路與水玉噴泉。隧道內比戶外穩，適合長輩慢走與小孩放電。",
        memo: "2026/07/03-07/07 納涼七夕まつり，約 30 基大型七夕裝飾。入園費與營業以官方現場為準；雨天外場キッチンカー或抓魚活動不硬排。",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=%E9%AB%98%E6%A3%AE%E6%B9%A7%E6%B0%B4%E3%83%88%E3%83%B3%E3%83%8D%E3%83%AB%E5%85%AC%E5%9C%92",
        category: "nature",
      },
      {
        time: "18:00 - 19:30",
        place: "山麓キッチン 晚餐",
        move: "高森周邊晚餐外食",
        plan: "第一天晚餐改山麓キッチン。吃完直接回 CAN LI ASSO 洗澡、烘乾鞋襪、整理隔天雨天市區行程。",
        memo: "晚餐比較：山麓キッチン是正式晚餐，最像真的外食；Frein 超市最穩、熟食與日用品完整；丸福 高森店適合買在地熟食或臨時補菜；南阿蘇迷你超市最靠近住宿方向、適合只想快買快回。高人氣優先點餐指引｜不限飲食：1. 阿蘇赤牛燒肉拼盤；2. 牛舌；3. 牛五花。無肉塊：白飯、沙拉與烤野菜；若排隊或雨太大，改超市熟食回別墅。",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=%E5%B1%B1%E9%BA%93%E3%82%AD%E3%83%83%E3%83%81%E3%83%B3%20%E9%AB%98%E6%A3%AE",
        category: "food",
      },
      {
        time: "18:00 - 19:30 備案",
        place: "晚餐備案地圖點｜Frein 高森店",
        move: "高森周邊超市熟食採買",
        plan: "如果山麓キッチン排隊、雨勢太大或小孩已累，改到 Frein 高森店買便當、熟食、飲料、早餐補給與日用品。",
        memo: "優點：品項最完整、雨天最穩、可一次買晚餐與隔天早餐。缺點：不是餐廳體驗，熱門熟食太晚可能售完。",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Frein%20%E9%AB%98%E6%A3%AE%E5%BA%97",
        category: "shop",
      },
      {
        time: "18:00 - 19:30 備案",
        place: "晚餐備案地圖點｜丸福 高森店",
        move: "高森周邊熟食 / 在地補給候選",
        plan: "如果想買比較在地感的熟食、配菜或簡單晚餐，把丸福 高森店列為第二備案；實際營業與品項以 Google Maps 現場資訊為準。",
        memo: "優點：比一般超市更像地方小店，適合補熟食或配菜。缺點：品項與營業狀況不如大型超市穩，要用當天 Google Maps 再確認。",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=%E4%B8%B8%E7%A6%8F%20%E9%AB%98%E6%A3%AE%E5%BA%97",
        category: "shop",
      },
      {
        time: "18:00 - 19:30 備案",
        place: "晚餐備案地圖點｜南阿蘇迷你超市",
        move: "住宿方向快速補給",
        plan: "如果大家已經累了，只想快點回 CAN LI ASSO，就改南阿蘇迷你超市買簡單熟食、零食、飲料與早餐補給。",
        memo: "優點：回住宿方向最省力，適合雨很大或小孩想睡時。缺點：選擇可能比 Frein 少，適合快買快回，不適合作為主要逛超市點。",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=%E5%8D%97%E9%98%BF%E8%98%87%20%E3%83%9F%E3%83%8B%E3%82%B9%E3%83%BC%E3%83%91%E3%83%BC",
        category: "shop",
      },
    ],
  },
  {
    dayNum: 2,
    date: "2026/07/05",
    weekday: "日",
    title: "雨天市區日：SAKURA MACHI、上下通商店街、熊本市區室內採買",
    subTitle: "第二天改接原本 Day 4 市區雨天行程：從 CAN LI ASSO 往熊本市區，逛櫻町、上下通拱廊，傍晚回南阿蘇",
    hotel: "南阿蘇 CAN LI ASSO 自炊包棟別墅",
    hotelUrl: "https://www.google.com/maps/search/?api=1&query=CAN%20LI%20ASSO%20%E5%8D%97%E9%98%BF%E8%98%87",
    hotelImageUrl: "https://owners-inn.com/wp/wp-content/uploads/2025/08/20250730_106-1-scaled.jpg",
    hotelImageSourceUrl: "https://owners-inn.com/?p=18895",
    hotelImageSourceName: "Owners-Inn 官方住宿頁",
    mainTheme: "SAKURA MACHI ｜ 上通下通拱廊 ｜ 市區室內雨備 ｜ 回南阿蘇",
    note: "住：CAN LI ASSO。第二天因雨把原本阿蘇山上行程挪到 Day 4，今天改去熊本市區。主軸是 SAKURA MACHI 與上通下通拱廊商店街，全程雨天友善；車程較長，晚上不要太晚回南阿蘇。草帽海賊團雕像不排入正式行程，只放旅行備註供臨時查地圖。",
    advisory: "🌧️ Day 2 雨天版：不走阿蘇山上、不走戶外展望、不走白川水源。從 CAN LI ASSO 往熊本市區來回，停車後以 SAKURA MACHI、上下通拱廊、百貨與藥妝採買為主。若雨勢大或孩子累，提早回 CAN LI ASSO。\n🚗 車程提醒：南阿蘇到熊本市區來回時間長，建議午餐、採買、廁所都集中處理，不在市區硬塞太多景點。",
    meals: {
      breakfast: "於別墅享用：前一日在 MERUKORO、Frein 超市或高森周邊採購的麵包、牛奶、水果與簡單早餐",
      lunch: "SAKURA MACHI 或上通下通周邊：商場餐廳、咖啡、甜點，雨天不必找戶外餐廳",
      dinner: "回 CAN LI ASSO 前在市區或高森 / 南阿蘇補買熟食，回別墅簡單吃"
    },
    weatherForecast: "7/5 熊本市區約 25°C~30°C，南阿蘇約 22°C~24°C，雨勢仍明顯，阿蘇側可能有較強雨。市區主點都是商場與拱廊，SAKURA MACHI、上通、下通、百貨與藥妝店能讓長輩、小孩、嬰兒車避雨；真正辛苦的是南阿蘇往返市區車程，請預留回程體力與雨天塞車緩衝。",
    rainBackup: "本日已是雨天備案。若南阿蘇往市區路況差、雨勢強到不想長距離開車，或雨雲雷達 / キキクル 顯示山路、河川、土砂風險升高，直接取消市區長距離移動，改在南阿蘇 / 高森周邊補給、ASO MILK FACTORY 或高森湧水トンネル公園二刷；若已到市區但雨勢變大，就只保留 SAKURA MACHI 與下通拱廊，不再移動到其他點。",
    gasStationTip: "今天南阿蘇往返熊本市區車程較長，但一般仍不需加油。若油量低於半桶，可在熊本市區或回高森前找 ENEOS / apollostation 補油。",
    items: [
      {
        time: "09:30 - 11:00",
        place: "CAN LI ASSO → 熊本市區 / SAKURA MACHI",
        move: "自駕約 80-100 分鐘，雨天預留緩衝",
        plan: "早餐後從南阿蘇出發往熊本市區。今天不走阿蘇山上，不碰戶外展望，直接把車停進 SAKURA MACHI 或附近停車場。",
        memo: "雨天車程要保守抓時間。長輩、小孩上車前先上廁所，車上準備水、紙巾、暈車藥與小點心。",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=CAN%20LI%20ASSO%20%E5%8D%97%E9%98%BF%E8%98%87",
        category: "car",
      },
      {
        time: "11:00 - 13:30",
        place: "SAKURA MACHI 櫻町熊本 / 午餐 / 室內休息",
        move: "停車後室內移動",
        plan: "先在 SAKURA MACHI 內用餐、上廁所、休息。雨天可逛商場、屋內店鋪、買飲料甜點；若雨勢變小再短看屋頂庭園。",
        memo: "停車：SAKURA MACHI 商城大型停車場。推嬰兒車或輪椅可走電梯。這站是今天最穩的避雨主點。",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=SAKURA%20MACHI%20Kumamoto",
        category: "shop",
      },
      {
        time: "13:30 - 16:00",
        place: "上通・下通拱廊商店街",
        move: "從 SAKURA MACHI 步行或短程移動",
        plan: "逛上通、下通拱廊：藥妝、百元店、雜貨、甜點、咖啡都放這段。雨天不用撐傘走太遠，分組逛最舒服。",
        memo: "截圖店家分工：MUJI/NITORI 看生活用品，Seria/Can Do/DAISO/Standard Products/3COINS 看百元與雜貨，Sports Alpen 看運動用品，Don Quijote 放最後採買零食與藥妝。",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=%E4%B8%8B%E9%80%9A%E3%82%A2%E3%83%BC%E3%82%B1%E3%83%BC%E3%83%89%20%E7%86%8A%E6%9C%AC",
        category: "shop",
      },
      {
        time: "16:00 - 16:30",
        place: "市區甜點 / 飲料 / 熟食補給",
        move: "上下通或 SAKURA MACHI 內處理",
        plan: "回南阿蘇前先補飲料、熟食、甜點與車上點心。若有人累了，這段直接在商場坐著休息。",
        memo: "不要把購物拖到太晚，回南阿蘇還有一段車程。冷藏品買少一點，避免車上放太久。",
        category: "car",
      },
      {
        time: "16:30 - 18:00",
        place: "熊本市區 → CAN LI ASSO",
        move: "自駕約 80-100 分鐘，雨天預留緩衝",
        plan: "傍晚前離開市區，回南阿蘇別墅休息。晚餐用市區或高森補買的熟食、麵包、甜點處理。",
        memo: "不要晚於 17:00 太多才離開市區。明天是高千穗長車程，今晚以早回房、洗澡、整理行李為優先。",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=CAN%20LI%20ASSO%20%E5%8D%97%E9%98%BF%E8%98%87",
        category: "hotel",
      },
    ],
  },
  {
    dayNum: 3,
    date: "2026/07/06",
    weekday: "一",
    title: "高千穗小火車、峽谷散步、白川水源、進熊本",
    subTitle: "小火車優先、高千穗峽散步、高森午餐建議、白川水源、傍晚進熊本",
    hotel: "REF Kumamoto by VESSEL HOTELS (熊本新市街)",
    hotelUrl: "https://www.google.com/maps/search/?api=1&query=REF%20Kumamoto%20by%20VESSEL%20HOTELS",
    hotelImageUrl: "https://www.vessel-hotel.jp/ref/kumamoto/_assets/img/stay/slide_moderate_01.jpg",
    hotelImageSourceUrl: "https://www.vessel-hotel.jp/ref/kumamoto/stay/",
    hotelImageSourceName: "Vessel Hotels 官方客室頁",
    mainTheme: "高千穗小火車 ｜ 峽谷步道 ｜ 高森午餐 ｜ 白川水源 ｜ 熊本市區",
    note: "住：REF Kumamoto by VESSEL HOTELS。高千穗小火車優先，峽谷只散步拍照；中午約 12:00 自高千穗啟程，順路到高森或南阿蘇午餐，餐後接白川水源再進熊本市區。草帽海賊團雕像不排入正式行程，只放旅行備註供臨時查地圖。",
    meals: {
      breakfast: "在別墅內享用愜意晨食：簡單烘烤熱吐司、煎雞蛋與香濃咖啡/熱牛奶（準備行李退房）",
      lunch: "高森町 やま康赤牛丼；若想更清爽，改南阿蘇 久木野庵手工蕎麥麵，餐後接白川水源",
      dinner: "熊本新市街美食街自選：熊本香濃濃拉麵、精緻壽司、高階馬肉刺身或拱廊居酒屋大餐"
    },
    weatherForecast: "7/6 高千穗約 23°C~29°C，南阿蘇約 21°C~26°C，熊本市區約 25°C~30°C；上午可走，午後有雷雨風險。高千穗小火車與峽谷放在早上是正確的；中午後不要在峽谷久留。白川水源只在小雨、無雷、鞋襪還乾、長輩小孩體力都可以時短停；若午後雷雨或步道濕滑，直接進熊本 REF。",
    rainBackup: "高千穗小火車若班次客滿，改拍高千穗駅與前往峽谷短散步；峽谷遇大雨、雷聲或氣溫悶熱時不走濕滑步道，縮短拍照後提早往高森或南阿蘇午餐。白川水源只作天候良好短停，若雨勢變大、開始打雷、孩子想睡、長輩鞋襪已濕或車程已延誤，直接前往 REF。",
    gasStationTip: "CAN LI ASSO 出發經高千穗再返熊本市區為長途自駕，多山路。若油量不足，可在高千穗神社周邊的【ENEOS 高千穗SS】或【Apollo Station】把油箱補至 8 分滿，以提供後段巡航保障。",
    items: [
      {
        time: "08:00 - 09:30",
        place: "CAN LI ASSO 出發",
        move: "至高千穗約 80-100 分",
        plan: "南阿蘇住宿出發，先直達高千穗駅買小火車票。途中僅做必要洗手間短停，避免錯過 09:40 或 10:20 班次。",
        memo: "高千穗小火車官方常見班次有 09:40、10:20、11:00、11:40、12:20 等，實際以官網與現場為準。",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=CAN%20LI%20ASSO%20%E5%8D%97%E9%98%BF%E8%98%87",
        category: "car",
      },
      {
        time: "09:30 - 09:40",
        place: "高千穂駅買小火車票",
        move: "抵達車站、確認班次",
        plan: "抵達高千穗駅後先買小火車票，優先看 09:40 班次；若已滿或時間太趕，改搭 10:20。",
        memo: "停車：高千穂駅免費停車場。六大一小先處理票券與廁所，再決定班次。",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=%E9%AB%98%E5%8D%83%E7%A9%82%E9%A7%85",
        category: "shop",
      },
      {
        time: "09:40 或 10:20",
        place: "高千穗あまてらす鐵道小火車",
        move: "依現場買到班次搭乘",
        plan: "搭高千穗小火車，從鐵橋俯瞰峽谷與山景。若 09:40 來不及，就改搭 10:20；若小火車取消，直接改高千穗峽散步。",
        memo: "此段以現場班次為準，不做過度緊繃安排。",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=%E9%AB%98%E5%8D%83%E7%A9%82%E9%A7%85",
        category: "car",
      },
      {
        time: "10:30 - 12:00",
        place: "高千穗峽散步、看真名井瀑布、拍照",
        move: "高千穗駅至峽谷約 10 分鐘",
        plan: "走峽谷步道，看真名井瀑布、拍照。停留到中午前後，12:00 左右自高千穗啟程往高森或南阿蘇午餐。",
        memo: "停車：高千穗峽專用付費停車場。步道濕滑時以安全為先，縮短停留；目標是不要晚於 12:00 太多離開高千穗。",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=%E9%AB%98%E5%8D%83%E7%A9%82%E5%B3%A1%20%E7%9C%9F%E5%90%8D%E4%BA%95%E3%81%AE%E6%BB%9D",
        category: "nature",
      },
      {
        time: "12:00 - 12:55",
        place: "高千穗 → 高森町 やま康",
        move: "自駕約 30-40 分鐘，往高森町方向",
        plan: "中午 12 點左右自高千穗啟程，順路到高森町的 やま康 吃赤牛丼；若想吃清爽蕎麥麵，改直奔南阿蘇 久木野庵。",
        memo: "肉食與名物體驗：高千穗到 やま康 約 30 分鐘，飽餐後約 10-20 分鐘可接白川水源。清爽在地風味：久木野庵主打阿蘇純淨水源做出的手工蕎麥麵，動線也順。",
        category: "car",
      },
      {
        time: "12:55 - 13:55",
        place: "高森町 やま康 赤牛丼午餐（備案：久木野庵手工蕎麥麵）",
        move: "抵達後用餐與休息",
        plan: "第一順位用餐：やま康赤牛丼，適合想吃阿蘇名物。若想清爽或排隊太長，改南阿蘇久木野庵吃手工蕎麥麵，接白川水源更順。",
        memo: "高人氣優先點餐指引｜不限飲食：1. 赤牛丼，原因是阿蘇高森代表名物；2. 赤牛定食，原因是多人分食彈性較好；3. 蕎麥麵，原因是久木野庵清爽、接白川水源順路。無肉塊：久木野庵蕎麥麵、白飯、漬物或豆腐類；若高湯含魚介可依個人接受度。",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=%E3%82%84%E3%81%BE%E5%BA%B7%20%E9%AB%98%E6%A3%AE%E7%94%BA",
        category: "food",
      },
      {
        time: "13:55 - 14:25",
        place: "午餐點 → 白川水源",
        move: "自駕約 10-25 分鐘，依午餐店而定",
        plan: "午餐後接白川水源散步，下午再進熊本市區。",
        memo: "若在 やま康 用餐，餐後約 10-20 分鐘可到白川水源；若在久木野庵，用餐點與白川水源距離更近。",
        category: "car",
      },
      {
        time: "14:25 - 15:05",
        place: "白川水源",
        move: "停車後步道緩步慢行",
        plan: "在名水百選的水源周圍散步、汲取甘甜泉水、合影。這站從第一天移到第三天，行程較不壓縮。",
        memo: "停車：白川水源專用免費/收費停車場。若高千穗或午餐延誤，這站縮短為 20 分鐘短停；若午後雷雨、地面濕滑、孩子想睡或長輩鞋襪已濕，直接取消進熊本。",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=%E7%99%BD%E5%B7%9D%E6%B0%B4%E6%BA%90",
        category: "nature",
      },
      {
        time: "15:05 - 16:45",
        place: "REF Kumamoto by VESSEL HOTELS",
        move: "白川水源至熊本市區約 80-100 分鐘",
        plan: "傍晚抵達位於熊本市中心新市街商圈的 REF Kumamoto 飯店安頓。晚餐於旁邊拱廊商店街簡單處理。",
        memo: "停車：飯店合作或自設大停車場。若晚餐在熊本新市街美食街自選，高人氣優先點餐指引｜不限飲食：1. 熊本拉麵，原因是黑蒜油豚骨最具熊本代表性；2. 壽司或海鮮丼，原因是商店街常見人氣選擇，食量彈性高；3. 居酒屋烤飯糰與炸物，原因是多人同行最容易補點分食。無肉塊：玉子、納豆、黃瓜卷、稻荷壽司、烤飯糰、炒飯或冷豆腐；炒飯若有肉末挑開即可，醬汁與高湯可接受魚介或肉湯。",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=REF%20Kumamoto%20by%20VESSEL%20HOTELS",
        category: "hotel",
      },
    ],
  },
  {
    dayNum: 4,
    date: "2026/07/07",
    weekday: "二",
    title: "阿蘇草千里、大觀峰、瀬の本、黑川短停",
    subTitle: "把原本第二天阿蘇山上行程移到第四天：從熊本市區出發，主點改草千里與阿蘇火山博物館，不上火山口",
    hotel: "REF Kumamoto by VESSEL HOTELS (新市街)",
    hotelUrl: "https://www.google.com/maps/search/?api=1&query=REF%20Kumamoto%20by%20VESSEL%20HOTELS",
    hotelImageUrl: "https://www.vessel-hotel.jp/ref/kumamoto/_assets/img/stay/slide_moderate_01.jpg",
    hotelImageSourceUrl: "https://www.vessel-hotel.jp/ref/kumamoto/stay/",
    hotelImageSourceName: "Vessel Hotels 官方客室頁",
    mainTheme: "REF Kumamoto ｜ 草千里 Green Park ｜ 阿蘇火山博物館 ｜ 大觀峰 ｜ 瀬の本 ｜ 黑川短停",
    note: "住：REF Kumamoto。7/7 早餐同時記得選回程班機 JX847 機位；這天改接原本第二天阿蘇草千里方向，主點放在草千里 Green Park 與阿蘇火山博物館。中岳火口與砂千里因管制不安排；草帽海賊團雕像不排入正式行程，只放旅行備註供臨時查地圖。",
    advisory: "🌋 Day 4 阿蘇版：火山口管制時不要等待或硬上，直接用草千里、阿蘇火山博物館、瀬の本レストハウス與黑川短停組成一日。若草千里濃霧或大雨，縮短戶外停留，改室內午餐、博物館、休息站與提早回熊本市區。",
    meals: {
      breakfast: "REF 熊本新市街飯店豐富日式自助朝食（提供多達數十種熊本在地特色餐點與現烤麵包）；早餐同時選 7/9 回程星宇 JX847 機位，優先讓六大一小座位集中，訂位代號 EFGJC9",
      lunch: "草千里 Green Park / 阿蘇火山博物館周邊午餐；若山上濃霧或大雨，改瀬の本レストハウス休息與補給",
      dinner: "回熊本市區後自選：天ぷら たかお、下通商店街定食、拉麵或熟食；資さんどん列為宵夜備案"
    },
    weatherForecast: "7/7 熊本市區約 24°C~33°C，阿蘇山區約 24°C~31°C，午後仍可能有局部雷雨，草千里與大觀峰的景觀高度依賴天候。今天以「能看景就看景、看不到就室內休息與補給」處理；長輩、小孩與嬰兒車不走砂千里，也不為火山口管制等待。上山前先看雨雲雷達、火山管制與道路狀況。",
    rainBackup: "若草千里濃霧、大雨或雷雨，保留草千里 Green Park 室內午餐、阿蘇火山博物館與廁所休息；大觀峰取消或只停 10 分鐘。若山路狀況差，直接從草千里 / 瀬の本回熊本市區，不進黑川溫泉街。午後雷雨時不要讓長輩和小孩在展望台硬走。",
    gasStationTip: "今天從熊本市區往返阿蘇、瀬の本與黑川方向，車程較長。若早上油量低於半桶，出熊本市區前先補油；返台日前仍需在熊本機場周邊滿油還車。",
    items: [
      {
        time: "08:45 - 10:25",
        place: "REF Kumamoto → 草千里 Green Park",
        move: "熊本市區至草千里約 90-110 分鐘，雨天預留緩衝",
        plan: "從 REF 出發往阿蘇草千里。出發前先查 aso-volcano.jp、道路狀況與天氣；火山口與砂千里不排入。",
        memo: "山路遇濃霧請慢開，車上先準備水、點心、暈車藥與薄外套。",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=REF%20Kumamoto%20by%20VESSEL%20HOTELS",
        category: "car",
      },
      {
        time: "10:25 - 12:05",
        place: "草千里 Green Park / 阿蘇火山博物館",
        move: "草千里停車場旁用餐、休息、室內備援",
        plan: "主點改草千里。天氣可看時短暫看草千里景色；大雨或濃霧時改以 Green Park 室內午餐、阿蘇火山博物館、上廁所與休息為主。",
        memo: "停車：草千里付費大停車場。火山口與砂千里不安排；不要為火山口管制等待。",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=%E8%8D%89%E5%8D%83%E9%87%8C%20Green%20Park",
        category: "nature",
      },
      {
        time: "12:05 - 12:50",
        place: "草千里 → 大觀峰",
        move: "自駕約 35-45 分鐘",
        plan: "若天候允許，從草千里往大觀峰。山路遇濃霧就放慢或直接取消大觀峰，改瀬の本レストハウス。",
        memo: "大觀峰是看景點，霧大時價值會大幅下降，不需要硬上。",
        category: "car",
      },
      {
        time: "12:50 - 13:25",
        place: "大觀峰展望所",
        move: "停車後短步行",
        plan: "晴朗時看阿蘇外輪山與阿蘇五岳；濃霧時只停 10 分鐘上廁所、拍到此一遊，立刻轉室內休息點。",
        memo: "從停車點到展望碑有一段上坡，長輩慢走。雨大、雷聲、地面濕滑或孩子睡著時不要硬走到碑。",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=%E5%A4%A7%E8%A6%B3%E5%B3%B0%20%E5%B1%95%E6%9C%9B%E6%89%80",
        category: "nature",
      },
      {
        time: "13:40 - 14:20",
        place: "瀬の本レストハウス",
        move: "大觀峰後往黑川方向順路短停",
        plan: "大型高原休息站，上洗手間、買伴手禮、補飲料。天候差時這站比戶外景點穩。",
        memo: "若草千里或大觀峰已耗時，這站縮短為上廁所與買飲料。",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=%E7%80%AC%E3%81%AE%E6%9C%AC%E3%83%AC%E3%82%B9%E3%83%88%E3%83%8F%E3%82%A6%E3%82%B9%20Senomoto%20Resthouse",
        category: "rest",
      },
      {
        time: "14:35 - 15:15",
        place: "黑川溫泉街短散策 / 風の舎 / 甜點外帶",
        move: "瀬の本レストハウス後車程約 10-15 分鐘",
        plan: "只短停不泡湯：走一小段溫泉街、買甜點或茶飲、拍照後上車。若雨大或大家累，直接取消黑川回熊本。",
        memo: "黑川停留要短，今天還要回熊本市區。高人氣優先：溫泉布丁、泡芙或蛋糕、咖啡或茶飲。",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=%E9%BB%92%E5%B7%9D%E6%B8%A9%E6%B3%89%20%E9%A2%A8%E3%81%AE%E8%88%8E",
        category: "rest",
      },
      {
        time: "15:15 - 17:20",
        place: "返回 REF Kumamoto",
        move: "黑川 / 瀬の本至熊本市區約 100-120 分鐘",
        plan: "下午回熊本市區，避免山路天黑後才開。回飯店休息後，晚餐再看體力走新市街或下通。",
        memo: "如果天候差，黑川取消後提早回 REF。晚上可吃天ぷら たかお，或買熟食回房間簡單吃。",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=REF%20Kumamoto%20by%20VESSEL%20HOTELS",
        category: "hotel",
      },
    ],
  },
  {
    dayNum: 5,
    date: "2026/07/08",
    weekday: "三",
    title: "熊本城、城彩苑、上通下通",
    subTitle: "壯麗江戶復興古城、星級手信買齊與勝烈亭大豬排盛宴",
    hotel: "REF Kumamoto by VESSEL HOTELS (新市街)",
    hotelUrl: "https://www.google.com/maps/search/?api=1&query=REF%20Kumamoto%20by%20VESSEL%20HOTELS",
    hotelImageUrl: "https://www.vessel-hotel.jp/ref/kumamoto/_assets/img/stay/slide_moderate_01.jpg",
    hotelImageSourceUrl: "https://www.vessel-hotel.jp/ref/kumamoto/stay/",
    hotelImageSourceName: "Vessel Hotels 官方客室頁",
    mainTheme: "巍峨名城 ｜ 旬彩之寶 ｜ 勝烈亭極樂豬排",
    note: "住：REF Kumamoto。最後完整一天集中熊本市區，少開車、多步行，便於長輩小孩體力調節。草帽海賊團雕像不排入正式行程，只放旅行備註供臨時查地圖。",
    meals: {
      breakfast: "REF 熊本 VESSEL 飯店特供：主廚現搓招牌熊本芥末蓮藕球、佐賀明太子飯糰、西式蓬鬆炒蛋配新鮮美式咖啡",
      lunch: "櫻之馬場 城彩苑散策美食：爆汁海膽可樂餅、熱呼呼熊本熊大判燒、黑毛和牛串燒與極香高千穗牛奶霜淇淋",
      dinner: "全日本炸豬排名店冠軍之首：勝烈亭新市街本店；飯後外帶一心堂老舖三種泡芙與 SWISS 蛋糕回 REF 飯店當甜點，資さんどん保留為晚間熱食備案"
    },
    weatherForecast: "7/8 熊本市區約 26°C~33°C，白天偏熱，午後可能有短暫雷陣雨。熊本城務必早上去，中午後轉城彩苑、上通下通、百貨與咖啡休息。兩位長輩與近兩歲小朋友每 60-90 分鐘要安排冷氣、喝水、廁所與坐下休息。",
    rainBackup: "熊本城天守閣內部有空調與無障礙動線，但城外石垣與廣場日曬強。若高溫或雷雨，縮短戶外拍照，直接進天守閣或城彩苑；櫻之馬場與上通下通拱廊可避雨避曬。下午不要讓長輩和小孩在戶外硬走，藥妝與伴手禮集中在拱廊與商場完成。",
    gasStationTip: "明天即將還車。租車規定還車前必須在機場周邊 3 公里內加油，所以今晚在市區不用特地加油。可以今晚把 Toyota 還車單、ETC 卡袋與護照放到便利隨行包，以便明早無驚無險滿油還車。",
    items: [
      {
        time: "08:45 - 09:00",
        place: "REF Kumamoto 出發",
        move: "飯店出發前往熊本城",
        plan: "從 REF Kumamoto by VESSEL HOTELS 出發，若市區停車不便，可把車留飯店，改步行、電車或短程計程車。",
        memo: "這個點作為當日導航路線起點，後續熊本城市區點位多可步行串接。",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=REF%20Kumamoto%20by%20VESSEL%20HOTELS",
        category: "car",
      },
      {
        time: "09:00 - 11:30",
        place: "熊本城 (天守閣與雄偉石垣武者返)",
        move: "步行、搭路面電車或短程計程車 (約 10 分鐘)",
        plan: "日本三大名城之一，天守閣在地震後完美復興。特別備有最便利的手扶梯與全新無障礙空調，長輩即便退化也毫無門檻！登高俯瞰，平原江山一覽無遺，體驗極其深刻。",
        memo: "停車：熊本城 二の丸收費大停車場。亦可將車留飯店，搭路面電車或短程計程車前行。若長輩需要，景區入口可詢問輪椅；高溫時先進室內，不在石垣區久站。",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=%E7%86%8A%E6%9C%AC%E5%9F%8E",
        category: "nature",
      },
      {
        time: "11:30 - 14:00",
        place: "櫻之馬場 城彩苑 ＆ 旬彩館特色伴手禮採購",
        move: "城天守閣出口向下即達",
        plan: "江戶古街再現。午餐在木造拱廊街品嚐：爆汁海膽可樂餅、熊本熊可頌大判燒、特香馬肉可樂餅、特厚阿蘇布丁。走進『旬彩館』，把最棒的手信如陣太鼓等一併買齊封底！",
        memo: "停車：櫻之馬場 城彩苑 大專用停車場。高人氣優先點餐指引｜不限飲食：1. 海膽可樂餅，原因是城彩苑代表性人氣小吃，外酥內餡香濃；2. 熊本熊大判燒，原因是造型有記憶點，小孩接受度高；3. 阿蘇布丁或牛奶霜淇淋，原因是阿蘇乳製品系熱門甜點，7 月中午清涼好分食。無肉塊：紅豆或卡士達大判燒、阿蘇布丁或霜淇淋；蛋奶可依個人接受度，重點避開明顯肉塊。",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=%E6%A1%9C%E3%81%AE%E9%A6%AC%E5%A0%B4%20%E5%9F%8E%E5%BD%A9%E8%8B%91",
        category: "shop",
      },
      {
        time: "14:20 - 17:30",
        place: "上通與下通商店街無障礙雙拱廊 ＆ 一心堂老舖 / SWISS 外帶",
        move: "完全步行穿梭，悠然自得",
        plan: "兩旁皆為免稅大藥妝鋪，寬大不淋雨！逛街中途把一心堂老舖列為必去，外帶三種泡芙；也可順手到熊本老字號洋菓子 SWISS 外帶蛋糕，晚上帶回 REF 飯店分食。截圖上的上通／下通店家放在這段處理：MUJI、NITORI、Seria、Can Do、DAISO、Standard Products、3COINS、Sports Alpen、Don Quijote，依體力分組逛。",
        memo: "建議車子依舊安留 REF 免費停放。一心堂老舖優先買三種泡芙，列為本段必去甜點點位；SWISS 則作為蛋糕外帶補充。截圖店家取捨：MUJI/NITORI 看生活用品，Seria/Can Do/DAISO/Standard Products/3COINS 看百元與雜貨，Sports Alpen 看運動用品，Don Quijote 放最後採買零食與藥妝。SWISS 高人氣優先點餐指引｜不限飲食：1. 鮮奶油草莓蛋糕，原因是洋菓子店經典人氣款，長輩小孩都容易接受；2. 季節水果蛋糕，原因是清爽、拍照與分食都合適；3. 巧克力蛋糕，原因是外帶較耐放，也是不敗熱門口味。無肉塊：布丁、泡芙或小份杯裝甜點；蛋奶與吉利丁可依個人接受度，重點避開明顯肉塊。",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=SWISS%20%E8%9B%8B%E7%B3%95%20%E7%86%8A%E6%9C%AC%20%E4%B8%8B%E9%80%9A",
        category: "shop",
      },
      {
        time: "18:00 - 19:40",
        place: "勝烈亭 新市街本店 - 炸豬排大名盛宴",
        move: "步行自下通返回新市街僅 5 分鐘",
        plan: "極上黑豬炸肉排，外層黃金酥脆、肉質多汁柔嫩爆汁，對老少皆是毫不費力的嚼勁！這是一定得吃過一輪的日本百名神店第一位！",
        memo: "建議車留飯店，直接步行前往。勝烈亭高人氣優先點餐指引｜不限飲食：1. 鹿兒島六白黑豚里脊豬排定食，原因是高階招牌方向，肉味濃、脂香明顯；2. 菲力豬排定食，原因是炸豬排店經典人氣部位，口感較嫩；3. 炸蝦或綜合炸物定食，原因是熱門替代選項，不想全吃豬排時可換口味。無肉塊：白飯、高麗菜、漬物與味噌湯；主菜豬排或炸蝦分給同行者，味噌湯可接受魚介高湯。",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=%E5%8B%9D%E7%83%88%E4%BA%AD%20%E6%96%B0%E5%B8%82%E8%A1%97%E6%9C%AC%E5%BA%97",
        category: "food",
      },
      {
        time: "20:00 之後",
        place: "REF 飯店大廳打包行李 ＆ 甜點 / 資さんどん宵夜備案",
        move: "步行走回",
        plan: "在房間打包行囊，把彩妝與手信妥善折箱、封底膠。把外帶的一心堂老舖三種泡芙與 SWISS 蛋糕當最後一晚甜點分食；若有人還想吃熱食，資さんどん作為宵夜備案。再次核查護照無缺，明天準時起飛！",
        memo: "確認每箱大型行裝不超限。泡芙與蛋糕若吃不完先放房內冰箱；資さんどん只作備案，不特地繞遠。確認加油、Toyota 還車單、ETC文件已備齊放在手提袋內。",
        category: "rest",
      },
    ],
  },
  {
    dayNum: 6,
    date: "2026/07/09",
    weekday: "四",
    title: "還車與返台",
    subTitle: "滿油快速還車、安檢歸航溫馨家門",
    hotel: "溫暖的家",
    mainTheme: "滿油加油 ｜ Toyota專車接駁 ｜ 圓滿返台",
    note: "回程依航班資訊：11:55 熊本機場，13:20 星宇桃機一航廈。草帽海賊團雕像不排入正式行程，只放旅行備註供臨時查地圖；返台日以加油、還車、登機為優先。",
    meals: {
      breakfast: "REF 飯店早朝朝食或熊本機場便利超商 7-11 麵包、夾心熱狗、熱拿鐵與 ASO 米其林鮮奶",
      lunch: "星宇 JX847 機上由星級主廚團隊特製的「手作日式牛壽喜燒飯」或「胡麻鮮嫩雞排飯」配經典冷泡茶",
      dinner: "返台後溫暖的家，吃最熟悉的台灣家鄉味或排骨飯，洗淨塵埃"
    },
    weatherForecast: "7/9 熊本市區與機場約 26°C~33°C，返台日重點是早出發、滿油還車、避開高溫拖行李。當天主要在飯店、車內、機場航站、飛機客艙與桃園機場等室內移動，請讓長輩和小朋友先進冷氣空間。",
    rainBackup: "返台日不加任何景點。若下雨，Toyota 免費接駁與機場動線多有遮蔽；若高溫，行李搬運要分工，長輩、小孩與證件手提包優先進航廈。所有時間都保留給加油、還車、登機與托運。",
    gasStationTip: "⚠️【最重要的一站：滿油還車加油站】！必須在 Toyota 熊本空港店 3 公里半徑內將車加滿 Regular 常規無鉛油槍。推薦加油站：【ENEOS 熊本空港SS】（一分鐘抵達），結帳跟加油員說『レギュラー、満探 (Regular, Mantan!)』。加油後，務必向加油員索取實體紙本「滿油收據 (Ryoshusho)」，還車拿給租車櫃檯核對才算過關！",
    items: [
      {
        time: "07:45 - 08:25",
        place: "REF Kumamoto 飯店辦理 check-out ＆ 行李上車",
        move: "退房、行李堆入後備箱、準時出發",
        plan: "朝食簡單使用或機場用餐。確認證件、行動電源均未落入床底。設定機場 Toyota 為導航主站。",
        memo: "注意 08:00 可能恰逢熊本市區上班高峰期、可能會有微塞車，提早半小時上路更有保證！",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=REF%20Kumamoto%20by%20VESSEL%20HOTELS",
        category: "car",
      },
      {
        time: "08:25 - 09:35",
        place: "熊本市區 → 熊本機場周邊（預留油資加油）",
        move: "自駕約 45 - 60 分鐘車程",
        plan: "上高速口或走平面。在臨近還車點 3 公里內的加油站把車子加滿 Regular 常規無鉛（記住喊 Mantan，Regular滿油）。",
        memo: "⚠️日本加油一般需滿油還車，請向加油員工所索取實體滿油收據，還車時需仔細核對明細發票。",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=ENEOS%20%E7%86%8A%E6%9C%AC%E7%A9%BA%E6%B8%AFSS",
        category: "car",
      },
      {
        time: "09:35 - 10:15",
        place: "TOYOTA 租車還車還所 ＆ 免費大接駁航廈",
        move: "Toyota還車、專車接駁至航廈大門 (約 5 分鐘)",
        plan: "在還車口把車移交。工作人員秒查車體外觀、油表收據、ETC扣款。全家拎大件行李上豐田免費大型中巴接駁，抵達航廈。",
        memo: "停車/導航：Toyota 熊本機場店，滿油後直接還車。拿好所有的手機和重要證件，再三過關！",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Toyota%20Rent%20a%20Car%20Kumamoto%20Airport",
        category: "car",
      },
      {
        time: "10:15 - 11:55",
        place: "熊本機場國際航廈登機 ＆ 星宇 JX847 起飛回台",
        move: "辦理登機、托運大件、查票安檢",
        plan: "辦理 JX847 入住。托運超大免稅藥妝箱、折疊嬰兒飛框。出境後，在熊本免稅機場店購買特產，起飛回台！",
        memo: "航班資訊: 星宇航空 JX847 (11:55 起飛 -> 13:20 抵達桃園 T1)。圓滿美滿、回憶一生的九州幸福之行！",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=%E7%86%8A%E6%9C%AC%E7%A9%BA%E6%B8%AF%20Kumamoto%20Airport",
        category: "flight",
      },
    ],
  },
];

export const TRAVEL_GUIDE_INFO = {
  shopping: [
    {
      title: "【ONE PIECE 熊本復興】草帽海賊團 10 座雕像地圖整理",
      description: "10 座雕像全部改放備註，不排進每日正式行程，也不放進每日自駕路線圖。若現場真的想順手查，直接用下列關鍵字開 Google Maps；遇到大雨、延誤或長輩小孩疲累時不要特地繞。",
      tips: [
        "娜美像：搜尋「俵山交流館 萌の里 ナミ像」。靠近熊本機場往南阿蘇、MERUKORO PAN-KOUBOU 方向，通常屬 Day 1 路線旁支。",
        "烏索普像：搜尋「JR 阿蘇駅前 ウソップ像」。靠近 ASO MILK FACTORY、道の駅 阿蘇，約 10 分鐘車程內。",
        "佛朗基像：搜尋「高森駅前 フランキー像」。靠近高森町 やま康、高森湧水トンネル公園，高森午餐附近最順。",
        "羅賓像：搜尋「旧東海大学阿蘇キャンパス ロビン像」或「KIOKU ロビン像」。靠近南阿蘇、白川水源方向，屬 Day 3 南阿蘇段備查點。",
        "路飛像：搜尋「熊本県庁 ルフィ像」。靠近水前寺成趣園，市區東側移動時最近。",
        "喬巴像：搜尋「熊本市動植物園 チョッパー像」。靠近水前寺成趣園、熊本市東區，比熊本城和上通下通更偏東。",
        "山治像：搜尋「ミナテラス 益城町 サンジ像」。靠近熊本機場與益城町，從熊本市區過去會偏離購物動線。",
        "布魯克像：搜尋「御船町ふれあい広場 ブルック像」。靠近御船町、益城町南側，適合只作地圖備註。",
        "吉貝爾像：搜尋「住吉海岸公園 ジンベエ像」。靠近宇土市海邊，離熊本市區較遠，不建議壓縮熊本城和上通下通去拍。",
        "索隆像：搜尋「大津中央公園 ゾロ像」。靠近大津町、熊本機場與 Toyota 熊本空港店方向，返台日仍以加油還車為優先。"
      ]
    },
    {
      title: "【熊本最強兩大拱廊商圈】上通 ＆ 下通商店街",
      description: "這條長約 1 公里上無雨巨型遮雨棚商店街，好買、好逛且不怕日曬雨淋。這裡有各大藥妝松本清、Daikoku大國、杉藥局，以及大型百貨、百元店、各種熊本熊文創周邊。截圖標註的 MUJI、NITORI、Seria、Can Do、DAISO、Standard Products、3COINS、Sports Alpen、Don Quijote 都歸在這段熊本逛街行程。",
      tips: [
        "大國藥妝 (Daikoku)：一般藥品通常這家最便宜，常有中文店員服務，滿額可直接免稅退稅加打折。",
        "鶴屋百貨 (Tsuruya)：位於下通旁，這是有百年歷史的經典百貨，也是『熊本熊廣場 KUMAmon Square』的所在地，定時可以看熊本熊部長現場熱舞！",
        "Sugi 杉藥局：美妝保養與面膜款式最齊全，走精質感陳設，逛起來較舒服。",
        "截圖店家分工：MUJI/NITORI 生活用品，Seria/Can Do/DAISO/Standard Products/3COINS 雜貨，Sports Alpen 運動用品，Don Quijote 晚間採買。"
      ]
    },
    {
      title: "【熊本站順路購物】AMU PLAZA 熊本周邊",
      description: "熊本站商圈安排在 7/7 午餐與 AMU PLAZA 熊本段，不和 7/8 上通下通硬擠在一起。截圖標註的 UNIQLO、GU、BEAMS、BicCamera 歸在這段處理。",
      tips: [
        "UNIQLO / GU：需要補夏季衣物、童裝或行李箱內替換衣物時優先。",
        "BicCamera：看小家電、藥妝、相機與充電配件，適合和 AMU PLAZA 同段分組逛。",
        "BEAMS：日牌服飾選逛，不列為必買，避免拖長午餐後移動。"
      ]
    },
    {
      title: "【文青伴手禮天堂】櫻之馬場 城彩苑",
      description: "位於熊本城山腳下的城彩苑，集結了熊本縣內 23 家最具代表性的老字號名店，一條街能吃遍全熊本特色點心，包裝精美，為饋贈親友的首選。",
      tips: [
        "旬彩館：特產伴手禮總匯！必買『譽之陣太鼓』（紅豆年糕裹著Q彈麻糬）、『武者返』小酥餅、熊本限定版拉麵與熊本熊吊飾。",
        "海膽可樂餅 (うにコロッケ)：皮酥內軟，爆漿的海膽香氣在舌尖散開，超級美味！",
        "馬肉可樂餅：想嘗試日本馬肉（櫻肉）又心存疑慮的人，這是最容易入口的安全神級小吃。"
      ]
    },
    {
      title: "【阿蘇限定補給站】道の駅 阿蘇 (道之驛阿蘇)",
      description: "這是自駕必停的日本國道服務特產站，全站販售阿蘇當地農家新鮮蔬果與熟食便當。Day 1 已列入 ASO MILK FACTORY 周邊午餐候選地圖點；若赤牛丼名店排隊太長，道の駅 阿蘇是最穩的雨天午餐與補給備案。",
      tips: [
        "ASO MILK (阿部牧場)：獲得過食品界諾貝爾獎認證的米其林三星鮮乳，極度醇厚生甜，必買原味鮮乳與香濃布丁！",
        "阿蘇赤牛便當：嚴選阿蘇山特有赤牛肉，肉質帶有天然草草香！熟食區下午五點後會打折，買來當晚餐CP值極高。",
        "阿蘇高菜 (Takana)：日本三大醬菜之一，高菜香氣滿溢，阿蘇高菜飯糰長輩最愛。"
      ]
    },
    {
      title: "【阿蘇乳製品甜點】ASO MILK FACTORY",
      description: "阿部牧場直營的乳製品與甜點補給點，正式排在 Day 1 大雨行程，作為取車後的午餐、甜點、上廁所與室內休息主點。",
      tips: [
        "第一天下大雨時，這裡比白川水源、草千里或雕像短停穩得多；先讓長輩、小孩、嬰兒車在室內安定下來。",
        "優先買 ASO MILK 牛奶、優格、布丁、起司、霜淇淋與 ASOMILKUCHEN 年輪蛋糕，午餐與下午甜點一次處理。",
        "官方資訊：Shop / Cafe 9:30-18:00，地址為熊本県阿蘇市小里781；出發前仍以 Google Maps 或官方頁確認當日營業。",
        "冷藏品買完要放保冷袋，接著還會去 MERUKORO、CAN LI ASSO 與高森方向，車上溫度要注意。"
      ]
    }
  ],
  dining: [
    {
      title: "【Day 1 午餐候選比較】ASO MILK FACTORY 周邊赤牛丼與雨天餐點",
      description: "全部已列到 Day 1 地圖；現場依排隊、雨勢、停車與孩子狀況決定。",
      details: "IMAKIN いまきん食堂：名氣最高、經典あか牛丼 / 牛排丼，但排隊與售完風險最高。あか牛丼いわさき：赤牛丼主題明確，動線比名店務實，仍需確認定休與售完。あか牛丼専門店 ごとう屋 阿蘇店：赤牛丼專門，だご汁、高菜飯等地方味完整，位置較往阿蘇神社 / 宮地方向。Lion Curry：不是赤牛丼主線，但小孩想吃咖哩或名店排隊太久時很實用。道の駅 阿蘇：便當、熟食、廁所、伴手禮一次處理，名店感最低但最省腦。ASO MILK FACTORY：最適合雨天休息、甜點與乳製品；若不堅持赤牛丼，直接在這裡吃最舒服。"
    },
    {
      title: "【Day 1 晚餐候選比較】山麓キッチン與高森 / 南阿蘇熟食備案",
      description: "山麓キッチン列為正式晚餐；Frein 超市、丸福 高森店、南阿蘇迷你超市已列到 Day 1 地圖，作為雨太大、排隊或孩子累了時的快撤選項。",
      details: "山麓キッチン：最像正式晚餐，適合真的坐下來吃熱食；缺點是排隊或雨勢太大時移動成本較高。Frein 高森店：最穩的超市備案，熟食、便當、飲料、早餐補給與日用品一次買；缺點是太晚可能熱門熟食售完。丸福 高森店：地方感較強，適合買熟食或配菜；缺點是品項與營業狀況要當天確認。南阿蘇迷你超市：最適合快買快回 CAN LI ASSO；缺點是選擇可能比大型超市少。"
    },
    {
      title: "【拉麵傳奇】熊本拉麵黑亭 熊本車站本店",
      description: "創立於昭和32年的黑亭拉麵，是熊本豚骨拉麵的開山鼻祖之一。與一般博多拉麵不同，熊本拉麵的核心在於『黑蒜油與炸蒜酥』的完美調和。",
      details: "豚骨湯頭使用豬骨小火慢燉，濃郁卻不顯油膩。上桌前淋上特製慢火提煉的焦黑熟蒜頭油，表面撒上一層金黃焦香細碎蒜頭酥。焦蒜香氣直衝腦袋，搭配帶有天然麥香的中粗麵條，每一口都充滿層次感！建議搭配一碗糖心蛋，長輩也讚不絕口！"
    },
    {
      title: "【全日本炸豬排天花板】勝烈亭 新市街本店",
      description: "連續入選多屆 Tabelog 豬排百名店，是九州乃至全日本排名最頂尖的炸豬排專門店。其嚴選的豬肉肉質細緻、含汁量超高。",
      details: "最頂級推薦『鹿兒島六白黑豬肉』。裹上勝烈亭自家特製的大顆粒生麵包粉，放入精選植物油慢溫酥炸，保證麵衣金黃酥脆立體不乾澀，裡頭的里脊或菲力豬肉則保持完美的粉嫩半熟與驚人肉汁。客人可以自己手搗碗中研磨金黃芝麻、淋上特製黑豬排醬，這對小孩而言也是一項有趣又極度美味的互動用餐體驗。"
    },
    {
      title: "【必去甜點】一心堂老舖 三種泡芙",
      description: "排在 7/8 上通與下通逛街段，當作必去甜點點位，不另外開車繞路。",
      details: "到店優先外帶三種泡芙，和 SWISS 蛋糕一起作為最後一晚回 REF 飯店分食的甜點。若現場排隊或品項售完，保留 SWISS 蛋糕作替代甜點。"
    },
    {
      title: "【宵夜備案】資さんどん",
      description: "熊本市區晚間熱食備案，不排成正式晚餐，避免影響原本天ぷら たかお與勝烈亭安排。",
      details: "適合回飯店後仍想吃烏龍麵、丼飯、關東煮或小份熱食時使用。出發前用 Google Maps 搜尋熊本市區最近分店與當日營業時間，只選步行或短程移動可達的店。"
    },
    {
      title: "【南阿蘇窯烤極致】 Bakery MERUKORO 手作麵包店",
      description: "深藏於南阿蘇綠意山林下的高人氣窯烤麵包店。選用最純淨的阿蘇山火山湧水、在地自產高級小麥揉捏發酵，深受家庭喜愛。",
      details: "店內充滿麵包剛出爐的極致奶油焦香。必點招牌可頌麵包，酥皮層次高達 20 層以上，輕咬一口碎屑掉滿地。每日限量的鮮乳夾心包、手作生乳塔與無花果天然酵母大歐包，更是長途駕駛時車內最棒的小零食補給。"
    }
  ],
  driving: [
    {
      title: "「左駕改右駕、行車靠左」黃金防呆守則",
      content: "日本行車方向與台灣相反，為『靠左行駛、右駕』。自駕上路三大防呆字訣：1.『轉彎慢行，小轉左、大轉右』。2.『雨刷與方向燈相反』，若天晴時突然刷雨刷，別害羞，提醒自己路口要轉彎了。3. 始終讓駕駛副駕駛側（靠車身中間線）與對向車輛相鄰，偏右側看路。"
    },
    {
      title: "重要的日本道路標誌與禮儀",
      content: "路口遇到紅底倒三角形、寫著白色『止まれ (Tomare)』的停止線，車輪『必須完全靜止停止三秒』，探頭看無左右來車方可前行，警察抓得很嚴。在路口轉彎時，務必『行人第一優先路權』。看到救護車或黃色工程車，請往左靠慢行禮讓。"
    },
    {
      title: "加油步驟與油資結算指南",
      content: "租車合約規定『滿油還車』。在還車前 3 公里內找加油站。一般家庭車加『Regular (紅色油槍，日語：レギュラー)』。加滿油請向店員索取實體加油發票發票，Toyota 還車人員會現場仔細核對發票上的時間 and 地點以作查驗。"
    },
    {
      title: "ETC 與 收費高速公路 (高速道路) 使用",
      content: "取車時 Toyota 租車已隨附 ETC 卡，走高速公路時請走標註紫色的『ETC專用通道』。車速降至 20km/h 以下依欄杆抬起通過。還車時工作人員會讀取 ETC 卡上儲存的所有行車路段，並在豐田櫃檯一併刷卡結算通行費。"
    }
  ],
  safety: [
    {
      title: "7/4-7/9 天氣與全家體力總則",
      content: "本趟是兩位長輩、四位年輕人與一位近兩歲小朋友同行，所有戶外點都用「看天氣才加分，不為景點硬撐」處理。7/4-7/6 雨與雷雨風險高，戶外步道只小雨短停；若熊本縣發布線狀降水帯、土砂災害警戒、河川氾濫或キキクル顯示危險度升高，取消山路、水邊、步道與展望點。7/7 阿蘇山區可能熱又有午後雷雨，上山前查雨雲雷達；7/8-7/9 熊本市區約 33°C，熊本城早上去，中午後進商場與拱廊。每 60-90 分鐘安排冷氣、廁所、喝水與坐下休息；孩子睡著、長輩鞋襪濕、開始打雷、路面濕滑、車程延誤任一發生，就取消戶外點。"
    },
    {
      title: "🔥 阿蘇火山中岳火口實時管制確認（2026/7 現況：Lv.2 封閉）",
      content: "【2026/7 確認現況】自 2026/06/21 噴火警戒升至 Lv.2（火口周辺規制）：中岳火口 1km 立入禁止、上山的阿蘇山公園道路（收費）封閉、火口見學停止，本趟確定無法上火山口；火口內另有直升機事故，火口見學暫停。Day 1 已改 ASO MILK FACTORY 與高森雨天路線；Day 4 阿蘇日只排草千里 Green Park、阿蘇火山博物館、大觀峰、瀬の本與黑川短停，不等火山口。阿蘇火山仍會排放二氧化硫等氣體，管制分為【青(可上山)、黃(老人氣喘呼吸道敏感者停)、紅(全面封閉)】。出發當天仍務必開『阿蘇火山火口規制情報』(aso-volcano.jp) 實時查看，切勿強行上山。"
    },
    {
      title: "砂千里之濱與阿蘇火山口管制備案（2026/7 更新）",
      content: "【2026/7 更新】砂千里ヶ浜因緊急工事 6/15–7/31 立入禁止，本趟不安排步行進入。Day 1 午餐主點改 ASO MILK FACTORY 周邊候選，含 IMAKIN いまきん食堂、あか牛丼いわさき、ごとう屋、Lion Curry 與道の駅 阿蘇；白川水源不放第一天傍晚。Day 4 才走草千里 Green Park、阿蘇火山博物館、大觀峰、瀬の本與黑川短停；大雨或濃霧時縮短戶外，提早回熊本市區。"
    },
    {
      title: "高千穗峽步道與長輩兒童防護",
      content: "高千穗峽改以步道散策與真名井瀑布拍照為主。峽谷步道部分路面濕滑、階梯較多，長輩請慢行，小孩建議由大人牽扶；若遇大雨或水位上升，立即縮短停留並改往高千穗神社或室內午餐。"
    },
    {
      title: "🎒 垃圾分類與車內整潔 (環保自學)",
      content: "日本公共場所、街道幾乎沒有一般的公共垃圾桶。一路上自駕產生的寶特瓶、點心包裝紙、衛生紙，請在車內備好塑膠袋收納。在每天抵達便利商店、道の駅特產店或飯店退房時，在分類回收設施中將寶特瓶、鐵罐、一般垃圾分類丟棄。愛護日本好山好水！"
    }
  ]
};

export const COMMON_PHRASES: Phrase[] = [
  { japanese: "こんにちは", romaji: "Konnichiwa", meaning: "你好 / 午安 (通用問候)", category: "greeting" },
  { japanese: "ありがとうございます", romaji: "Arigatou gozaimasu", meaning: "非常感謝 (得體禮貌)", category: "greeting" },
  { japanese: "すみません", romaji: "Sumimasen", meaning: "不好意思 / 請問 (叫店員、讓路必備)", category: "greeting" },
  { japanese: "これ、いくらですか？", romaji: "Kore, ikura desu ka?", meaning: "請問這個多少錢？", category: "shopping" },
  { japanese: "免税（めんぜい）はできますか？", romaji: "Menzei wa dekimasu ka?", meaning: "請問這裡可以辦免稅退稅嗎？", category: "shopping" },
  { japanese: "お会計（かいけい）をお願いします", romaji: "Okaikei o onegai shimasu", meaning: "請問，麻煩請幫我結帳。", category: "shopping" },
  { japanese: "おすすめはどれですか？", romaji: "Osume wa dore desu ka?", meaning: "請問店家推薦什麼招牌菜色呢？", category: "dining" },
  { japanese: "お水をいただけますか？", romaji: "Omizu o itadakemasu ka?", meaning: "不好意思，可以給我們一些開水嗎？", category: "dining" },
  { japanese: "レギュラーを満タンでお願いします", romaji: "Reguryā o mantan de onegai shimasu", meaning: "請幫我加滿常規（紅槍）無鉛汽油 (加油站員工用)", category: "transit" },
  { japanese: "チャイルドシートは2列目に取り付けできますか？", romaji: "Chairudo shīto wa niretsume ni toritsuke dekimasu ka?", meaning: "兒童安全座椅可以裝在第二排嗎？", category: "transit" },
  { japanese: "トイレはどこですか？", romaji: "Toire wa doko desu ka?", meaning: "請問洗手間（廁所）在哪裡？ (超實用！)", category: "emergency" },
  { japanese: "大丈夫（だいじょうぶ）です", romaji: "Daijoubu desu", meaning: "沒關係 / 沒問題 / 不用了 (婉拒塑膠袋、收據時用)", category: "transit" }
];

export const INITIAL_CHECKLIST: ChecklistItem[] = [
  // Essentials
  { id: "e1", text: "護照、旅遊行程手冊實體列印本及 Visit Japan Web QR Code 截圖", category: "essential", checked: false },
  { id: "e2", text: "台灣護照 ＋ 台灣駕照正本 ＋ 日文譯本 (Toyota 租車取車要查)", category: "essential", checked: false },
  { id: "e3", text: "信用卡與足量日圓現金 (部分山區或特產店、售票口僅收現金)", category: "essential", checked: false },
  { id: "e4", text: "日本上網 eSIM 或實體 SIM 卡、出境保險投保證明單", category: "essential", checked: false },
  
  // Electronics
  { id: "el1", text: "手機、相機、行動電源 ＆ 雙向充電器與多孔連接線", category: "electronics", checked: false },
  { id: "el2", text: "車用手機支架、車充轉接頭 (方便導覽看路線與播放音樂)", category: "electronics", checked: false },
  
  // Clothing
  { id: "c1", text: "薄外套與遮陽防曬帽 (阿蘇山及高千穗山區早晚防風透涼)", category: "clothing", checked: false },
  { id: "c2", text: "好走不易滑的運動鞋 (大觀峰、白川水源、高千穗峽步道與雨天停車場路面可能濕滑)", category: "clothing", checked: false },
  { id: "c3", text: "替換乾衣物多件、雨傘/雨衣 (高千穗峽步道與阿蘇山區晴雨兩用)", category: "clothing", checked: false },
  { id: "c4", text: "行李上限：1 台嬰兒車、3 個 29 寸大行李箱、1 個大型手提旅行包；不要帶登機箱或其他行李箱", category: "clothing", checked: false },
  
  // Pharmacy
  { id: "p1", text: "常用感冒藥、腸胃藥、創可貼 ＆ 暈車藥 (山路連綿轉彎極多)", category: "pharmacy", checked: false },
  { id: "p2", text: "防蚊液、防蚊貼、兒童退燒貼", category: "pharmacy", checked: false },
  
  // Child / Longterm
  { id: "ch1", text: "保溫水壺、防曬乳、濕紙巾/乾洗手", category: "child", checked: false },
  { id: "ch2", text: "長輩關節保健品 ＆ 小孩備用衣服多帶一套", category: "child", checked: false }
];
