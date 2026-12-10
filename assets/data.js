const UPDATE_TIME = "2026-12-10 08:08";
const THS_HOT = [
  {
    "name": "量子科技",
    "rise": 1.45,
    "rate": 0,
    "tag": "6家涨停",
    "hotTag": "10天9次上榜",
    "rankChg": 0,
    "etfName": "云计算ETF",
    "code": "885730"
  },
  {
    "name": "华为昇腾",
    "rise": 1.09,
    "rate": 0,
    "tag": "2家涨停",
    "hotTag": "连续11天上榜",
    "rankChg": 0,
    "etfName": "软件ETF",
    "code": "886058"
  },
  {
    "name": "存储芯片",
    "rise": 2.0,
    "rate": 0,
    "tag": "5家涨停",
    "hotTag": "连续301天上榜",
    "rankChg": 0,
    "etfName": "芯片ETF",
    "code": "886042"
  },
  {
    "name": "白酒概念",
    "rise": 3.18,
    "rate": 0,
    "tag": "4家涨停",
    "hotTag": "7天6次上榜",
    "rankChg": 0,
    "etfName": "食品饮料ETF",
    "code": "885525"
  },
  {
    "name": "人形机器人",
    "rise": 0.99,
    "rate": 0,
    "tag": "6家涨停",
    "hotTag": "连续40天上榜",
    "rankChg": 0,
    "etfName": "机器人ETF",
    "code": "886069"
  },
  {
    "name": "乳业",
    "rise": 4.13,
    "rate": 0,
    "tag": "2家涨停",
    "hotTag": "5天3次上榜",
    "rankChg": 0,
    "etfName": "食品饮料ETF",
    "code": "885462"
  },
  {
    "name": "共封装光学(CPO)",
    "rise": 1.25,
    "rate": 0,
    "tag": "3家涨停",
    "hotTag": "连续348天上榜",
    "rankChg": 0,
    "etfName": "科创创业人工智能ETF",
    "code": "886033"
  },
  {
    "name": "芯片概念",
    "rise": 1.44,
    "rate": 0,
    "tag": "15家涨停",
    "hotTag": "连续58天上榜",
    "rankChg": 0,
    "etfName": "芯片ETF",
    "code": "885756"
  },
  {
    "name": "数字货币",
    "rise": 2.15,
    "rate": 0,
    "tag": "4家涨停",
    "hotTag": "10天8次上榜",
    "rankChg": 1,
    "etfName": "金融科技ETF",
    "code": "885866"
  },
  {
    "name": "光刻机",
    "rise": 1.13,
    "rate": 0,
    "tag": "1家涨停",
    "hotTag": "10天10次上榜",
    "rankChg": -1,
    "etfName": "半导体设备ETF",
    "code": "886054"
  },
  {
    "name": "猪肉",
    "rise": 2.65,
    "rate": 0,
    "tag": "",
    "hotTag": "10天9次上榜",
    "rankChg": 1,
    "etfName": "农牧渔ETF",
    "code": "885573"
  },
  {
    "name": "国家大基金持股",
    "rise": 1.65,
    "rate": 0,
    "tag": "1家涨停",
    "hotTag": "10天9次上榜",
    "rankChg": -1,
    "etfName": "芯片ETF",
    "code": "885893"
  },
  {
    "name": "网络安全",
    "rise": 1.46,
    "rate": 0,
    "tag": "7家涨停",
    "hotTag": "10天9次上榜",
    "rankChg": 0,
    "etfName": "云计算ETF",
    "code": "885459"
  },
  {
    "name": "创新药",
    "rise": 1.62,
    "rate": 0,
    "tag": "",
    "hotTag": "连续178天上榜",
    "rankChg": 0,
    "etfName": "科创创新药ETF",
    "code": "886015"
  },
  {
    "name": "机器人概念",
    "rise": 1.18,
    "rate": 0,
    "tag": "12家涨停",
    "hotTag": "连续39天上榜",
    "rankChg": 0,
    "etfName": "机器人ETF",
    "code": "885517"
  },
  {
    "name": "PCB概念",
    "rise": 1.44,
    "rate": 0,
    "tag": "3家涨停",
    "hotTag": "连续171天上榜",
    "rankChg": 0,
    "etfName": "消费电子ETF",
    "code": "885959"
  },
  {
    "name": "商业航天",
    "rise": 0.87,
    "rate": 0,
    "tag": "2家涨停",
    "hotTag": "连续277天上榜",
    "rankChg": 0,
    "etfName": "卫星ETF",
    "code": "886078"
  },
  {
    "name": "算力租赁",
    "rise": 1.24,
    "rate": 0,
    "tag": "4家涨停",
    "hotTag": "连续26天上榜",
    "rankChg": 0,
    "etfName": "创业板算力ETF",
    "code": "886050"
  },
  {
    "name": "冰雪产业",
    "rise": 3.08,
    "rate": 0,
    "tag": "4家涨停",
    "hotTag": "5天4次上榜",
    "rankChg": 0,
    "etfName": "旅游ETF",
    "code": "885825"
  },
  {
    "name": "华为概念",
    "rise": 1.27,
    "rate": 0,
    "tag": "10家涨停",
    "hotTag": "连续11天上榜",
    "rankChg": 0,
    "etfName": "通信ETF",
    "code": "885806"
  }
];
const THS_EVENTS = [
  {
    "title": "11月份居民消费价格同比上涨0.6%",
    "desc": "",
    "heat": 555037,
    "direction": "大消费",
    "themes": [
      "零售",
      "啤酒概念",
      "乳业",
      "旅游及酒店",
      "白酒",
      "饮料制造",
      "食品加工制造",
      "免税店",
      "美容护理"
    ],
    "stocks": [
      {
        "name": "西域旅游",
        "code": "300859",
        "chg": 20.009785
      }
    ]
  },
  {
    "title": "新修订版售电公司管理办法正式发布 万亿级电力零售市场迎来“拼能力”时代",
    "desc": "",
    "heat": 382991,
    "direction": "电力",
    "themes": [
      "电力",
      "绿色电力"
    ],
    "stocks": [
      {
        "name": "新特电气",
        "code": "301120",
        "chg": 11.524164
      }
    ]
  },
  {
    "title": "千亿市场商机显现 国产冰雪装备竞速新冰雪季",
    "desc": "",
    "heat": 351715,
    "direction": "冰雪产业",
    "themes": [
      "冰雪产业"
    ],
    "stocks": [
      {
        "name": "西域旅游",
        "code": "300859",
        "chg": 20.009785
      }
    ]
  },
  {
    "title": "抗量子密码”炒得火热 业绩兑现却还没“上桌",
    "desc": "",
    "heat": 318296,
    "direction": "后量子密码",
    "themes": [
      "后量子密码"
    ],
    "stocks": [
      {
        "name": "恒宝股份",
        "code": "002104",
        "chg": 10.029499
      }
    ]
  },
  {
    "title": "元宇宙领域大消息，数字人“身份证”来了",
    "desc": "",
    "heat": 300584,
    "direction": "数字人",
    "themes": [
      "虚拟数字人",
      "元宇宙"
    ],
    "stocks": [
      {
        "name": "数字政通",
        "code": "300075",
        "chg": 13.507109
      }
    ]
  },
  {
    "title": "存储芯片板块活跃，WSTS、花旗、美银一致看好存储",
    "desc": "",
    "heat": 254625,
    "direction": "存储芯片",
    "themes": [
      "存储芯片",
      "半导体",
      "光刻机"
    ],
    "stocks": [
      {
        "name": "臻宝科技",
        "code": "688797",
        "chg": 20.0
      }
    ]
  },
  {
    "title": "美联储加息25个基点 贵金属V型反转",
    "desc": "",
    "heat": 183667,
    "direction": "贵金属",
    "themes": [
      "贵金属",
      "黄金概念",
      "白银"
    ],
    "stocks": [
      {
        "name": "合百集团",
        "code": "000417",
        "chg": 5.996759
      }
    ]
  },
  {
    "title": "《流浪地球 3》官宣定档大年初一",
    "desc": "",
    "heat": 144648,
    "direction": "影视院线",
    "themes": [
      "影视院线"
    ],
    "stocks": [
      {
        "name": "上海电影",
        "code": "601595",
        "chg": 4.361371
      }
    ]
  },
  {
    "title": "可控核聚变再迎突破 上市公司多路径淘金",
    "desc": "",
    "heat": 135941,
    "direction": "可控核聚变",
    "themes": [
      "可控核聚变"
    ],
    "stocks": [
      {
        "name": "新研股份",
        "code": "300159",
        "chg": 7.860262
      }
    ]
  },
  {
    "title": "日本政府明年1月起加强军民两用技术出口管理",
    "desc": "",
    "heat": 114349,
    "direction": "稀土反制",
    "themes": [
      "稀土永磁"
    ],
    "stocks": [
      {
        "name": "北矿科技",
        "code": "600980",
        "chg": 4.526988
      }
    ]
  }
];
const XGT_HOT = [];
const PREV_RECOMMENDED = [];
const CHEAP_STOCKS = [
  {
    "code": "600839",
    "name": "四川长虹",
    "hot_rank": 1,
    "hot_rank_chg": 4,
    "stock_cnt": 5774,
    "price": "8.75",
    "change": "3.67",
    "market_id": "17",
    "circulate_market_value": "40380888000.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": []
  },
  {
    "code": "002086",
    "name": "东方海洋",
    "hot_rank": 4,
    "hot_rank_chg": -1,
    "stock_cnt": 5774,
    "price": "6.64",
    "change": "7.27",
    "market_id": "33",
    "circulate_market_value": "10497649200.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": []
  },
  {
    "code": "002685",
    "name": "华东重机",
    "hot_rank": 6,
    "hot_rank_chg": 16,
    "stock_cnt": 5774,
    "price": "9.35",
    "change": "10.00",
    "market_id": "33",
    "circulate_market_value": "9420960100.00",
    "change_type": "1",
    "change_section": 1,
    "change_days": 1,
    "change_reason": "GPU芯片",
    "xgb_concepts": []
  },
  {
    "code": "002197",
    "name": "证通电子",
    "hot_rank": 11,
    "hot_rank_chg": 1,
    "stock_cnt": 5774,
    "price": "11.15",
    "change": "1.36",
    "market_id": "33",
    "circulate_market_value": "5954100100.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": []
  },
  {
    "code": "002456",
    "name": "欧菲光",
    "hot_rank": 12,
    "hot_rank_chg": 2,
    "stock_cnt": 5774,
    "price": "6.44",
    "change": "1.26",
    "market_id": "33",
    "circulate_market_value": "21361510000.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": []
  },
  {
    "code": "002148",
    "name": "北纬科技",
    "hot_rank": 13,
    "hot_rank_chg": 29,
    "stock_cnt": 5774,
    "price": "8.87",
    "change": "10.05",
    "market_id": "33",
    "circulate_market_value": "4000606000.00",
    "change_type": "1",
    "change_section": 1,
    "change_days": 1,
    "change_reason": "四足机器人",
    "xgb_concepts": []
  },
  {
    "code": "002131",
    "name": "利欧股份",
    "hot_rank": 14,
    "hot_rank_chg": -7,
    "stock_cnt": 5774,
    "price": "4.61",
    "change": "-1.92",
    "market_id": "33",
    "circulate_market_value": "26990614000.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": []
  },
  {
    "code": "000721",
    "name": "西安饮食",
    "hot_rank": 15,
    "hot_rank_chg": 13,
    "stock_cnt": 5774,
    "price": "8.31",
    "change": "10.07",
    "market_id": "33",
    "circulate_market_value": "4257714200.00",
    "change_type": "1",
    "change_section": "7",
    "change_days": "5",
    "change_reason": "餐饮",
    "xgb_concepts": []
  },
  {
    "code": "002724",
    "name": "海洋王",
    "hot_rank": 17,
    "hot_rank_chg": 26,
    "stock_cnt": 5774,
    "price": "11.15",
    "change": "6.80",
    "market_id": "33",
    "circulate_market_value": "6323523400.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": []
  },
  {
    "code": "000521",
    "name": "长虹美菱",
    "hot_rank": 20,
    "hot_rank_chg": -9,
    "stock_cnt": 5774,
    "price": "6.36",
    "change": "-4.79",
    "market_id": "33",
    "circulate_market_value": "5566837200.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": []
  },
  {
    "code": "600198",
    "name": "大唐电信",
    "hot_rank": 22,
    "hot_rank_chg": 3,
    "stock_cnt": 5774,
    "price": "8.93",
    "change": "8.11",
    "market_id": "17",
    "circulate_market_value": "11626411700.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": []
  },
  {
    "code": "000530",
    "name": "冰山冷热",
    "hot_rank": 23,
    "hot_rank_chg": 7,
    "stock_cnt": 5774,
    "price": "11.72",
    "change": "10.05",
    "market_id": "33",
    "circulate_market_value": "7033368000.00",
    "change_type": "1",
    "change_section": 1,
    "change_days": 1,
    "change_reason": "冰雪工程",
    "xgb_concepts": []
  },
  {
    "code": "000536",
    "name": "华映科技",
    "hot_rank": 26,
    "hot_rank_chg": -8,
    "stock_cnt": 5774,
    "price": "3.70",
    "change": "-8.42",
    "market_id": "33",
    "circulate_market_value": "10223885600.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": []
  },
  {
    "code": "000525",
    "name": "红太阳",
    "hot_rank": 28,
    "hot_rank_chg": -7,
    "stock_cnt": 5774,
    "price": "5.59",
    "change": "-0.89",
    "market_id": "33",
    "circulate_market_value": "6214738400.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": []
  },
  {
    "code": "002467",
    "name": "二六三",
    "hot_rank": 30,
    "hot_rank_chg": 58,
    "stock_cnt": 5774,
    "price": "5.58",
    "change": "10.06",
    "market_id": "33",
    "circulate_market_value": "7632300500.00",
    "change_type": "1",
    "change_section": "3",
    "change_days": "3",
    "change_reason": "海缆",
    "xgb_concepts": []
  },
  {
    "code": "000592",
    "name": "平潭发展",
    "hot_rank": 31,
    "hot_rank_chg": -2,
    "stock_cnt": 5774,
    "price": "6.94",
    "change": "5.31",
    "market_id": "33",
    "circulate_market_value": "13290741600.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": []
  },
  {
    "code": "300324",
    "name": "旋极信息",
    "hot_rank": 32,
    "hot_rank_chg": 8,
    "stock_cnt": 5774,
    "price": "6.29",
    "change": "-2.02",
    "market_id": "33",
    "circulate_market_value": "10755795300.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": []
  },
  {
    "code": "002104",
    "name": "恒宝股份",
    "hot_rank": 36,
    "hot_rank_chg": 22,
    "stock_cnt": 5774,
    "price": "11.19",
    "change": "10.03",
    "market_id": "33",
    "circulate_market_value": "6799286200.00",
    "change_type": "1",
    "change_section": 1,
    "change_days": 1,
    "change_reason": "抗量子密码",
    "xgb_concepts": []
  },
  {
    "code": "002081",
    "name": "金螳螂",
    "hot_rank": 37,
    "hot_rank_chg": 84,
    "stock_cnt": 5774,
    "price": "4.51",
    "change": "2.04",
    "market_id": "33",
    "circulate_market_value": "11963003100.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": []
  },
  {
    "code": "600467",
    "name": "好当家",
    "hot_rank": 39,
    "hot_rank_chg": -8,
    "stock_cnt": 5774,
    "price": "3.47",
    "change": "-3.88",
    "market_id": "17",
    "circulate_market_value": "5069650200.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": []
  },
  {
    "code": "002195",
    "name": "岩山科技",
    "hot_rank": 43,
    "hot_rank_chg": -10,
    "stock_cnt": 5774,
    "price": "5.90",
    "change": "-1.83",
    "market_id": "33",
    "circulate_market_value": "33133417000.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": []
  },
  {
    "code": "600654",
    "name": "中安科",
    "hot_rank": 44,
    "hot_rank_chg": 124,
    "stock_cnt": 5774,
    "price": "3.01",
    "change": "2.03",
    "market_id": "17",
    "circulate_market_value": "6975469800.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": []
  },
  {
    "code": "603316",
    "name": "诚邦股份",
    "hot_rank": 46,
    "hot_rank_chg": 131,
    "stock_cnt": 5774,
    "price": "12.46",
    "change": "9.97",
    "market_id": "17",
    "circulate_market_value": "3292729400.00",
    "change_type": "1",
    "change_section": "3",
    "change_days": "3",
    "change_reason": "半导体存储",
    "xgb_concepts": []
  },
  {
    "code": "603030",
    "name": "全筑股份",
    "hot_rank": 47,
    "hot_rank_chg": 3,
    "stock_cnt": 5774,
    "price": "2.55",
    "change": "-1.54",
    "market_id": "17",
    "circulate_market_value": "3358180500.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": []
  },
  {
    "code": "002786",
    "name": "银宝山新",
    "hot_rank": 53,
    "hot_rank_chg": 94,
    "stock_cnt": 5774,
    "price": "7.74",
    "change": "9.94",
    "market_id": "33",
    "circulate_market_value": "3807006100.00",
    "change_type": "1",
    "change_section": "3",
    "change_days": "3",
    "change_reason": "半导体装备",
    "xgb_concepts": []
  },
  {
    "code": "600280",
    "name": "中央商场",
    "hot_rank": 54,
    "hot_rank_chg": -9,
    "stock_cnt": 5774,
    "price": "3.46",
    "change": "0.88",
    "market_id": "17",
    "circulate_market_value": "3904038400.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": []
  },
  {
    "code": "002076",
    "name": "星光股份",
    "hot_rank": 55,
    "hot_rank_chg": 15,
    "stock_cnt": 5774,
    "price": "2.47",
    "change": "0.41",
    "market_id": "33",
    "circulate_market_value": "2575454800.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": []
  },
  {
    "code": "002226",
    "name": "江南化工",
    "hot_rank": 56,
    "hot_rank_chg": -10,
    "stock_cnt": 5774,
    "price": "6.04",
    "change": "-3.82",
    "market_id": "33",
    "circulate_market_value": "15999466000.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": []
  },
  {
    "code": "002578",
    "name": "闽发铝业",
    "hot_rank": 59,
    "hot_rank_chg": 139,
    "stock_cnt": 5774,
    "price": "4.70",
    "change": "2.17",
    "market_id": "33",
    "circulate_market_value": "4047464000.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": []
  },
  {
    "code": "002248",
    "name": "华东数控",
    "hot_rank": 61,
    "hot_rank_chg": 965,
    "stock_cnt": 5774,
    "price": "10.20",
    "change": "10.03",
    "market_id": "33",
    "circulate_market_value": "3136455100.00",
    "change_type": "1",
    "change_section": 1,
    "change_days": 1,
    "change_reason": "半导体订单",
    "xgb_concepts": []
  },
  {
    "code": "600749",
    "name": "西藏旅游",
    "hot_rank": 62,
    "hot_rank_chg": 219,
    "stock_cnt": 5774,
    "price": "12.91",
    "change": "9.97",
    "market_id": "17",
    "circulate_market_value": "2930124800.00",
    "change_type": "1",
    "change_section": "2",
    "change_days": "2",
    "change_reason": "冬游西藏",
    "xgb_concepts": []
  },
  {
    "code": "000428",
    "name": "华天酒店",
    "hot_rank": 65,
    "hot_rank_chg": 143,
    "stock_cnt": 5774,
    "price": "3.99",
    "change": "6.40",
    "market_id": "33",
    "circulate_market_value": "4065514700.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": []
  },
  {
    "code": "002354",
    "name": "天娱数科",
    "hot_rank": 68,
    "hot_rank_chg": 236,
    "stock_cnt": 5774,
    "price": "7.14",
    "change": "10.02",
    "market_id": "33",
    "circulate_market_value": "11616735600.00",
    "change_type": "1",
    "change_section": 1,
    "change_days": 1,
    "change_reason": "具身智能数据集",
    "xgb_concepts": []
  },
  {
    "code": "000978",
    "name": "桂林旅游",
    "hot_rank": 69,
    "hot_rank_chg": 301,
    "stock_cnt": 5774,
    "price": "6.79",
    "change": "10.05",
    "market_id": "33",
    "circulate_market_value": "3178545400.00",
    "change_type": "1",
    "change_section": 1,
    "change_days": 1,
    "change_reason": "旅游酒店",
    "xgb_concepts": []
  },
  {
    "code": "002065",
    "name": "东华软件",
    "hot_rank": 70,
    "hot_rank_chg": -18,
    "stock_cnt": 5774,
    "price": "6.71",
    "change": "-1.61",
    "market_id": "33",
    "circulate_market_value": "19765911000.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": []
  },
  {
    "code": "002696",
    "name": "百洋股份",
    "hot_rank": 78,
    "hot_rank_chg": 308,
    "stock_cnt": 5774,
    "price": "7.06",
    "change": "9.97",
    "market_id": "33",
    "circulate_market_value": "2359868000.00",
    "change_type": "1",
    "change_section": "3",
    "change_days": "2",
    "change_reason": "鱼粉涨价",
    "xgb_concepts": []
  },
  {
    "code": "002123",
    "name": "梦网科技",
    "hot_rank": 86,
    "hot_rank_chg": 327,
    "stock_cnt": 5774,
    "price": "8.13",
    "change": "10.01",
    "market_id": "33",
    "circulate_market_value": "5857925600.00",
    "change_type": "1",
    "change_section": "3",
    "change_days": "2",
    "change_reason": "重载无人机",
    "xgb_concepts": []
  },
  {
    "code": "600722",
    "name": "金牛化工",
    "hot_rank": 88,
    "hot_rank_chg": -6,
    "stock_cnt": 5774,
    "price": "12.65",
    "change": "1.52",
    "market_id": "17",
    "circulate_market_value": "8606043900.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": []
  },
  {
    "code": "002339",
    "name": "积成电子",
    "hot_rank": 93,
    "hot_rank_chg": 149,
    "stock_cnt": 5774,
    "price": "6.92",
    "change": "7.12",
    "market_id": "33",
    "circulate_market_value": "3313251700.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": []
  },
  {
    "code": "601398",
    "name": "工商银行",
    "hot_rank": 94,
    "hot_rank_chg": -34,
    "stock_cnt": 5774,
    "price": "8.92",
    "change": "1.25",
    "market_id": "17",
    "circulate_market_value": "2404940900000.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": []
  },
  {
    "code": "600186",
    "name": "莲花控股",
    "hot_rank": 96,
    "hot_rank_chg": 13,
    "stock_cnt": 5774,
    "price": "9.51",
    "change": "1.17",
    "market_id": "17",
    "circulate_market_value": "17035060000.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": []
  }
];
const RECOMMENDED = [];
const ALL_STOCKS = [{"code": "600839", "name": "四川长虹", "hot_rank": 1, "hot_rank_chg": 4, "stock_cnt": 5774, "price": "8.75", "change": "3.67", "market_id": "17", "circulate_market_value": "40380888000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": []}, {"code": "000158", "name": "常山北明", "hot_rank": 2, "hot_rank_chg": -1, "stock_cnt": 5774, "price": "25.40", "change": "0.59", "market_id": "33", "circulate_market_value": "40402349000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600410", "name": "华胜天成", "hot_rank": 3, "hot_rank_chg": -1, "stock_cnt": 5774, "price": "27.83", "change": "-2.38", "market_id": "17", "circulate_market_value": "30515447000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002086", "name": "东方海洋", "hot_rank": 4, "hot_rank_chg": -1, "stock_cnt": 5774, "price": "6.64", "change": "7.27", "market_id": "33", "circulate_market_value": "10497649200.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": []}, {"code": "002642", "name": "荣联科技", "hot_rank": 5, "hot_rank_chg": 5, "stock_cnt": 5774, "price": "14.01", "change": "9.97", "market_id": "33", "circulate_market_value": "9268740200.00", "change_type": "1", "change_section": "15", "change_days": "8", "change_reason": "华为昇腾"}, {"code": "002685", "name": "华东重机", "hot_rank": 6, "hot_rank_chg": 16, "stock_cnt": 5774, "price": "9.35", "change": "10.00", "market_id": "33", "circulate_market_value": "9420960100.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "GPU芯片", "xgb_concepts": []}, {"code": "002242", "name": "九阳股份", "hot_rank": 7, "hot_rank_chg": -3, "stock_cnt": 5774, "price": "35.30", "change": "3.64", "market_id": "33", "circulate_market_value": "26890327000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002261", "name": "拓维信息", "hot_rank": 8, "hot_rank_chg": -2, "stock_cnt": 5774, "price": "32.01", "change": "-5.30", "market_id": "33", "circulate_market_value": "36686836000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002579", "name": "中京电子", "hot_rank": 9, "hot_rank_chg": 25, "stock_cnt": 5774, "price": "16.82", "change": "10.01", "market_id": "33", "circulate_market_value": "9813431500.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "高阶HDI"}, {"code": "000066", "name": "中国长城", "hot_rank": 10, "hot_rank_chg": -1, "stock_cnt": 5774, "price": "14.35", "change": "-1.78", "market_id": "33", "circulate_market_value": "46287214000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002197", "name": "证通电子", "hot_rank": 11, "hot_rank_chg": 1, "stock_cnt": 5774, "price": "11.15", "change": "1.36", "market_id": "33", "circulate_market_value": "5954100100.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": []}, {"code": "002456", "name": "欧菲光", "hot_rank": 12, "hot_rank_chg": 2, "stock_cnt": 5774, "price": "6.44", "change": "1.26", "market_id": "33", "circulate_market_value": "21361510000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": []}, {"code": "002148", "name": "北纬科技", "hot_rank": 13, "hot_rank_chg": 29, "stock_cnt": 5774, "price": "8.87", "change": "10.05", "market_id": "33", "circulate_market_value": "4000606000.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "四足机器人", "xgb_concepts": []}, {"code": "002131", "name": "利欧股份", "hot_rank": 14, "hot_rank_chg": -7, "stock_cnt": 5774, "price": "4.61", "change": "-1.92", "market_id": "33", "circulate_market_value": "26990614000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": []}, {"code": "000721", "name": "西安饮食", "hot_rank": 15, "hot_rank_chg": 13, "stock_cnt": 5774, "price": "8.31", "change": "10.07", "market_id": "33", "circulate_market_value": "4257714200.00", "change_type": "1", "change_section": "7", "change_days": "5", "change_reason": "餐饮", "xgb_concepts": []}, {"code": "002268", "name": "电科网安", "hot_rank": 16, "hot_rank_chg": -8, "stock_cnt": 5774, "price": "23.40", "change": "3.95", "market_id": "33", "circulate_market_value": "19775558000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002724", "name": "海洋王", "hot_rank": 17, "hot_rank_chg": 26, "stock_cnt": 5774, "price": "11.15", "change": "6.80", "market_id": "33", "circulate_market_value": "6323523400.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": []}, {"code": "601579", "name": "会稽山", "hot_rank": 18, "hot_rank_chg": 6, "stock_cnt": 5774, "price": "29.30", "change": "9.98", "market_id": "17", "circulate_market_value": "14048278000.00", "change_type": "1", "change_section": "4", "change_days": "4", "change_reason": "中高端黄酒"}, {"code": "000888", "name": "峨眉山A", "hot_rank": 19, "hot_rank_chg": 42, "stock_cnt": 5774, "price": "13.11", "change": "9.98", "market_id": "33", "circulate_market_value": "6907830800.00", "change_type": "1", "change_section": "2", "change_days": "2", "change_reason": "综艺"}, {"code": "000521", "name": "长虹美菱", "hot_rank": 20, "hot_rank_chg": -9, "stock_cnt": 5774, "price": "6.36", "change": "-4.79", "market_id": "33", "circulate_market_value": "5566837200.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": []}, {"code": "002017", "name": "东信和平", "hot_rank": 21, "hot_rank_chg": 44, "stock_cnt": 5774, "price": "15.80", "change": "10.03", "market_id": "33", "circulate_market_value": "9166723700.00", "change_type": "1", "change_section": "2", "change_days": "2", "change_reason": "量子密码迁移"}, {"code": "600198", "name": "大唐电信", "hot_rank": 22, "hot_rank_chg": 3, "stock_cnt": 5774, "price": "8.93", "change": "8.11", "market_id": "17", "circulate_market_value": "11626411700.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": []}, {"code": "000530", "name": "冰山冷热", "hot_rank": 23, "hot_rank_chg": 7, "stock_cnt": 5774, "price": "11.72", "change": "10.05", "market_id": "33", "circulate_market_value": "7033368000.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "冰雪工程", "xgb_concepts": []}, {"code": "000555", "name": "神州信息", "hot_rank": 24, "hot_rank_chg": -11, "stock_cnt": 5774, "price": "15.21", "change": "3.05", "market_id": "33", "circulate_market_value": "14828486000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "000062", "name": "深圳华强", "hot_rank": 25, "hot_rank_chg": -8, "stock_cnt": 5774, "price": "24.99", "change": "-2.57", "market_id": "33", "circulate_market_value": "26108599000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "000536", "name": "华映科技", "hot_rank": 26, "hot_rank_chg": -8, "stock_cnt": 5774, "price": "3.70", "change": "-8.42", "market_id": "33", "circulate_market_value": "10223885600.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": []}, {"code": "000678", "name": "襄阳轴承", "hot_rank": 27, "hot_rank_chg": 0, "stock_cnt": 5774, "price": "17.42", "change": "-5.07", "market_id": "33", "circulate_market_value": "8006437500.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "000525", "name": "红太阳", "hot_rank": 28, "hot_rank_chg": -7, "stock_cnt": 5774, "price": "5.59", "change": "-0.89", "market_id": "33", "circulate_market_value": "6214738400.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": []}, {"code": "002384", "name": "东山精密", "hot_rank": 29, "hot_rank_chg": -6, "stock_cnt": 5774, "price": "74.43", "change": "1.50", "market_id": "33", "circulate_market_value": "103183926000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002467", "name": "二六三", "hot_rank": 30, "hot_rank_chg": 58, "stock_cnt": 5774, "price": "5.58", "change": "10.06", "market_id": "33", "circulate_market_value": "7632300500.00", "change_type": "1", "change_section": "3", "change_days": "3", "change_reason": "海缆", "xgb_concepts": []}, {"code": "000592", "name": "平潭发展", "hot_rank": 31, "hot_rank_chg": -2, "stock_cnt": 5774, "price": "6.94", "change": "5.31", "market_id": "33", "circulate_market_value": "13290741600.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": []}, {"code": "300324", "name": "旋极信息", "hot_rank": 32, "hot_rank_chg": 8, "stock_cnt": 5774, "price": "6.29", "change": "-2.02", "market_id": "33", "circulate_market_value": "10755795300.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": []}, {"code": "300308", "name": "中际旭创", "hot_rank": 33, "hot_rank_chg": -18, "stock_cnt": 5774, "price": "413.55", "change": "2.23", "market_id": "33", "circulate_market_value": "456676620000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "300502", "name": "新易盛", "hot_rank": 34, "hot_rank_chg": -18, "stock_cnt": 5774, "price": "183.53", "change": "3.46", "market_id": "33", "circulate_market_value": "230279450000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "003029", "name": "吉大正元", "hot_rank": 35, "hot_rank_chg": -9, "stock_cnt": 5774, "price": "24.87", "change": "-2.62", "market_id": "33", "circulate_market_value": "4366750200.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002104", "name": "恒宝股份", "hot_rank": 36, "hot_rank_chg": 22, "stock_cnt": 5774, "price": "11.19", "change": "10.03", "market_id": "33", "circulate_market_value": "6799286200.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "抗量子密码", "xgb_concepts": []}, {"code": "002081", "name": "金螳螂", "hot_rank": 37, "hot_rank_chg": 84, "stock_cnt": 5774, "price": "4.51", "change": "2.04", "market_id": "33", "circulate_market_value": "11963003100.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": []}, {"code": "603232", "name": "格尔软件", "hot_rank": 38, "hot_rank_chg": -19, "stock_cnt": 5774, "price": "23.80", "change": "3.03", "market_id": "17", "circulate_market_value": "5504939900.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600467", "name": "好当家", "hot_rank": 39, "hot_rank_chg": -8, "stock_cnt": 5774, "price": "3.47", "change": "-3.88", "market_id": "17", "circulate_market_value": "5069650200.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": []}, {"code": "003040", "name": "楚天龙", "hot_rank": 40, "hot_rank_chg": -1, "stock_cnt": 5774, "price": "14.31", "change": "1.42", "market_id": "33", "circulate_market_value": "6537527200.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002164", "name": "宁波东力", "hot_rank": 41, "hot_rank_chg": -5, "stock_cnt": 5774, "price": "26.84", "change": "-2.72", "market_id": "33", "circulate_market_value": "12877164800.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "000034", "name": "神州数码", "hot_rank": 42, "hot_rank_chg": 9, "stock_cnt": 5774, "price": "25.77", "change": "2.92", "market_id": "33", "circulate_market_value": "21882540000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002195", "name": "岩山科技", "hot_rank": 43, "hot_rank_chg": -10, "stock_cnt": 5774, "price": "5.90", "change": "-1.83", "market_id": "33", "circulate_market_value": "33133417000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": []}, {"code": "600654", "name": "中安科", "hot_rank": 44, "hot_rank_chg": 124, "stock_cnt": 5774, "price": "3.01", "change": "2.03", "market_id": "17", "circulate_market_value": "6975469800.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": []}, {"code": "000995", "name": "皇台酒业", "hot_rank": 45, "hot_rank_chg": 53, "stock_cnt": 5774, "price": "16.98", "change": "1.55", "market_id": "33", "circulate_market_value": "3012387800.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "603316", "name": "诚邦股份", "hot_rank": 46, "hot_rank_chg": 131, "stock_cnt": 5774, "price": "12.46", "change": "9.97", "market_id": "17", "circulate_market_value": "3292729400.00", "change_type": "1", "change_section": "3", "change_days": "3", "change_reason": "半导体存储", "xgb_concepts": []}, {"code": "603030", "name": "全筑股份", "hot_rank": 47, "hot_rank_chg": 3, "stock_cnt": 5774, "price": "2.55", "change": "-1.54", "market_id": "17", "circulate_market_value": "3358180500.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": []}, {"code": "002771", "name": "真视通", "hot_rank": 48, "hot_rank_chg": 38, "stock_cnt": 5774, "price": "14.94", "change": "6.26", "market_id": "33", "circulate_market_value": "2698049800.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "301316", "name": "慧博云通", "hot_rank": 49, "hot_rank_chg": -5, "stock_cnt": 5774, "price": "66.20", "change": "12.39", "market_id": "33", "circulate_market_value": "25900576000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "688825", "name": "长鑫科技", "hot_rank": 50, "hot_rank_chg": -30, "stock_cnt": 5774, "price": "41.75", "change": "2.08", "market_id": "17", "circulate_market_value": "188001880000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "688820", "name": "盛合晶微", "hot_rank": 51, "hot_rank_chg": 55, "stock_cnt": 5774, "price": "167.53", "change": "7.65", "market_id": "17", "circulate_market_value": "31173713000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "603203", "name": "快克智能", "hot_rank": 52, "hot_rank_chg": 255, "stock_cnt": 5774, "price": "41.36", "change": "10.00", "market_id": "17", "circulate_market_value": "13493082000.00", "change_type": "1", "change_section": "2", "change_days": "2", "change_reason": "先进封装"}, {"code": "002786", "name": "银宝山新", "hot_rank": 53, "hot_rank_chg": 94, "stock_cnt": 5774, "price": "7.74", "change": "9.94", "market_id": "33", "circulate_market_value": "3807006100.00", "change_type": "1", "change_section": "3", "change_days": "3", "change_reason": "半导体装备", "xgb_concepts": []}, {"code": "600280", "name": "中央商场", "hot_rank": 54, "hot_rank_chg": -9, "stock_cnt": 5774, "price": "3.46", "change": "0.88", "market_id": "17", "circulate_market_value": "3904038400.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": []}, {"code": "002076", "name": "星光股份", "hot_rank": 55, "hot_rank_chg": 15, "stock_cnt": 5774, "price": "2.47", "change": "0.41", "market_id": "33", "circulate_market_value": "2575454800.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": []}, {"code": "002226", "name": "江南化工", "hot_rank": 56, "hot_rank_chg": -10, "stock_cnt": 5774, "price": "6.04", "change": "-3.82", "market_id": "33", "circulate_market_value": "15999466000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": []}, {"code": "300475", "name": "香农芯创", "hot_rank": 57, "hot_rank_chg": 54, "stock_cnt": 5774, "price": "110.65", "change": "8.08", "market_id": "33", "circulate_market_value": "49718491000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "603038", "name": "华立股份", "hot_rank": 58, "hot_rank_chg": -11, "stock_cnt": 5774, "price": "13.72", "change": "-9.91", "market_id": "17", "circulate_market_value": "3686249900.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002578", "name": "闽发铝业", "hot_rank": 59, "hot_rank_chg": 139, "stock_cnt": 5774, "price": "4.70", "change": "2.17", "market_id": "33", "circulate_market_value": "4047464000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": []}, {"code": "000858", "name": "五粮液", "hot_rank": 60, "hot_rank_chg": 37, "stock_cnt": 5774, "price": "79.24", "change": "2.91", "market_id": "33", "circulate_market_value": "307571120000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002248", "name": "华东数控", "hot_rank": 61, "hot_rank_chg": 965, "stock_cnt": 5774, "price": "10.20", "change": "10.03", "market_id": "33", "circulate_market_value": "3136455100.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "半导体订单", "xgb_concepts": []}, {"code": "600749", "name": "西藏旅游", "hot_rank": 62, "hot_rank_chg": 219, "stock_cnt": 5774, "price": "12.91", "change": "9.97", "market_id": "17", "circulate_market_value": "2930124800.00", "change_type": "1", "change_section": "2", "change_days": "2", "change_reason": "冬游西藏", "xgb_concepts": []}, {"code": "300570", "name": "太辰光", "hot_rank": 63, "hot_rank_chg": -4, "stock_cnt": 5774, "price": "144.24", "change": "4.05", "market_id": "33", "circulate_market_value": "27513209000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "000823", "name": "超声电子", "hot_rank": 64, "hot_rank_chg": 8, "stock_cnt": 5774, "price": "20.16", "change": "0.55", "market_id": "33", "circulate_market_value": "11993832500.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "000428", "name": "华天酒店", "hot_rank": 65, "hot_rank_chg": 143, "stock_cnt": 5774, "price": "3.99", "change": "6.40", "market_id": "33", "circulate_market_value": "4065514700.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": []}, {"code": "300339", "name": "润和软件", "hot_rank": 66, "hot_rank_chg": -9, "stock_cnt": 5774, "price": "40.36", "change": "-0.74", "market_id": "33", "circulate_market_value": "31387434000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "601138", "name": "工业富联", "hot_rank": 67, "hot_rank_chg": 2, "stock_cnt": 5774, "price": "37.53", "change": "0.67", "market_id": "17", "circulate_market_value": "744748780000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002354", "name": "天娱数科", "hot_rank": 68, "hot_rank_chg": 236, "stock_cnt": 5774, "price": "7.14", "change": "10.02", "market_id": "33", "circulate_market_value": "11616735600.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "具身智能数据集", "xgb_concepts": []}, {"code": "000978", "name": "桂林旅游", "hot_rank": 69, "hot_rank_chg": 301, "stock_cnt": 5774, "price": "6.79", "change": "10.05", "market_id": "33", "circulate_market_value": "3178545400.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "旅游酒店", "xgb_concepts": []}, {"code": "002065", "name": "东华软件", "hot_rank": 70, "hot_rank_chg": -18, "stock_cnt": 5774, "price": "6.71", "change": "-1.61", "market_id": "33", "circulate_market_value": "19765911000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": []}, {"code": "600206", "name": "有研新材", "hot_rank": 71, "hot_rank_chg": 9, "stock_cnt": 5774, "price": "42.53", "change": "2.80", "market_id": "17", "circulate_market_value": "36003913000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "603893", "name": "瑞芯微", "hot_rank": 72, "hot_rank_chg": -34, "stock_cnt": 5774, "price": "216.62", "change": "-1.99", "market_id": "17", "circulate_market_value": "91705806000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600702", "name": "舍得酒业", "hot_rank": 73, "hot_rank_chg": 747, "stock_cnt": 5774, "price": "34.45", "change": "9.99", "market_id": "17", "circulate_market_value": "11435707300.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "白酒"}, {"code": "002708", "name": "光洋股份", "hot_rank": 74, "hot_rank_chg": 0, "stock_cnt": 5774, "price": "29.20", "change": "-0.31", "market_id": "33", "circulate_market_value": "15701866000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "300394", "name": "天孚通信", "hot_rank": 75, "hot_rank_chg": -22, "stock_cnt": 5774, "price": "138.55", "change": "0.99", "market_id": "33", "circulate_market_value": "150796160000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "300750", "name": "宁德时代", "hot_rank": 76, "hot_rank_chg": -41, "stock_cnt": 5774, "price": "202.12", "change": "1.27", "market_id": "33", "circulate_market_value": "861155920000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "603662", "name": "柯力传感", "hot_rank": 77, "hot_rank_chg": 607, "stock_cnt": 5774, "price": "60.24", "change": "10.01", "market_id": "17", "circulate_market_value": "16917191000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002696", "name": "百洋股份", "hot_rank": 78, "hot_rank_chg": 308, "stock_cnt": 5774, "price": "7.06", "change": "9.97", "market_id": "33", "circulate_market_value": "2359868000.00", "change_type": "1", "change_section": "3", "change_days": "2", "change_reason": "鱼粉涨价", "xgb_concepts": []}, {"code": "002657", "name": "中科金财", "hot_rank": 79, "hot_rank_chg": 112, "stock_cnt": 5774, "price": "15.13", "change": "-1.75", "market_id": "33", "circulate_market_value": "5085608200.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "688836", "name": "宇树科技", "hot_rank": 80, "hot_rank_chg": -32, "stock_cnt": 5774, "price": "726.88", "change": "1.47", "market_id": "17", "circulate_market_value": "21870162000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "603986", "name": "兆易创新", "hot_rank": 82, "hot_rank_chg": 2, "stock_cnt": 5774, "price": "227.06", "change": "2.10", "market_id": "17", "circulate_market_value": "152293300000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "603118", "name": "共进股份", "hot_rank": 83, "hot_rank_chg": 10, "stock_cnt": 5774, "price": "15.06", "change": "0.40", "market_id": "17", "circulate_market_value": "11856382700.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600895", "name": "张江高科", "hot_rank": 84, "hot_rank_chg": -52, "stock_cnt": 5774, "price": "29.31", "change": "-2.37", "market_id": "17", "circulate_market_value": "45392091000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "603466", "name": "风语筑", "hot_rank": 85, "hot_rank_chg": 2, "stock_cnt": 5774, "price": "16.27", "change": "2.78", "market_id": "17", "circulate_market_value": "9677916100.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002123", "name": "梦网科技", "hot_rank": 86, "hot_rank_chg": 327, "stock_cnt": 5774, "price": "8.13", "change": "10.01", "market_id": "33", "circulate_market_value": "5857925600.00", "change_type": "1", "change_section": "3", "change_days": "2", "change_reason": "重载无人机", "xgb_concepts": []}, {"code": "301391", "name": "卡莱特", "hot_rank": 87, "hot_rank_chg": 20, "stock_cnt": 5774, "price": "81.60", "change": "9.21", "market_id": "33", "circulate_market_value": "7575374400.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600722", "name": "金牛化工", "hot_rank": 88, "hot_rank_chg": -6, "stock_cnt": 5774, "price": "12.65", "change": "1.52", "market_id": "17", "circulate_market_value": "8606043900.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": []}, {"code": "002281", "name": "光迅科技", "hot_rank": 89, "hot_rank_chg": -11, "stock_cnt": 5774, "price": "107.10", "change": "-0.33", "market_id": "33", "circulate_market_value": "84183786000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "605577", "name": "龙版传媒", "hot_rank": 90, "hot_rank_chg": 202, "stock_cnt": 5774, "price": "18.48", "change": "10.00", "market_id": "17", "circulate_market_value": "8213333300.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "AI漫剧"}, {"code": "600584", "name": "长电科技", "hot_rank": 91, "hot_rank_chg": -6, "stock_cnt": 5774, "price": "58.35", "change": "3.18", "market_id": "17", "circulate_market_value": "104412340000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "001255", "name": "博菲电气", "hot_rank": 92, "hot_rank_chg": 70, "stock_cnt": 5774, "price": "27.62", "change": "-10.00", "market_id": "33", "circulate_market_value": "2132644700.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002339", "name": "积成电子", "hot_rank": 93, "hot_rank_chg": 149, "stock_cnt": 5774, "price": "6.92", "change": "7.12", "market_id": "33", "circulate_market_value": "3313251700.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": []}, {"code": "601398", "name": "工商银行", "hot_rank": 94, "hot_rank_chg": -34, "stock_cnt": 5774, "price": "8.92", "change": "1.25", "market_id": "17", "circulate_market_value": "2404940900000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": []}, {"code": "600487", "name": "亨通光电", "hot_rank": 95, "hot_rank_chg": 6, "stock_cnt": 5774, "price": "39.35", "change": "1.68", "market_id": "17", "circulate_market_value": "96550980000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600186", "name": "莲花控股", "hot_rank": 96, "hot_rank_chg": 13, "stock_cnt": 5774, "price": "9.51", "change": "1.17", "market_id": "17", "circulate_market_value": "17035060000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": []}, {"code": "002272", "name": "川润股份", "hot_rank": 97, "hot_rank_chg": -41, "stock_cnt": 5774, "price": "13.95", "change": "-3.12", "market_id": "33", "circulate_market_value": "5844084300.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600519", "name": "贵州茅台", "hot_rank": 98, "hot_rank_chg": -32, "stock_cnt": 5774, "price": "1525.52", "change": "0.17", "market_id": "17", "circulate_market_value": "1907024500000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600460", "name": "士兰微", "hot_rank": 99, "hot_rank_chg": -45, "stock_cnt": 5774, "price": "24.10", "change": "-1.07", "market_id": "17", "circulate_market_value": "40104131000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002436", "name": "兴森科技", "hot_rank": 100, "hot_rank_chg": 3, "stock_cnt": 5774, "price": "31.69", "change": "1.41", "market_id": "33", "circulate_market_value": "48103156000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}];
const LIMIT_UP_POOL = [];
const RISK_STOCKS = {"688130": "[立案调查] 晶华微：晶华微关于立案调查进展暨风险提示公告", "688613": "[立案调查] 奥精医疗：奥精医疗：关于立案调查进展暨风险提示公告", "920964": "[立案调查] [临时公告]润农节水:关于公司董事、常务副总经理被立案调查和留置的公告", "524990": "[立案调查] 26宏桂02：申万宏源证券有限公司关于广西宏桂资本运营集团有限公司高级管理人员被", "524505": "[立案调查] 25宏桂01：申万宏源证券有限公司关于广西宏桂资本运营集团有限公司高级管理人员被", "524784": "[立案调查] 26宏桂01：申万宏源证券有限公司关于广西宏桂资本运营集团有限公司高级管理人员被", "524583": "[立案调查] 25宏桂02：申万宏源证券有限公司关于广西宏桂资本运营集团有限公司高级管理人员被", "300347": "[立案调查] 泰格医药：关于公司实际控制人被中国证券监督管理委员会立案调查的进展公告", "688121": "[立案调查] *ST卓然：关于公司立案调查进展暨退市风险提示公告", "002731": "[立案调查] *ST萃华：关于立案调查进展暨未在规定期限内披露定期报告暨股票可能被终止上市的第", "603922": "[立案调查] ST金鸿顺：金鸿顺关于立案调查进展暨风险提示公告", "603199": "[立案调查] 九华旅游：九华旅游关于副总经理被立案审查调查并留置的公告", "301139": "[立案调查] 元道通信：关于立案调查进展暨风险提示的公告", "688496": "[立案调查] 清越科技：清越科技关于立案调查进展暨风险提示公告", "603008": "[立案调查] 喜临门：喜临门健康睡眠科技股份公司关于立案调查进展暨风险提示公告", "524341": "[立案调查] 25蓉环KV2：东方金诚国际信用评估有限公司关于成都环境投资集团有限公司副董事长", "524488": "[立案调查] 25蓉环YK1：东方金诚国际信用评估有限公司关于成都环境投资集团有限公司副董事长", "920305": "[立案调查] [临时公告]*ST云创:关于公司股票可能被终止上市暨立案调查进展的第六次风险提示", "000638": "[立案调查] *ST万方：关于立案调查进展暨风险提示公告", "524256": "[立案调查] 25蓉环G1：关于成都环境投资集团有限公司副董事长、董事会秘书接受立案调查与留置", "524697": "[立案调查] 26蓉环V1：关于成都环境投资集团有限公司副董事长、董事会秘书接受立案调查与留置", "920370": "[立案调查] [临时公告]新安洁:关于董事长被立案调查和留置的公告", "603169": "[立案调查] 兰石重装：兰石重装关于公司副总经理被留置并立案调查的公告", "300391": "[立案调查] *ST长药：关于立案调查进展暨风险提示公告", "300344": "[立案调查] ST立方：关于立案调查事项进展暨风险提示的公告", "600581": "[立案调查] 八一钢铁：八一钢铁关于中国证券监督管理委员会对控股股东立案调查的公告", "603388": "[立案调查] *ST元成：元成环境股份有限公司关于立案调查进展暨风险提示公告", "300379": "[立案调查] *ST东通：关于立案调查进展暨风险提示公告", "688692": "[立案调查] 达梦数据：关于公司董事兼高级副总经理被立案调查的公告", "000851": "[立案调查] *ST高鸿：关于立案调查进展暨风险提示公告", "300900": "[立案调查] 广联航空：中证鹏元关于关注广联航空工业股份有限公司控股股东、实际控制人、董事长被", "300276": "[立案调查] 三丰智能：关于公司董事被立案调查的公告", "600200": "[立案调查] *ST苏吴：江苏吴中医药发展股份有限公司关于立案调查进展暨风险提示公告", "920023": "[行政处罚事先告知书] [临时公告]*ST田野:关于公司及相关当事人收到中国证券监督管理委员会广西监管局", "148759": "[行政处罚事先告知书] 24天材K3：中信证券股份有限公司关于天山材料股份有限公司及相关当事人收到《行政", "000877": "[行政处罚事先告知书] 天山股份：中信证券股份有限公司关于天山材料股份有限公司及相关当事人收到《行政处罚", "148712": "[行政处罚事先告知书] 24天山K1：中信证券股份有限公司关于天山材料股份有限公司及相关当事人收到《行政", "600476": "[行政处罚事先告知书] *ST湘邮：湖南湘邮科技股份有限公司关于收到中国证券监督管理委员会湖南监管局《行", "002963": "[行政处罚事先告知书] 豪尔赛：关于收到《行政处罚事先告知书》的公告", "300663": "[行政处罚事先告知书] 科蓝软件：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "000820": "[行政处罚事先告知书] 神雾节能：关于收到《行政处罚事先告知书》的公告", "688225": "[行政处罚事先告知书] 亚信集团：关于公司财务总监因非本公司事项收到行政处罚事先告知书暨辞去职务的公告", "300670": "[行政处罚事先告知书] 大烨智能：关于收到《行政处罚事先告知书》的公告", "300500": "[行政处罚事先告知书] 启迪设计：关于收到中国证券监督管理委员会江苏监管局《行政处罚事先告知书》的公告", "301030": "[行政处罚事先告知书] *ST仕净：关于收到《行政处罚事先告知书》的公告", "688033": "[行政处罚事先告知书] *ST天宜：关于公司收到中国证券监督管理委员会北京监管局《行政处罚事先告知书》的", "000892": "[行政处罚事先告知书] 欢瑞世纪：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "920249": "[行政处罚事先告知书] [临时公告]利尔达:关于公司及相关当事人收到中国证券监督管理委员会浙江监管局行政", "000593": "[行政处罚事先告知书] 德龙汇能：关于公司董事长因非本公司事项收到《行政处罚事先告知书》的公告", "002855": "[行政处罚事先告知书] 捷荣技术：关于收到《行政处罚事先告知书》的补充公告", "300169": "[行政处罚事先告知书] 天晟新材：关于收到《行政处罚事先告知书》的公告", "603599": "[行政处罚事先告知书] 广信股份：关于控股股东收到行政处罚事先告知书的公告", "002535": "[行政处罚事先告知书] 林州重机：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "002717": "[行政处罚事先告知书] *ST岭南：关于收到万安县住房和城乡建设局《行政处罚事先告知书》的公告", "600095": "[行政处罚事先告知书] 湘财股份：湘财股份关于子公司收到中国证券监督管理委员会湖南监管局行政处罚事先告知", "002670": "[行政处罚事先告知书] 国盛证券：关于公司及相关当事人收到《行政处罚事先告知书》及《行政监管措施事先告知", "000909": "[行政处罚事先告知书] *ST数源：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "002424": "[行政处罚事先告知书] ST百灵：关于实际控制人收到《行政处罚事先告知书》的公告", "603828": "[行政处罚事先告知书] *ST利达：柯利达关于收到中国证券监督管理委员会江苏监管局《行政处罚事先告知书》", "603363": "[行政处罚事先告知书] 傲农生物：福建傲农生物科技集团股份有限公司关于公司及相关当事人收到中国证券监督管", "301117": "[行政处罚事先告知书] 佳缘科技：关于收到《行政处罚事先告知书》的公告", "600080": "[行政处罚事先告知书] ST金花：金花企业（集团）股份有限公司关于公司董事长收到中国证券监督管理委员会陕", "600299": "[行政处罚事先告知书] 安迪苏：安迪苏关于公司副总经理因非本公司事项收到行政处罚事先告知书的公告", "002779": "[行政处罚事先告知书] 中坚科技：关于收到中国证券监督管理委员会浙江监管局行政处罚事先告知书的公告", "300152": "[行政处罚事先告知书] *ST动力：关于公司及相关人员收到河北监管局行政处罚事先告知书的公告", "603773": "[行政处罚事先告知书] 沃格光电：江西沃格光电集团股份有限公司关于控股股东、实际控制人及持股5%以上股东", "002536": "[行政处罚事先告知书] 飞龙股份：关于独立董事因非本公司事项收到《行政处罚事先告知书》的公告", "002108": "[行政处罚事先告知书] 沧州明珠：沧州明珠关于独立董事因非本公司事项收到《行政处罚事先告知书》的公告", "600530": "[行政处罚事先告知书] 交大昂立：关于收到《行政处罚事先告知书》的公告", "600439": "[行政处罚事先告知书] 瑞贝卡：关于收到《行政处罚事先告知书》的公告", "603300": "[行政处罚事先告知书] 海南华铁：浙江海控南科华铁数智科技股份有限公司关于收到《行政处罚事先告知书》的公", "300278": "[行政处罚事先告知书] 华昌达：关于公司董事长因非本公司事项收到《行政处罚事先告知书》的公告", "603717": "[行政处罚事先告知书] 天域生物：关于实际控制人收到中国证券监督管理委员会行政处罚事先告知书的公告", "002528": "[行政处罚事先告知书] *ST英飞：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "000911": "[行政处罚事先告知书] *ST广糖：广西农投糖业集团股份有限公司关于公司及相关当事人收到《行政处罚事先告", "600735": "[行政处罚事先告知书] ST新华锦：新华锦关于收到《行政处罚事先告知书》的公告", "300716": "[行政处罚事先告知书] *ST泉为：关于收到《行政处罚事先告知书》的公告", "002759": "[行政处罚事先告知书] 天际股份：关于收到《行政处罚事先告知书》的公告", "002342": "[行政处罚事先告知书] 巨力索具：关于收到中国证券监督管理委员会河北监管局《行政处罚事先告知书》的公告", "600525": "[行政处罚事先告知书] ST长园：关于收到《行政处罚事先告知书》的公告", "300087": "[行政处罚事先告知书] 荃银高科：关于收到《行政处罚事先告知书》的公告", "688793": "[行政处罚事先告知书] 倍轻松：关于实际控制人收到《行政处罚事先告知书》的公告", "002217": "[行政处罚事先告知书] 合力泰：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "300096": "[行政处罚事先告知书] ST易联众：关于收到《行政处罚事先告知书》的公告", "688189": "[行政处罚事先告知书] 南新制药：关于收到《行政处罚事先告知书》的公告", "300831": "[行政处罚事先告知书] 派瑞股份：关于收到《行政处罚事先告知书》的公告", "000716": "[行政处罚事先告知书] 黑芝麻：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "603733": "[行政处罚事先告知书] 仙鹤股份：仙鹤股份有限公司关于实际控制人之一收到行政处罚事先告知书的公告", "605199": "[行政处罚事先告知书] ST葫芦娃：葫芦娃关于收到中国证券监督管理委员会海南监管局《行政处罚事先告知书》", "600850": "[行政处罚事先告知书] 电科数字：中电科数字技术股份有限公司关于收到中国证券监督管理委员会上海监管局《行", "300163": "[行政处罚事先告知书] 先锋新材：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "002193": "[行政处罚事先告知书] 如意集团：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "601718": "[行政处罚事先告知书] 际华集团：际华集团关于收到中国证券监督管理委员会行政处罚事先告知书的公告", "000567": "[行政处罚事先告知书] 海德股份：关于公司及相关人员收到《行政处罚事先告知书》的公告", "600157": "[行政处罚事先告知书] 永泰能源：永泰能源集团股份有限公司关于公司实际控制人因非本公司事项收到中国证券监", "300201": "[行政处罚事先告知书] 海伦哲：关于第一大股东之控股股东及其实际控制人因非本公司事项收到《行政处罚事先告", "601212": "[行政处罚事先告知书] 白银有色：白银有色集团股份有限公司关于公司董事长因非本公司事项收到《行政处罚事先", "688270": "[行政处罚事先告知书] 臻镭科技：浙江臻镭科技股份有限公司关于收到《行政处罚事先告知书》的公告", "603377": "[行政处罚事先告知书] ST东时：关于实际控制人收到北京证监局《行政处罚事先告知书》的公告", "300205": "[行政处罚事先告知书] *ST天喻：关于收到中国证券监督管理委员会湖北监管局《行政处罚事先告知书》的公告", "600082": "[行政处罚事先告知书] 海泰发展：天津海泰科技发展股份有限公司关于收到中国证券监督管理委员会天津监管局《", "600599": "[行政处罚事先告知书] *ST熊猫：*ST熊猫关于收到中国证监会湖南监管局《行政处罚事先告知书》的公告", "600759": "[行政处罚事先告知书] 洲际油气：洲际油气股份有限公司关于公司股东收到行政处罚事先告知书的公告", "002598": "[行政处罚事先告知书] 山东章鼓：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "300081": "[行政处罚事先告知书] 恒信东方：关于收到中国证券监督管理委员会北京监管局《行政处罚事先告知书》的公告", "002159": "[行政处罚事先告知书] 三特索道：关于公司及相关责任人收到《行政处罚事先告知书》的公告", "002538": "[行政处罚事先告知书] 司尔特：关于公司及相关当事人收到中国证监会安徽监管局《行政处罚及市场禁入事先告知", "600481": "[行政处罚事先告知书] 双良节能：双良节能系统股份有限公司关于公司及控股股东收到行政处罚事先告知书的公告", "300209": "[行政处罚事先告知书] 行云科技：关于股东收到《行政处罚事先告知书》的公告", "688209": "[行政处罚事先告知书] 英集芯：英集芯关于收到《行政处罚事先告知书》的公告", "603789": "[行政处罚事先告知书] *ST星农：*ST星农关于收到《行政处罚事先告知书》的公告", "300796": "[行政处罚事先告知书] 贝斯美：关于实际控制人收到《行政处罚事先告知书》的公告", "601162": "[行政处罚事先告知书] 天风证券：天风证券股份有限公司关于收到中国证券监督管理委员会福建监管局《行政处罚", "300111": "[行政处罚事先告知书] 向日葵：关于收到《行政处罚事先告知书》的公告", "688575": "[行政处罚事先告知书] 亚辉龙：关于收到行政处罚事先告知书的公告", "603398": "[行政处罚事先告知书] *ST沐邦：江西沐邦高科股份有限公司关于公司及相关当事人收到《行政处罚事先告知书", "600753": "[行政处罚事先告知书] *ST海钦：海钦股份关于收到《行政处罚事先告知书》的公告", "002512": "[行政处罚事先告知书] 达华智能：关于收到中国证券监督管理委员会福建监管局《行政处罚事先告知书》的公告", "688005": "[行政处罚事先告知书] 容百科技：关于收到《行政处罚事先告知书》的公告", "603421": "[行政处罚事先告知书] 鼎信通讯：鼎信通讯关于公司董事兼副总经理收到行政处罚事先告知书的公告"};