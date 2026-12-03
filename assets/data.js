const UPDATE_TIME = "2026-12-03 08:38";
const THS_HOT = [
  {
    "name": "华为昇腾",
    "rise": 2.18,
    "rate": 0,
    "tag": "9家涨停",
    "hotTag": "10天8次上榜",
    "rankChg": 0,
    "etfName": "软件ETF",
    "code": "886058"
  },
  {
    "name": "数字货币",
    "rise": 4.3,
    "rate": 0,
    "tag": "12家涨停",
    "hotTag": "5天3次上榜",
    "rankChg": 0,
    "etfName": "金融科技ETF",
    "code": "885866"
  },
  {
    "name": "量子科技",
    "rise": 4.8,
    "rate": 0,
    "tag": "16家涨停",
    "hotTag": "5天4次上榜",
    "rankChg": 0,
    "etfName": "云计算ETF",
    "code": "885730"
  },
  {
    "name": "民爆概念",
    "rise": 5.79,
    "rate": 0,
    "tag": "7家涨停",
    "hotTag": "首次上榜",
    "rankChg": 0,
    "etfName": "化工ETF",
    "code": "885960"
  },
  {
    "name": "人形机器人",
    "rise": -0.41,
    "rate": 0,
    "tag": "7家涨停",
    "hotTag": "连续35天上榜",
    "rankChg": 0,
    "etfName": "机器人ETF",
    "code": "886069"
  },
  {
    "name": "网络安全",
    "rise": 2.95,
    "rate": 0,
    "tag": "20家涨停",
    "hotTag": "5天4次上榜",
    "rankChg": 0,
    "etfName": "大数据ETF",
    "code": "885459"
  },
  {
    "name": "氟化工概念",
    "rise": 3.53,
    "rate": 0,
    "tag": "9家涨停",
    "hotTag": "首次上榜",
    "rankChg": 0,
    "etfName": "化工ETF",
    "code": "885551"
  },
  {
    "name": "电子身份证",
    "rise": 5.0,
    "rate": 0,
    "tag": "6家涨停",
    "hotTag": "首次上榜",
    "rankChg": 0,
    "etfName": "金融科技ETF",
    "code": "885975"
  },
  {
    "name": "算力租赁",
    "rise": 0.23,
    "rate": 0,
    "tag": "6家涨停",
    "hotTag": "连续21天上榜",
    "rankChg": 0,
    "etfName": "创业板算力ETF",
    "code": "886050"
  },
  {
    "name": "共封装光学(CPO)",
    "rise": -0.35,
    "rate": 0,
    "tag": "2家涨停",
    "hotTag": "连续343天上榜",
    "rankChg": 0,
    "etfName": "创业板人工智能ETF",
    "code": "886033"
  },
  {
    "name": "商业航天",
    "rise": 0.84,
    "rate": 0,
    "tag": "16家涨停",
    "hotTag": "连续272天上榜",
    "rankChg": 0,
    "etfName": "卫星ETF",
    "code": "886078"
  },
  {
    "name": "光刻机",
    "rise": 1.63,
    "rate": 0,
    "tag": "3家涨停",
    "hotTag": "10天9次上榜",
    "rankChg": 0,
    "etfName": "半导体设备ETF",
    "code": "886054"
  },
  {
    "name": "机器人概念",
    "rise": 0.23,
    "rate": 0,
    "tag": "17家涨停",
    "hotTag": "连续34天上榜",
    "rankChg": 0,
    "etfName": "机器人ETF",
    "code": "885517"
  },
  {
    "name": "中船系",
    "rise": 5.06,
    "rate": 0,
    "tag": "2家涨停",
    "hotTag": "首次上榜",
    "rankChg": 0,
    "etfName": "军工ETF",
    "code": "885860"
  },
  {
    "name": "光刻胶",
    "rise": 1.67,
    "rate": 0,
    "tag": "2家涨停",
    "hotTag": "连续14天上榜",
    "rankChg": 0,
    "etfName": "科创半导体设备ETF",
    "code": "885864"
  },
  {
    "name": "PCB概念",
    "rise": 0.17,
    "rate": 0,
    "tag": "3家涨停",
    "hotTag": "连续166天上榜",
    "rankChg": 0,
    "etfName": "消费电子ETF",
    "code": "885959"
  },
  {
    "name": "创新药",
    "rise": 0.35,
    "rate": 0,
    "tag": "",
    "hotTag": "连续173天上榜",
    "rankChg": 0,
    "etfName": "科创创新药ETF",
    "code": "886015"
  },
  {
    "name": "兵装重组概念",
    "rise": 3.84,
    "rate": 0,
    "tag": "1家涨停",
    "hotTag": "5天3次上榜",
    "rankChg": 0,
    "etfName": "",
    "code": "886101"
  },
  {
    "name": "华为概念",
    "rise": 0.83,
    "rate": 0,
    "tag": "34家涨停",
    "hotTag": "7天6次上榜",
    "rankChg": 0,
    "etfName": "通信ETF",
    "code": "885806"
  },
  {
    "name": "芯片概念",
    "rise": 0.73,
    "rate": 0,
    "tag": "29家涨停",
    "hotTag": "连续53天上榜",
    "rankChg": 0,
    "etfName": "芯片ETF",
    "code": "885756"
  }
];
const THS_EVENTS = [
  {
    "title": "中办、国办：深入推进基础教育高质量发展",
    "desc": "",
    "heat": 605363,
    "direction": "教育",
    "themes": [
      "教育",
      "职业教育",
      "AI教育"
    ],
    "stocks": [
      {
        "name": "国脉科技",
        "code": "002093",
        "chg": 10.029499
      }
    ]
  },
  {
    "title": "中国特种化工集团获批组建 位列央企名录第10位",
    "desc": "",
    "heat": 576838,
    "direction": "特种化工",
    "themes": [
      "特种化工",
      "民爆概念",
      "化学原料"
    ],
    "stocks": [
      {
        "name": "迪尔化工",
        "code": "920304",
        "chg": 29.896907
      }
    ]
  },
  {
    "title": "美国政府回应AI冲击加密技术：尚未构成广泛威胁 但后量子安全升级迫在眉睫",
    "desc": "",
    "heat": 566029,
    "direction": "网络安全",
    "themes": [
      "网络安全",
      "量子科技"
    ],
    "stocks": [
      {
        "name": "纬德信息",
        "code": "688171",
        "chg": 20.019157
      }
    ]
  },
  {
    "title": "华为余承东：鸿蒙生态物联网设备规模突破14.8亿",
    "desc": "",
    "heat": 442868,
    "direction": "华为鸿蒙",
    "themes": [
      "鸿蒙概念",
      "华为概念"
    ],
    "stocks": [
      {
        "name": "科大国创",
        "code": "300520",
        "chg": 20.009307
      }
    ]
  },
  {
    "title": "中信证券：DeepSeek+昇腾引领 国模配国芯加速",
    "desc": "",
    "heat": 346660,
    "direction": "华为昇腾",
    "themes": [
      "华为昇腾"
    ],
    "stocks": [
      {
        "name": "科大国创",
        "code": "300520",
        "chg": 20.009307
      }
    ]
  },
  {
    "title": "国星宇航联合中国电信人工智能研究院成功完成首次智传网(AI Flow)在轨调用太空算力",
    "desc": "",
    "heat": 323048,
    "direction": "太空算力",
    "themes": [
      "太空算力",
      "商业航天",
      "卫星导航"
    ],
    "stocks": [
      {
        "name": "科大国创",
        "code": "300520",
        "chg": 20.009307
      }
    ]
  },
  {
    "title": "有机硅12月协同减排期40%",
    "desc": "",
    "heat": 310134,
    "direction": "有机硅",
    "themes": [
      "有机硅中间体",
      "有机硅单体",
      "硅橡胶",
      "硅烷偶联剂",
      "有机硅概念"
    ],
    "stocks": [
      {
        "name": "集泰股份",
        "code": "002909",
        "chg": 10.018904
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
    "hot_rank": 5,
    "hot_rank_chg": 3,
    "stock_cnt": 5778,
    "price": "7.82",
    "change": "2.76",
    "market_id": "17",
    "circulate_market_value": "36088976000.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "超高清视频",
        "change_pct": -0.07
      },
      {
        "name": "国产软件",
        "change_pct": 2.4
      },
      {
        "name": "锂电池",
        "change_pct": 1.19
      },
      {
        "name": "强势人气股",
        "change_pct": -1.89
      },
      {
        "name": "人工智能",
        "change_pct": 0.84
      },
      {
        "name": "云计算数据中心",
        "change_pct": 0.88
      },
      {
        "name": "养老产业",
        "change_pct": 1.19
      },
      {
        "name": "大飞机",
        "change_pct": 0.8
      },
      {
        "name": "军民融合",
        "change_pct": 1.14
      },
      {
        "name": "物联网",
        "change_pct": 1.52
      },
      {
        "name": "大数据",
        "change_pct": 1.75
      },
      {
        "name": "智慧城市",
        "change_pct": 1.74
      },
      {
        "name": "军工",
        "change_pct": 1.38
      },
      {
        "name": "新能源汽车",
        "change_pct": 0.78
      },
      {
        "name": "机器人",
        "change_pct": -0.1
      },
      {
        "name": "黑色家电",
        "change_pct": 0.82
      },
      {
        "name": "家电",
        "change_pct": 0.59
      },
      {
        "name": "储能",
        "change_pct": 0.81
      },
      {
        "name": "智能制造",
        "change_pct": 0.63
      },
      {
        "name": "工业互联网",
        "change_pct": 0.8
      },
      {
        "name": "数字经济",
        "change_pct": 1.94
      },
      {
        "name": "百度概念股",
        "change_pct": 0.31
      },
      {
        "name": "NFT",
        "change_pct": 0.09
      },
      {
        "name": "跨境支付",
        "change_pct": 4.27
      },
      {
        "name": "华为海思",
        "change_pct": 0.58
      },
      {
        "name": "云游戏",
        "change_pct": -0.59
      },
      {
        "name": "网红/MCN",
        "change_pct": 0.13
      },
      {
        "name": "华为产业链",
        "change_pct": 0.83
      },
      {
        "name": "毫米波雷达",
        "change_pct": -0.24
      },
      {
        "name": "服务器",
        "change_pct": 0.3
      },
      {
        "name": "AI大模型/智能体",
        "change_pct": 1.38
      },
      {
        "name": "星闪概念",
        "change_pct": 0.86
      },
      {
        "name": "低空经济",
        "change_pct": 1.18
      }
    ]
  },
  {
    "code": "002086",
    "name": "东方海洋",
    "hot_rank": 6,
    "hot_rank_chg": 4,
    "stock_cnt": 5778,
    "price": "4.46",
    "change": "-4.70",
    "market_id": "33",
    "circulate_market_value": "7051131900.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "精准医疗",
        "change_pct": 0.81
      },
      {
        "name": "体外诊断",
        "change_pct": 0.7
      },
      {
        "name": "医疗器械",
        "change_pct": 0.79
      },
      {
        "name": "强势人气股",
        "change_pct": -1.89
      },
      {
        "name": "基因测序",
        "change_pct": 0.4
      },
      {
        "name": "预制菜",
        "change_pct": 0.45
      },
      {
        "name": "水产养殖",
        "change_pct": 0.89
      },
      {
        "name": "新冠病毒防治",
        "change_pct": 0.64
      },
      {
        "name": "海洋经济",
        "change_pct": 0.78
      }
    ]
  },
  {
    "code": "002226",
    "name": "江南化工",
    "hot_rank": 8,
    "hot_rank_chg": 238,
    "stock_cnt": 5778,
    "price": "6.78",
    "change": "10.06",
    "market_id": "33",
    "circulate_market_value": "17959665000.00",
    "change_type": "1",
    "change_section": 1,
    "change_days": 1,
    "change_reason": "中国特种化工集团",
    "xgb_concepts": [
      {
        "name": "央企改革",
        "change_pct": 1.3
      },
      {
        "name": "一带一路",
        "change_pct": 0.78
      },
      {
        "name": "人工智能",
        "change_pct": 0.84
      },
      {
        "name": "军工集团",
        "change_pct": 2.31
      },
      {
        "name": "民爆",
        "change_pct": 8.19
      },
      {
        "name": "风电",
        "change_pct": 0.51
      },
      {
        "name": "汽车零部件",
        "change_pct": 0.21
      },
      {
        "name": "军工",
        "change_pct": 1.38
      },
      {
        "name": "独角兽",
        "change_pct": 0.85
      },
      {
        "name": "国企改革",
        "change_pct": 0.88
      },
      {
        "name": "中国特化集团概念",
        "change_pct": 10.99
      },
      {
        "name": "雅江电站概念股",
        "change_pct": 1.49
      }
    ]
  },
  {
    "code": "002642",
    "name": "荣联科技",
    "hot_rank": 10,
    "hot_rank_chg": 3,
    "stock_cnt": 5778,
    "price": "12.60",
    "change": "10.04",
    "market_id": "33",
    "circulate_market_value": "8335911900.00",
    "change_type": "1",
    "change_section": "10",
    "change_days": "7",
    "change_reason": "华为昇腾",
    "xgb_concepts": [
      {
        "name": "车联网/车路云",
        "change_pct": 2.0
      },
      {
        "name": "边缘计算",
        "change_pct": 1.22
      },
      {
        "name": "泛在电力物联网",
        "change_pct": 1.17
      },
      {
        "name": "数字孪生",
        "change_pct": 1.16
      },
      {
        "name": "精准医疗",
        "change_pct": 0.81
      },
      {
        "name": "国产软件",
        "change_pct": 2.4
      },
      {
        "name": "金融科技",
        "change_pct": 3.05
      },
      {
        "name": "强势人气股",
        "change_pct": -1.89
      },
      {
        "name": "人工智能",
        "change_pct": 0.84
      },
      {
        "name": "网络安全",
        "change_pct": 3.8
      },
      {
        "name": "云计算数据中心",
        "change_pct": 0.88
      },
      {
        "name": "基因测序",
        "change_pct": 0.4
      },
      {
        "name": "物联网",
        "change_pct": 1.52
      },
      {
        "name": "山东国企改革",
        "change_pct": 0.89
      },
      {
        "name": "大数据",
        "change_pct": 1.75
      },
      {
        "name": "智慧城市",
        "change_pct": 1.74
      },
      {
        "name": "智慧物流",
        "change_pct": 1.06
      },
      {
        "name": "智能制造",
        "change_pct": 0.63
      },
      {
        "name": "工业互联网",
        "change_pct": 0.8
      },
      {
        "name": "独角兽",
        "change_pct": 0.85
      },
      {
        "name": "数字经济",
        "change_pct": 1.94
      },
      {
        "name": "腾讯概念股",
        "change_pct": 1.04
      },
      {
        "name": "信创",
        "change_pct": 2.79
      },
      {
        "name": "国资云",
        "change_pct": 2.61
      },
      {
        "name": "东数西算/算力",
        "change_pct": 0.3
      },
      {
        "name": "数字乡村",
        "change_pct": 1.91
      },
      {
        "name": "国企改革",
        "change_pct": 0.88
      },
      {
        "name": "智慧政务",
        "change_pct": 2.6
      },
      {
        "name": "新冠病毒防治",
        "change_pct": 0.64
      },
      {
        "name": "远程办公",
        "change_pct": 1.49
      },
      {
        "name": "华为产业链",
        "change_pct": 0.83
      },
      {
        "name": "算力租赁",
        "change_pct": -0.03
      },
      {
        "name": "AI大模型/智能体",
        "change_pct": 1.38
      },
      {
        "name": "星闪概念",
        "change_pct": 0.86
      }
    ]
  },
  {
    "code": "002197",
    "name": "证通电子",
    "hot_rank": 11,
    "hot_rank_chg": -5,
    "stock_cnt": 5778,
    "price": "9.73",
    "change": "-5.81",
    "market_id": "33",
    "circulate_market_value": "5195820100.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "国产软件",
        "change_pct": 2.4
      },
      {
        "name": "深圳本地股",
        "change_pct": 0.43
      },
      {
        "name": "ST摘帽",
        "change_pct": -0.03
      },
      {
        "name": "金融科技",
        "change_pct": 3.05
      },
      {
        "name": "强势人气股",
        "change_pct": -1.89
      },
      {
        "name": "网络安全",
        "change_pct": 3.8
      },
      {
        "name": "充电桩",
        "change_pct": 0.65
      },
      {
        "name": "云计算数据中心",
        "change_pct": 0.88
      },
      {
        "name": "移动支付",
        "change_pct": 2.46
      },
      {
        "name": "教育",
        "change_pct": 1.35
      },
      {
        "name": "智慧城市",
        "change_pct": 1.74
      },
      {
        "name": "粤港澳大湾区",
        "change_pct": 0.59
      },
      {
        "name": "LED",
        "change_pct": 0.15
      },
      {
        "name": "新能源汽车",
        "change_pct": 0.78
      },
      {
        "name": "机器人",
        "change_pct": -0.1
      },
      {
        "name": "数字经济",
        "change_pct": 1.94
      },
      {
        "name": "国产芯片",
        "change_pct": 0.16
      },
      {
        "name": "阿里巴巴概念股",
        "change_pct": 0.89
      },
      {
        "name": "腾讯概念股",
        "change_pct": 1.04
      },
      {
        "name": "信创",
        "change_pct": 2.79
      },
      {
        "name": "NFT",
        "change_pct": 0.09
      },
      {
        "name": "东数西算/算力",
        "change_pct": 0.3
      },
      {
        "name": "数字乡村",
        "change_pct": 1.91
      },
      {
        "name": "教育信息化",
        "change_pct": 1.76
      },
      {
        "name": "数字人民币",
        "change_pct": 4.45
      },
      {
        "name": "智慧政务",
        "change_pct": 2.6
      },
      {
        "name": "医疗信息化",
        "change_pct": 1.57
      },
      {
        "name": "华为鸿蒙",
        "change_pct": 1.99
      },
      {
        "name": "华为云·鲲鹏",
        "change_pct": 2.59
      },
      {
        "name": "智慧灯杆",
        "change_pct": 1.27
      },
      {
        "name": "华为产业链",
        "change_pct": 0.83
      },
      {
        "name": "算力租赁",
        "change_pct": -0.03
      }
    ]
  },
  {
    "code": "002165",
    "name": "红宝丽",
    "hot_rank": 15,
    "hot_rank_chg": 61,
    "stock_cnt": 5778,
    "price": "7.46",
    "change": "1.91",
    "market_id": "33",
    "circulate_market_value": "5429129900.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "冷链",
        "change_pct": 1.06
      },
      {
        "name": "装配式建筑",
        "change_pct": 0.76
      },
      {
        "name": "风电",
        "change_pct": 0.51
      },
      {
        "name": "环氧丙烷",
        "change_pct": 2.55
      },
      {
        "name": "乡村振兴",
        "change_pct": 0.85
      },
      {
        "name": "建筑节能",
        "change_pct": 0.82
      },
      {
        "name": "旧改",
        "change_pct": 0.4
      }
    ]
  },
  {
    "code": "002131",
    "name": "利欧股份",
    "hot_rank": 18,
    "hot_rank_chg": 105,
    "stock_cnt": 5778,
    "price": "4.40",
    "change": "10.00",
    "market_id": "33",
    "circulate_market_value": "25761107000.00",
    "change_type": "1",
    "change_section": 1,
    "change_days": 1,
    "change_reason": "AI营销",
    "xgb_concepts": [
      {
        "name": "人工智能",
        "change_pct": 0.84
      },
      {
        "name": "云计算数据中心",
        "change_pct": 0.88
      },
      {
        "name": "水利",
        "change_pct": 1.22
      },
      {
        "name": "直播/短视频",
        "change_pct": -0.16
      },
      {
        "name": "大数据",
        "change_pct": 1.75
      },
      {
        "name": "园林",
        "change_pct": 0.35
      },
      {
        "name": "独角兽",
        "change_pct": 0.85
      },
      {
        "name": "小米概念股",
        "change_pct": -0.26
      },
      {
        "name": "数字经济",
        "change_pct": 1.94
      },
      {
        "name": "腾讯概念股",
        "change_pct": 1.04
      },
      {
        "name": "传媒",
        "change_pct": -0.12
      },
      {
        "name": "理想汽车概念股",
        "change_pct": 0.41
      },
      {
        "name": "第三代半导体",
        "change_pct": 0.12
      },
      {
        "name": "快手概念股",
        "change_pct": 0.24
      },
      {
        "name": "IGBT",
        "change_pct": 0.05
      },
      {
        "name": "虚拟数字人",
        "change_pct": 0.23
      },
      {
        "name": "AIGC概念",
        "change_pct": 0.07
      },
      {
        "name": "字节跳动概念股",
        "change_pct": 0.41
      },
      {
        "name": "氮化镓",
        "change_pct": 0.01
      },
      {
        "name": "AI营销",
        "change_pct": 0.05
      },
      {
        "name": "华为产业链",
        "change_pct": 0.83
      },
      {
        "name": "回购",
        "change_pct": 0.37
      },
      {
        "name": "AI大模型/智能体",
        "change_pct": 1.38
      },
      {
        "name": "多模态",
        "change_pct": 0.11
      },
      {
        "name": "AI视频",
        "change_pct": -0.76
      },
      {
        "name": "液冷服务器",
        "change_pct": 0.24
      },
      {
        "name": "小红书概念股",
        "change_pct": 0.56
      },
      {
        "name": "区块链",
        "change_pct": 2.45
      }
    ]
  },
  {
    "code": "002565",
    "name": "顺灏股份",
    "hot_rank": 21,
    "hot_rank_chg": 20,
    "stock_cnt": 5778,
    "price": "10.39",
    "change": "-3.17",
    "market_id": "33",
    "circulate_market_value": "11012934200.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "工业大麻",
        "change_pct": -0.14
      },
      {
        "name": "电子烟",
        "change_pct": 0.09
      },
      {
        "name": "一带一路",
        "change_pct": 0.78
      },
      {
        "name": "造纸",
        "change_pct": 1.4
      },
      {
        "name": "强势人气股",
        "change_pct": -1.89
      },
      {
        "name": "包装印刷",
        "change_pct": 0.86
      },
      {
        "name": "卫星互联网",
        "change_pct": 1.07
      },
      {
        "name": "太空算力",
        "change_pct": -0.86
      }
    ]
  },
  {
    "code": "600601",
    "name": "方正科技",
    "hot_rank": 22,
    "hot_rank_chg": 41,
    "stock_cnt": 5778,
    "price": "9.98",
    "change": "1.32",
    "market_id": "17",
    "circulate_market_value": "41619527000.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "定增破发",
        "change_pct": 1.41
      },
      {
        "name": "长三角一体化",
        "change_pct": 0.31
      },
      {
        "name": "光通信",
        "change_pct": 0.19
      },
      {
        "name": "PCB板",
        "change_pct": -0.33
      },
      {
        "name": "智慧城市",
        "change_pct": 1.74
      },
      {
        "name": "电子发票",
        "change_pct": 4.31
      },
      {
        "name": "华为产业链",
        "change_pct": 0.83
      }
    ]
  },
  {
    "code": "000889",
    "name": "中嘉博创",
    "hot_rank": 24,
    "hot_rank_chg": -5,
    "stock_cnt": 5778,
    "price": "4.52",
    "change": "-9.96",
    "market_id": "33",
    "circulate_market_value": "3931493500.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "金融科技",
        "change_pct": 3.05
      },
      {
        "name": "强势人气股",
        "change_pct": -1.89
      },
      {
        "name": "5G消息/RCS",
        "change_pct": 0.35
      },
      {
        "name": "华为产业链",
        "change_pct": 0.83
      },
      {
        "name": "Kimi概念",
        "change_pct": -0.12
      },
      {
        "name": "智谱AI",
        "change_pct": 0.32
      },
      {
        "name": "区块链",
        "change_pct": 2.45
      }
    ]
  },
  {
    "code": "603887",
    "name": "城地香江",
    "hot_rank": 26,
    "hot_rank_chg": 131,
    "stock_cnt": 5778,
    "price": "9.60",
    "change": "-2.14",
    "market_id": "17",
    "circulate_market_value": "5779482400.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "云计算数据中心",
        "change_pct": 0.88
      },
      {
        "name": "阿里巴巴概念股",
        "change_pct": 0.89
      },
      {
        "name": "腾讯概念股",
        "change_pct": 1.04
      },
      {
        "name": "东数西算/算力",
        "change_pct": 0.3
      },
      {
        "name": "华为产业链",
        "change_pct": 0.83
      },
      {
        "name": "算力租赁",
        "change_pct": -0.03
      }
    ]
  },
  {
    "code": "600186",
    "name": "莲花控股",
    "hot_rank": 27,
    "hot_rank_chg": -9,
    "stock_cnt": 5778,
    "price": "11.06",
    "change": "-1.07",
    "market_id": "17",
    "circulate_market_value": "19787869000.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "调味品",
        "change_pct": 0.71
      },
      {
        "name": "纯碱",
        "change_pct": 3.13
      },
      {
        "name": "食品",
        "change_pct": 0.31
      },
      {
        "name": "土壤修复",
        "change_pct": 0.86
      },
      {
        "name": "东数西算/算力",
        "change_pct": 0.3
      },
      {
        "name": "OpenClaw概念",
        "change_pct": -0.0
      },
      {
        "name": "算力租赁",
        "change_pct": -0.03
      },
      {
        "name": "DeepSeek概念股",
        "change_pct": 1.2
      }
    ]
  },
  {
    "code": "000525",
    "name": "红太阳",
    "hot_rank": 28,
    "hot_rank_chg": 61,
    "stock_cnt": 5778,
    "price": "5.70",
    "change": "10.04",
    "market_id": "33",
    "circulate_market_value": "6337032000.00",
    "change_type": "1",
    "change_section": "3",
    "change_days": "3",
    "change_reason": "百草枯龙头",
    "xgb_concepts": [
      {
        "name": "强势人气股",
        "change_pct": -1.89
      },
      {
        "name": "草铵膦",
        "change_pct": 2.84
      },
      {
        "name": "农药",
        "change_pct": 2.01
      },
      {
        "name": "长寿药NMN",
        "change_pct": 1.77
      },
      {
        "name": "大农业",
        "change_pct": 1.0
      },
      {
        "name": "虫害防治",
        "change_pct": 2.9
      }
    ]
  },
  {
    "code": "002065",
    "name": "东华软件",
    "hot_rank": 35,
    "hot_rank_chg": 110,
    "stock_cnt": 5778,
    "price": "7.38",
    "change": "9.98",
    "market_id": "33",
    "circulate_market_value": "21739557000.00",
    "change_type": "1",
    "change_section": "5",
    "change_days": "3",
    "change_reason": "算力租赁",
    "xgb_concepts": [
      {
        "name": "车联网/车路云",
        "change_pct": 2.0
      },
      {
        "name": "数字孪生",
        "change_pct": 1.16
      },
      {
        "name": "国产软件",
        "change_pct": 2.4
      },
      {
        "name": "健康中国",
        "change_pct": 0.31
      },
      {
        "name": "无人驾驶",
        "change_pct": 0.58
      },
      {
        "name": "金融科技",
        "change_pct": 3.05
      },
      {
        "name": "人工智能",
        "change_pct": 0.84
      },
      {
        "name": "互联网医疗",
        "change_pct": 0.91
      },
      {
        "name": "VR&AR",
        "change_pct": 0.05
      },
      {
        "name": "网络安全",
        "change_pct": 3.8
      },
      {
        "name": "云计算数据中心",
        "change_pct": 0.88
      },
      {
        "name": "养老产业",
        "change_pct": 1.19
      },
      {
        "name": "水利",
        "change_pct": 1.22
      },
      {
        "name": "物联网",
        "change_pct": 1.52
      },
      {
        "name": "大数据",
        "change_pct": 1.75
      },
      {
        "name": "教育",
        "change_pct": 1.35
      },
      {
        "name": "智慧城市",
        "change_pct": 1.74
      },
      {
        "name": "雄安新区",
        "change_pct": 1.3
      },
      {
        "name": "智能制造",
        "change_pct": 0.63
      },
      {
        "name": "乡村振兴",
        "change_pct": 0.85
      },
      {
        "name": "工业互联网",
        "change_pct": 0.8
      },
      {
        "name": "数字经济",
        "change_pct": 1.94
      },
      {
        "name": "腾讯概念股",
        "change_pct": 1.04
      },
      {
        "name": "虚拟电厂",
        "change_pct": 1.17
      },
      {
        "name": "信创",
        "change_pct": 2.79
      },
      {
        "name": "华为昇腾",
        "change_pct": 2.14
      },
      {
        "name": "元宇宙",
        "change_pct": 0.1
      },
      {
        "name": "东数西算/算力",
        "change_pct": 0.3
      },
      {
        "name": "跨境支付",
        "change_pct": 4.27
      },
      {
        "name": "DRGs概念",
        "change_pct": 1.72
      },
      {
        "name": "数据要素",
        "change_pct": 2.33
      },
      {
        "name": "数字乡村",
        "change_pct": 1.91
      },
      {
        "name": "教育信息化",
        "change_pct": 1.76
      },
      {
        "name": "在线教育",
        "change_pct": 1.44
      },
      {
        "name": "智慧政务",
        "change_pct": 2.6
      },
      {
        "name": "医疗信息化",
        "change_pct": 1.57
      },
      {
        "name": "华为鸿蒙",
        "change_pct": 1.99
      },
      {
        "name": "华为云·鲲鹏",
        "change_pct": 2.59
      },
      {
        "name": "卫星互联网",
        "change_pct": 1.07
      },
      {
        "name": "华为产业链",
        "change_pct": 0.83
      },
      {
        "name": "超节点",
        "change_pct": -0.97
      },
      {
        "name": "算力租赁",
        "change_pct": -0.03
      },
      {
        "name": "服务器",
        "change_pct": 0.3
      },
      {
        "name": "AI大模型/智能体",
        "change_pct": 1.38
      },
      {
        "name": "智谱AI",
        "change_pct": 0.32
      },
      {
        "name": "DeepSeek概念股",
        "change_pct": 1.2
      },
      {
        "name": "AI医疗",
        "change_pct": 1.12
      },
      {
        "name": "区块链",
        "change_pct": 2.45
      }
    ]
  },
  {
    "code": "002081",
    "name": "金螳螂",
    "hot_rank": 36,
    "hot_rank_chg": -8,
    "stock_cnt": 5778,
    "price": "4.89",
    "change": "-6.50",
    "market_id": "33",
    "circulate_market_value": "12970972300.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "强势人气股",
        "change_pct": -1.89
      },
      {
        "name": "装修装饰",
        "change_pct": 0.56
      },
      {
        "name": "装配式建筑",
        "change_pct": 0.76
      },
      {
        "name": "破净股",
        "change_pct": 0.64
      },
      {
        "name": "航天",
        "change_pct": 0.69
      },
      {
        "name": "旧改",
        "change_pct": 0.4
      }
    ]
  },
  {
    "code": "002685",
    "name": "华东重机",
    "hot_rank": 40,
    "hot_rank_chg": -14,
    "stock_cnt": 5778,
    "price": "7.51",
    "change": "-1.70",
    "market_id": "33",
    "circulate_market_value": "7566995800.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "一带一路",
        "change_pct": 0.78
      },
      {
        "name": "强势人气股",
        "change_pct": -1.89
      },
      {
        "name": "工业自动化",
        "change_pct": 0.28
      },
      {
        "name": "机械",
        "change_pct": 0.46
      },
      {
        "name": "智能制造",
        "change_pct": 0.63
      },
      {
        "name": "国产芯片",
        "change_pct": 0.16
      },
      {
        "name": "信创",
        "change_pct": 2.79
      },
      {
        "name": "传感器",
        "change_pct": 0.19
      },
      {
        "name": "AI算力芯片",
        "change_pct": -1.45
      }
    ]
  },
  {
    "code": "000536",
    "name": "华映科技",
    "hot_rank": 41,
    "hot_rank_chg": 202,
    "stock_cnt": 5778,
    "price": "3.61",
    "change": "10.06",
    "market_id": "33",
    "circulate_market_value": "9975196500.00",
    "change_type": "1",
    "change_section": "2",
    "change_days": "2",
    "change_reason": "显示面板",
    "xgb_concepts": [
      {
        "name": "手机产业链",
        "change_pct": -0.32
      },
      {
        "name": "福建自贸/海西概念",
        "change_pct": 0.8
      },
      {
        "name": "OLED",
        "change_pct": 0.45
      },
      {
        "name": "3D玻璃",
        "change_pct": 0.84
      },
      {
        "name": "液晶面板/LCD",
        "change_pct": 0.74
      },
      {
        "name": "国企改革",
        "change_pct": 0.88
      },
      {
        "name": "华为产业链",
        "change_pct": 0.83
      },
      {
        "name": "自贸区",
        "change_pct": 0.53
      }
    ]
  },
  {
    "code": "002148",
    "name": "北纬科技",
    "hot_rank": 42,
    "hot_rank_chg": 6,
    "stock_cnt": 5778,
    "price": "9.99",
    "change": "3.52",
    "market_id": "33",
    "circulate_market_value": "4505755800.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "车联网/车路云",
        "change_pct": 2.0
      },
      {
        "name": "手游",
        "change_pct": -0.74
      },
      {
        "name": "强势人气股",
        "change_pct": -1.89
      },
      {
        "name": "游戏",
        "change_pct": -0.78
      },
      {
        "name": "物联网",
        "change_pct": 1.52
      },
      {
        "name": "机器人",
        "change_pct": -0.1
      },
      {
        "name": "无人机",
        "change_pct": 0.65
      },
      {
        "name": "国产芯片",
        "change_pct": 0.16
      },
      {
        "name": "5G消息/RCS",
        "change_pct": 0.35
      },
      {
        "name": "低空经济",
        "change_pct": 1.18
      },
      {
        "name": "无人物流车",
        "change_pct": 1.48
      }
    ]
  },
  {
    "code": "600715",
    "name": "文投控股",
    "hot_rank": 46,
    "hot_rank_chg": 32,
    "stock_cnt": 5778,
    "price": "2.48",
    "change": "-10.14",
    "market_id": "17",
    "circulate_market_value": "7098683200.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "手游",
        "change_pct": -0.74
      },
      {
        "name": "强势人气股",
        "change_pct": -1.89
      },
      {
        "name": "游戏",
        "change_pct": -0.78
      },
      {
        "name": "影视",
        "change_pct": -2.27
      },
      {
        "name": "低价股",
        "change_pct": 0.77
      },
      {
        "name": "国企改革",
        "change_pct": 0.88
      },
      {
        "name": "短剧/互动影游",
        "change_pct": -1.15
      },
      {
        "name": "AI视频",
        "change_pct": -0.76
      }
    ]
  },
  {
    "code": "600103",
    "name": "青山纸业",
    "hot_rank": 48,
    "hot_rank_chg": -1,
    "stock_cnt": 5778,
    "price": "3.54",
    "change": "-7.57",
    "market_id": "17",
    "circulate_market_value": "7831644800.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "造纸",
        "change_pct": 1.4
      },
      {
        "name": "强势人气股",
        "change_pct": -1.89
      },
      {
        "name": "云计算数据中心",
        "change_pct": 0.88
      },
      {
        "name": "光通信",
        "change_pct": 0.19
      },
      {
        "name": "林业",
        "change_pct": 1.63
      },
      {
        "name": "军民融合",
        "change_pct": 1.14
      },
      {
        "name": "军工",
        "change_pct": 1.38
      },
      {
        "name": "人造肉",
        "change_pct": 0.1
      }
    ]
  },
  {
    "code": "002724",
    "name": "海洋王",
    "hot_rank": 49,
    "hot_rank_chg": 18,
    "stock_cnt": 5778,
    "price": "9.96",
    "change": "-9.04",
    "market_id": "33",
    "circulate_market_value": "5648636100.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "石墨烯",
        "change_pct": 0.55
      },
      {
        "name": "军民融合",
        "change_pct": 1.14
      },
      {
        "name": "物联网",
        "change_pct": 1.52
      },
      {
        "name": "LED",
        "change_pct": 0.15
      },
      {
        "name": "军工",
        "change_pct": 1.38
      },
      {
        "name": "智慧灯杆",
        "change_pct": 1.27
      },
      {
        "name": "海洋经济",
        "change_pct": 0.78
      }
    ]
  },
  {
    "code": "600467",
    "name": "好当家",
    "hot_rank": 50,
    "hot_rank_chg": -7,
    "stock_cnt": 5778,
    "price": "3.61",
    "change": "-7.67",
    "market_id": "17",
    "circulate_market_value": "5274189400.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "中药",
        "change_pct": 0.16
      },
      {
        "name": "强势人气股",
        "change_pct": -1.89
      },
      {
        "name": "冷链",
        "change_pct": 1.06
      },
      {
        "name": "医药",
        "change_pct": 0.46
      },
      {
        "name": "食品",
        "change_pct": 0.31
      },
      {
        "name": "食品安全",
        "change_pct": 1.64
      },
      {
        "name": "预制菜",
        "change_pct": 0.45
      },
      {
        "name": "水产养殖",
        "change_pct": 0.89
      },
      {
        "name": "海洋经济",
        "change_pct": 0.78
      }
    ]
  },
  {
    "code": "002584",
    "name": "西陇科学",
    "hot_rank": 54,
    "hot_rank_chg": 67,
    "stock_cnt": 5778,
    "price": "9.04",
    "change": "-0.66",
    "market_id": "33",
    "circulate_market_value": "4349499600.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "体外诊断",
        "change_pct": 0.7
      },
      {
        "name": "医疗器械",
        "change_pct": 0.79
      },
      {
        "name": "锂电池",
        "change_pct": 1.19
      },
      {
        "name": "基因测序",
        "change_pct": 0.4
      },
      {
        "name": "PCB板",
        "change_pct": -0.33
      },
      {
        "name": "医药",
        "change_pct": 0.46
      },
      {
        "name": "新能源汽车",
        "change_pct": 0.78
      },
      {
        "name": "化学原料药",
        "change_pct": 0.5
      },
      {
        "name": "食品安全",
        "change_pct": 1.64
      },
      {
        "name": "辅助生殖",
        "change_pct": 0.21
      },
      {
        "name": "光刻机（胶）",
        "change_pct": 1.81
      },
      {
        "name": "异丙醇",
        "change_pct": 3.18
      },
      {
        "name": "新冠病毒防治",
        "change_pct": 0.64
      },
      {
        "name": "磷酸铁锂",
        "change_pct": 1.15
      }
    ]
  },
  {
    "code": "002122",
    "name": "汇洲智能",
    "hot_rank": 56,
    "hot_rank_chg": 5,
    "stock_cnt": 5778,
    "price": "3.42",
    "change": "-10.00",
    "market_id": "33",
    "circulate_market_value": "6794929700.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "ST摘帽",
        "change_pct": -0.03
      },
      {
        "name": "强势人气股",
        "change_pct": -1.89
      },
      {
        "name": "人工智能",
        "change_pct": 0.84
      },
      {
        "name": "云计算数据中心",
        "change_pct": 0.88
      },
      {
        "name": "智慧停车",
        "change_pct": 1.3
      },
      {
        "name": "大数据",
        "change_pct": 1.75
      },
      {
        "name": "风电",
        "change_pct": 0.51
      },
      {
        "name": "智能制造",
        "change_pct": 0.63
      },
      {
        "name": "工业母机",
        "change_pct": -0.19
      }
    ]
  },
  {
    "code": "002037",
    "name": "保利联合",
    "hot_rank": 59,
    "hot_rank_chg": 842,
    "stock_cnt": 5778,
    "price": "8.24",
    "change": "10.01",
    "market_id": "33",
    "circulate_market_value": "3987200600.00",
    "change_type": "1",
    "change_section": 1,
    "change_days": 1,
    "change_reason": "民爆一体化",
    "xgb_concepts": [
      {
        "name": "央企改革",
        "change_pct": 1.3
      },
      {
        "name": "一带一路",
        "change_pct": 0.78
      },
      {
        "name": "水利",
        "change_pct": 1.22
      },
      {
        "name": "民爆",
        "change_pct": 8.19
      },
      {
        "name": "国企改革",
        "change_pct": 0.88
      },
      {
        "name": "中国特化集团概念",
        "change_pct": 10.99
      },
      {
        "name": "雅江电站概念股",
        "change_pct": 1.49
      }
    ]
  },
  {
    "code": "300324",
    "name": "旋极信息",
    "hot_rank": 61,
    "hot_rank_chg": -31,
    "stock_cnt": 5778,
    "price": "6.11",
    "change": "-0.81",
    "market_id": "33",
    "circulate_market_value": "10447998300.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "泛在电力物联网",
        "change_pct": 1.17
      },
      {
        "name": "数字孪生",
        "change_pct": 1.16
      },
      {
        "name": "半导体",
        "change_pct": 0.14
      },
      {
        "name": "国产软件",
        "change_pct": 2.4
      },
      {
        "name": "人工智能",
        "change_pct": 0.84
      },
      {
        "name": "网络安全",
        "change_pct": 3.8
      },
      {
        "name": "云计算数据中心",
        "change_pct": 0.88
      },
      {
        "name": "大飞机",
        "change_pct": 0.8
      },
      {
        "name": "北斗导航",
        "change_pct": 0.83
      },
      {
        "name": "军民融合",
        "change_pct": 1.14
      },
      {
        "name": "京津冀",
        "change_pct": 1.17
      },
      {
        "name": "物联网",
        "change_pct": 1.52
      },
      {
        "name": "大数据",
        "change_pct": 1.75
      },
      {
        "name": "智慧城市",
        "change_pct": 1.74
      },
      {
        "name": "电子发票",
        "change_pct": 4.31
      },
      {
        "name": "军工",
        "change_pct": 1.38
      },
      {
        "name": "无人机",
        "change_pct": 0.65
      },
      {
        "name": "智能制造",
        "change_pct": 0.63
      },
      {
        "name": "工业互联网",
        "change_pct": 0.8
      },
      {
        "name": "独角兽",
        "change_pct": 0.85
      },
      {
        "name": "数字经济",
        "change_pct": 1.94
      },
      {
        "name": "国产芯片",
        "change_pct": 0.16
      },
      {
        "name": "腾讯概念股",
        "change_pct": 1.04
      },
      {
        "name": "信创",
        "change_pct": 2.79
      },
      {
        "name": "BIPV概念",
        "change_pct": 0.42
      },
      {
        "name": "航天",
        "change_pct": 0.69
      },
      {
        "name": "数字人民币",
        "change_pct": 4.45
      },
      {
        "name": "智慧政务",
        "change_pct": 2.6
      },
      {
        "name": "医疗信息化",
        "change_pct": 1.57
      },
      {
        "name": "云游戏",
        "change_pct": -0.59
      },
      {
        "name": "华为产业链",
        "change_pct": 0.83
      },
      {
        "name": "物理AI",
        "change_pct": -0.19
      },
      {
        "name": "时空大数据",
        "change_pct": 1.13
      },
      {
        "name": "AI算力芯片",
        "change_pct": -1.45
      },
      {
        "name": "军工信息化",
        "change_pct": 2.04
      },
      {
        "name": "财税改革",
        "change_pct": 4.0
      },
      {
        "name": "区块链",
        "change_pct": 2.45
      }
    ]
  },
  {
    "code": "600227",
    "name": "赤天化",
    "hot_rank": 64,
    "hot_rank_chg": 278,
    "stock_cnt": 5778,
    "price": "3.69",
    "change": "7.89",
    "market_id": "17",
    "circulate_market_value": "4714343300.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "甲醇",
        "change_pct": 2.16
      },
      {
        "name": "化肥",
        "change_pct": 2.18
      },
      {
        "name": "保健品",
        "change_pct": 0.39
      },
      {
        "name": "民营医院",
        "change_pct": 0.36
      },
      {
        "name": "医药",
        "change_pct": 0.46
      },
      {
        "name": "煤化工",
        "change_pct": 1.27
      },
      {
        "name": "食品",
        "change_pct": 0.31
      },
      {
        "name": "大农业",
        "change_pct": 1.0
      },
      {
        "name": "干细胞",
        "change_pct": -0.3
      },
      {
        "name": "阿尔茨海默病",
        "change_pct": 0.44
      }
    ]
  },
  {
    "code": "000698",
    "name": "沈阳化工",
    "hot_rank": 65,
    "hot_rank_chg": 1147,
    "stock_cnt": 5778,
    "price": "4.22",
    "change": "-3.43",
    "market_id": "33",
    "circulate_market_value": "3315714700.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "央企改革",
        "change_pct": 1.3
      },
      {
        "name": "石油化工",
        "change_pct": 0.85
      },
      {
        "name": "ST摘帽",
        "change_pct": -0.03
      },
      {
        "name": "烧碱",
        "change_pct": 2.11
      },
      {
        "name": "复牌股",
        "change_pct": -0.11
      },
      {
        "name": "PVC",
        "change_pct": 1.11
      },
      {
        "name": "振兴东北",
        "change_pct": 0.74
      },
      {
        "name": "国企改革",
        "change_pct": 0.88
      },
      {
        "name": "液氯",
        "change_pct": 2.6
      }
    ]
  },
  {
    "code": "600500",
    "name": "中化国际",
    "hot_rank": 70,
    "hot_rank_chg": 1250,
    "stock_cnt": 5778,
    "price": "4.32",
    "change": "9.92",
    "market_id": "17",
    "circulate_market_value": "15501483000.00",
    "change_type": "1",
    "change_section": 1,
    "change_days": 1,
    "change_reason": "PPE树脂",
    "xgb_concepts": [
      {
        "name": "资产重组",
        "change_pct": 0.59
      },
      {
        "name": "央企改革",
        "change_pct": 1.3
      },
      {
        "name": "环氧树脂",
        "change_pct": 0.56
      },
      {
        "name": "橡胶",
        "change_pct": 2.7
      },
      {
        "name": "新能源汽车",
        "change_pct": 0.78
      },
      {
        "name": "环氧丙烷",
        "change_pct": 2.55
      },
      {
        "name": "动力电池回收",
        "change_pct": 0.84
      },
      {
        "name": "虫害防治",
        "change_pct": 2.9
      },
      {
        "name": "国企改革",
        "change_pct": 0.88
      },
      {
        "name": "电子树脂",
        "change_pct": 0.57
      }
    ]
  },
  {
    "code": "600172",
    "name": "黄河旋风",
    "hot_rank": 74,
    "hot_rank_chg": 65,
    "stock_cnt": 5778,
    "price": "10.57",
    "change": "-0.38",
    "market_id": "17",
    "circulate_market_value": "13575270000.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "智能制造",
        "change_pct": 0.63
      },
      {
        "name": "工业互联网",
        "change_pct": 0.8
      },
      {
        "name": "培育钻石",
        "change_pct": 0.61
      },
      {
        "name": "金刚线",
        "change_pct": 1.06
      },
      {
        "name": "国资入股",
        "change_pct": 0.56
      },
      {
        "name": "深地经济",
        "change_pct": 0.54
      }
    ]
  },
  {
    "code": "600728",
    "name": "佳都科技",
    "hot_rank": 75,
    "hot_rank_chg": 220,
    "stock_cnt": 5778,
    "price": "4.78",
    "change": "2.14",
    "market_id": "17",
    "circulate_market_value": "10193824500.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "应急产业",
        "change_pct": 1.23
      },
      {
        "name": "车联网/车路云",
        "change_pct": 2.0
      },
      {
        "name": "超高清视频",
        "change_pct": -0.07
      },
      {
        "name": "数字孪生",
        "change_pct": 1.16
      },
      {
        "name": "国产软件",
        "change_pct": 2.4
      },
      {
        "name": "蚂蚁集团概念股",
        "change_pct": 1.95
      },
      {
        "name": "人工智能",
        "change_pct": 0.84
      },
      {
        "name": "云计算数据中心",
        "change_pct": 0.88
      },
      {
        "name": "移动支付",
        "change_pct": 2.46
      },
      {
        "name": "高铁轨交",
        "change_pct": 0.95
      },
      {
        "name": "人脸识别",
        "change_pct": 1.19
      },
      {
        "name": "大数据",
        "change_pct": 1.75
      },
      {
        "name": "智慧城市",
        "change_pct": 1.74
      },
      {
        "name": "智慧安防",
        "change_pct": 1.61
      },
      {
        "name": "智能制造",
        "change_pct": 0.63
      },
      {
        "name": "工业互联网",
        "change_pct": 0.8
      },
      {
        "name": "独角兽",
        "change_pct": 0.85
      },
      {
        "name": "阿里巴巴概念股",
        "change_pct": 0.89
      },
      {
        "name": "全息概念",
        "change_pct": 0.38
      },
      {
        "name": "信创",
        "change_pct": 2.79
      },
      {
        "name": "华为昇腾",
        "change_pct": 2.14
      },
      {
        "name": "元宇宙",
        "change_pct": 0.1
      },
      {
        "name": "东数西算/算力",
        "change_pct": 0.3
      },
      {
        "name": "数字人民币",
        "change_pct": 4.45
      },
      {
        "name": "华为鸿蒙",
        "change_pct": 1.99
      },
      {
        "name": "新冠病毒防治",
        "change_pct": 0.64
      },
      {
        "name": "华为云·鲲鹏",
        "change_pct": 2.59
      },
      {
        "name": "5G消息/RCS",
        "change_pct": 0.35
      },
      {
        "name": "华为产业链",
        "change_pct": 0.83
      },
      {
        "name": "AI大模型/智能体",
        "change_pct": 1.38
      },
      {
        "name": "掌纹识别",
        "change_pct": 2.48
      },
      {
        "name": "多模态",
        "change_pct": 0.11
      },
      {
        "name": "AI医疗",
        "change_pct": 1.12
      },
      {
        "name": "区块链",
        "change_pct": 2.45
      },
      {
        "name": "太空算力",
        "change_pct": -0.86
      }
    ]
  },
  {
    "code": "600280",
    "name": "中央商场",
    "hot_rank": 76,
    "hot_rank_chg": -4,
    "stock_cnt": 5778,
    "price": "3.21",
    "change": "-9.06",
    "market_id": "17",
    "circulate_market_value": "3621954700.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "新零售",
        "change_pct": -0.33
      },
      {
        "name": "强势人气股",
        "change_pct": -1.89
      }
    ]
  },
  {
    "code": "600825",
    "name": "新华传媒",
    "hot_rank": 78,
    "hot_rank_chg": -12,
    "stock_cnt": 5778,
    "price": "11.10",
    "change": "-9.16",
    "market_id": "17",
    "circulate_market_value": "11598255100.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "资产重组",
        "change_pct": 0.59
      },
      {
        "name": "上海国企改革",
        "change_pct": 0.55
      },
      {
        "name": "独角兽",
        "change_pct": 0.85
      },
      {
        "name": "传媒",
        "change_pct": -0.12
      },
      {
        "name": "国企改革",
        "change_pct": 0.88
      }
    ]
  },
  {
    "code": "000409",
    "name": "云鼎科技",
    "hot_rank": 79,
    "hot_rank_chg": 94,
    "stock_cnt": 5778,
    "price": "10.00",
    "change": "3.09",
    "market_id": "33",
    "circulate_market_value": "5905561900.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "国产软件",
        "change_pct": 2.4
      },
      {
        "name": "5G",
        "change_pct": 0.4
      },
      {
        "name": "强势人气股",
        "change_pct": -1.89
      },
      {
        "name": "人工智能",
        "change_pct": 0.84
      },
      {
        "name": "云计算数据中心",
        "change_pct": 0.88
      },
      {
        "name": "北斗导航",
        "change_pct": 0.83
      },
      {
        "name": "军民融合",
        "change_pct": 1.14
      },
      {
        "name": "山东国企改革",
        "change_pct": 0.89
      },
      {
        "name": "军工",
        "change_pct": 1.38
      },
      {
        "name": "智能制造",
        "change_pct": 0.63
      },
      {
        "name": "工业互联网",
        "change_pct": 0.8
      },
      {
        "name": "数字经济",
        "change_pct": 1.94
      },
      {
        "name": "腾讯概念股",
        "change_pct": 1.04
      },
      {
        "name": "华为昇腾",
        "change_pct": 2.14
      },
      {
        "name": "东数西算/算力",
        "change_pct": 0.3
      },
      {
        "name": "数据要素",
        "change_pct": 2.33
      },
      {
        "name": "国企改革",
        "change_pct": 0.88
      },
      {
        "name": "华为鸿蒙",
        "change_pct": 1.99
      },
      {
        "name": "华为产业链",
        "change_pct": 0.83
      },
      {
        "name": "煤矿安全",
        "change_pct": 0.4
      },
      {
        "name": "时空大数据",
        "change_pct": 1.13
      },
      {
        "name": "AI大模型/智能体",
        "change_pct": 1.38
      },
      {
        "name": "智能电网",
        "change_pct": 1.1
      },
      {
        "name": "多模态",
        "change_pct": 0.11
      }
    ]
  },
  {
    "code": "300366",
    "name": "创意信息",
    "hot_rank": 80,
    "hot_rank_chg": 17,
    "stock_cnt": 5778,
    "price": "6.90",
    "change": "-4.03",
    "market_id": "33",
    "circulate_market_value": "3485689600.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "泛在电力物联网",
        "change_pct": 1.17
      },
      {
        "name": "国产软件",
        "change_pct": 2.4
      },
      {
        "name": "股权转让",
        "change_pct": 0.51
      },
      {
        "name": "5G",
        "change_pct": 0.4
      },
      {
        "name": "ST摘帽",
        "change_pct": -0.03
      },
      {
        "name": "网络安全",
        "change_pct": 3.8
      },
      {
        "name": "云计算数据中心",
        "change_pct": 0.88
      },
      {
        "name": "军民融合",
        "change_pct": 1.14
      },
      {
        "name": "物联网",
        "change_pct": 1.52
      },
      {
        "name": "大数据",
        "change_pct": 1.75
      },
      {
        "name": "智慧城市",
        "change_pct": 1.74
      },
      {
        "name": "复牌股",
        "change_pct": -0.11
      },
      {
        "name": "军工",
        "change_pct": 1.38
      },
      {
        "name": "智能制造",
        "change_pct": 0.63
      },
      {
        "name": "工业互联网",
        "change_pct": 0.8
      },
      {
        "name": "数字经济",
        "change_pct": 1.94
      },
      {
        "name": "国产操作系统",
        "change_pct": 2.68
      },
      {
        "name": "阿里巴巴概念股",
        "change_pct": 0.89
      },
      {
        "name": "毫米波通信",
        "change_pct": -0.31
      },
      {
        "name": "全息概念",
        "change_pct": 0.38
      },
      {
        "name": "信创",
        "change_pct": 2.79
      },
      {
        "name": "华为昇腾",
        "change_pct": 2.14
      },
      {
        "name": "数据要素",
        "change_pct": 2.33
      },
      {
        "name": "数字乡村",
        "change_pct": 1.91
      },
      {
        "name": "华为云·鲲鹏",
        "change_pct": 2.59
      },
      {
        "name": "卫星互联网",
        "change_pct": 1.07
      },
      {
        "name": "华为产业链",
        "change_pct": 0.83
      },
      {
        "name": "AI大模型/智能体",
        "change_pct": 1.38
      },
      {
        "name": "智能电网",
        "change_pct": 1.1
      },
      {
        "name": "智谱AI",
        "change_pct": 0.32
      },
      {
        "name": "区块链",
        "change_pct": 2.45
      }
    ]
  },
  {
    "code": "600127",
    "name": "金健米业",
    "hot_rank": 81,
    "hot_rank_chg": 23,
    "stock_cnt": 5778,
    "price": "9.11",
    "change": "-2.98",
    "market_id": "17",
    "circulate_market_value": "5846645100.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "乳业（奶粉）",
        "change_pct": -0.12
      },
      {
        "name": "农业种植",
        "change_pct": -0.24
      },
      {
        "name": "湖南国企改革",
        "change_pct": -0.22
      },
      {
        "name": "乡村振兴",
        "change_pct": 0.85
      },
      {
        "name": "休闲食品",
        "change_pct": -0.2
      },
      {
        "name": "食品",
        "change_pct": 0.31
      },
      {
        "name": "食品安全",
        "change_pct": 1.64
      },
      {
        "name": "社区团购",
        "change_pct": 0.13
      },
      {
        "name": "大农业",
        "change_pct": 1.0
      },
      {
        "name": "预制菜",
        "change_pct": 0.45
      },
      {
        "name": "人造肉",
        "change_pct": 0.1
      },
      {
        "name": "国企改革",
        "change_pct": 0.88
      }
    ]
  },
  {
    "code": "002585",
    "name": "双星新材",
    "hot_rank": 84,
    "hot_rank_chg": -11,
    "stock_cnt": 5778,
    "price": "8.59",
    "change": "-5.92",
    "market_id": "33",
    "circulate_market_value": "7615823500.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "被动元件",
        "change_pct": 0.07
      },
      {
        "name": "手机产业链",
        "change_pct": -0.32
      },
      {
        "name": "超高清视频",
        "change_pct": -0.07
      },
      {
        "name": "锂电池",
        "change_pct": 1.19
      },
      {
        "name": "OLED",
        "change_pct": 0.45
      },
      {
        "name": "包装印刷",
        "change_pct": 0.86
      },
      {
        "name": "光伏",
        "change_pct": 0.25
      },
      {
        "name": "新能源汽车",
        "change_pct": 0.78
      },
      {
        "name": "小米概念股",
        "change_pct": -0.26
      },
      {
        "name": "液晶面板/LCD",
        "change_pct": 0.74
      },
      {
        "name": "可降解塑料",
        "change_pct": 0.83
      },
      {
        "name": "华为产业链",
        "change_pct": 0.83
      },
      {
        "name": "PET复合铜箔",
        "change_pct": 0.39
      }
    ]
  },
  {
    "code": "600814",
    "name": "杭州解百",
    "hot_rank": 88,
    "hot_rank_chg": 29,
    "stock_cnt": 5778,
    "price": "7.92",
    "change": "-10.00",
    "market_id": "17",
    "circulate_market_value": "5821822500.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "新零售",
        "change_pct": -0.33
      },
      {
        "name": "强势人气股",
        "change_pct": -1.89
      },
      {
        "name": "浙江国企改革",
        "change_pct": 0.14
      },
      {
        "name": "国企改革",
        "change_pct": 0.88
      },
      {
        "name": "医美",
        "change_pct": -0.15
      }
    ]
  },
  {
    "code": "603711",
    "name": "香飘飘",
    "hot_rank": 91,
    "hot_rank_chg": 99,
    "stock_cnt": 5778,
    "price": "11.71",
    "change": "-5.18",
    "market_id": "17",
    "circulate_market_value": "4834755700.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "植物奶",
        "change_pct": -0.07
      },
      {
        "name": "大消费",
        "change_pct": 0.14
      },
      {
        "name": "饮料",
        "change_pct": 0.34
      },
      {
        "name": "微信小店",
        "change_pct": -0.05
      }
    ]
  },
  {
    "code": "601360",
    "name": "三六零",
    "hot_rank": 98,
    "hot_rank_chg": 113,
    "stock_cnt": 5778,
    "price": "8.60",
    "change": "4.88",
    "market_id": "17",
    "circulate_market_value": "60196198000.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "车联网/车路云",
        "change_pct": 2.0
      },
      {
        "name": "国产软件",
        "change_pct": 2.4
      },
      {
        "name": "手游",
        "change_pct": -0.74
      },
      {
        "name": "人工智能",
        "change_pct": 0.84
      },
      {
        "name": "网络安全",
        "change_pct": 3.8
      },
      {
        "name": "物联网",
        "change_pct": 1.52
      },
      {
        "name": "大数据",
        "change_pct": 1.75
      },
      {
        "name": "智慧城市",
        "change_pct": 1.74
      },
      {
        "name": "智慧安防",
        "change_pct": 1.61
      },
      {
        "name": "国产操作系统",
        "change_pct": 2.68
      },
      {
        "name": "东数西算/算力",
        "change_pct": 0.3
      },
      {
        "name": "华为海思",
        "change_pct": 0.58
      },
      {
        "name": "华为鸿蒙",
        "change_pct": 1.99
      },
      {
        "name": "AI营销",
        "change_pct": 0.05
      },
      {
        "name": "词元概念/Token",
        "change_pct": -0.23
      },
      {
        "name": "华为产业链",
        "change_pct": 0.83
      },
      {
        "name": "ChatGPT",
        "change_pct": 0.56
      },
      {
        "name": "AI大模型/智能体",
        "change_pct": 1.38
      },
      {
        "name": "多模态",
        "change_pct": 0.11
      },
      {
        "name": "AI视频",
        "change_pct": -0.76
      },
      {
        "name": "DeepSeek概念股",
        "change_pct": 1.2
      },
      {
        "name": "区块链",
        "change_pct": 2.45
      }
    ]
  },
  {
    "code": "000993",
    "name": "闽东电力",
    "hot_rank": 99,
    "hot_rank_chg": -22,
    "stock_cnt": 5778,
    "price": "11.97",
    "change": "-5.15",
    "market_id": "33",
    "circulate_market_value": "5481678900.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "电力体制改革",
        "change_pct": 0.27
      },
      {
        "name": "水电",
        "change_pct": -0.01
      },
      {
        "name": "福建自贸/海西概念",
        "change_pct": 0.8
      },
      {
        "name": "有色 · 钼",
        "change_pct": 0.52
      },
      {
        "name": "光伏",
        "change_pct": 0.25
      },
      {
        "name": "风电",
        "change_pct": 0.51
      },
      {
        "name": "有色金属",
        "change_pct": 1.07
      },
      {
        "name": "宁德时代概念股",
        "change_pct": 0.8
      },
      {
        "name": "船舶",
        "change_pct": 0.25
      },
      {
        "name": "自贸区",
        "change_pct": 0.53
      }
    ]
  },
  {
    "code": "300058",
    "name": "蓝色光标",
    "hot_rank": 100,
    "hot_rank_chg": -7,
    "stock_cnt": 5778,
    "price": "12.43",
    "change": "-0.32",
    "market_id": "33",
    "circulate_market_value": "43230673000.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "跨境电商",
        "change_pct": 0.59
      },
      {
        "name": "人工智能",
        "change_pct": 0.84
      },
      {
        "name": "VR&AR",
        "change_pct": 0.05
      },
      {
        "name": "直播/短视频",
        "change_pct": -0.16
      },
      {
        "name": "大数据",
        "change_pct": 1.75
      },
      {
        "name": "教育",
        "change_pct": 1.35
      },
      {
        "name": "百度概念股",
        "change_pct": 0.31
      },
      {
        "name": "阿里巴巴概念股",
        "change_pct": 0.89
      },
      {
        "name": "腾讯概念股",
        "change_pct": 1.04
      },
      {
        "name": "传媒",
        "change_pct": -0.12
      },
      {
        "name": "快手概念股",
        "change_pct": 0.24
      },
      {
        "name": "NFT",
        "change_pct": 0.09
      },
      {
        "name": "元宇宙",
        "change_pct": 0.1
      },
      {
        "name": "虚拟数字人",
        "change_pct": 0.23
      },
      {
        "name": "web3.0",
        "change_pct": 0.79
      },
      {
        "name": "AIGC概念",
        "change_pct": 0.07
      },
      {
        "name": "字节跳动概念股",
        "change_pct": 0.41
      },
      {
        "name": "职业教育",
        "change_pct": 1.0
      },
      {
        "name": "云游戏",
        "change_pct": -0.59
      },
      {
        "name": "网红/MCN",
        "change_pct": 0.13
      },
      {
        "name": "5G消息/RCS",
        "change_pct": 0.35
      },
      {
        "name": "AI营销",
        "change_pct": 0.05
      },
      {
        "name": "词元概念/Token",
        "change_pct": -0.23
      },
      {
        "name": "华为产业链",
        "change_pct": 0.83
      },
      {
        "name": "AI大模型/智能体",
        "change_pct": 1.38
      },
      {
        "name": "短剧/互动影游",
        "change_pct": -1.15
      },
      {
        "name": "AI视频",
        "change_pct": -0.76
      },
      {
        "name": "智谱AI",
        "change_pct": 0.32
      },
      {
        "name": "小红书概念股",
        "change_pct": 0.56
      },
      {
        "name": "区块链",
        "change_pct": 2.45
      }
    ]
  }
];
const RECOMMENDED = [];
const ALL_STOCKS = [{"code": "000158", "name": "常山北明", "hot_rank": 1, "hot_rank_chg": 2, "stock_cnt": 5778, "price": "22.36", "change": "9.98", "market_id": "33", "circulate_market_value": "35566792000.00", "change_type": "1", "change_section": "12", "change_days": "7", "change_reason": "华为昇腾"}, {"code": "600410", "name": "华胜天成", "hot_rank": 2, "hot_rank_chg": 0, "stock_cnt": 5778, "price": "25.00", "change": "-4.51", "market_id": "17", "circulate_market_value": "27412367000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002261", "name": "拓维信息", "hot_rank": 3, "hot_rank_chg": 1, "stock_cnt": 5778, "price": "30.88", "change": "0.59", "market_id": "33", "circulate_market_value": "35391737000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002242", "name": "九阳股份", "hot_rank": 4, "hot_rank_chg": -3, "stock_cnt": 5778, "price": "36.99", "change": "-10.00", "market_id": "33", "circulate_market_value": "28177710000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600839", "name": "四川长虹", "hot_rank": 5, "hot_rank_chg": 3, "stock_cnt": 5778, "price": "7.82", "change": "2.76", "market_id": "17", "circulate_market_value": "36088976000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "超高清视频", "change_pct": -0.07}, {"name": "国产软件", "change_pct": 2.4}, {"name": "锂电池", "change_pct": 1.19}, {"name": "强势人气股", "change_pct": -1.89}, {"name": "人工智能", "change_pct": 0.84}, {"name": "云计算数据中心", "change_pct": 0.88}, {"name": "养老产业", "change_pct": 1.19}, {"name": "大飞机", "change_pct": 0.8}, {"name": "军民融合", "change_pct": 1.14}, {"name": "物联网", "change_pct": 1.52}, {"name": "大数据", "change_pct": 1.75}, {"name": "智慧城市", "change_pct": 1.74}, {"name": "军工", "change_pct": 1.38}, {"name": "新能源汽车", "change_pct": 0.78}, {"name": "机器人", "change_pct": -0.1}, {"name": "黑色家电", "change_pct": 0.82}, {"name": "家电", "change_pct": 0.59}, {"name": "储能", "change_pct": 0.81}, {"name": "智能制造", "change_pct": 0.63}, {"name": "工业互联网", "change_pct": 0.8}, {"name": "数字经济", "change_pct": 1.94}, {"name": "百度概念股", "change_pct": 0.31}, {"name": "NFT", "change_pct": 0.09}, {"name": "跨境支付", "change_pct": 4.27}, {"name": "华为海思", "change_pct": 0.58}, {"name": "云游戏", "change_pct": -0.59}, {"name": "网红/MCN", "change_pct": 0.13}, {"name": "华为产业链", "change_pct": 0.83}, {"name": "毫米波雷达", "change_pct": -0.24}, {"name": "服务器", "change_pct": 0.3}, {"name": "AI大模型/智能体", "change_pct": 1.38}, {"name": "星闪概念", "change_pct": 0.86}, {"name": "低空经济", "change_pct": 1.18}]}, {"code": "002086", "name": "东方海洋", "hot_rank": 6, "hot_rank_chg": 4, "stock_cnt": 5778, "price": "4.46", "change": "-4.70", "market_id": "33", "circulate_market_value": "7051131900.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "精准医疗", "change_pct": 0.81}, {"name": "体外诊断", "change_pct": 0.7}, {"name": "医疗器械", "change_pct": 0.79}, {"name": "强势人气股", "change_pct": -1.89}, {"name": "基因测序", "change_pct": 0.4}, {"name": "预制菜", "change_pct": 0.45}, {"name": "水产养殖", "change_pct": 0.89}, {"name": "新冠病毒防治", "change_pct": 0.64}, {"name": "海洋经济", "change_pct": 0.78}]}, {"code": "002579", "name": "中京电子", "hot_rank": 7, "hot_rank_chg": -2, "stock_cnt": 5778, "price": "20.13", "change": "-10.01", "market_id": "33", "circulate_market_value": "11744612100.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002226", "name": "江南化工", "hot_rank": 8, "hot_rank_chg": 238, "stock_cnt": 5778, "price": "6.78", "change": "10.06", "market_id": "33", "circulate_market_value": "17959665000.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "中国特种化工集团", "xgb_concepts": [{"name": "央企改革", "change_pct": 1.3}, {"name": "一带一路", "change_pct": 0.78}, {"name": "人工智能", "change_pct": 0.84}, {"name": "军工集团", "change_pct": 2.31}, {"name": "民爆", "change_pct": 8.19}, {"name": "风电", "change_pct": 0.51}, {"name": "汽车零部件", "change_pct": 0.21}, {"name": "军工", "change_pct": 1.38}, {"name": "独角兽", "change_pct": 0.85}, {"name": "国企改革", "change_pct": 0.88}, {"name": "中国特化集团概念", "change_pct": 10.99}, {"name": "雅江电站概念股", "change_pct": 1.49}]}, {"code": "600722", "name": "金牛化工", "hot_rank": 9, "hot_rank_chg": 40, "stock_cnt": 5778, "price": "15.79", "change": "10.04", "market_id": "17", "circulate_market_value": "10742247700.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "甲醇"}, {"code": "002642", "name": "荣联科技", "hot_rank": 10, "hot_rank_chg": 3, "stock_cnt": 5778, "price": "12.60", "change": "10.04", "market_id": "33", "circulate_market_value": "8335911900.00", "change_type": "1", "change_section": "10", "change_days": "7", "change_reason": "华为昇腾", "xgb_concepts": [{"name": "车联网/车路云", "change_pct": 2.0}, {"name": "边缘计算", "change_pct": 1.22}, {"name": "泛在电力物联网", "change_pct": 1.17}, {"name": "数字孪生", "change_pct": 1.16}, {"name": "精准医疗", "change_pct": 0.81}, {"name": "国产软件", "change_pct": 2.4}, {"name": "金融科技", "change_pct": 3.05}, {"name": "强势人气股", "change_pct": -1.89}, {"name": "人工智能", "change_pct": 0.84}, {"name": "网络安全", "change_pct": 3.8}, {"name": "云计算数据中心", "change_pct": 0.88}, {"name": "基因测序", "change_pct": 0.4}, {"name": "物联网", "change_pct": 1.52}, {"name": "山东国企改革", "change_pct": 0.89}, {"name": "大数据", "change_pct": 1.75}, {"name": "智慧城市", "change_pct": 1.74}, {"name": "智慧物流", "change_pct": 1.06}, {"name": "智能制造", "change_pct": 0.63}, {"name": "工业互联网", "change_pct": 0.8}, {"name": "独角兽", "change_pct": 0.85}, {"name": "数字经济", "change_pct": 1.94}, {"name": "腾讯概念股", "change_pct": 1.04}, {"name": "信创", "change_pct": 2.79}, {"name": "国资云", "change_pct": 2.61}, {"name": "东数西算/算力", "change_pct": 0.3}, {"name": "数字乡村", "change_pct": 1.91}, {"name": "国企改革", "change_pct": 0.88}, {"name": "智慧政务", "change_pct": 2.6}, {"name": "新冠病毒防治", "change_pct": 0.64}, {"name": "远程办公", "change_pct": 1.49}, {"name": "华为产业链", "change_pct": 0.83}, {"name": "算力租赁", "change_pct": -0.03}, {"name": "AI大模型/智能体", "change_pct": 1.38}, {"name": "星闪概念", "change_pct": 0.86}]}, {"code": "002197", "name": "证通电子", "hot_rank": 11, "hot_rank_chg": -5, "stock_cnt": 5778, "price": "9.73", "change": "-5.81", "market_id": "33", "circulate_market_value": "5195820100.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "国产软件", "change_pct": 2.4}, {"name": "深圳本地股", "change_pct": 0.43}, {"name": "ST摘帽", "change_pct": -0.03}, {"name": "金融科技", "change_pct": 3.05}, {"name": "强势人气股", "change_pct": -1.89}, {"name": "网络安全", "change_pct": 3.8}, {"name": "充电桩", "change_pct": 0.65}, {"name": "云计算数据中心", "change_pct": 0.88}, {"name": "移动支付", "change_pct": 2.46}, {"name": "教育", "change_pct": 1.35}, {"name": "智慧城市", "change_pct": 1.74}, {"name": "粤港澳大湾区", "change_pct": 0.59}, {"name": "LED", "change_pct": 0.15}, {"name": "新能源汽车", "change_pct": 0.78}, {"name": "机器人", "change_pct": -0.1}, {"name": "数字经济", "change_pct": 1.94}, {"name": "国产芯片", "change_pct": 0.16}, {"name": "阿里巴巴概念股", "change_pct": 0.89}, {"name": "腾讯概念股", "change_pct": 1.04}, {"name": "信创", "change_pct": 2.79}, {"name": "NFT", "change_pct": 0.09}, {"name": "东数西算/算力", "change_pct": 0.3}, {"name": "数字乡村", "change_pct": 1.91}, {"name": "教育信息化", "change_pct": 1.76}, {"name": "数字人民币", "change_pct": 4.45}, {"name": "智慧政务", "change_pct": 2.6}, {"name": "医疗信息化", "change_pct": 1.57}, {"name": "华为鸿蒙", "change_pct": 1.99}, {"name": "华为云·鲲鹏", "change_pct": 2.59}, {"name": "智慧灯杆", "change_pct": 1.27}, {"name": "华为产业链", "change_pct": 0.83}, {"name": "算力租赁", "change_pct": -0.03}]}, {"code": "002281", "name": "光迅科技", "hot_rank": 12, "hot_rank_chg": 4, "stock_cnt": 5778, "price": "123.70", "change": "6.76", "market_id": "33", "circulate_market_value": "97231880000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002246", "name": "北化股份", "hot_rank": 13, "hot_rank_chg": 349, "stock_cnt": 5778, "price": "24.74", "change": "10.00", "market_id": "33", "circulate_market_value": "13583121000.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "中国特种化工集团"}, {"code": "000530", "name": "冰山冷热", "hot_rank": 14, "hot_rank_chg": -5, "stock_cnt": 5778, "price": "14.34", "change": "5.13", "market_id": "33", "circulate_market_value": "8605673800.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002165", "name": "红宝丽", "hot_rank": 15, "hot_rank_chg": 61, "stock_cnt": 5778, "price": "7.46", "change": "1.91", "market_id": "33", "circulate_market_value": "5429129900.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "冷链", "change_pct": 1.06}, {"name": "装配式建筑", "change_pct": 0.76}, {"name": "风电", "change_pct": 0.51}, {"name": "环氧丙烷", "change_pct": 2.55}, {"name": "乡村振兴", "change_pct": 0.85}, {"name": "建筑节能", "change_pct": 0.82}, {"name": "旧改", "change_pct": 0.4}]}, {"code": "000034", "name": "神州数码", "hot_rank": 17, "hot_rank_chg": 28, "stock_cnt": 5778, "price": "28.33", "change": "8.25", "market_id": "33", "circulate_market_value": "24056358000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002131", "name": "利欧股份", "hot_rank": 18, "hot_rank_chg": 105, "stock_cnt": 5778, "price": "4.40", "change": "10.00", "market_id": "33", "circulate_market_value": "25761107000.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "AI营销", "xgb_concepts": [{"name": "人工智能", "change_pct": 0.84}, {"name": "云计算数据中心", "change_pct": 0.88}, {"name": "水利", "change_pct": 1.22}, {"name": "直播/短视频", "change_pct": -0.16}, {"name": "大数据", "change_pct": 1.75}, {"name": "园林", "change_pct": 0.35}, {"name": "独角兽", "change_pct": 0.85}, {"name": "小米概念股", "change_pct": -0.26}, {"name": "数字经济", "change_pct": 1.94}, {"name": "腾讯概念股", "change_pct": 1.04}, {"name": "传媒", "change_pct": -0.12}, {"name": "理想汽车概念股", "change_pct": 0.41}, {"name": "第三代半导体", "change_pct": 0.12}, {"name": "快手概念股", "change_pct": 0.24}, {"name": "IGBT", "change_pct": 0.05}, {"name": "虚拟数字人", "change_pct": 0.23}, {"name": "AIGC概念", "change_pct": 0.07}, {"name": "字节跳动概念股", "change_pct": 0.41}, {"name": "氮化镓", "change_pct": 0.01}, {"name": "AI营销", "change_pct": 0.05}, {"name": "华为产业链", "change_pct": 0.83}, {"name": "回购", "change_pct": 0.37}, {"name": "AI大模型/智能体", "change_pct": 1.38}, {"name": "多模态", "change_pct": 0.11}, {"name": "AI视频", "change_pct": -0.76}, {"name": "液冷服务器", "change_pct": 0.24}, {"name": "小红书概念股", "change_pct": 0.56}, {"name": "区块链", "change_pct": 2.45}]}, {"code": "000062", "name": "深圳华强", "hot_rank": 19, "hot_rank_chg": 15, "stock_cnt": 5778, "price": "26.09", "change": "9.99", "market_id": "33", "circulate_market_value": "27257837000.00", "change_type": "1", "change_section": "5", "change_days": "4", "change_reason": "华为昇腾"}, {"code": "600378", "name": "昊华科技", "hot_rank": 20, "hot_rank_chg": 464, "stock_cnt": 5778, "price": "35.22", "change": "9.99", "market_id": "17", "circulate_market_value": "37775752000.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "六氟化钨涨价"}, {"code": "002565", "name": "顺灏股份", "hot_rank": 21, "hot_rank_chg": 20, "stock_cnt": 5778, "price": "10.39", "change": "-3.17", "market_id": "33", "circulate_market_value": "11012934200.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "工业大麻", "change_pct": -0.14}, {"name": "电子烟", "change_pct": 0.09}, {"name": "一带一路", "change_pct": 0.78}, {"name": "造纸", "change_pct": 1.4}, {"name": "强势人气股", "change_pct": -1.89}, {"name": "包装印刷", "change_pct": 0.86}, {"name": "卫星互联网", "change_pct": 1.07}, {"name": "太空算力", "change_pct": -0.86}]}, {"code": "600601", "name": "方正科技", "hot_rank": 22, "hot_rank_chg": 41, "stock_cnt": 5778, "price": "9.98", "change": "1.32", "market_id": "17", "circulate_market_value": "41619527000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "定增破发", "change_pct": 1.41}, {"name": "长三角一体化", "change_pct": 0.31}, {"name": "光通信", "change_pct": 0.19}, {"name": "PCB板", "change_pct": -0.33}, {"name": "智慧城市", "change_pct": 1.74}, {"name": "电子发票", "change_pct": 4.31}, {"name": "华为产业链", "change_pct": 0.83}]}, {"code": "002771", "name": "真视通", "hot_rank": 23, "hot_rank_chg": -8, "stock_cnt": 5778, "price": "17.15", "change": "-9.97", "market_id": "33", "circulate_market_value": "3097158900.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "000889", "name": "中嘉博创", "hot_rank": 24, "hot_rank_chg": -5, "stock_cnt": 5778, "price": "4.52", "change": "-9.96", "market_id": "33", "circulate_market_value": "3931493500.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "金融科技", "change_pct": 3.05}, {"name": "强势人气股", "change_pct": -1.89}, {"name": "5G消息/RCS", "change_pct": 0.35}, {"name": "华为产业链", "change_pct": 0.83}, {"name": "Kimi概念", "change_pct": -0.12}, {"name": "智谱AI", "change_pct": 0.32}, {"name": "区块链", "change_pct": 2.45}]}, {"code": "002384", "name": "东山精密", "hot_rank": 25, "hot_rank_chg": -11, "stock_cnt": 5778, "price": "89.09", "change": "0.01", "market_id": "33", "circulate_market_value": "123507402000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "603887", "name": "城地香江", "hot_rank": 26, "hot_rank_chg": 131, "stock_cnt": 5778, "price": "9.60", "change": "-2.14", "market_id": "17", "circulate_market_value": "5779482400.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "云计算数据中心", "change_pct": 0.88}, {"name": "阿里巴巴概念股", "change_pct": 0.89}, {"name": "腾讯概念股", "change_pct": 1.04}, {"name": "东数西算/算力", "change_pct": 0.3}, {"name": "华为产业链", "change_pct": 0.83}, {"name": "算力租赁", "change_pct": -0.03}]}, {"code": "600186", "name": "莲花控股", "hot_rank": 27, "hot_rank_chg": -9, "stock_cnt": 5778, "price": "11.06", "change": "-1.07", "market_id": "17", "circulate_market_value": "19787869000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "调味品", "change_pct": 0.71}, {"name": "纯碱", "change_pct": 3.13}, {"name": "食品", "change_pct": 0.31}, {"name": "土壤修复", "change_pct": 0.86}, {"name": "东数西算/算力", "change_pct": 0.3}, {"name": "OpenClaw概念", "change_pct": -0.0}, {"name": "算力租赁", "change_pct": -0.03}, {"name": "DeepSeek概念股", "change_pct": 1.2}]}, {"code": "000525", "name": "红太阳", "hot_rank": 28, "hot_rank_chg": 61, "stock_cnt": 5778, "price": "5.70", "change": "10.04", "market_id": "33", "circulate_market_value": "6337032000.00", "change_type": "1", "change_section": "3", "change_days": "3", "change_reason": "百草枯龙头", "xgb_concepts": [{"name": "强势人气股", "change_pct": -1.89}, {"name": "草铵膦", "change_pct": 2.84}, {"name": "农药", "change_pct": 2.01}, {"name": "长寿药NMN", "change_pct": 1.77}, {"name": "大农业", "change_pct": 1.0}, {"name": "虫害防治", "change_pct": 2.9}]}, {"code": "000823", "name": "超声电子", "hot_rank": 30, "hot_rank_chg": -13, "stock_cnt": 5778, "price": "21.77", "change": "-9.86", "market_id": "33", "circulate_market_value": "12951673300.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "300339", "name": "润和软件", "hot_rank": 31, "hot_rank_chg": -24, "stock_cnt": 5778, "price": "42.00", "change": "-4.46", "market_id": "33", "circulate_market_value": "32662840000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "603960", "name": "克来机电", "hot_rank": 32, "hot_rank_chg": -5, "stock_cnt": 5778, "price": "20.39", "change": "-9.98", "market_id": "17", "circulate_market_value": "5346215200.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002436", "name": "兴森科技", "hot_rank": 33, "hot_rank_chg": -2, "stock_cnt": 5778, "price": "34.22", "change": "1.91", "market_id": "33", "circulate_market_value": "51943515000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002407", "name": "多氟多", "hot_rank": 34, "hot_rank_chg": 232, "stock_cnt": 5778, "price": "23.74", "change": "10.01", "market_id": "33", "circulate_market_value": "25661000000.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "氟化工"}, {"code": "002065", "name": "东华软件", "hot_rank": 35, "hot_rank_chg": 110, "stock_cnt": 5778, "price": "7.38", "change": "9.98", "market_id": "33", "circulate_market_value": "21739557000.00", "change_type": "1", "change_section": "5", "change_days": "3", "change_reason": "算力租赁", "xgb_concepts": [{"name": "车联网/车路云", "change_pct": 2.0}, {"name": "数字孪生", "change_pct": 1.16}, {"name": "国产软件", "change_pct": 2.4}, {"name": "健康中国", "change_pct": 0.31}, {"name": "无人驾驶", "change_pct": 0.58}, {"name": "金融科技", "change_pct": 3.05}, {"name": "人工智能", "change_pct": 0.84}, {"name": "互联网医疗", "change_pct": 0.91}, {"name": "VR&AR", "change_pct": 0.05}, {"name": "网络安全", "change_pct": 3.8}, {"name": "云计算数据中心", "change_pct": 0.88}, {"name": "养老产业", "change_pct": 1.19}, {"name": "水利", "change_pct": 1.22}, {"name": "物联网", "change_pct": 1.52}, {"name": "大数据", "change_pct": 1.75}, {"name": "教育", "change_pct": 1.35}, {"name": "智慧城市", "change_pct": 1.74}, {"name": "雄安新区", "change_pct": 1.3}, {"name": "智能制造", "change_pct": 0.63}, {"name": "乡村振兴", "change_pct": 0.85}, {"name": "工业互联网", "change_pct": 0.8}, {"name": "数字经济", "change_pct": 1.94}, {"name": "腾讯概念股", "change_pct": 1.04}, {"name": "虚拟电厂", "change_pct": 1.17}, {"name": "信创", "change_pct": 2.79}, {"name": "华为昇腾", "change_pct": 2.14}, {"name": "元宇宙", "change_pct": 0.1}, {"name": "东数西算/算力", "change_pct": 0.3}, {"name": "跨境支付", "change_pct": 4.27}, {"name": "DRGs概念", "change_pct": 1.72}, {"name": "数据要素", "change_pct": 2.33}, {"name": "数字乡村", "change_pct": 1.91}, {"name": "教育信息化", "change_pct": 1.76}, {"name": "在线教育", "change_pct": 1.44}, {"name": "智慧政务", "change_pct": 2.6}, {"name": "医疗信息化", "change_pct": 1.57}, {"name": "华为鸿蒙", "change_pct": 1.99}, {"name": "华为云·鲲鹏", "change_pct": 2.59}, {"name": "卫星互联网", "change_pct": 1.07}, {"name": "华为产业链", "change_pct": 0.83}, {"name": "超节点", "change_pct": -0.97}, {"name": "算力租赁", "change_pct": -0.03}, {"name": "服务器", "change_pct": 0.3}, {"name": "AI大模型/智能体", "change_pct": 1.38}, {"name": "智谱AI", "change_pct": 0.32}, {"name": "DeepSeek概念股", "change_pct": 1.2}, {"name": "AI医疗", "change_pct": 1.12}, {"name": "区块链", "change_pct": 2.45}]}, {"code": "002081", "name": "金螳螂", "hot_rank": 36, "hot_rank_chg": -8, "stock_cnt": 5778, "price": "4.89", "change": "-6.50", "market_id": "33", "circulate_market_value": "12970972300.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "强势人气股", "change_pct": -1.89}, {"name": "装修装饰", "change_pct": 0.56}, {"name": "装配式建筑", "change_pct": 0.76}, {"name": "破净股", "change_pct": 0.64}, {"name": "航天", "change_pct": 0.69}, {"name": "旧改", "change_pct": 0.4}]}, {"code": "000678", "name": "襄阳轴承", "hot_rank": 37, "hot_rank_chg": -5, "stock_cnt": 5778, "price": "18.54", "change": "-10.00", "market_id": "33", "circulate_market_value": "8521202700.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002827", "name": "高争民爆", "hot_rank": 38, "hot_rank_chg": 762, "stock_cnt": 5778, "price": "56.17", "change": "9.71", "market_id": "33", "circulate_market_value": "15502857000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "300502", "name": "新易盛", "hot_rank": 39, "hot_rank_chg": -28, "stock_cnt": 5778, "price": "214.14", "change": "-3.53", "market_id": "33", "circulate_market_value": "268686540000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002685", "name": "华东重机", "hot_rank": 40, "hot_rank_chg": -14, "stock_cnt": 5778, "price": "7.51", "change": "-1.70", "market_id": "33", "circulate_market_value": "7566995800.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "一带一路", "change_pct": 0.78}, {"name": "强势人气股", "change_pct": -1.89}, {"name": "工业自动化", "change_pct": 0.28}, {"name": "机械", "change_pct": 0.46}, {"name": "智能制造", "change_pct": 0.63}, {"name": "国产芯片", "change_pct": 0.16}, {"name": "信创", "change_pct": 2.79}, {"name": "传感器", "change_pct": 0.19}, {"name": "AI算力芯片", "change_pct": -1.45}]}, {"code": "000536", "name": "华映科技", "hot_rank": 41, "hot_rank_chg": 202, "stock_cnt": 5778, "price": "3.61", "change": "10.06", "market_id": "33", "circulate_market_value": "9975196500.00", "change_type": "1", "change_section": "2", "change_days": "2", "change_reason": "显示面板", "xgb_concepts": [{"name": "手机产业链", "change_pct": -0.32}, {"name": "福建自贸/海西概念", "change_pct": 0.8}, {"name": "OLED", "change_pct": 0.45}, {"name": "3D玻璃", "change_pct": 0.84}, {"name": "液晶面板/LCD", "change_pct": 0.74}, {"name": "国企改革", "change_pct": 0.88}, {"name": "华为产业链", "change_pct": 0.83}, {"name": "自贸区", "change_pct": 0.53}]}, {"code": "002148", "name": "北纬科技", "hot_rank": 42, "hot_rank_chg": 6, "stock_cnt": 5778, "price": "9.99", "change": "3.52", "market_id": "33", "circulate_market_value": "4505755800.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "车联网/车路云", "change_pct": 2.0}, {"name": "手游", "change_pct": -0.74}, {"name": "强势人气股", "change_pct": -1.89}, {"name": "游戏", "change_pct": -0.78}, {"name": "物联网", "change_pct": 1.52}, {"name": "机器人", "change_pct": -0.1}, {"name": "无人机", "change_pct": 0.65}, {"name": "国产芯片", "change_pct": 0.16}, {"name": "5G消息/RCS", "change_pct": 0.35}, {"name": "低空经济", "change_pct": 1.18}, {"name": "无人物流车", "change_pct": 1.48}]}, {"code": "300308", "name": "中际旭创", "hot_rank": 43, "hot_rank_chg": -31, "stock_cnt": 5778, "price": "484.13", "change": "-2.12", "market_id": "33", "circulate_market_value": "537353800000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "000988", "name": "华工科技", "hot_rank": 44, "hot_rank_chg": -6, "stock_cnt": 5778, "price": "78.25", "change": "-1.09", "market_id": "33", "circulate_market_value": "78640128000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "601869", "name": "长飞光纤", "hot_rank": 45, "hot_rank_chg": -1, "stock_cnt": 5778, "price": "283.38", "change": "0.20", "market_id": "17", "circulate_market_value": "115148151000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600715", "name": "文投控股", "hot_rank": 46, "hot_rank_chg": 32, "stock_cnt": 5778, "price": "2.48", "change": "-10.14", "market_id": "17", "circulate_market_value": "7098683200.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "手游", "change_pct": -0.74}, {"name": "强势人气股", "change_pct": -1.89}, {"name": "游戏", "change_pct": -0.78}, {"name": "影视", "change_pct": -2.27}, {"name": "低价股", "change_pct": 0.77}, {"name": "国企改革", "change_pct": 0.88}, {"name": "短剧/互动影游", "change_pct": -1.15}, {"name": "AI视频", "change_pct": -0.76}]}, {"code": "600206", "name": "有研新材", "hot_rank": 47, "hot_rank_chg": -22, "stock_cnt": 5778, "price": "45.09", "change": "0.36", "market_id": "17", "circulate_market_value": "38171090000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600103", "name": "青山纸业", "hot_rank": 48, "hot_rank_chg": -1, "stock_cnt": 5778, "price": "3.54", "change": "-7.57", "market_id": "17", "circulate_market_value": "7831644800.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "造纸", "change_pct": 1.4}, {"name": "强势人气股", "change_pct": -1.89}, {"name": "云计算数据中心", "change_pct": 0.88}, {"name": "光通信", "change_pct": 0.19}, {"name": "林业", "change_pct": 1.63}, {"name": "军民融合", "change_pct": 1.14}, {"name": "军工", "change_pct": 1.38}, {"name": "人造肉", "change_pct": 0.1}]}, {"code": "002724", "name": "海洋王", "hot_rank": 49, "hot_rank_chg": 18, "stock_cnt": 5778, "price": "9.96", "change": "-9.04", "market_id": "33", "circulate_market_value": "5648636100.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "石墨烯", "change_pct": 0.55}, {"name": "军民融合", "change_pct": 1.14}, {"name": "物联网", "change_pct": 1.52}, {"name": "LED", "change_pct": 0.15}, {"name": "军工", "change_pct": 1.38}, {"name": "智慧灯杆", "change_pct": 1.27}, {"name": "海洋经济", "change_pct": 0.78}]}, {"code": "600467", "name": "好当家", "hot_rank": 50, "hot_rank_chg": -7, "stock_cnt": 5778, "price": "3.61", "change": "-7.67", "market_id": "17", "circulate_market_value": "5274189400.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "中药", "change_pct": 0.16}, {"name": "强势人气股", "change_pct": -1.89}, {"name": "冷链", "change_pct": 1.06}, {"name": "医药", "change_pct": 0.46}, {"name": "食品", "change_pct": 0.31}, {"name": "食品安全", "change_pct": 1.64}, {"name": "预制菜", "change_pct": 0.45}, {"name": "水产养殖", "change_pct": 0.89}, {"name": "海洋经济", "change_pct": 0.78}]}, {"code": "603324", "name": "盛剑科技", "hot_rank": 51, "hot_rank_chg": 11, "stock_cnt": 5778, "price": "35.19", "change": "-10.00", "market_id": "17", "circulate_market_value": "5133461600.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600584", "name": "长电科技", "hot_rank": 52, "hot_rank_chg": -29, "stock_cnt": 5778, "price": "60.90", "change": "-2.28", "market_id": "17", "circulate_market_value": "108975347000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "688836", "name": "宇树科技", "hot_rank": 53, "hot_rank_chg": -32, "stock_cnt": 5778, "price": "745.00", "change": "-2.15", "market_id": "17", "circulate_market_value": "22415351000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002584", "name": "西陇科学", "hot_rank": 54, "hot_rank_chg": 67, "stock_cnt": 5778, "price": "9.04", "change": "-0.66", "market_id": "33", "circulate_market_value": "4349499600.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "体外诊断", "change_pct": 0.7}, {"name": "医疗器械", "change_pct": 0.79}, {"name": "锂电池", "change_pct": 1.19}, {"name": "基因测序", "change_pct": 0.4}, {"name": "PCB板", "change_pct": -0.33}, {"name": "医药", "change_pct": 0.46}, {"name": "新能源汽车", "change_pct": 0.78}, {"name": "化学原料药", "change_pct": 0.5}, {"name": "食品安全", "change_pct": 1.64}, {"name": "辅助生殖", "change_pct": 0.21}, {"name": "光刻机（胶）", "change_pct": 1.81}, {"name": "异丙醇", "change_pct": 3.18}, {"name": "新冠病毒防治", "change_pct": 0.64}, {"name": "磷酸铁锂", "change_pct": 1.15}]}, {"code": "688146", "name": "中船特气", "hot_rank": 55, "hot_rank_chg": 392, "stock_cnt": 5778, "price": "179.76", "change": "20.00", "market_id": "17", "circulate_market_value": "95167059000.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "六氟化钨"}, {"code": "002122", "name": "汇洲智能", "hot_rank": 56, "hot_rank_chg": 5, "stock_cnt": 5778, "price": "3.42", "change": "-10.00", "market_id": "33", "circulate_market_value": "6794929700.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "ST摘帽", "change_pct": -0.03}, {"name": "强势人气股", "change_pct": -1.89}, {"name": "人工智能", "change_pct": 0.84}, {"name": "云计算数据中心", "change_pct": 0.88}, {"name": "智慧停车", "change_pct": 1.3}, {"name": "大数据", "change_pct": 1.75}, {"name": "风电", "change_pct": 0.51}, {"name": "智能制造", "change_pct": 0.63}, {"name": "工业母机", "change_pct": -0.19}]}, {"code": "603206", "name": "嘉环科技", "hot_rank": 57, "hot_rank_chg": 245, "stock_cnt": 5778, "price": "18.47", "change": "10.01", "market_id": "17", "circulate_market_value": "5637043800.00", "change_type": "1", "change_section": "2", "change_days": "2", "change_reason": "算力租赁"}, {"code": "002265", "name": "建设工业", "hot_rank": 58, "hot_rank_chg": 109, "stock_cnt": 5778, "price": "23.91", "change": "9.98", "market_id": "33", "circulate_market_value": "24699996000.00", "change_type": "1", "change_section": "3", "change_days": "2", "change_reason": "机器人"}, {"code": "002037", "name": "保利联合", "hot_rank": 59, "hot_rank_chg": 842, "stock_cnt": 5778, "price": "8.24", "change": "10.01", "market_id": "33", "circulate_market_value": "3987200600.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "民爆一体化", "xgb_concepts": [{"name": "央企改革", "change_pct": 1.3}, {"name": "一带一路", "change_pct": 0.78}, {"name": "水利", "change_pct": 1.22}, {"name": "民爆", "change_pct": 8.19}, {"name": "国企改革", "change_pct": 0.88}, {"name": "中国特化集团概念", "change_pct": 10.99}, {"name": "雅江电站概念股", "change_pct": 1.49}]}, {"code": "003007", "name": "直真科技", "hot_rank": 60, "hot_rank_chg": 126, "stock_cnt": 5778, "price": "40.70", "change": "10.00", "market_id": "33", "circulate_market_value": "3676923400.00", "change_type": "1", "change_section": "5", "change_days": "3", "change_reason": "算力租赁"}, {"code": "300324", "name": "旋极信息", "hot_rank": 61, "hot_rank_chg": -31, "stock_cnt": 5778, "price": "6.11", "change": "-0.81", "market_id": "33", "circulate_market_value": "10447998300.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "泛在电力物联网", "change_pct": 1.17}, {"name": "数字孪生", "change_pct": 1.16}, {"name": "半导体", "change_pct": 0.14}, {"name": "国产软件", "change_pct": 2.4}, {"name": "人工智能", "change_pct": 0.84}, {"name": "网络安全", "change_pct": 3.8}, {"name": "云计算数据中心", "change_pct": 0.88}, {"name": "大飞机", "change_pct": 0.8}, {"name": "北斗导航", "change_pct": 0.83}, {"name": "军民融合", "change_pct": 1.14}, {"name": "京津冀", "change_pct": 1.17}, {"name": "物联网", "change_pct": 1.52}, {"name": "大数据", "change_pct": 1.75}, {"name": "智慧城市", "change_pct": 1.74}, {"name": "电子发票", "change_pct": 4.31}, {"name": "军工", "change_pct": 1.38}, {"name": "无人机", "change_pct": 0.65}, {"name": "智能制造", "change_pct": 0.63}, {"name": "工业互联网", "change_pct": 0.8}, {"name": "独角兽", "change_pct": 0.85}, {"name": "数字经济", "change_pct": 1.94}, {"name": "国产芯片", "change_pct": 0.16}, {"name": "腾讯概念股", "change_pct": 1.04}, {"name": "信创", "change_pct": 2.79}, {"name": "BIPV概念", "change_pct": 0.42}, {"name": "航天", "change_pct": 0.69}, {"name": "数字人民币", "change_pct": 4.45}, {"name": "智慧政务", "change_pct": 2.6}, {"name": "医疗信息化", "change_pct": 1.57}, {"name": "云游戏", "change_pct": -0.59}, {"name": "华为产业链", "change_pct": 0.83}, {"name": "物理AI", "change_pct": -0.19}, {"name": "时空大数据", "change_pct": 1.13}, {"name": "AI算力芯片", "change_pct": -1.45}, {"name": "军工信息化", "change_pct": 2.04}, {"name": "财税改革", "change_pct": 4.0}, {"name": "区块链", "change_pct": 2.45}]}, {"code": "000636", "name": "风华高科", "hot_rank": 62, "hot_rank_chg": -25, "stock_cnt": 5778, "price": "34.65", "change": "0.23", "market_id": "33", "circulate_market_value": "39760527000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600487", "name": "亨通光电", "hot_rank": 63, "hot_rank_chg": -23, "stock_cnt": 5778, "price": "42.60", "change": "-1.53", "market_id": "17", "circulate_market_value": "104525331000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600227", "name": "赤天化", "hot_rank": 64, "hot_rank_chg": 278, "stock_cnt": 5778, "price": "3.69", "change": "7.89", "market_id": "17", "circulate_market_value": "4714343300.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "甲醇", "change_pct": 2.16}, {"name": "化肥", "change_pct": 2.18}, {"name": "保健品", "change_pct": 0.39}, {"name": "民营医院", "change_pct": 0.36}, {"name": "医药", "change_pct": 0.46}, {"name": "煤化工", "change_pct": 1.27}, {"name": "食品", "change_pct": 0.31}, {"name": "大农业", "change_pct": 1.0}, {"name": "干细胞", "change_pct": -0.3}, {"name": "阿尔茨海默病", "change_pct": 0.44}]}, {"code": "000698", "name": "沈阳化工", "hot_rank": 65, "hot_rank_chg": 1147, "stock_cnt": 5778, "price": "4.22", "change": "-3.43", "market_id": "33", "circulate_market_value": "3315714700.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "央企改革", "change_pct": 1.3}, {"name": "石油化工", "change_pct": 0.85}, {"name": "ST摘帽", "change_pct": -0.03}, {"name": "烧碱", "change_pct": 2.11}, {"name": "复牌股", "change_pct": -0.11}, {"name": "PVC", "change_pct": 1.11}, {"name": "振兴东北", "change_pct": 0.74}, {"name": "国企改革", "change_pct": 0.88}, {"name": "液氯", "change_pct": 2.6}]}, {"code": "603232", "name": "格尔软件", "hot_rank": 66, "hot_rank_chg": 118, "stock_cnt": 5778, "price": "17.61", "change": "9.99", "market_id": "17", "circulate_market_value": "4073192900.00", "change_type": "1", "change_section": "4", "change_days": "3", "change_reason": "抗量子密码"}, {"code": "300750", "name": "宁德时代", "hot_rank": 67, "hot_rank_chg": -47, "stock_cnt": 5778, "price": "211.65", "change": "-0.54", "market_id": "33", "circulate_market_value": "901759610000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "300394", "name": "天孚通信", "hot_rank": 68, "hot_rank_chg": -29, "stock_cnt": 5778, "price": "158.46", "change": "1.77", "market_id": "33", "circulate_market_value": "172465970000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "603078", "name": "江化微", "hot_rank": 69, "hot_rank_chg": 61, "stock_cnt": 5778, "price": "30.85", "change": "-2.34", "market_id": "17", "circulate_market_value": "11896909100.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600500", "name": "中化国际", "hot_rank": 70, "hot_rank_chg": 1250, "stock_cnt": 5778, "price": "4.32", "change": "9.92", "market_id": "17", "circulate_market_value": "15501483000.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "PPE树脂", "xgb_concepts": [{"name": "资产重组", "change_pct": 0.59}, {"name": "央企改革", "change_pct": 1.3}, {"name": "环氧树脂", "change_pct": 0.56}, {"name": "橡胶", "change_pct": 2.7}, {"name": "新能源汽车", "change_pct": 0.78}, {"name": "环氧丙烷", "change_pct": 2.55}, {"name": "动力电池回收", "change_pct": 0.84}, {"name": "虫害防治", "change_pct": 2.9}, {"name": "国企改革", "change_pct": 0.88}, {"name": "电子树脂", "change_pct": 0.57}]}, {"code": "603186", "name": "华正新材", "hot_rank": 71, "hot_rank_chg": 19, "stock_cnt": 5778, "price": "154.98", "change": "-1.84", "market_id": "17", "circulate_market_value": "24299394000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600498", "name": "烽火通信", "hot_rank": 72, "hot_rank_chg": -26, "stock_cnt": 5778, "price": "31.29", "change": "-2.77", "market_id": "17", "circulate_market_value": "39789035000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "000831", "name": "中国稀土", "hot_rank": 73, "hot_rank_chg": -51, "stock_cnt": 5778, "price": "43.69", "change": "-2.80", "market_id": "33", "circulate_market_value": "46364737000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600172", "name": "黄河旋风", "hot_rank": 74, "hot_rank_chg": 65, "stock_cnt": 5778, "price": "10.57", "change": "-0.38", "market_id": "17", "circulate_market_value": "13575270000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "智能制造", "change_pct": 0.63}, {"name": "工业互联网", "change_pct": 0.8}, {"name": "培育钻石", "change_pct": 0.61}, {"name": "金刚线", "change_pct": 1.06}, {"name": "国资入股", "change_pct": 0.56}, {"name": "深地经济", "change_pct": 0.54}]}, {"code": "600728", "name": "佳都科技", "hot_rank": 75, "hot_rank_chg": 220, "stock_cnt": 5778, "price": "4.78", "change": "2.14", "market_id": "17", "circulate_market_value": "10193824500.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "应急产业", "change_pct": 1.23}, {"name": "车联网/车路云", "change_pct": 2.0}, {"name": "超高清视频", "change_pct": -0.07}, {"name": "数字孪生", "change_pct": 1.16}, {"name": "国产软件", "change_pct": 2.4}, {"name": "蚂蚁集团概念股", "change_pct": 1.95}, {"name": "人工智能", "change_pct": 0.84}, {"name": "云计算数据中心", "change_pct": 0.88}, {"name": "移动支付", "change_pct": 2.46}, {"name": "高铁轨交", "change_pct": 0.95}, {"name": "人脸识别", "change_pct": 1.19}, {"name": "大数据", "change_pct": 1.75}, {"name": "智慧城市", "change_pct": 1.74}, {"name": "智慧安防", "change_pct": 1.61}, {"name": "智能制造", "change_pct": 0.63}, {"name": "工业互联网", "change_pct": 0.8}, {"name": "独角兽", "change_pct": 0.85}, {"name": "阿里巴巴概念股", "change_pct": 0.89}, {"name": "全息概念", "change_pct": 0.38}, {"name": "信创", "change_pct": 2.79}, {"name": "华为昇腾", "change_pct": 2.14}, {"name": "元宇宙", "change_pct": 0.1}, {"name": "东数西算/算力", "change_pct": 0.3}, {"name": "数字人民币", "change_pct": 4.45}, {"name": "华为鸿蒙", "change_pct": 1.99}, {"name": "新冠病毒防治", "change_pct": 0.64}, {"name": "华为云·鲲鹏", "change_pct": 2.59}, {"name": "5G消息/RCS", "change_pct": 0.35}, {"name": "华为产业链", "change_pct": 0.83}, {"name": "AI大模型/智能体", "change_pct": 1.38}, {"name": "掌纹识别", "change_pct": 2.48}, {"name": "多模态", "change_pct": 0.11}, {"name": "AI医疗", "change_pct": 1.12}, {"name": "区块链", "change_pct": 2.45}, {"name": "太空算力", "change_pct": -0.86}]}, {"code": "600280", "name": "中央商场", "hot_rank": 76, "hot_rank_chg": -4, "stock_cnt": 5778, "price": "3.21", "change": "-9.06", "market_id": "17", "circulate_market_value": "3621954700.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "新零售", "change_pct": -0.33}, {"name": "强势人气股", "change_pct": -1.89}]}, {"code": "300413", "name": "芒果超媒", "hot_rank": 77, "hot_rank_chg": -12, "stock_cnt": 5778, "price": "27.16", "change": "-11.21", "market_id": "33", "circulate_market_value": "27749371000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600825", "name": "新华传媒", "hot_rank": 78, "hot_rank_chg": -12, "stock_cnt": 5778, "price": "11.10", "change": "-9.16", "market_id": "17", "circulate_market_value": "11598255100.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "资产重组", "change_pct": 0.59}, {"name": "上海国企改革", "change_pct": 0.55}, {"name": "独角兽", "change_pct": 0.85}, {"name": "传媒", "change_pct": -0.12}, {"name": "国企改革", "change_pct": 0.88}]}, {"code": "000409", "name": "云鼎科技", "hot_rank": 79, "hot_rank_chg": 94, "stock_cnt": 5778, "price": "10.00", "change": "3.09", "market_id": "33", "circulate_market_value": "5905561900.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "国产软件", "change_pct": 2.4}, {"name": "5G", "change_pct": 0.4}, {"name": "强势人气股", "change_pct": -1.89}, {"name": "人工智能", "change_pct": 0.84}, {"name": "云计算数据中心", "change_pct": 0.88}, {"name": "北斗导航", "change_pct": 0.83}, {"name": "军民融合", "change_pct": 1.14}, {"name": "山东国企改革", "change_pct": 0.89}, {"name": "军工", "change_pct": 1.38}, {"name": "智能制造", "change_pct": 0.63}, {"name": "工业互联网", "change_pct": 0.8}, {"name": "数字经济", "change_pct": 1.94}, {"name": "腾讯概念股", "change_pct": 1.04}, {"name": "华为昇腾", "change_pct": 2.14}, {"name": "东数西算/算力", "change_pct": 0.3}, {"name": "数据要素", "change_pct": 2.33}, {"name": "国企改革", "change_pct": 0.88}, {"name": "华为鸿蒙", "change_pct": 1.99}, {"name": "华为产业链", "change_pct": 0.83}, {"name": "煤矿安全", "change_pct": 0.4}, {"name": "时空大数据", "change_pct": 1.13}, {"name": "AI大模型/智能体", "change_pct": 1.38}, {"name": "智能电网", "change_pct": 1.1}, {"name": "多模态", "change_pct": 0.11}]}, {"code": "300366", "name": "创意信息", "hot_rank": 80, "hot_rank_chg": 17, "stock_cnt": 5778, "price": "6.90", "change": "-4.03", "market_id": "33", "circulate_market_value": "3485689600.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "泛在电力物联网", "change_pct": 1.17}, {"name": "国产软件", "change_pct": 2.4}, {"name": "股权转让", "change_pct": 0.51}, {"name": "5G", "change_pct": 0.4}, {"name": "ST摘帽", "change_pct": -0.03}, {"name": "网络安全", "change_pct": 3.8}, {"name": "云计算数据中心", "change_pct": 0.88}, {"name": "军民融合", "change_pct": 1.14}, {"name": "物联网", "change_pct": 1.52}, {"name": "大数据", "change_pct": 1.75}, {"name": "智慧城市", "change_pct": 1.74}, {"name": "复牌股", "change_pct": -0.11}, {"name": "军工", "change_pct": 1.38}, {"name": "智能制造", "change_pct": 0.63}, {"name": "工业互联网", "change_pct": 0.8}, {"name": "数字经济", "change_pct": 1.94}, {"name": "国产操作系统", "change_pct": 2.68}, {"name": "阿里巴巴概念股", "change_pct": 0.89}, {"name": "毫米波通信", "change_pct": -0.31}, {"name": "全息概念", "change_pct": 0.38}, {"name": "信创", "change_pct": 2.79}, {"name": "华为昇腾", "change_pct": 2.14}, {"name": "数据要素", "change_pct": 2.33}, {"name": "数字乡村", "change_pct": 1.91}, {"name": "华为云·鲲鹏", "change_pct": 2.59}, {"name": "卫星互联网", "change_pct": 1.07}, {"name": "华为产业链", "change_pct": 0.83}, {"name": "AI大模型/智能体", "change_pct": 1.38}, {"name": "智能电网", "change_pct": 1.1}, {"name": "智谱AI", "change_pct": 0.32}, {"name": "区块链", "change_pct": 2.45}]}, {"code": "600127", "name": "金健米业", "hot_rank": 81, "hot_rank_chg": 23, "stock_cnt": 5778, "price": "9.11", "change": "-2.98", "market_id": "17", "circulate_market_value": "5846645100.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "乳业（奶粉）", "change_pct": -0.12}, {"name": "农业种植", "change_pct": -0.24}, {"name": "湖南国企改革", "change_pct": -0.22}, {"name": "乡村振兴", "change_pct": 0.85}, {"name": "休闲食品", "change_pct": -0.2}, {"name": "食品", "change_pct": 0.31}, {"name": "食品安全", "change_pct": 1.64}, {"name": "社区团购", "change_pct": 0.13}, {"name": "大农业", "change_pct": 1.0}, {"name": "预制菜", "change_pct": 0.45}, {"name": "人造肉", "change_pct": 0.1}, {"name": "国企改革", "change_pct": 0.88}]}, {"code": "601138", "name": "工业富联", "hot_rank": 82, "hot_rank_chg": -14, "stock_cnt": 5778, "price": "43.68", "change": "-1.75", "market_id": "17", "circulate_market_value": "866789950000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "603986", "name": "兆易创新", "hot_rank": 83, "hot_rank_chg": -30, "stock_cnt": 5778, "price": "240.92", "change": "-2.04", "market_id": "17", "circulate_market_value": "161589460000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002585", "name": "双星新材", "hot_rank": 84, "hot_rank_chg": -11, "stock_cnt": 5778, "price": "8.59", "change": "-5.92", "market_id": "33", "circulate_market_value": "7615823500.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "被动元件", "change_pct": 0.07}, {"name": "手机产业链", "change_pct": -0.32}, {"name": "超高清视频", "change_pct": -0.07}, {"name": "锂电池", "change_pct": 1.19}, {"name": "OLED", "change_pct": 0.45}, {"name": "包装印刷", "change_pct": 0.86}, {"name": "光伏", "change_pct": 0.25}, {"name": "新能源汽车", "change_pct": 0.78}, {"name": "小米概念股", "change_pct": -0.26}, {"name": "液晶面板/LCD", "change_pct": 0.74}, {"name": "可降解塑料", "change_pct": 0.83}, {"name": "华为产业链", "change_pct": 0.83}, {"name": "PET复合铜箔", "change_pct": 0.39}]}, {"code": "600183", "name": "生益科技", "hot_rank": 85, "hot_rank_chg": -33, "stock_cnt": 5778, "price": "76.70", "change": "-1.48", "market_id": "17", "circulate_market_value": "184981140000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600641", "name": "先导基电", "hot_rank": 86, "hot_rank_chg": -28, "stock_cnt": 5778, "price": "34.24", "change": "-3.33", "market_id": "17", "circulate_market_value": "31864768000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002815", "name": "崇达技术", "hot_rank": 87, "hot_rank_chg": -28, "stock_cnt": 5778, "price": "18.07", "change": "-3.93", "market_id": "33", "circulate_market_value": "14042884000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600814", "name": "杭州解百", "hot_rank": 88, "hot_rank_chg": 29, "stock_cnt": 5778, "price": "7.92", "change": "-10.00", "market_id": "17", "circulate_market_value": "5821822500.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "新零售", "change_pct": -0.33}, {"name": "强势人气股", "change_pct": -1.89}, {"name": "浙江国企改革", "change_pct": 0.14}, {"name": "国企改革", "change_pct": 0.88}, {"name": "医美", "change_pct": -0.15}]}, {"code": "600111", "name": "北方稀土", "hot_rank": 89, "hot_rank_chg": -54, "stock_cnt": 5778, "price": "34.80", "change": "-2.58", "market_id": "17", "circulate_market_value": "125804291000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "688825", "name": "长鑫科技", "hot_rank": 90, "hot_rank_chg": -57, "stock_cnt": 5778, "price": "39.10", "change": "-0.89", "market_id": "17", "circulate_market_value": "176068820000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "603711", "name": "香飘飘", "hot_rank": 91, "hot_rank_chg": 99, "stock_cnt": 5778, "price": "11.71", "change": "-5.18", "market_id": "17", "circulate_market_value": "4834755700.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "植物奶", "change_pct": -0.07}, {"name": "大消费", "change_pct": 0.14}, {"name": "饮料", "change_pct": 0.34}, {"name": "微信小店", "change_pct": -0.05}]}, {"code": "000938", "name": "紫光股份", "hot_rank": 92, "hot_rank_chg": -37, "stock_cnt": 5778, "price": "26.36", "change": "-1.16", "market_id": "33", "circulate_market_value": "75391516000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002185", "name": "华天科技", "hot_rank": 93, "hot_rank_chg": -33, "stock_cnt": 5778, "price": "14.77", "change": "-1.34", "market_id": "33", "circulate_market_value": "49185104000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "000026", "name": "飞亚达", "hot_rank": 94, "hot_rank_chg": 132, "stock_cnt": 5778, "price": "26.50", "change": "-3.35", "market_id": "33", "circulate_market_value": "9657602200.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600176", "name": "中国巨石", "hot_rank": 95, "hot_rank_chg": -10, "stock_cnt": 5778, "price": "31.14", "change": "-1.14", "market_id": "17", "circulate_market_value": "123675220000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "603881", "name": "数据港", "hot_rank": 96, "hot_rank_chg": 30, "stock_cnt": 5778, "price": "20.60", "change": "-1.25", "market_id": "17", "circulate_market_value": "17758279000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "300369", "name": "绿盟科技", "hot_rank": 97, "hot_rank_chg": -41, "stock_cnt": 5778, "price": "14.49", "change": "1.68", "market_id": "33", "circulate_market_value": "11869087700.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "601360", "name": "三六零", "hot_rank": 98, "hot_rank_chg": 113, "stock_cnt": 5778, "price": "8.60", "change": "4.88", "market_id": "17", "circulate_market_value": "60196198000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "车联网/车路云", "change_pct": 2.0}, {"name": "国产软件", "change_pct": 2.4}, {"name": "手游", "change_pct": -0.74}, {"name": "人工智能", "change_pct": 0.84}, {"name": "网络安全", "change_pct": 3.8}, {"name": "物联网", "change_pct": 1.52}, {"name": "大数据", "change_pct": 1.75}, {"name": "智慧城市", "change_pct": 1.74}, {"name": "智慧安防", "change_pct": 1.61}, {"name": "国产操作系统", "change_pct": 2.68}, {"name": "东数西算/算力", "change_pct": 0.3}, {"name": "华为海思", "change_pct": 0.58}, {"name": "华为鸿蒙", "change_pct": 1.99}, {"name": "AI营销", "change_pct": 0.05}, {"name": "词元概念/Token", "change_pct": -0.23}, {"name": "华为产业链", "change_pct": 0.83}, {"name": "ChatGPT", "change_pct": 0.56}, {"name": "AI大模型/智能体", "change_pct": 1.38}, {"name": "多模态", "change_pct": 0.11}, {"name": "AI视频", "change_pct": -0.76}, {"name": "DeepSeek概念股", "change_pct": 1.2}, {"name": "区块链", "change_pct": 2.45}]}, {"code": "000993", "name": "闽东电力", "hot_rank": 99, "hot_rank_chg": -22, "stock_cnt": 5778, "price": "11.97", "change": "-5.15", "market_id": "33", "circulate_market_value": "5481678900.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "电力体制改革", "change_pct": 0.27}, {"name": "水电", "change_pct": -0.01}, {"name": "福建自贸/海西概念", "change_pct": 0.8}, {"name": "有色 · 钼", "change_pct": 0.52}, {"name": "光伏", "change_pct": 0.25}, {"name": "风电", "change_pct": 0.51}, {"name": "有色金属", "change_pct": 1.07}, {"name": "宁德时代概念股", "change_pct": 0.8}, {"name": "船舶", "change_pct": 0.25}, {"name": "自贸区", "change_pct": 0.53}]}, {"code": "300058", "name": "蓝色光标", "hot_rank": 100, "hot_rank_chg": -7, "stock_cnt": 5778, "price": "12.43", "change": "-0.32", "market_id": "33", "circulate_market_value": "43230673000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "跨境电商", "change_pct": 0.59}, {"name": "人工智能", "change_pct": 0.84}, {"name": "VR&AR", "change_pct": 0.05}, {"name": "直播/短视频", "change_pct": -0.16}, {"name": "大数据", "change_pct": 1.75}, {"name": "教育", "change_pct": 1.35}, {"name": "百度概念股", "change_pct": 0.31}, {"name": "阿里巴巴概念股", "change_pct": 0.89}, {"name": "腾讯概念股", "change_pct": 1.04}, {"name": "传媒", "change_pct": -0.12}, {"name": "快手概念股", "change_pct": 0.24}, {"name": "NFT", "change_pct": 0.09}, {"name": "元宇宙", "change_pct": 0.1}, {"name": "虚拟数字人", "change_pct": 0.23}, {"name": "web3.0", "change_pct": 0.79}, {"name": "AIGC概念", "change_pct": 0.07}, {"name": "字节跳动概念股", "change_pct": 0.41}, {"name": "职业教育", "change_pct": 1.0}, {"name": "云游戏", "change_pct": -0.59}, {"name": "网红/MCN", "change_pct": 0.13}, {"name": "5G消息/RCS", "change_pct": 0.35}, {"name": "AI营销", "change_pct": 0.05}, {"name": "词元概念/Token", "change_pct": -0.23}, {"name": "华为产业链", "change_pct": 0.83}, {"name": "AI大模型/智能体", "change_pct": 1.38}, {"name": "短剧/互动影游", "change_pct": -1.15}, {"name": "AI视频", "change_pct": -0.76}, {"name": "智谱AI", "change_pct": 0.32}, {"name": "小红书概念股", "change_pct": 0.56}, {"name": "区块链", "change_pct": 2.45}]}];
const LIMIT_UP_POOL = [{"code": "603823", "name": "百合花", "price": 33.12, "change_pct": 10.0, "reason": "1、公司生产的高性能颜料已应用于半导体领域液晶面板用光刻胶，并实现吨级销售；\n2、公司目前是国内少数具备生产全色谱颜料能力的生产企业，拟以自筹资金投入“年产3000吨电池级碳酸锂项目”，开发的普鲁士蓝（白）主要应用于钠离子电池正极材料；\n3、COFS 材料可用于固态电池，公司在COFS方面有做过课题研究，并申请了相关专利；\n4、公司拟投1亿元建设年产1000吨聚醚醚酮PEEK材料项目，产品面向人形机器人、新能源汽车、航空航天等高端制造领域", "plates": ["石油化工"], "limit_up_days": 1, "turnover_ratio": 7.67, "first_limit_up": 1796265756, "break_limit_up_times": 3}, {"code": "002131", "name": "利欧股份", "price": 4.4, "change_pct": 10.0, "reason": "1、公司整合数字营销服务的机构，推出的营销领域大模型「利欧归一」，为广告客户提供研、创、投、销一站式智能体平台；\n2、公司液冷用泵已对接国内主流液冷系统供应商，开展送样与联合验证，受益液冷服务器需求爆发", "plates": ["其他"], "limit_up_days": 1, "turnover_ratio": 10.22, "first_limit_up": 1796261853, "break_limit_up_times": 1}, {"code": "001358", "name": "兴欣新材", "price": 33.06, "change_pct": 10.02, "reason": "公司产品N-羟乙基哌嗪及N,N-二甲基丙酰胺是东进公司生产光刻胶剥离液的必备原材料，后者为全球主要湿电子化工品供应商", "plates": ["光刻机（胶）"], "limit_up_days": 1, "turnover_ratio": 27.44, "first_limit_up": 1796267424, "break_limit_up_times": 0}, {"code": "605289", "name": "罗曼股份", "price": 60.56, "change_pct": 10.01, "reason": "公司拟收购武桐高新39.23%的股权，标的主要从事AIDC算力服务器与集群综合解决方案服务业务", "plates": ["云计算数据中心"], "limit_up_days": 1, "turnover_ratio": 0.62, "first_limit_up": 1796261428, "break_limit_up_times": 0}, {"code": "000555", "name": "神州信息", "price": 10.73, "change_pct": 10.05, "reason": "公司作为国家量子产业联盟首批会员单位，是量子保密通信干线的重要服务商之一，与国盾量子、国翔辰瑞共同出资成立神州国信量子科技，面向量子通信骨干网、城域网、行业专网等领域提供量子通信设备，并为政府、金融等行业客户提供量子通信解决方案及服务", "plates": ["量子计算"], "limit_up_days": 1, "turnover_ratio": 4.25, "first_limit_up": 1796268207, "break_limit_up_times": 0}, {"code": "600198", "name": "大唐电信", "price": 7.28, "change_pct": 9.97, "reason": "1、公司已布局低轨卫星通信领域，产品包括卫星通信终端、相控阵天线，成功进入卫星通信市场；\n2、中国信息通信科技集团旗下，聚焦集成电路设计和特种通信领域；公司是国内最早从事安全芯片设计的企业之一，二代身份证芯片、社保卡芯片、金融支付芯片等产品已广泛应用，与金融、社保、政府等行业客户形成良好合作关系", "plates": ["航天"], "limit_up_days": 2, "turnover_ratio": 5.31, "first_limit_up": 1796278780, "break_limit_up_times": 0}, {"code": "605198", "name": "安德利", "price": 48.15, "change_pct": 10.01, "reason": "公司拟收购甬强科技事项尚在推进中，交易完成后将形成浓缩果汁与电子信息互连材料双主业格局；标的公司主营覆铜板材料，已完成M4至M9全系列高速板材产品布局", "plates": ["大消费"], "limit_up_days": 1, "turnover_ratio": 0.6, "first_limit_up": 1796263733, "break_limit_up_times": 0}, {"code": "301153", "name": "中科江南", "price": 20.71, "change_pct": 19.99, "reason": "1、公司拥有财政领域唯一省部级安全实验室--财政支付监管智能技术北京市重点实验室，重点开展财政垂直场景中的抗量子攻击国密密码技术、 资金全链路风险智能管控与穿透式监管等基础理论与核心应用研究；\n2、国内领先的智慧财政综合解决方案供应商；公司研发财政垂类大模型并开展备案审批与场景适配，深度内化财政专业规则，已具备资金流转智能分析、风险预警及自动化报告生成等核心能力；\n3、公司数字人民币业务在各点地区进展顺利并积极探索推动数字人民币智能合约建设方案，并完成了六家银行端数字人民币的柜面升级改造;", "plates": ["量子计算"], "limit_up_days": 1, "turnover_ratio": 9.21, "first_limit_up": 1796277558, "break_limit_up_times": 0}, {"code": "000903", "name": "ST云动", "price": 1.63, "change_pct": 10.14, "reason": "中国内燃机行业龙头之一，被债权人申请重整及预重整", "plates": ["ST股"], "limit_up_days": 1, "turnover_ratio": 0.74, "first_limit_up": 1796261100, "break_limit_up_times": 0}, {"code": "002076", "name": "星光股份", "price": 2.34, "change_pct": 9.86, "reason": "1、广东星光神州量子信息技术有限公司涉及信息安全相关业务；\n2、公司或全资子公司此前拟出资3,060万元人民币与广东中建普联共同设立“星光普联（广东）大数据有限公司”，将积极开展数据管理、数字化服务、信息软件开发等业务，并收购中建普联旗下的“造价通”业务相关资产；\n3、公司半导体LED封装为核心优势业务，依托十万级无尘车间研发生产多类型LED半导体光源，为海内外客户提供产品与解决方案", "plates": ["网络安全", "量子计算"], "limit_up_days": 1, "turnover_ratio": 29.95, "first_limit_up": 1796274027, "break_limit_up_times": 2}, {"code": "600579", "name": "中化装备", "price": 6.86, "change_pct": 9.94, "reason": "公司工业机器人产品包括单维滑轨机器人和工业机器人系列", "plates": ["机器人"], "limit_up_days": 1, "turnover_ratio": 3.24, "first_limit_up": 1796261437, "break_limit_up_times": 1}, {"code": "603206", "name": "嘉环科技", "price": 18.47, "change_pct": 10.01, "reason": "公司主营业务涉及IDC数据中心设备建设及运维服务", "plates": ["云计算数据中心"], "limit_up_days": 2, "turnover_ratio": 1.34, "first_limit_up": 1796261100, "break_limit_up_times": 0}, {"code": "002316", "name": "亚联发展", "price": 4.22, "change_pct": 9.9, "reason": "1、公司在华为昇腾方面为华为认证级ISV伙伴；完成核心工业软件与昇腾平台的兼容性认证，助力企业实现生产流程数字化、智能化转型，同时提供昇腾算力平台运维支撑，保障工业场景下算力稳定运行；\n2、公司基于华为Atlas人工智能计算机平台开发的“无人值守变电站智能运检系统”已在南方电网顺利使用，基于华为Tai Shan200系列开发的“变电站智能网关系统”能够为电力行业客户提供网络安全解决方案", "plates": ["华为昇腾"], "limit_up_days": 1, "turnover_ratio": 16.53, "first_limit_up": 1796267715, "break_limit_up_times": 0}, {"code": "002634", "name": "*ST棒杰", "price": 3.29, "change_pct": 10.03, "reason": "公司前三季度净利润同比增长67.40%", "plates": ["ST股"], "limit_up_days": 1, "turnover_ratio": 0.54, "first_limit_up": 1796261100, "break_limit_up_times": 0}, {"code": "000788", "name": "北大医药", "price": 5.13, "change_pct": 10.09, "reason": "公司经营范围从以化学合成工艺为主的制药业务，延伸为以研发、生产、销售化学合成、生物发酵原料药及制剂产品为主体，医药销售及流通业务为辅助的综合性医药企业", "plates": ["医药"], "limit_up_days": 1, "turnover_ratio": 5.81, "first_limit_up": 1796274003, "break_limit_up_times": 0}, {"code": "301212", "name": "联盛化学", "price": 22.58, "change_pct": 19.98, "reason": "公司GBL、NMP、IPA等属湿电子化学品范畴，可用于显示面板、半导体等产品的显影、蚀刻、清洗等制造工艺中", "plates": ["石油化工"], "limit_up_days": 1, "turnover_ratio": 2.34, "first_limit_up": 1796261460, "break_limit_up_times": 0}, {"code": "688171", "name": "纬德信息", "price": 25.06, "change_pct": 20.02, "reason": "公司近期完成对北京玻色量子的参股投资，双方共同打造“量子计算+电力”实用场景解决方案，布局量子科技赛道", "plates": ["量子计算"], "limit_up_days": 1, "turnover_ratio": 7.65, "first_limit_up": 1796279996, "break_limit_up_times": 1}, {"code": "300641", "name": "正丹股份", "price": 13.42, "change_pct": 20.04, "reason": "公司主高端环保新材料和特种精细化学品的研产销，一款偏苯三酸酐 F1698 产品已小批量应用于高端聚酰亚胺锂电池隔膜，大大提高了锂电池隔膜的耐高温等级，提升电池的安全性能", "plates": ["石油化工"], "limit_up_days": 1, "turnover_ratio": 3.65, "first_limit_up": 1796261838, "break_limit_up_times": 0}, {"code": "000488", "name": "ST晨鸣", "price": 1.72, "change_pct": 10.26, "reason": "A股造纸龙头，木浆自给率90%", "plates": ["ST股"], "limit_up_days": 1, "turnover_ratio": 1.29, "first_limit_up": 1796279484, "break_limit_up_times": 2}, {"code": "002069", "name": "獐子岛", "price": 3.74, "change_pct": 10.0, "reason": "公司主要从事海珍品育种育苗、海水养殖增殖、海洋食品", "plates": ["大农业"], "limit_up_days": 1, "turnover_ratio": 7.27, "first_limit_up": 1796263311, "break_limit_up_times": 0}, {"code": "002096", "name": "易普力", "price": 9.41, "change_pct": 10.06, "reason": "公司具有集民爆物品研发、生产、销售、爆破服务、矿山工程施工总承包及绿色智能矿山建设于一体的完整产业链，现有工业炸药许可产能52.15万吨/年，位居行业前列。公司业务覆盖全国约20个省份，在新疆、内蒙古以及西藏等矿产大省均有布局", "plates": ["民爆"], "limit_up_days": 1, "turnover_ratio": 0.65, "first_limit_up": 1796261400, "break_limit_up_times": 0}, {"code": "000158", "name": "常山北明", "price": 22.36, "change_pct": 9.99, "reason": "1、全资子公司北明软件是华为重要的核心战略合作伙伴、华为多产品钻石级经销商；华为昇腾生态核心合作伙伴，提供软硬件一体化解决方案，完成多款软件与昇腾硬件的兼容性认证，为政府客户搭建智能办公、数据治理平台，利用昇腾算力提升数据处理与决策效率，同时参与昇腾服务器配套硬件研发，旗下拥有常山云数据中心；\n2、公司研发完成了政务服务大模型、智能知识库问答系统、大模型应用开发平台、数字人等一系列产品;", "plates": ["华为昇腾"], "limit_up_days": 6, "turnover_ratio": 18.17, "first_limit_up": 1796261100, "break_limit_up_times": 1}, {"code": "688027", "name": "国盾量子", "price": 413.06, "change_pct": 20.0, "reason": "我国量子通信领域的绝对龙头，全球少数具有大规模量子保密通信网络设计、供货和部署全能力的企业之一，正在研发量子通信专用芯片", "plates": ["量子计算"], "limit_up_days": 1, "turnover_ratio": 8.3, "first_limit_up": 1796278672, "break_limit_up_times": 0}, {"code": "003017", "name": "大洋生物", "price": 20.31, "change_pct": 10.02, "reason": "公司产品氟苯主要应用于高端新材料聚醚醚酮（PEEK）主要原料单体4，4-二氟二苯甲酮的原料", "plates": ["机器人"], "limit_up_days": 1, "turnover_ratio": 8.86, "first_limit_up": 1796264259, "break_limit_up_times": 1}, {"code": "688651", "name": "盛邦安全", "price": 25.04, "change_pct": 19.98, "reason": "公司战略投资微纳星空、星展测控，构建“制造—设备—安全”全产业链，布局卫星互联网安全", "plates": ["网络安全"], "limit_up_days": 1, "turnover_ratio": 19.34, "first_limit_up": 1796278009, "break_limit_up_times": 0}, {"code": "003042", "name": "中农联合", "price": 12.68, "change_pct": 9.97, "reason": "全产业链农药生产企业；主要产品吡虫啉原药、啶虫脒原药、哒螨灵原药、烯啶虫胺原药产销量均居国内前列，打造了“中间体+原药+制剂”完整产业链", "plates": ["大农业"], "limit_up_days": 1, "turnover_ratio": 6.98, "first_limit_up": 1796262939, "break_limit_up_times": 2}, {"code": "002407", "name": "多氟多", "price": 23.74, "change_pct": 10.01, "reason": "1、公司半导体级氢氟酸已稳定批量供应台积电、三星、华虹、长鑫存储等，同时规划六氟化钨等高端电子特气产线；\n2、锂电池电解质六氟磷酸锂全球龙头，拥有“氟资源→氢氟酸及电子级氢氟酸→氟化锂→六氟磷酸锂→锂电池”完整的产业链", "plates": ["电子特气"], "limit_up_days": 1, "turnover_ratio": 11.4, "first_limit_up": 1796264688, "break_limit_up_times": 0}, {"code": "002017", "name": "东信和平", "price": 13.01, "change_pct": 9.97, "reason": "1、数字身份安全产品解决方案提供商和服务商；\n2、公司适配北斗/天通的eSIM模组，支持终端直连卫星", "plates": ["网络安全"], "limit_up_days": 1, "turnover_ratio": 6.42, "first_limit_up": 1796278371, "break_limit_up_times": 2}, {"code": "002093", "name": "国脉科技", "price": 7.46, "change_pct": 10.03, "reason": "1、公司依托国脉大学养老与福州理工学院的居家养老及日常生活场景，具备开展机器人数据采集的场景基础与实践优势，目前正与合作方开展机器人数据采集及方案验证，业务处于试点验证阶段；\n2、公司主要从事物联网技术服务、物联网咨询与设计服务，与主流大模型服务商合作，构建深耕于社区养老以及居家养老场景的 AI Agent；\n3、公司注册地位于福建省福州市，已在开展6G关键技术的跟踪研究和人才培养；全资子公司福州理工学院“数字福建车联网实验室”是数字福建物联网领域首批省重点实验室", "plates": ["机器人"], "limit_up_days": 1, "turnover_ratio": 3.46, "first_limit_up": 1796275017, "break_limit_up_times": 0}, {"code": "002274", "name": "华昌化工", "price": 4.91, "change_pct": 10.09, "reason": "江苏省化肥行业龙头，控股股东将变更为苏州宣力", "plates": ["石油化工"], "limit_up_days": 1, "turnover_ratio": 5.22, "first_limit_up": 1796281011, "break_limit_up_times": 0}, {"code": "300520", "name": "科大国创", "price": 25.79, "change_pct": 20.01, "reason": "公司参股国仪量子，标的是以量子精密测量为核心技术，提供以增强型量子传感器为代表的核心关键器件、用于分析测试的科学仪器装备、赋能行业应用的核心技术解决方案等产品和服务", "plates": ["量子计算"], "limit_up_days": 1, "turnover_ratio": 18.03, "first_limit_up": 1796274084, "break_limit_up_times": 1}, {"code": "688489", "name": "三未信安", "price": 41.34, "change_pct": 20.0, "reason": "1、公司密码整机取得国际安全认证并融合抗量子算法合规验证，将重点拓展海外金融、政务及关键基础设施市场；\n2、公司作为密码基础设施提供厂商，已经参与了香港地区虚拟货币和稳定币等相关业务", "plates": ["网络安全", "量子计算"], "limit_up_days": 1, "turnover_ratio": 12.38, "first_limit_up": 1796274070, "break_limit_up_times": 1}, {"code": "000668", "name": "荣丰控股", "price": 14.08, "change_pct": 10.0, "reason": "长春市地产开发商，控股股东拟向广州昕图转让29.99%股份，公司控制权拟变更", "plates": ["其他"], "limit_up_days": 1, "turnover_ratio": 2.05, "first_limit_up": 1796262273, "break_limit_up_times": 0}, {"code": "002783", "name": "凯龙股份", "price": 7.46, "change_pct": 10.03, "reason": "湖北省规模最大、全国排名前列的大型民爆生产企业，产品与烟花爆竹原材料有一定重叠", "plates": ["民爆"], "limit_up_days": 1, "turnover_ratio": 4.48, "first_limit_up": 1796262741, "break_limit_up_times": 0}, {"code": "002232", "name": "启明信息", "price": 14.23, "change_pct": 9.97, "reason": "1、公司依托子公司启明安信开展网络安全业务，研发态势感知、工业防火墙、终端安全管控产品，深耕车联网安全与汽车工业网络防护，提供等保测评、安全咨询、安全运营一体化制造业与智能网联场景网络安全解决方案；\n2、公司“具身智能机器人创新探索”项目聚焦具身智能核心场景及端到端服务能力的研发，探索在制造业业务场景的规模化应用", "plates": ["网络安全"], "limit_up_days": 1, "turnover_ratio": 2.82, "first_limit_up": 1796261526, "break_limit_up_times": 1}, {"code": "002767", "name": "先锋电子", "price": 16.42, "change_pct": 9.98, "reason": "1、公司为东莞市本末科技有限公司的股东；本末科技作为直驱技术领域的先行者，聚焦于机器人和核心零部件制造；\n2、公司是国内销售规模最大的智能燃气表制造商之一，合作客户超1300家，市占率居行业前列", "plates": ["机器人"], "limit_up_days": 2, "turnover_ratio": 9.25, "first_limit_up": 1796261511, "break_limit_up_times": 3}, {"code": "001255", "name": "博菲电气", "price": 23.19, "change_pct": 10.01, "reason": "公司绝缘材料已配套航天军工等高端装备、半导体封装等领域，还可以应用于核电发电机组上", "plates": ["航天"], "limit_up_days": 1, "turnover_ratio": 2.57, "first_limit_up": 1796265606, "break_limit_up_times": 1}, {"code": "603738", "name": "泰晶科技", "price": 25.98, "change_pct": 9.99, "reason": "公司为国内晶振龙头，旗下晶振产品已应用于人形机器人控制系统、传感器同步等方面", "plates": ["机器人"], "limit_up_days": 1, "turnover_ratio": 4.13, "first_limit_up": 1796262209, "break_limit_up_times": 1}, {"code": "603169", "name": "兰石重装", "price": 5.18, "change_pct": 9.98, "reason": "公司子公司研发的新型微通道焊接式热交换器（PCHE）应用于中国聚变工程实验堆（CFETR）氦冷固态包层热工测试项目，且公司承接了核聚变真空室构件研发任务，与相关企业达成战略合作", "plates": ["其他"], "limit_up_days": 1, "turnover_ratio": 1.27, "first_limit_up": 1796261650, "break_limit_up_times": 0}, {"code": "002246", "name": "北化股份", "price": 24.74, "change_pct": 10.0, "reason": "国务院批准组建中国特种化工集团，公司实际控制人将变更为中国特种化工集团", "plates": ["民爆"], "limit_up_days": 1, "turnover_ratio": 0.56, "first_limit_up": 1796261100, "break_limit_up_times": 0}, {"code": "601678", "name": "滨化股份", "price": 4.64, "change_pct": 9.95, "reason": "1、公司主营业务涵盖氯碱化学品、碳三碳四、湿电子化学品三大板块，拥有合计51万吨/年的环氧丙烷产能，是目前国内最大的民营环氧丙烷生产商；\n2、国内最大的食品级烧碱生产企业，粒碱生产龙头；公司电子级氢氟酸设计产能为0.6万吨/年，六氟磷酸锂设计产能0.1万吨/年；\n3、公司高纯氟化氢达到6N等级，处于国内领先、国际一流水平。产品已顺利导入14nm先进制程半导体终端客户，品质和稳定性获得行业头部企业认可", "plates": ["石油化工"], "limit_up_days": 1, "turnover_ratio": 5.71, "first_limit_up": 1796263146, "break_limit_up_times": 0}, {"code": "003029", "name": "吉大正元", "price": 20.49, "change_pct": 9.98, "reason": "1、国内领先的网络安全企业，在AI安全和抗量子产品方面有技术储备；\n2、公司参与制定低空经济“星-机-地”协同安全解决方案，配载公司安全组件的试验卫星已于2026年4月成功发射；\n3、公司密切关注数字货币领域发展，积极参与数字货币系统安全建设，持续研究数字货币相关安全需求，参与了人民银行数字货币研究所以及几家试点银行的研究工作", "plates": ["网络安全", "量子计算"], "limit_up_days": 1, "turnover_ratio": 19.45, "first_limit_up": 1796274021, "break_limit_up_times": 0}, {"code": "002226", "name": "江南化工", "price": 6.78, "change_pct": 10.06, "reason": "中国兵工集团旗下，国内品种最齐全的民爆企业之一，实际控制人将变更为中国特种化工集团", "plates": ["民爆"], "limit_up_days": 1, "turnover_ratio": 0.61, "first_limit_up": 1796261100, "break_limit_up_times": 0}, {"code": "002549", "name": "凯美特气", "price": 12.6, "change_pct": 10.04, "reason": "1、子公司凯美特电子特种气体公司光刻气产品获ASML子公司Cymer公司合格供应商认证函；\n2、公司工业气体业务涵盖传统工业气体和电子特种气体两部分", "plates": ["电子特气"], "limit_up_days": 1, "turnover_ratio": 10.31, "first_limit_up": 1796264313, "break_limit_up_times": 0}, {"code": "000062", "name": "深圳华强", "price": 26.09, "change_pct": 9.99, "reason": "公司是华为海思全系列产品代理商", "plates": ["华为昇腾"], "limit_up_days": 2, "turnover_ratio": 12.65, "first_limit_up": 1796266689, "break_limit_up_times": 2}, {"code": "603232", "name": "格尔软件", "price": 17.61, "change_pct": 9.99, "reason": "1、公司“格尔AI大模型应用安全护栏系统”成为首个通过中国信通院大模型安全围栏能力评估的系统，并前瞻性地为AI智能体构建“数字身份与信任体系”；\n2、公司已加入上海鲲鹏生态联盟，投资的上海泓格后量子科技有限公司致力于抗量子密码领域技术研究、标准制定、产品研发，在政务、金融、军队等领域开展试点、和应用推广工作", "plates": ["网络安全", "量子计算"], "limit_up_days": 2, "turnover_ratio": 4.93, "first_limit_up": 1796261450, "break_limit_up_times": 0}, {"code": "600810", "name": "神马股份", "price": 4.99, "change_pct": 9.91, "reason": "中国聚酰胺行业的领军企业之一，尼龙66产能规模位居全球前五", "plates": ["石油化工"], "limit_up_days": 1, "turnover_ratio": 1.8, "first_limit_up": 1796275803, "break_limit_up_times": 0}, {"code": "301208", "name": "中亦科技", "price": 32.11, "change_pct": 19.99, "reason": "公司为华为钻石经销商，认证产品类别为华为云Stack；同时为华为金牌经销商，代理的华为产品中包含昇腾产品并已签署销售合同", "plates": ["华为昇腾"], "limit_up_days": 1, "turnover_ratio": 12.77, "first_limit_up": 1796267907, "break_limit_up_times": 0}, {"code": "003002", "name": "壶化股份", "price": 14.04, "change_pct": 10.03, "reason": "公司主要产品为工业雷管、索类、起爆具等起爆器材和工业炸药，拥有1个工业雷管生产基地、3个工业炸药生产基地，已通过军工三级保密资格、国军标质量体系认证和武器装备科研生产许可现场审查认证三项军工资质认证", "plates": ["民爆"], "limit_up_days": 1, "turnover_ratio": 10.78, "first_limit_up": 1796265468, "break_limit_up_times": 1}, {"code": "002909", "name": "集泰股份", "price": 5.82, "change_pct": 10.02, "reason": "公司密封胶和涂料市占率国内居前，当前研发的液冷导热硅油，其应用主要聚焦于数据中心及储能领域的热管理解决方案", "plates": ["石油化工"], "limit_up_days": 1, "turnover_ratio": 4.48, "first_limit_up": 1796263530, "break_limit_up_times": 0}, {"code": "002809", "name": "红墙股份", "price": 7.18, "change_pct": 9.95, "reason": "公司拥有年产32万吨环氧乙烷及环氧丙烷衍生物项目", "plates": ["石油化工"], "limit_up_days": 1, "turnover_ratio": 15.73, "first_limit_up": 1796264958, "break_limit_up_times": 1}, {"code": "002268", "name": "电科网安", "price": 15.37, "change_pct": 10.02, "reason": "公司围绕卫星、终端、天地链路、地面设施等安全需求，打造数据密码机、星端安全组件等产品并实现应用，支撑国家卫星互联网建设", "plates": ["网络安全"], "limit_up_days": 1, "turnover_ratio": 4.21, "first_limit_up": 1796274012, "break_limit_up_times": 0}, {"code": "002383", "name": "合众思壮", "price": 6.78, "change_pct": 10.06, "reason": "1、北斗导航行业龙头企业之一，拥有完整军工资质；公司产品覆盖农机导航自动驾驶系统、变量作业系统、无人化作业解决方案、智能农机监控信息化平台以及智慧农业信息化系统等精准农业全链路；\n2、在无人驾驶领域，公司目前主要聚焦非道路工程机械无人驾驶技术的研究，并在农机自动驾驶系统领域已经实现规模化应用", "plates": ["航天"], "limit_up_days": 1, "turnover_ratio": 2.08, "first_limit_up": 1796261853, "break_limit_up_times": 0}, {"code": "301311", "name": "昆船智能", "price": 18.48, "change_pct": 20.0, "reason": "大股东为中国船舶集团，公司主要从事智能物流、智能产线方面及相关产品设计", "plates": ["其他"], "limit_up_days": 1, "turnover_ratio": 10.53, "first_limit_up": 1796267553, "break_limit_up_times": 0}, {"code": "000536", "name": "华映科技", "price": 3.61, "change_pct": 10.06, "reason": "公司地处福州，主要从事LCD显示面板、液晶模组的研产销，为华为AI眼镜核心屏幕供应商，柔性OLED技术适配多形态终端", "plates": ["智能眼镜/MR头显"], "limit_up_days": 2, "turnover_ratio": 3.01, "first_limit_up": 1796261400, "break_limit_up_times": 0}, {"code": "002642", "name": "荣联科技", "price": 12.6, "change_pct": 10.04, "reason": "企业云计算和大数据专业服务提供商；公司系华为企业级IT产品合作伙伴，在产品、服务与云等领域长期合作，面向客户提供云计算、大数据整体解决方案", "plates": ["华为昇腾"], "limit_up_days": 2, "turnover_ratio": 15.67, "first_limit_up": 1796261541, "break_limit_up_times": 0}, {"code": "002388", "name": "新亚制程", "price": 6.18, "change_pct": 9.96, "reason": "公司产品已批量用于人型机器人主板，与多家客户建立合作", "plates": ["机器人"], "limit_up_days": 2, "turnover_ratio": 25.21, "first_limit_up": 1796279691, "break_limit_up_times": 0}, {"code": "688030", "name": "山石网科", "price": 20.4, "change_pct": 20.0, "reason": "公司ASIC防火墙，为金融数据中心构筑自主可控安全防线", "plates": ["网络安全"], "limit_up_days": 2, "turnover_ratio": 15.89, "first_limit_up": 1796278297, "break_limit_up_times": 0}, {"code": "002104", "name": "恒宝股份", "price": 9.47, "change_pct": 9.99, "reason": "1、首批参与中国人民银行数字货币研究所“数字人民币试点”工作的金融科技公司之一；\n2、公司重点攻关量子加密在金融场景的抗量子计算破译能力，为移动支付、跨境结算提供 “三位一体” 安全解决方案，量子加密模组获东南亚多国央行订单", "plates": ["数字人民币"], "limit_up_days": 1, "turnover_ratio": 8.62, "first_limit_up": 1796277600, "break_limit_up_times": 1}, {"code": "001322", "name": "箭牌家居", "price": 5.95, "change_pct": 9.98, "reason": "公司是国内较早进入陶瓷卫浴行业的企业之一，生产产品品类范围覆盖卫生陶瓷、龙头五金、浴室家具、瓷砖、浴缸浴房、定制橱衣柜等全系列家居产品\n", "plates": ["大消费"], "limit_up_days": 1, "turnover_ratio": 0.42, "first_limit_up": 1796262396, "break_limit_up_times": 0}, {"code": "000564", "name": "供销大集", "price": 1.42, "change_pct": 10.08, "reason": "公司实控人中华全国供销合作总社，自身是大型全国性商品流通服务企业，业务包括百货购物中心、商超便利店、写字楼等", "plates": ["大消费"], "limit_up_days": 1, "turnover_ratio": 4.01, "first_limit_up": 1796262450, "break_limit_up_times": 2}, {"code": "002152", "name": "广电运通", "price": 9.94, "change_pct": 9.96, "reason": "1、公司基于华为“鲲鹏”和“昇腾”处理器，进行AIoT战略算力布局，结合全自研的AI大数据平台aiCore System，打造了全栈式自主可控技术体系；\n2、公司围绕“四云两中心”开展自主研发，打造广州政务信创云、公安信创云、国资国企云、AI智算云等专属云服务，并推进新一代高可用云数据中心和算力中心建设", "plates": ["华为昇腾"], "limit_up_days": 1, "turnover_ratio": 5.01, "first_limit_up": 1796262507, "break_limit_up_times": 2}, {"code": "603227", "name": "雪峰科技", "price": 7.13, "change_pct": 10.03, "reason": "公司是新疆民爆行业龙头，以工程爆破一体化服务为核心", "plates": ["民爆"], "limit_up_days": 1, "turnover_ratio": 2.34, "first_limit_up": 1796262856, "break_limit_up_times": 0}, {"code": "603977", "name": "国泰集团", "price": 10.36, "change_pct": 9.98, "reason": "江西省内最大的民爆器材生产企业；全资子公司新余国泰自主研发生产的小型固体火箭发动机应用于固定翼无人靶机的发射，使其迅速飞离发射器并加速达到预定飞行速度", "plates": ["民爆"], "limit_up_days": 1, "turnover_ratio": 6.14, "first_limit_up": 1796262035, "break_limit_up_times": 4}, {"code": "600722", "name": "金牛化工", "price": 15.79, "change_pct": 10.03, "reason": "1、公司主营业务为控股子公司金牛旭阳的甲醇生产和销售，产能为20万吨/年，采用焦炉气制甲醇工艺；\n2、公司签4.36亿元风力发电机组设备采购合同", "plates": ["石油化工"], "limit_up_days": 1, "turnover_ratio": 15.56, "first_limit_up": 1796262985, "break_limit_up_times": 0}, {"code": "001223", "name": "欧克科技", "price": 33.53, "change_pct": 10.01, "reason": "1、公司控股深圳飞仕达切入PCB设备领域，产品包括蚀刻机、显影机等，并与有泽新材PI膜及FCCL业务联动，打造“设备+材料”一体化解决方案；\n2、公司机器人目前主要产品为码垛机器人、协作机器人；\n3、控股子公司江西有泽新材料生产的PI薄膜可用于固态电池，其高电绝缘、耐高温特性可提升电池安全性，有研究表明相关固态电池能量密度可达300Wh/kg，CPI薄膜可用于电池封装环节", "plates": ["其他"], "limit_up_days": 1, "turnover_ratio": 4.34, "first_limit_up": 1796261661, "break_limit_up_times": 1}, {"code": "600745", "name": "*ST闻泰", "price": 10.91, "change_pct": 9.98, "reason": "公司与荷兰安世谈判达成保密安排，正在实施供应链切换及国产产线导入", "plates": ["ST股"], "limit_up_days": 1, "turnover_ratio": 4.81, "first_limit_up": 1796264323, "break_limit_up_times": 34}, {"code": "002054", "name": "德美化工", "price": 6.74, "change_pct": 9.95, "reason": "1、纺织助剂行业龙头企业；公司的纺织助剂化学品主要用于纺织印染企业，自主开发匀染剂、固色剂等系列纺织助剂化学品；\n2、公司参与投资的产业基金持有本源量子0.97%股份", "plates": ["石油化工"], "limit_up_days": 1, "turnover_ratio": 8.82, "first_limit_up": 1796275497, "break_limit_up_times": 1}, {"code": "002065", "name": "东华软件", "price": 7.38, "change_pct": 9.99, "reason": "华为昇腾生态核心伙伴，在CANN领域构建全栈服务能力，覆盖芯片级适配至集群级部署的端到端交付；已实现昇腾算力基础设施规模化交付，开展模型迁移与行业解决方案开发，同时推进生态协同与人才培养，持续深化开源协作与场景创新", "plates": ["华为昇腾"], "limit_up_days": 2, "turnover_ratio": 2.89, "first_limit_up": 1796261481, "break_limit_up_times": 0}, {"code": "002265", "name": "建设工业", "price": 23.91, "change_pct": 9.98, "reason": "中国兵器装备集团旗下，国内领先的轻型武器装备研发制造企业，牵头研制生产多功能足式机器人、小型室内清剿机器人等无人化装备", "plates": ["机器人"], "limit_up_days": 1, "turnover_ratio": 5.97, "first_limit_up": 1796261859, "break_limit_up_times": 2}, {"code": "600212", "name": "绿能慧充", "price": 4.25, "change_pct": 10.1, "reason": "子公司中创航空与中国邮政速递物流股份有限公司联合投标的某部运输无人机租赁服务采购项目已完成公示，公司也在积极跟进相关领域其他项目", "plates": ["其他"], "limit_up_days": 1, "turnover_ratio": 1.26, "first_limit_up": 1796262261, "break_limit_up_times": 0}, {"code": "600500", "name": "中化国际", "price": 4.32, "change_pct": 9.92, "reason": "1、主营化工新材料、化工材料营销的央企，环氧树脂产能国内领先；公司拟收购南通星辰100%股权，标的核心业务为环氧树脂和工程塑料，主营产品包括双酚A、环氧树脂、聚苯醚（PPE）、聚对苯二甲酸丁二酯（PBT）及系列改性工程塑料；\n2、目前公司对位芳纶总产能8000吨/年，已实现光纤光缆领域全球TOP5客户稳定供货", "plates": ["石油化工"], "limit_up_days": 1, "turnover_ratio": 1.1, "first_limit_up": 1796261409, "break_limit_up_times": 0}, {"code": "002058", "name": "紫竹高科", "price": 21.45, "change_pct": 10.0, "reason": "1、公司核心业务聚焦于铝塑膜业务及汽车检具业务，铝塑膜是软包锂电池电芯封装的关键材料，下游主要应用于3C消费电子、动力、储能三类软包电池；\n2、公司具备《民用核安全电气设备设计许可证》和《民用核安全电气设备制造许可证》，为福清/方家山核电站供货核级压力变送器；公司有能力生产核级的仪器仪表产品", "plates": ["其他"], "limit_up_days": 1, "turnover_ratio": 8.11, "first_limit_up": 1796262039, "break_limit_up_times": 1}, {"code": "003007", "name": "直真科技", "price": 40.7, "change_pct": 10.0, "reason": "1、公司拥有数据中心智能运维软件系统产品，参加了电信运营商大型集团级数据中心、省级数据中心相关OSS系统的建设，与华为在昇腾生态原生开发、鲲鹏生态原生开发方面签署了合作协议，共同推进算力原生应用开发；\n2、公司承建“千帆星座”卫星互联网网络管理中心系统及“国网星座”运控流量预测系统已上线并通过专家评审，支撑卫星发射及在轨测试，深度参与天地一体化信息网络建设;", "plates": ["华为昇腾"], "limit_up_days": 2, "turnover_ratio": 20.73, "first_limit_up": 1796266038, "break_limit_up_times": 3}, {"code": "000691", "name": "亚太实业", "price": 6.67, "change_pct": 10.07, "reason": "公司主营农药中间体、医药中间体的研产销，核心生产技术为氨氧化催化剂，代表性产品为氰基吡啶及其衍生物", "plates": ["石油化工"], "limit_up_days": 1, "turnover_ratio": 4.92, "first_limit_up": 1796263479, "break_limit_up_times": 2}, {"code": "001308", "name": "康冠科技", "price": 21.59, "change_pct": 9.98, "reason": "1、公司多款AI眼镜产品处于研发阶段，规划搭载近眼显示模块，融合多模态AI交互能力，计划于2026年下半年至2027年陆续推向市场；\n2、公司围绕端侧AI硬件全链条布局，投资阶跃星辰、嘉立创、爱培科，双方已推出搭载阶跃星辰大模型的闺蜜机、首款mini AI PC等产品，并拟设立联合实验室探索Token服务收入分成模式", "plates": ["智能眼镜/MR头显"], "limit_up_days": 1, "turnover_ratio": 2.32, "first_limit_up": 1796264190, "break_limit_up_times": 0}, {"code": "603583", "name": "捷昌驱动", "price": 30.64, "change_pct": 10.02, "reason": "公司线性驱动产品有应用于工业扫地机器人等产品", "plates": ["机器人"], "limit_up_days": 2, "turnover_ratio": 6.34, "first_limit_up": 1796262773, "break_limit_up_times": 0}, {"code": "600328", "name": "中盐化工", "price": 5.4, "change_pct": 9.98, "reason": "1、世界金属钠龙头，国内纯碱行业龙头之一；拥有“盐—煤—电—电石－PVC－烧碱”的一体化循环经济产业链；目前拥有PVC产能40万吨/年；\n2、公司金属锂项目产品分电池级金属锂、工业级金属锂，工业级金属锂目标客户为丁基锂、氯基锂等化合物生产企业，电池级金属锂目标客户为锂电极材料、高纯锂生产、锂系合金生产企业", "plates": ["石油化工"], "limit_up_days": 1, "turnover_ratio": 3.67, "first_limit_up": 1796262949, "break_limit_up_times": 2}, {"code": "688146", "name": "中船特气", "price": 179.76, "change_pct": 20.0, "reason": "公司电子特种气体产品及三氟甲磺酸主要用于集成电路、半导体照明等行业\n", "plates": ["电子特气"], "limit_up_days": 1, "turnover_ratio": 4.81, "first_limit_up": 1796264355, "break_limit_up_times": 0}, {"code": "600470", "name": "六国化工", "price": 4.76, "change_pct": 9.93, "reason": "华东地区规模最大的磷复肥和磷化工一体化专业制造企业", "plates": ["石油化工"], "limit_up_days": 1, "turnover_ratio": 5.04, "first_limit_up": 1796261495, "break_limit_up_times": 0}, {"code": "002046", "name": "国机精工", "price": 38.94, "change_pct": 10.0, "reason": "1、公司已将机器人轴承纳入“十五五”业务板块规划，未来重点聚焦交叉滚子轴承等高附加值产品；\n2、培育钻石产业链核心玩家，以“设备+产品”双轮驱动布局；子公司三磨所是超硬材料行业引领者，其六面顶压机市占率超 60%，为黄河旋风、力量钻石等头部企业供货；\n3、中国航空航天轴承领域领先企业，曾为嫦娥一号、嫦娥二号、长征二号捆绑式大推力火箭、长征四号甲等项目提供配套轴承及相关研发服务", "plates": ["机器人"], "limit_up_days": 1, "turnover_ratio": 2.47, "first_limit_up": 1796261943, "break_limit_up_times": 0}, {"code": "600378", "name": "昊华科技", "price": 35.22, "change_pct": 9.99, "reason": "公司是国内氟化工龙头，受上游原材料成本上升等因素影响，公司PTFE产品销售价格有所上涨", "plates": ["石油化工"], "limit_up_days": 1, "turnover_ratio": 0.82, "first_limit_up": 1796261100, "break_limit_up_times": 0}, {"code": "002971", "name": "和远气体", "price": 37.27, "change_pct": 10.01, "reason": "公司给长江存储、烽火科技、华星光电等光通信、半导体企业直接或间接供应氢气、氧气、氮气和氩气", "plates": ["电子特气"], "limit_up_days": 1, "turnover_ratio": 10.39, "first_limit_up": 1796264340, "break_limit_up_times": 0}, {"code": "301518", "name": "长华化学", "price": 22.44, "change_pct": 20.0, "reason": "公司系国内专业的聚醚多元醇系列产品规模化生产企业，据称多元醇可能具有实现高温超导HTS的潜力", "plates": ["石油化工"], "limit_up_days": 1, "turnover_ratio": 12.36, "first_limit_up": 1796262987, "break_limit_up_times": 0}, {"code": "000525", "name": "红太阳", "price": 5.7, "change_pct": 10.04, "reason": "绿色农药全产业链公司，坚持“一体两翼”战略，将合成生物作为重要发展方向，已布局多杀菌素、BT蛋白、聚赖氨酸、双丙环虫酯等方向，相关发酵类项目多处于工艺验证或中试早期阶段", "plates": ["大农业"], "limit_up_days": 3, "turnover_ratio": 13.82, "first_limit_up": 1796263041, "break_limit_up_times": 0}, {"code": "002037", "name": "保利联合", "price": 8.24, "change_pct": 10.01, "reason": "公司作为国内电子雷管龙头，产能占全国 20%", "plates": ["民爆"], "limit_up_days": 1, "turnover_ratio": 1.16, "first_limit_up": 1796261100, "break_limit_up_times": 0}, {"code": "603029", "name": "天鹅股份", "price": 16.56, "change_pct": 10.03, "reason": "国内棉业机械龙头，控股股东为山东供销资本公司，实际控制人为山东省供销社", "plates": ["大农业"], "limit_up_days": 1, "turnover_ratio": 7.24, "first_limit_up": 1796274441, "break_limit_up_times": 1}, {"code": "002915", "name": "中欣氟材", "price": 14.92, "change_pct": 10.03, "reason": "1、国内氟化工精细化学品行业龙头，布局PEEK聚合及相关产品；\n2、公司拥有基础配套原料萤石、氢氟酸、氟制冷剂、含氟精细化学品等在内的完整的氟化工产业链", "plates": ["石油化工"], "limit_up_days": 1, "turnover_ratio": 8.04, "first_limit_up": 1796264790, "break_limit_up_times": 2}, {"code": "600560", "name": "金自天正", "price": 11.08, "change_pct": 10.03, "reason": "公司在部分工艺模型开发中会用到人工神经网络的算法，在冶金工业非标机器人方面已有部分应用", "plates": ["机器人"], "limit_up_days": 1, "turnover_ratio": 2.36, "first_limit_up": 1796261685, "break_limit_up_times": 0}, {"code": "003040", "name": "楚天龙", "price": 13.66, "change_pct": 9.98, "reason": "1、公司与华为云签署框架合作协议，聚焦云计算、人工智能、数字人民币生态建设等方向，双方还将探索数字金融与鸿蒙生态深化合作，聚焦鸿蒙生态物联网端侧应用，打造智能合约平台为核心的场景解决方案；\n2、《上海市浦东新区促进离岸金融业务发展若干规定（草案）》公开征求意见，提出支持建设数字人民币跨境、离岸及区块链基础设施；公司数字人民币业务已覆盖公共交通、政务服务、零售消费等核心场景，构建“软硬件结合+全生命周期服务”一体化解决方案，并与工行、农行等8家运营机构及华为等伙伴深度合作", "plates": ["数字人民币"], "limit_up_days": 1, "turnover_ratio": 19.32, "first_limit_up": 1796277780, "break_limit_up_times": 0}, {"code": "000545", "name": "金浦钛业", "price": 2, "change_pct": 9.89, "reason": "国内较大的硫酸法钛白粉生产企业之一，子公司徐州钛白金红石生产线已于11月9日开始投料复产", "plates": ["石油化工"], "limit_up_days": 1, "turnover_ratio": 8.72, "first_limit_up": 1796274627, "break_limit_up_times": 1}];
const RISK_STOCKS = {"688130": "[立案调查] 晶华微：晶华微关于立案调查进展暨风险提示公告", "688613": "[立案调查] 奥精医疗：奥精医疗：关于立案调查进展暨风险提示公告", "920964": "[立案调查] [临时公告]润农节水:关于公司董事、常务副总经理被立案调查和留置的公告", "524990": "[立案调查] 26宏桂02：申万宏源证券有限公司关于广西宏桂资本运营集团有限公司高级管理人员被", "524505": "[立案调查] 25宏桂01：申万宏源证券有限公司关于广西宏桂资本运营集团有限公司高级管理人员被", "524784": "[立案调查] 26宏桂01：申万宏源证券有限公司关于广西宏桂资本运营集团有限公司高级管理人员被", "524583": "[立案调查] 25宏桂02：申万宏源证券有限公司关于广西宏桂资本运营集团有限公司高级管理人员被", "300347": "[立案调查] 泰格医药：关于公司实际控制人被中国证券监督管理委员会立案调查的进展公告", "688121": "[立案调查] *ST卓然：关于公司立案调查进展暨退市风险提示公告", "002731": "[立案调查] *ST萃华：关于立案调查进展暨未在规定期限内披露定期报告暨股票可能被终止上市的第", "603922": "[立案调查] ST金鸿顺：金鸿顺关于立案调查进展暨风险提示公告", "603199": "[立案调查] 九华旅游：九华旅游关于副总经理被立案审查调查并留置的公告", "301139": "[立案调查] 元道通信：关于立案调查进展暨风险提示的公告", "688496": "[立案调查] 清越科技：清越科技关于立案调查进展暨风险提示公告", "603008": "[立案调查] 喜临门：喜临门健康睡眠科技股份公司关于立案调查进展暨风险提示公告", "524341": "[立案调查] 25蓉环KV2：东方金诚国际信用评估有限公司关于成都环境投资集团有限公司副董事长", "524488": "[立案调查] 25蓉环YK1：东方金诚国际信用评估有限公司关于成都环境投资集团有限公司副董事长", "920305": "[立案调查] [临时公告]*ST云创:关于公司股票可能被终止上市暨立案调查进展的第六次风险提示", "000638": "[立案调查] *ST万方：关于立案调查进展暨风险提示公告", "524256": "[立案调查] 25蓉环G1：关于成都环境投资集团有限公司副董事长、董事会秘书接受立案调查与留置", "524697": "[立案调查] 26蓉环V1：关于成都环境投资集团有限公司副董事长、董事会秘书接受立案调查与留置", "920370": "[立案调查] [临时公告]新安洁:关于董事长被立案调查和留置的公告", "603169": "[立案调查] 兰石重装：兰石重装关于公司副总经理被留置并立案调查的公告", "300391": "[立案调查] *ST长药：关于立案调查进展暨风险提示公告", "300344": "[立案调查] ST立方：关于立案调查事项进展暨风险提示的公告", "600581": "[立案调查] 八一钢铁：八一钢铁关于中国证券监督管理委员会对控股股东立案调查的公告", "603388": "[立案调查] *ST元成：元成环境股份有限公司关于立案调查进展暨风险提示公告", "300379": "[立案调查] *ST东通：关于立案调查进展暨风险提示公告", "688692": "[立案调查] 达梦数据：关于公司董事兼高级副总经理被立案调查的公告", "000851": "[立案调查] *ST高鸿：关于立案调查进展暨风险提示公告", "300900": "[立案调查] 广联航空：中证鹏元关于关注广联航空工业股份有限公司控股股东、实际控制人、董事长被", "300276": "[立案调查] 三丰智能：关于公司董事被立案调查的公告", "600200": "[立案调查] *ST苏吴：江苏吴中医药发展股份有限公司关于立案调查进展暨风险提示公告", "148759": "[行政处罚事先告知书] 24天材K3：中信证券股份有限公司关于天山材料股份有限公司及相关当事人收到《行政", "000877": "[行政处罚事先告知书] 天山股份：中信证券股份有限公司关于天山材料股份有限公司及相关当事人收到《行政处罚", "148712": "[行政处罚事先告知书] 24天山K1：中信证券股份有限公司关于天山材料股份有限公司及相关当事人收到《行政", "600476": "[行政处罚事先告知书] *ST湘邮：湖南湘邮科技股份有限公司关于收到中国证券监督管理委员会湖南监管局《行", "002963": "[行政处罚事先告知书] 豪尔赛：关于收到《行政处罚事先告知书》的公告", "300663": "ST/风险警示股", "000820": "[行政处罚事先告知书] 神雾节能：关于收到《行政处罚事先告知书》的公告", "688225": "[行政处罚事先告知书] 亚信集团：关于公司财务总监因非本公司事项收到行政处罚事先告知书暨辞去职务的公告", "300670": "[行政处罚事先告知书] 大烨智能：关于收到《行政处罚事先告知书》的公告", "300500": "[行政处罚事先告知书] 启迪设计：关于收到中国证券监督管理委员会江苏监管局《行政处罚事先告知书》的公告", "301030": "[行政处罚事先告知书] *ST仕净：关于收到《行政处罚事先告知书》的公告", "688033": "[行政处罚事先告知书] *ST天宜：关于公司收到中国证券监督管理委员会北京监管局《行政处罚事先告知书》的", "000892": "[行政处罚事先告知书] 欢瑞世纪：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "920249": "[行政处罚事先告知书] [临时公告]利尔达:关于公司及相关当事人收到中国证券监督管理委员会浙江监管局行政", "000593": "[行政处罚事先告知书] 德龙汇能：关于公司董事长因非本公司事项收到《行政处罚事先告知书》的公告", "002855": "[行政处罚事先告知书] 捷荣技术：关于收到《行政处罚事先告知书》的补充公告", "300169": "[行政处罚事先告知书] 天晟新材：关于收到《行政处罚事先告知书》的公告", "603599": "[行政处罚事先告知书] 广信股份：关于控股股东收到行政处罚事先告知书的公告", "002535": "[行政处罚事先告知书] 林州重机：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "002717": "[行政处罚事先告知书] *ST岭南：关于收到万安县住房和城乡建设局《行政处罚事先告知书》的公告", "600095": "[行政处罚事先告知书] 湘财股份：湘财股份关于子公司收到中国证券监督管理委员会湖南监管局行政处罚事先告知", "002670": "[行政处罚事先告知书] 国盛证券：关于公司及相关当事人收到《行政处罚事先告知书》及《行政监管措施事先告知", "000909": "[行政处罚事先告知书] *ST数源：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "002424": "[行政处罚事先告知书] ST百灵：关于实际控制人收到《行政处罚事先告知书》的公告", "603828": "[行政处罚事先告知书] *ST利达：柯利达关于收到中国证券监督管理委员会江苏监管局《行政处罚事先告知书》", "603363": "[行政处罚事先告知书] 傲农生物：福建傲农生物科技集团股份有限公司关于公司及相关当事人收到中国证券监督管", "301117": "[行政处罚事先告知书] 佳缘科技：关于收到《行政处罚事先告知书》的公告", "600080": "[行政处罚事先告知书] ST金花：金花企业（集团）股份有限公司关于公司董事长收到中国证券监督管理委员会陕", "600299": "[行政处罚事先告知书] 安迪苏：安迪苏关于公司副总经理因非本公司事项收到行政处罚事先告知书的公告", "002779": "[行政处罚事先告知书] 中坚科技：关于收到中国证券监督管理委员会浙江监管局行政处罚事先告知书的公告", "300152": "[行政处罚事先告知书] *ST动力：关于公司及相关人员收到河北监管局行政处罚事先告知书的公告", "603773": "[行政处罚事先告知书] 沃格光电：江西沃格光电集团股份有限公司关于控股股东、实际控制人及持股5%以上股东", "002536": "[行政处罚事先告知书] 飞龙股份：关于独立董事因非本公司事项收到《行政处罚事先告知书》的公告", "002108": "[行政处罚事先告知书] 沧州明珠：沧州明珠关于独立董事因非本公司事项收到《行政处罚事先告知书》的公告", "600530": "[行政处罚事先告知书] 交大昂立：关于收到《行政处罚事先告知书》的公告", "600439": "[行政处罚事先告知书] 瑞贝卡：关于收到《行政处罚事先告知书》的公告", "603300": "[行政处罚事先告知书] 海南华铁：浙江海控南科华铁数智科技股份有限公司关于收到《行政处罚事先告知书》的公", "300278": "[行政处罚事先告知书] 华昌达：关于公司董事长因非本公司事项收到《行政处罚事先告知书》的公告", "603717": "[行政处罚事先告知书] 天域生物：关于实际控制人收到中国证券监督管理委员会行政处罚事先告知书的公告", "000911": "[行政处罚事先告知书] *ST广糖：广西农投糖业集团股份有限公司关于公司及相关当事人收到《行政处罚事先告", "002528": "[行政处罚事先告知书] *ST英飞：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "600735": "[行政处罚事先告知书] ST新华锦：新华锦关于收到《行政处罚事先告知书》的公告", "300716": "[行政处罚事先告知书] *ST泉为：关于收到《行政处罚事先告知书》的公告", "002759": "[行政处罚事先告知书] 天际股份：关于收到《行政处罚事先告知书》的公告", "002342": "[行政处罚事先告知书] 巨力索具：关于收到中国证券监督管理委员会河北监管局《行政处罚事先告知书》的公告", "600525": "[行政处罚事先告知书] ST长园：关于收到《行政处罚事先告知书》的公告", "300087": "[行政处罚事先告知书] 荃银高科：关于收到《行政处罚事先告知书》的公告", "688793": "[行政处罚事先告知书] 倍轻松：关于实际控制人收到《行政处罚事先告知书》的公告", "002217": "[行政处罚事先告知书] 合力泰：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "300096": "[行政处罚事先告知书] ST易联众：关于收到《行政处罚事先告知书》的公告", "688189": "[行政处罚事先告知书] 南新制药：关于收到《行政处罚事先告知书》的公告", "300831": "[行政处罚事先告知书] 派瑞股份：关于收到《行政处罚事先告知书》的公告", "000716": "[行政处罚事先告知书] 黑芝麻：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "603733": "[行政处罚事先告知书] 仙鹤股份：仙鹤股份有限公司关于实际控制人之一收到行政处罚事先告知书的公告", "605199": "[行政处罚事先告知书] ST葫芦娃：葫芦娃关于收到中国证券监督管理委员会海南监管局《行政处罚事先告知书》", "600850": "[行政处罚事先告知书] 电科数字：中电科数字技术股份有限公司关于收到中国证券监督管理委员会上海监管局《行", "300163": "[行政处罚事先告知书] 先锋新材：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "002193": "[行政处罚事先告知书] 如意集团：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "601718": "[行政处罚事先告知书] 际华集团：际华集团关于收到中国证券监督管理委员会行政处罚事先告知书的公告", "600157": "[行政处罚事先告知书] 永泰能源：永泰能源集团股份有限公司关于公司实际控制人因非本公司事项收到中国证券监", "300201": "[行政处罚事先告知书] 海伦哲：关于第一大股东之控股股东及其实际控制人因非本公司事项收到《行政处罚事先告", "000567": "[行政处罚事先告知书] 海德股份：关于公司及相关人员收到《行政处罚事先告知书》的公告", "601212": "[行政处罚事先告知书] 白银有色：白银有色集团股份有限公司关于公司董事长因非本公司事项收到《行政处罚事先", "688270": "[行政处罚事先告知书] 臻镭科技：浙江臻镭科技股份有限公司关于收到《行政处罚事先告知书》的公告", "603377": "[行政处罚事先告知书] ST东时：关于实际控制人收到北京证监局《行政处罚事先告知书》的公告", "300205": "[行政处罚事先告知书] *ST天喻：关于收到中国证券监督管理委员会湖北监管局《行政处罚事先告知书》的公告", "600082": "[行政处罚事先告知书] 海泰发展：天津海泰科技发展股份有限公司关于收到中国证券监督管理委员会天津监管局《", "600599": "[行政处罚事先告知书] *ST熊猫：*ST熊猫关于收到中国证监会湖南监管局《行政处罚事先告知书》的公告", "600759": "[行政处罚事先告知书] 洲际油气：洲际油气股份有限公司关于公司股东收到行政处罚事先告知书的公告", "002598": "[行政处罚事先告知书] 山东章鼓：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "300081": "[行政处罚事先告知书] 恒信东方：关于收到中国证券监督管理委员会北京监管局《行政处罚事先告知书》的公告", "002159": "[行政处罚事先告知书] 三特索道：关于公司及相关责任人收到《行政处罚事先告知书》的公告", "002538": "[行政处罚事先告知书] 司尔特：关于公司及相关当事人收到中国证监会安徽监管局《行政处罚及市场禁入事先告知", "600481": "[行政处罚事先告知书] 双良节能：双良节能系统股份有限公司关于公司及控股股东收到行政处罚事先告知书的公告", "688209": "[行政处罚事先告知书] 英集芯：英集芯关于收到《行政处罚事先告知书》的公告", "300209": "[行政处罚事先告知书] 行云科技：关于股东收到《行政处罚事先告知书》的公告", "603789": "[行政处罚事先告知书] *ST星农：*ST星农关于收到《行政处罚事先告知书》的公告", "300796": "[行政处罚事先告知书] 贝斯美：关于实际控制人收到《行政处罚事先告知书》的公告", "601162": "[行政处罚事先告知书] 天风证券：天风证券股份有限公司关于收到中国证券监督管理委员会福建监管局《行政处罚", "300111": "[行政处罚事先告知书] 向日葵：关于收到《行政处罚事先告知书》的公告", "603398": "[行政处罚事先告知书] *ST沐邦：江西沐邦高科股份有限公司关于公司及相关当事人收到《行政处罚事先告知书", "688575": "[行政处罚事先告知书] 亚辉龙：关于收到行政处罚事先告知书的公告", "600753": "[行政处罚事先告知书] *ST海钦：海钦股份关于收到《行政处罚事先告知书》的公告", "002512": "[行政处罚事先告知书] 达华智能：关于收到中国证券监督管理委员会福建监管局《行政处罚事先告知书》的公告", "688005": "[行政处罚事先告知书] 容百科技：关于收到《行政处罚事先告知书》的公告", "603421": "[行政处罚事先告知书] 鼎信通讯：鼎信通讯关于公司董事兼副总经理收到行政处罚事先告知书的公告", "000821": "[行政处罚事先告知书] 京山轻机：关于收到中国证券监督管理委员会湖北监管局《行政处罚事先告知书》整改情况"};