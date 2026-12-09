const UPDATE_TIME = "2026-12-09 04:32";
const THS_HOT = [
  {
    "name": "量子科技",
    "rise": -1.08,
    "rate": 0,
    "tag": "4家涨停",
    "hotTag": "10天9次上榜",
    "rankChg": 0,
    "etfName": "云计算ETF",
    "code": "885730"
  },
  {
    "name": "光刻机",
    "rise": 0.52,
    "rate": 0,
    "tag": "2家涨停",
    "hotTag": "10天9次上榜",
    "rankChg": 0,
    "etfName": "半导体设备ETF",
    "code": "886054"
  },
  {
    "name": "人形机器人",
    "rise": -1.19,
    "rate": 0,
    "tag": "5家涨停",
    "hotTag": "连续39天上榜",
    "rankChg": 0,
    "etfName": "机器人ETF",
    "code": "886069"
  },
  {
    "name": "华为昇腾",
    "rise": -2.35,
    "rate": 0,
    "tag": "1家涨停",
    "hotTag": "10天10次上榜",
    "rankChg": 0,
    "etfName": "软件ETF",
    "code": "886058"
  },
  {
    "name": "网络安全",
    "rise": -1.24,
    "rate": 0,
    "tag": "6家涨停",
    "hotTag": "10天9次上榜",
    "rankChg": 0,
    "etfName": "大数据ETF",
    "code": "885459"
  },
  {
    "name": "商业航天",
    "rise": -1.93,
    "rate": 0,
    "tag": "1家涨停",
    "hotTag": "连续276天上榜",
    "rankChg": 0,
    "etfName": "卫星ETF",
    "code": "886078"
  },
  {
    "name": "机器人概念",
    "rise": -1.42,
    "rate": 0,
    "tag": "12家涨停",
    "hotTag": "连续38天上榜",
    "rankChg": 0,
    "etfName": "机器人ETF",
    "code": "885517"
  },
  {
    "name": "共封装光学(CPO)",
    "rise": -2.37,
    "rate": 0,
    "tag": "2家涨停",
    "hotTag": "连续347天上榜",
    "rankChg": 0,
    "etfName": "科创创业人工智能ETF",
    "code": "886033"
  },
  {
    "name": "白酒概念",
    "rise": -2.11,
    "rate": 0,
    "tag": "",
    "hotTag": "7天6次上榜",
    "rankChg": 0,
    "etfName": "消费ETF",
    "code": "885525"
  },
  {
    "name": "光刻胶",
    "rise": -0.75,
    "rate": 0,
    "tag": "",
    "hotTag": "连续18天上榜",
    "rankChg": 0,
    "etfName": "科创半导体设备ETF",
    "code": "885864"
  },
  {
    "name": "减速器",
    "rise": -0.47,
    "rate": 0,
    "tag": "1家涨停",
    "hotTag": "",
    "rankChg": 0,
    "etfName": "机器人ETF",
    "code": "886008"
  },
  {
    "name": "创新药",
    "rise": -1.91,
    "rate": 0,
    "tag": "",
    "hotTag": "连续177天上榜",
    "rankChg": 0,
    "etfName": "科创创新药ETF",
    "code": "886015"
  },
  {
    "name": "PCB概念",
    "rise": -2.32,
    "rate": 0,
    "tag": "1家涨停",
    "hotTag": "连续170天上榜",
    "rankChg": 0,
    "etfName": "消费电子ETF",
    "code": "885959"
  },
  {
    "name": "芯片概念",
    "rise": -1.53,
    "rate": 0,
    "tag": "11家涨停",
    "hotTag": "连续57天上榜",
    "rankChg": 0,
    "etfName": "芯片ETF",
    "code": "885756"
  },
  {
    "name": "华为概念",
    "rise": -1.92,
    "rate": 0,
    "tag": "10家涨停",
    "hotTag": "10天10次上榜",
    "rankChg": 0,
    "etfName": "通信ETF",
    "code": "885806"
  },
  {
    "name": "算力租赁",
    "rise": -2.35,
    "rate": 0,
    "tag": "1家涨停",
    "hotTag": "连续25天上榜",
    "rankChg": 1,
    "etfName": "创业板算力ETF",
    "code": "886050"
  },
  {
    "name": "存储芯片",
    "rise": -1.57,
    "rate": 0,
    "tag": "3家涨停",
    "hotTag": "连续300天上榜",
    "rankChg": -1,
    "etfName": "芯片ETF",
    "code": "886042"
  },
  {
    "name": "猪肉",
    "rise": -1.95,
    "rate": 0,
    "tag": "",
    "hotTag": "10天9次上榜",
    "rankChg": 0,
    "etfName": "养殖ETF",
    "code": "885573"
  },
  {
    "name": "可控核聚变",
    "rise": -1.85,
    "rate": 0,
    "tag": "",
    "hotTag": "5天3次上榜",
    "rankChg": 0,
    "etfName": "电网设备ETF",
    "code": "886065"
  },
  {
    "name": "东数西算(算力)",
    "rise": -1.93,
    "rate": 0,
    "tag": "4家涨停",
    "hotTag": "连续17天上榜",
    "rankChg": 0,
    "etfName": "创业板算力ETF",
    "code": "885957"
  }
];
const THS_EVENTS = [
  {
    "title": "Anthropic下“密码禁令”！网络安全板块大涨",
    "desc": "",
    "heat": 104431,
    "direction": "网络安全",
    "themes": [
      "网络安全"
    ],
    "stocks": [
      {
        "name": "中安科",
        "code": "600654",
        "chg": 10.074627
      }
    ]
  },
  {
    "title": "马斯克酝酿芯片制造新突破 大摩：Terafab或引入粒子加速器 探索下一代EUV光刻技术",
    "desc": "",
    "heat": 99338,
    "direction": "光刻机",
    "themes": [
      "光刻机"
    ],
    "stocks": [
      {
        "name": "百傲化学",
        "code": "603360",
        "chg": 9.98062
      }
    ]
  },
  {
    "title": "第四季度食品饮料强势领涨 机构研判筑底信号已现",
    "desc": "",
    "heat": 47391,
    "direction": "食品饮料",
    "themes": [
      "食品加工制造",
      "饮料制造",
      "预制菜",
      "食品安全"
    ],
    "stocks": [
      {
        "name": "西安饮食",
        "code": "000721",
        "chg": 10.058309
      }
    ]
  },
  {
    "title": "占全球六成！我国变压器产能全球第一",
    "desc": "",
    "heat": 34261,
    "direction": "变压器",
    "themes": [
      "变压器",
      "固态变压器(SST)"
    ],
    "stocks": [
      {
        "name": "安靠智电",
        "code": "300617",
        "chg": 2.32375
      }
    ]
  },
  {
    "title": "工信部推进新一代通信网建设 深化跨行业基础设施共建共享",
    "desc": "",
    "heat": 23780,
    "direction": "新一代通信网",
    "themes": [
      "6G概念",
      "太赫兹"
    ],
    "stocks": [
      {
        "name": "电科思仪",
        "code": "301689",
        "chg": 5.230326
      }
    ]
  },
  {
    "title": "2026昇腾开源软件大会将于12月12日在北京召开",
    "desc": "",
    "heat": 23121,
    "direction": "华为昇腾",
    "themes": [
      "华为昇腾"
    ],
    "stocks": [
      {
        "name": "神州信息",
        "code": "000555",
        "chg": 9.985097
      }
    ]
  }
];
const XGT_HOT = [];
const PREV_RECOMMENDED = [];
const CHEAP_STOCKS = [
  {
    "code": "002086",
    "name": "东方海洋",
    "hot_rank": 1,
    "hot_rank_chg": 5,
    "stock_cnt": 5786,
    "price": "6.07",
    "change": "3.94",
    "market_id": "33",
    "circulate_market_value": "9596495600.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "精准医疗",
        "change_pct": -1.54
      },
      {
        "name": "体外诊断",
        "change_pct": -1.82
      },
      {
        "name": "医疗器械",
        "change_pct": -1.82
      },
      {
        "name": "强势人气股",
        "change_pct": -1.54
      },
      {
        "name": "基因测序",
        "change_pct": -1.76
      },
      {
        "name": "预制菜",
        "change_pct": -2.18
      },
      {
        "name": "水产养殖",
        "change_pct": -3.3
      },
      {
        "name": "新冠病毒防治",
        "change_pct": -1.81
      },
      {
        "name": "海洋经济",
        "change_pct": -1.46
      }
    ]
  },
  {
    "code": "002131",
    "name": "利欧股份",
    "hot_rank": 2,
    "hot_rank_chg": 8,
    "stock_cnt": 5786,
    "price": "4.77",
    "change": "2.80",
    "market_id": "33",
    "circulate_market_value": "27927381000.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "人工智能",
        "change_pct": -1.89
      },
      {
        "name": "云计算数据中心",
        "change_pct": -1.73
      },
      {
        "name": "水利",
        "change_pct": -1.62
      },
      {
        "name": "直播/短视频",
        "change_pct": -2.51
      },
      {
        "name": "大数据",
        "change_pct": -1.65
      },
      {
        "name": "园林",
        "change_pct": -1.85
      },
      {
        "name": "独角兽",
        "change_pct": 0.85
      },
      {
        "name": "小米概念股",
        "change_pct": -1.94
      },
      {
        "name": "数字经济",
        "change_pct": -1.55
      },
      {
        "name": "腾讯概念股",
        "change_pct": -1.86
      },
      {
        "name": "传媒",
        "change_pct": -2.09
      },
      {
        "name": "理想汽车概念股",
        "change_pct": -0.9
      },
      {
        "name": "第三代半导体",
        "change_pct": -1.53
      },
      {
        "name": "快手概念股",
        "change_pct": -2.39
      },
      {
        "name": "IGBT",
        "change_pct": -1.25
      },
      {
        "name": "虚拟数字人",
        "change_pct": -2.31
      },
      {
        "name": "AIGC概念",
        "change_pct": -2.23
      },
      {
        "name": "字节跳动概念股",
        "change_pct": -2.13
      },
      {
        "name": "氮化镓",
        "change_pct": -1.72
      },
      {
        "name": "AI营销",
        "change_pct": -2.81
      },
      {
        "name": "华为产业链",
        "change_pct": -1.88
      },
      {
        "name": "回购",
        "change_pct": -1.74
      },
      {
        "name": "AI大模型/智能体",
        "change_pct": -1.84
      },
      {
        "name": "多模态",
        "change_pct": -1.83
      },
      {
        "name": "AI视频",
        "change_pct": -2.04
      },
      {
        "name": "液冷服务器",
        "change_pct": -1.45
      },
      {
        "name": "小红书概念股",
        "change_pct": -2.4
      },
      {
        "name": "区块链",
        "change_pct": -1.65
      }
    ]
  },
  {
    "code": "000521",
    "name": "长虹美菱",
    "hot_rank": 3,
    "hot_rank_chg": 31,
    "stock_cnt": 5786,
    "price": "6.46",
    "change": "6.42",
    "market_id": "33",
    "circulate_market_value": "5654366100.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "医疗器械",
        "change_pct": -1.82
      },
      {
        "name": "一带一路",
        "change_pct": -1.43
      },
      {
        "name": "强势人气股",
        "change_pct": -1.54
      },
      {
        "name": "人工智能",
        "change_pct": -1.89
      },
      {
        "name": "冷链",
        "change_pct": -1.23
      },
      {
        "name": "小家电",
        "change_pct": -1.87
      },
      {
        "name": "白色家电",
        "change_pct": -0.55
      },
      {
        "name": "家电",
        "change_pct": -1.61
      },
      {
        "name": "智能制造",
        "change_pct": -1.24
      },
      {
        "name": "工业互联网",
        "change_pct": -1.38
      },
      {
        "name": "独角兽",
        "change_pct": 0.85
      },
      {
        "name": "热泵",
        "change_pct": -1.26
      },
      {
        "name": "垃圾分类",
        "change_pct": -1.48
      },
      {
        "name": "新冠病毒防治",
        "change_pct": -1.81
      },
      {
        "name": "C2M",
        "change_pct": -1.84
      },
      {
        "name": "生物安全",
        "change_pct": -1.06
      },
      {
        "name": "出海龙头",
        "change_pct": -0.91
      }
    ]
  },
  {
    "code": "600839",
    "name": "四川长虹",
    "hot_rank": 5,
    "hot_rank_chg": -1,
    "stock_cnt": 5786,
    "price": "8.84",
    "change": "-5.76",
    "market_id": "17",
    "circulate_market_value": "40796234000.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "超高清视频",
        "change_pct": -2.11
      },
      {
        "name": "国产软件",
        "change_pct": -1.57
      },
      {
        "name": "锂电池",
        "change_pct": -1.69
      },
      {
        "name": "强势人气股",
        "change_pct": -1.54
      },
      {
        "name": "人工智能",
        "change_pct": -1.89
      },
      {
        "name": "云计算数据中心",
        "change_pct": -1.73
      },
      {
        "name": "养老产业",
        "change_pct": -2.26
      },
      {
        "name": "大飞机",
        "change_pct": -2.14
      },
      {
        "name": "军民融合",
        "change_pct": -1.95
      },
      {
        "name": "物联网",
        "change_pct": -1.61
      },
      {
        "name": "大数据",
        "change_pct": -1.65
      },
      {
        "name": "智慧城市",
        "change_pct": -1.8
      },
      {
        "name": "军工",
        "change_pct": -2.0
      },
      {
        "name": "新能源汽车",
        "change_pct": -1.3
      },
      {
        "name": "机器人",
        "change_pct": -1.19
      },
      {
        "name": "黑色家电",
        "change_pct": -2.74
      },
      {
        "name": "家电",
        "change_pct": -1.61
      },
      {
        "name": "储能",
        "change_pct": -1.43
      },
      {
        "name": "智能制造",
        "change_pct": -1.24
      },
      {
        "name": "工业互联网",
        "change_pct": -1.38
      },
      {
        "name": "数字经济",
        "change_pct": -1.55
      },
      {
        "name": "百度概念股",
        "change_pct": -1.65
      },
      {
        "name": "NFT",
        "change_pct": -2.07
      },
      {
        "name": "跨境支付",
        "change_pct": -1.34
      },
      {
        "name": "华为海思",
        "change_pct": -2.51
      },
      {
        "name": "云游戏",
        "change_pct": -2.2
      },
      {
        "name": "网红/MCN",
        "change_pct": -2.5
      },
      {
        "name": "华为产业链",
        "change_pct": -1.88
      },
      {
        "name": "毫米波雷达",
        "change_pct": -2.55
      },
      {
        "name": "服务器",
        "change_pct": -2.49
      },
      {
        "name": "AI大模型/智能体",
        "change_pct": -1.84
      },
      {
        "name": "星闪概念",
        "change_pct": -2.06
      },
      {
        "name": "低空经济",
        "change_pct": -1.98
      }
    ]
  },
  {
    "code": "000721",
    "name": "西安饮食",
    "hot_rank": 9,
    "hot_rank_chg": 39,
    "stock_cnt": 5786,
    "price": "7.55",
    "change": "10.06",
    "market_id": "33",
    "circulate_market_value": "3868320300.00",
    "change_type": "1",
    "change_section": "6",
    "change_days": "4",
    "change_reason": "餐饮",
    "xgb_concepts": [
      {
        "name": "强势人气股",
        "change_pct": -1.54
      },
      {
        "name": "旅游",
        "change_pct": -0.03
      },
      {
        "name": "教育",
        "change_pct": -2.23
      },
      {
        "name": "独角兽",
        "change_pct": 0.85
      },
      {
        "name": "预制菜",
        "change_pct": -2.18
      },
      {
        "name": "字节跳动概念股",
        "change_pct": -2.13
      },
      {
        "name": "国企改革",
        "change_pct": -1.45
      },
      {
        "name": "职业教育",
        "change_pct": -1.72
      },
      {
        "name": "餐饮",
        "change_pct": 0.09
      },
      {
        "name": "地摊经济",
        "change_pct": -2.77
      },
      {
        "name": "陕西国企改革",
        "change_pct": -0.7
      }
    ]
  },
  {
    "code": "002197",
    "name": "证通电子",
    "hot_rank": 12,
    "hot_rank_chg": 0,
    "stock_cnt": 5786,
    "price": "11.75",
    "change": "3.43",
    "market_id": "33",
    "circulate_market_value": "6274500100.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "国产软件",
        "change_pct": -1.57
      },
      {
        "name": "深圳本地股",
        "change_pct": -2.11
      },
      {
        "name": "ST摘帽",
        "change_pct": -2.1
      },
      {
        "name": "金融科技",
        "change_pct": -1.69
      },
      {
        "name": "强势人气股",
        "change_pct": -1.54
      },
      {
        "name": "网络安全",
        "change_pct": -1.06
      },
      {
        "name": "充电桩",
        "change_pct": -1.32
      },
      {
        "name": "云计算数据中心",
        "change_pct": -1.73
      },
      {
        "name": "移动支付",
        "change_pct": -1.53
      },
      {
        "name": "教育",
        "change_pct": -2.23
      },
      {
        "name": "智慧城市",
        "change_pct": -1.8
      },
      {
        "name": "粤港澳大湾区",
        "change_pct": -2.05
      },
      {
        "name": "LED",
        "change_pct": -1.81
      },
      {
        "name": "新能源汽车",
        "change_pct": -1.3
      },
      {
        "name": "机器人",
        "change_pct": -1.19
      },
      {
        "name": "数字经济",
        "change_pct": -1.55
      },
      {
        "name": "国产芯片",
        "change_pct": -1.79
      },
      {
        "name": "阿里巴巴概念股",
        "change_pct": -2.0
      },
      {
        "name": "腾讯概念股",
        "change_pct": -1.86
      },
      {
        "name": "信创",
        "change_pct": -1.4
      },
      {
        "name": "NFT",
        "change_pct": -2.07
      },
      {
        "name": "东数西算/算力",
        "change_pct": -1.93
      },
      {
        "name": "数字乡村",
        "change_pct": -1.77
      },
      {
        "name": "教育信息化",
        "change_pct": -2.15
      },
      {
        "name": "数字人民币",
        "change_pct": -1.52
      },
      {
        "name": "智慧政务",
        "change_pct": -1.68
      },
      {
        "name": "医疗信息化",
        "change_pct": -1.88
      },
      {
        "name": "华为鸿蒙",
        "change_pct": -1.83
      },
      {
        "name": "华为云·鲲鹏",
        "change_pct": -2.02
      },
      {
        "name": "智慧灯杆",
        "change_pct": -1.14
      },
      {
        "name": "华为产业链",
        "change_pct": -1.88
      },
      {
        "name": "算力租赁",
        "change_pct": -2.19
      }
    ]
  },
  {
    "code": "000525",
    "name": "红太阳",
    "hot_rank": 13,
    "hot_rank_chg": 16,
    "stock_cnt": 5786,
    "price": "5.66",
    "change": "-0.18",
    "market_id": "33",
    "circulate_market_value": "6292561600.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "强势人气股",
        "change_pct": -1.54
      },
      {
        "name": "草铵膦",
        "change_pct": -1.33
      },
      {
        "name": "农药",
        "change_pct": -1.66
      },
      {
        "name": "长寿药NMN",
        "change_pct": -2.55
      },
      {
        "name": "大农业",
        "change_pct": -1.94
      },
      {
        "name": "虫害防治",
        "change_pct": -1.66
      }
    ]
  },
  {
    "code": "002456",
    "name": "欧菲光",
    "hot_rank": 14,
    "hot_rank_chg": 35,
    "stock_cnt": 5786,
    "price": "6.36",
    "change": "10.04",
    "market_id": "33",
    "circulate_market_value": "21096150000.00",
    "change_type": "1",
    "change_section": "2",
    "change_days": "2",
    "change_reason": "机器视觉",
    "xgb_concepts": [
      {
        "name": "定增破发",
        "change_pct": -1.61
      },
      {
        "name": "折叠屏",
        "change_pct": -1.71
      },
      {
        "name": "手机产业链",
        "change_pct": -2.04
      },
      {
        "name": "超高清视频",
        "change_pct": -2.11
      },
      {
        "name": "深圳本地股",
        "change_pct": -2.11
      },
      {
        "name": "无人驾驶",
        "change_pct": -1.66
      },
      {
        "name": "VR&AR",
        "change_pct": -2.12
      },
      {
        "name": "光通信",
        "change_pct": -2.35
      },
      {
        "name": "3D感应",
        "change_pct": -1.24
      },
      {
        "name": "人脸识别",
        "change_pct": -1.75
      },
      {
        "name": "3D玻璃",
        "change_pct": -1.93
      },
      {
        "name": "指纹识别",
        "change_pct": -1.11
      },
      {
        "name": "汽车零部件",
        "change_pct": -0.92
      },
      {
        "name": "虹膜识别",
        "change_pct": -1.49
      },
      {
        "name": "机器人",
        "change_pct": -1.19
      },
      {
        "name": "机器视觉",
        "change_pct": -1.35
      },
      {
        "name": "无人机",
        "change_pct": -2.32
      },
      {
        "name": "智能制造",
        "change_pct": -1.24
      },
      {
        "name": "小米概念股",
        "change_pct": -1.94
      },
      {
        "name": "激光雷达",
        "change_pct": -1.5
      },
      {
        "name": "元宇宙",
        "change_pct": -2.41
      },
      {
        "name": "电子后视镜",
        "change_pct": -1.62
      },
      {
        "name": "传感器",
        "change_pct": -1.59
      },
      {
        "name": "华为产业链",
        "change_pct": -1.88
      },
      {
        "name": "毫米波雷达",
        "change_pct": -2.55
      },
      {
        "name": "智能眼镜/MR头显",
        "change_pct": -2.25
      },
      {
        "name": "人形机器人",
        "change_pct": -0.8
      },
      {
        "name": "星闪概念",
        "change_pct": -2.06
      },
      {
        "name": "智能座舱",
        "change_pct": -1.74
      },
      {
        "name": "玻璃基板封装",
        "change_pct": -2.06
      }
    ]
  },
  {
    "code": "603030",
    "name": "全筑股份",
    "hot_rank": 15,
    "hot_rank_chg": 30,
    "stock_cnt": 5786,
    "price": "2.58",
    "change": "0.39",
    "market_id": "17",
    "circulate_market_value": "3397688500.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "跨境电商",
        "change_pct": -2.22
      },
      {
        "name": "长三角一体化",
        "change_pct": -1.24
      },
      {
        "name": "强势人气股",
        "change_pct": -1.54
      },
      {
        "name": "装修装饰",
        "change_pct": -2.42
      },
      {
        "name": "装配式建筑",
        "change_pct": -2.26
      },
      {
        "name": "建筑节能",
        "change_pct": -2.32
      },
      {
        "name": "新型城镇化",
        "change_pct": -1.95
      },
      {
        "name": "低价股",
        "change_pct": -2.08
      },
      {
        "name": "光刻机（胶）",
        "change_pct": -0.32
      },
      {
        "name": "旧改",
        "change_pct": -2.5
      }
    ]
  },
  {
    "code": "000536",
    "name": "华映科技",
    "hot_rank": 16,
    "hot_rank_chg": -8,
    "stock_cnt": 5786,
    "price": "4.16",
    "change": "-7.35",
    "market_id": "33",
    "circulate_market_value": "11494963300.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "手机产业链",
        "change_pct": -2.04
      },
      {
        "name": "强势人气股",
        "change_pct": -1.54
      },
      {
        "name": "福建自贸/海西概念",
        "change_pct": -0.33
      },
      {
        "name": "OLED",
        "change_pct": -1.85
      },
      {
        "name": "3D玻璃",
        "change_pct": -1.93
      },
      {
        "name": "液晶面板/LCD",
        "change_pct": -1.97
      },
      {
        "name": "国企改革",
        "change_pct": -1.45
      },
      {
        "name": "华为产业链",
        "change_pct": -1.88
      },
      {
        "name": "自贸区",
        "change_pct": -1.16
      }
    ]
  },
  {
    "code": "600280",
    "name": "中央商场",
    "hot_rank": 17,
    "hot_rank_chg": 33,
    "stock_cnt": 5786,
    "price": "3.39",
    "change": "-3.14",
    "market_id": "17",
    "circulate_market_value": "3825054900.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "新零售",
        "change_pct": -3.18
      },
      {
        "name": "强势人气股",
        "change_pct": -1.54
      }
    ]
  },
  {
    "code": "000530",
    "name": "冰山冷热",
    "hot_rank": 20,
    "hot_rank_chg": 8,
    "stock_cnt": 5786,
    "price": "10.99",
    "change": "-5.34",
    "market_id": "33",
    "circulate_market_value": "6595282800.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "体育产业",
        "change_pct": -2.24
      },
      {
        "name": "边缘计算",
        "change_pct": -2.26
      },
      {
        "name": "股权转让",
        "change_pct": -1.93
      },
      {
        "name": "核电",
        "change_pct": -1.29
      },
      {
        "name": "海工装备",
        "change_pct": -0.82
      },
      {
        "name": "强势人气股",
        "change_pct": -1.54
      },
      {
        "name": "云计算数据中心",
        "change_pct": -1.73
      },
      {
        "name": "冷链",
        "change_pct": -1.23
      },
      {
        "name": "地热",
        "change_pct": -1.32
      },
      {
        "name": "储能",
        "change_pct": -1.43
      },
      {
        "name": "碳中和",
        "change_pct": -1.24
      },
      {
        "name": "独角兽",
        "change_pct": 0.85
      },
      {
        "name": "冰雪产业",
        "change_pct": -1.61
      },
      {
        "name": "汽车热管理",
        "change_pct": -0.9
      },
      {
        "name": "热泵",
        "change_pct": -1.26
      },
      {
        "name": "液冷服务器",
        "change_pct": -1.45
      },
      {
        "name": "蜜雪冰城概念股",
        "change_pct": -2.65
      },
      {
        "name": "海洋经济",
        "change_pct": -1.46
      }
    ]
  },
  {
    "code": "600467",
    "name": "好当家",
    "hot_rank": 21,
    "hot_rank_chg": 40,
    "stock_cnt": 5786,
    "price": "3.42",
    "change": "4.27",
    "market_id": "17",
    "circulate_market_value": "4996600500.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "中药",
        "change_pct": -1.99
      },
      {
        "name": "强势人气股",
        "change_pct": -1.54
      },
      {
        "name": "冷链",
        "change_pct": -1.23
      },
      {
        "name": "医药",
        "change_pct": -2.02
      },
      {
        "name": "食品",
        "change_pct": -2.44
      },
      {
        "name": "食品安全",
        "change_pct": -1.5
      },
      {
        "name": "预制菜",
        "change_pct": -2.18
      },
      {
        "name": "水产养殖",
        "change_pct": -3.3
      },
      {
        "name": "海洋经济",
        "change_pct": -1.46
      }
    ]
  },
  {
    "code": "002148",
    "name": "北纬科技",
    "hot_rank": 26,
    "hot_rank_chg": 31,
    "stock_cnt": 5786,
    "price": "8.63",
    "change": "0.58",
    "market_id": "33",
    "circulate_market_value": "3892359700.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "车联网/车路云",
        "change_pct": -1.5
      },
      {
        "name": "手游",
        "change_pct": -2.19
      },
      {
        "name": "强势人气股",
        "change_pct": -1.54
      },
      {
        "name": "游戏",
        "change_pct": -2.34
      },
      {
        "name": "物联网",
        "change_pct": -1.61
      },
      {
        "name": "机器人",
        "change_pct": -1.19
      },
      {
        "name": "无人机",
        "change_pct": -2.32
      },
      {
        "name": "国产芯片",
        "change_pct": -1.79
      },
      {
        "name": "5G消息/RCS",
        "change_pct": -2.39
      },
      {
        "name": "低空经济",
        "change_pct": -1.98
      },
      {
        "name": "无人物流车",
        "change_pct": -1.31
      }
    ]
  },
  {
    "code": "002685",
    "name": "华东重机",
    "hot_rank": 29,
    "hot_rank_chg": -8,
    "stock_cnt": 5786,
    "price": "8.47",
    "change": "0.24",
    "market_id": "33",
    "circulate_market_value": "8534281500.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "一带一路",
        "change_pct": -1.43
      },
      {
        "name": "强势人气股",
        "change_pct": -1.54
      },
      {
        "name": "工业自动化",
        "change_pct": -1.13
      },
      {
        "name": "机械",
        "change_pct": -0.94
      },
      {
        "name": "智能制造",
        "change_pct": -1.24
      },
      {
        "name": "国产芯片",
        "change_pct": -1.79
      },
      {
        "name": "信创",
        "change_pct": -1.4
      },
      {
        "name": "传感器",
        "change_pct": -1.59
      },
      {
        "name": "AI算力芯片",
        "change_pct": -2.03
      }
    ]
  },
  {
    "code": "002331",
    "name": "皖通科技",
    "hot_rank": 31,
    "hot_rank_chg": 297,
    "stock_cnt": 5786,
    "price": "8.34",
    "change": "7.89",
    "market_id": "33",
    "circulate_market_value": "3365845500.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "车联网/车路云",
        "change_pct": -1.5
      },
      {
        "name": "国产软件",
        "change_pct": -1.57
      },
      {
        "name": "智慧城市",
        "change_pct": -1.8
      },
      {
        "name": "智慧物流",
        "change_pct": -1.33
      },
      {
        "name": "智慧安防",
        "change_pct": -1.77
      },
      {
        "name": "智能制造",
        "change_pct": -1.24
      },
      {
        "name": "数字经济",
        "change_pct": -1.55
      },
      {
        "name": "数据要素",
        "change_pct": -1.62
      },
      {
        "name": "ETC",
        "change_pct": -1.54
      },
      {
        "name": "华为鸿蒙",
        "change_pct": -1.83
      },
      {
        "name": "华为产业链",
        "change_pct": -1.88
      },
      {
        "name": "军工信息化",
        "change_pct": -2.23
      },
      {
        "name": "区块链",
        "change_pct": -1.65
      }
    ]
  },
  {
    "code": "002065",
    "name": "东华软件",
    "hot_rank": 36,
    "hot_rank_chg": -5,
    "stock_cnt": 5786,
    "price": "6.69",
    "change": "-6.95",
    "market_id": "33",
    "circulate_market_value": "19706996000.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "车联网/车路云",
        "change_pct": -1.5
      },
      {
        "name": "数字孪生",
        "change_pct": -1.83
      },
      {
        "name": "国产软件",
        "change_pct": -1.57
      },
      {
        "name": "健康中国",
        "change_pct": -1.25
      },
      {
        "name": "无人驾驶",
        "change_pct": -1.66
      },
      {
        "name": "金融科技",
        "change_pct": -1.69
      },
      {
        "name": "人工智能",
        "change_pct": -1.89
      },
      {
        "name": "互联网医疗",
        "change_pct": -1.58
      },
      {
        "name": "VR&AR",
        "change_pct": -2.12
      },
      {
        "name": "网络安全",
        "change_pct": -1.06
      },
      {
        "name": "云计算数据中心",
        "change_pct": -1.73
      },
      {
        "name": "养老产业",
        "change_pct": -2.26
      },
      {
        "name": "水利",
        "change_pct": -1.62
      },
      {
        "name": "物联网",
        "change_pct": -1.61
      },
      {
        "name": "大数据",
        "change_pct": -1.65
      },
      {
        "name": "教育",
        "change_pct": -2.23
      },
      {
        "name": "智慧城市",
        "change_pct": -1.8
      },
      {
        "name": "雄安新区",
        "change_pct": -1.97
      },
      {
        "name": "智能制造",
        "change_pct": -1.24
      },
      {
        "name": "乡村振兴",
        "change_pct": -1.59
      },
      {
        "name": "工业互联网",
        "change_pct": -1.38
      },
      {
        "name": "数字经济",
        "change_pct": -1.55
      },
      {
        "name": "腾讯概念股",
        "change_pct": -1.86
      },
      {
        "name": "虚拟电厂",
        "change_pct": -1.11
      },
      {
        "name": "信创",
        "change_pct": -1.4
      },
      {
        "name": "华为昇腾",
        "change_pct": -2.35
      },
      {
        "name": "元宇宙",
        "change_pct": -2.41
      },
      {
        "name": "东数西算/算力",
        "change_pct": -1.93
      },
      {
        "name": "跨境支付",
        "change_pct": -1.34
      },
      {
        "name": "DRGs概念",
        "change_pct": -1.82
      },
      {
        "name": "数据要素",
        "change_pct": -1.62
      },
      {
        "name": "数字乡村",
        "change_pct": -1.77
      },
      {
        "name": "教育信息化",
        "change_pct": -2.15
      },
      {
        "name": "在线教育",
        "change_pct": -3.42
      },
      {
        "name": "智慧政务",
        "change_pct": -1.68
      },
      {
        "name": "医疗信息化",
        "change_pct": -1.88
      },
      {
        "name": "华为鸿蒙",
        "change_pct": -1.83
      },
      {
        "name": "华为云·鲲鹏",
        "change_pct": -2.02
      },
      {
        "name": "卫星互联网",
        "change_pct": -1.63
      },
      {
        "name": "华为产业链",
        "change_pct": -1.88
      },
      {
        "name": "超节点",
        "change_pct": -1.92
      },
      {
        "name": "算力租赁",
        "change_pct": -2.19
      },
      {
        "name": "服务器",
        "change_pct": -2.49
      },
      {
        "name": "AI大模型/智能体",
        "change_pct": -1.84
      },
      {
        "name": "智谱AI",
        "change_pct": -2.37
      },
      {
        "name": "DeepSeek概念股",
        "change_pct": -1.91
      },
      {
        "name": "AI医疗",
        "change_pct": -1.75
      },
      {
        "name": "区块链",
        "change_pct": -1.65
      }
    ]
  },
  {
    "code": "600198",
    "name": "大唐电信",
    "hot_rank": 42,
    "hot_rank_chg": 26,
    "stock_cnt": 5786,
    "price": "8.26",
    "change": "9.99",
    "market_id": "17",
    "circulate_market_value": "10754105400.00",
    "change_type": "1",
    "change_section": "6",
    "change_days": "4",
    "change_reason": "量子科技",
    "xgb_concepts": [
      {
        "name": "车联网/车路云",
        "change_pct": -1.5
      },
      {
        "name": "半导体",
        "change_pct": -1.42
      },
      {
        "name": "央企改革",
        "change_pct": -1.32
      },
      {
        "name": "5G",
        "change_pct": -2.09
      },
      {
        "name": "强势人气股",
        "change_pct": -1.54
      },
      {
        "name": "网络安全",
        "change_pct": -1.06
      },
      {
        "name": "移动支付",
        "change_pct": -1.53
      },
      {
        "name": "人脸识别",
        "change_pct": -1.75
      },
      {
        "name": "物联网",
        "change_pct": -1.61
      },
      {
        "name": "指纹识别",
        "change_pct": -1.11
      },
      {
        "name": "智慧城市",
        "change_pct": -1.8
      },
      {
        "name": "国产芯片",
        "change_pct": -1.79
      },
      {
        "name": "汽车芯片",
        "change_pct": -2.54
      },
      {
        "name": "国企改革",
        "change_pct": -1.45
      },
      {
        "name": "卫星互联网",
        "change_pct": -1.63
      },
      {
        "name": "IPv6",
        "change_pct": -0.5
      },
      {
        "name": "后量子密码",
        "change_pct": 0.14
      }
    ]
  },
  {
    "code": "002786",
    "name": "银宝山新",
    "hot_rank": 43,
    "hot_rank_chg": 489,
    "stock_cnt": 5786,
    "price": "7.04",
    "change": "10.00",
    "market_id": "33",
    "circulate_market_value": "3462703200.00",
    "change_type": "1",
    "change_section": "2",
    "change_days": "2",
    "change_reason": "半导体装备",
    "xgb_concepts": [
      {
        "name": "债转股 · AMC",
        "change_pct": -2.67
      },
      {
        "name": "半导体",
        "change_pct": -1.42
      },
      {
        "name": "央企改革",
        "change_pct": -1.32
      },
      {
        "name": "股权转让",
        "change_pct": -1.93
      },
      {
        "name": "5G",
        "change_pct": -2.09
      },
      {
        "name": "VR&AR",
        "change_pct": -2.12
      },
      {
        "name": "大飞机",
        "change_pct": -2.14
      },
      {
        "name": "新能源汽车",
        "change_pct": -1.3
      },
      {
        "name": "机器人",
        "change_pct": -1.19
      },
      {
        "name": "智能制造",
        "change_pct": -1.24
      },
      {
        "name": "3D打印",
        "change_pct": -1.58
      },
      {
        "name": "新能源车零部件",
        "change_pct": -0.84
      },
      {
        "name": "国企改革",
        "change_pct": -1.45
      },
      {
        "name": "新冠病毒防治",
        "change_pct": -1.81
      },
      {
        "name": "华为产业链",
        "change_pct": -1.88
      },
      {
        "name": "智能座舱",
        "change_pct": -1.74
      }
    ]
  },
  {
    "code": "000888",
    "name": "峨眉山A",
    "hot_rank": 44,
    "hot_rank_chg": 233,
    "stock_cnt": 5786,
    "price": "11.92",
    "change": "9.96",
    "market_id": "33",
    "circulate_market_value": "6280804200.00",
    "change_type": "1",
    "change_section": 1,
    "change_days": 1,
    "change_reason": "文旅产业",
    "xgb_concepts": [
      {
        "name": "旅游",
        "change_pct": -0.03
      },
      {
        "name": "大数据",
        "change_pct": -1.65
      },
      {
        "name": "冰雪产业",
        "change_pct": -1.61
      },
      {
        "name": "全息概念",
        "change_pct": -1.83
      },
      {
        "name": "NFT",
        "change_pct": -2.07
      },
      {
        "name": "智慧政务",
        "change_pct": -1.68
      },
      {
        "name": "大消费",
        "change_pct": -1.31
      },
      {
        "name": "低空经济",
        "change_pct": -1.98
      }
    ]
  },
  {
    "code": "000547",
    "name": "航天发展",
    "hot_rank": 45,
    "hot_rank_chg": 36,
    "stock_cnt": 5786,
    "price": "11.21",
    "change": "-1.06",
    "market_id": "33",
    "circulate_market_value": "17814047000.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "央企改革",
        "change_pct": -1.32
      },
      {
        "name": "5G",
        "change_pct": -2.09
      },
      {
        "name": "VR&AR",
        "change_pct": -2.12
      },
      {
        "name": "网络安全",
        "change_pct": -1.06
      },
      {
        "name": "军工集团",
        "change_pct": -2.03
      },
      {
        "name": "福建自贸/海西概念",
        "change_pct": -0.33
      },
      {
        "name": "大数据",
        "change_pct": -1.65
      },
      {
        "name": "军工",
        "change_pct": -2.0
      },
      {
        "name": "无人机",
        "change_pct": -2.32
      },
      {
        "name": "信创",
        "change_pct": -1.4
      },
      {
        "name": "航天",
        "change_pct": -2.14
      },
      {
        "name": "国企改革",
        "change_pct": -1.45
      },
      {
        "name": "智慧政务",
        "change_pct": -1.68
      },
      {
        "name": "卫星互联网",
        "change_pct": -1.63
      },
      {
        "name": "华为产业链",
        "change_pct": -1.88
      },
      {
        "name": "自贸区",
        "change_pct": -1.16
      },
      {
        "name": "低空经济",
        "change_pct": -1.98
      },
      {
        "name": "军工信息化",
        "change_pct": -2.23
      }
    ]
  },
  {
    "code": "002194",
    "name": "武汉凡谷",
    "hot_rank": 49,
    "hot_rank_chg": 800,
    "stock_cnt": 5786,
    "price": "9.14",
    "change": "2.35",
    "market_id": "33",
    "circulate_market_value": "4703875000.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "手机产业链",
        "change_pct": -2.04
      },
      {
        "name": "5G",
        "change_pct": -2.09
      },
      {
        "name": "光通信",
        "change_pct": -2.35
      },
      {
        "name": "教育",
        "change_pct": -2.23
      },
      {
        "name": "毫米波通信",
        "change_pct": -1.47
      },
      {
        "name": "6G",
        "change_pct": -1.98
      },
      {
        "name": "卫星互联网",
        "change_pct": -1.63
      },
      {
        "name": "华为产业链",
        "change_pct": -1.88
      },
      {
        "name": "毫米波雷达",
        "change_pct": -2.55
      },
      {
        "name": "5.5G概念",
        "change_pct": -1.84
      }
    ]
  },
  {
    "code": "603316",
    "name": "诚邦股份",
    "hot_rank": 53,
    "hot_rank_chg": 396,
    "stock_cnt": 5786,
    "price": "11.33",
    "change": "10.00",
    "market_id": "17",
    "circulate_market_value": "2994111100.00",
    "change_type": "1",
    "change_section": "2",
    "change_days": "2",
    "change_reason": "半导体存储",
    "xgb_concepts": [
      {
        "name": "半导体",
        "change_pct": -1.42
      },
      {
        "name": "云计算数据中心",
        "change_pct": -1.73
      },
      {
        "name": "水利",
        "change_pct": -1.62
      },
      {
        "name": "园林",
        "change_pct": -1.85
      },
      {
        "name": "地下管廊",
        "change_pct": -1.43
      },
      {
        "name": "PPP",
        "change_pct": -0.9
      },
      {
        "name": "新型城镇化",
        "change_pct": -1.95
      },
      {
        "name": "内存",
        "change_pct": -1.73
      },
      {
        "name": "闪存",
        "change_pct": -1.4
      }
    ]
  },
  {
    "code": "600255",
    "name": "鑫科材料",
    "hot_rank": 54,
    "hot_rank_chg": 188,
    "stock_cnt": 5786,
    "price": "3.12",
    "change": "9.86",
    "market_id": "17",
    "circulate_market_value": "5635178500.00",
    "change_type": "1",
    "change_section": "2",
    "change_days": "2",
    "change_reason": "高速铜连接",
    "xgb_concepts": [
      {
        "name": "有色 · 铜",
        "change_pct": -1.9
      },
      {
        "name": "有色金属",
        "change_pct": -1.98
      },
      {
        "name": "低价股",
        "change_pct": -2.08
      },
      {
        "name": "国企改革",
        "change_pct": -1.45
      },
      {
        "name": "铜缆高速连接器",
        "change_pct": -2.09
      }
    ]
  },
  {
    "code": "600664",
    "name": "哈药股份",
    "hot_rank": 55,
    "hot_rank_chg": 15,
    "stock_cnt": 5786,
    "price": "4.82",
    "change": "-6.23",
    "market_id": "17",
    "circulate_market_value": "12139217600.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "跨境电商",
        "change_pct": -2.22
      },
      {
        "name": "工业大麻",
        "change_pct": -2.48
      },
      {
        "name": "中药",
        "change_pct": -1.99
      },
      {
        "name": "保健品",
        "change_pct": -1.83
      },
      {
        "name": "民营医院",
        "change_pct": -2.2
      },
      {
        "name": "医药",
        "change_pct": -2.02
      },
      {
        "name": "化学原料药",
        "change_pct": -2.06
      },
      {
        "name": "流感",
        "change_pct": -2.02
      },
      {
        "name": "振兴东北",
        "change_pct": -1.89
      },
      {
        "name": "食品",
        "change_pct": -2.44
      },
      {
        "name": "肝炎概念",
        "change_pct": -2.0
      }
    ]
  },
  {
    "code": "000417",
    "name": "合百集团",
    "hot_rank": 58,
    "hot_rank_chg": 131,
    "stock_cnt": 5786,
    "price": "6.33",
    "change": "-1.25",
    "market_id": "33",
    "circulate_market_value": "4931243800.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "跨境电商",
        "change_pct": -2.22
      },
      {
        "name": "新零售",
        "change_pct": -3.18
      },
      {
        "name": "人工智能",
        "change_pct": -1.89
      },
      {
        "name": "安徽国企改革",
        "change_pct": -1.41
      },
      {
        "name": "充电桩",
        "change_pct": -1.32
      },
      {
        "name": "直播/短视频",
        "change_pct": -2.51
      },
      {
        "name": "冷链",
        "change_pct": -1.23
      },
      {
        "name": "新能源汽车",
        "change_pct": -1.3
      },
      {
        "name": "破净股",
        "change_pct": -1.6
      },
      {
        "name": "国企改革",
        "change_pct": -1.45
      },
      {
        "name": "地摊经济",
        "change_pct": -2.77
      },
      {
        "name": "首发经济",
        "change_pct": -3.15
      }
    ]
  },
  {
    "code": "002195",
    "name": "岩山科技",
    "hot_rank": 60,
    "hot_rank_chg": -36,
    "stock_cnt": 5786,
    "price": "5.95",
    "change": "3.30",
    "market_id": "33",
    "circulate_market_value": "33414209000.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "国产软件",
        "change_pct": -1.57
      },
      {
        "name": "无人驾驶",
        "change_pct": -1.66
      },
      {
        "name": "人工智能",
        "change_pct": -1.89
      },
      {
        "name": "网络安全",
        "change_pct": -1.06
      },
      {
        "name": "大数据",
        "change_pct": -1.65
      },
      {
        "name": "脑科学/脑机接口",
        "change_pct": -2.12
      },
      {
        "name": "百度概念股",
        "change_pct": -1.65
      },
      {
        "name": "阿里巴巴概念股",
        "change_pct": -2.0
      },
      {
        "name": "腾讯概念股",
        "change_pct": -1.86
      },
      {
        "name": "字节跳动概念股",
        "change_pct": -2.13
      },
      {
        "name": "华为鸿蒙",
        "change_pct": -1.83
      },
      {
        "name": "自动刹车",
        "change_pct": -0.99
      },
      {
        "name": "AI PC",
        "change_pct": -2.46
      },
      {
        "name": "华为产业链",
        "change_pct": -1.88
      },
      {
        "name": "AI大模型/智能体",
        "change_pct": -1.84
      },
      {
        "name": "短剧/互动影游",
        "change_pct": -2.05
      },
      {
        "name": "AI医疗",
        "change_pct": -1.75
      },
      {
        "name": "区块链",
        "change_pct": -1.65
      }
    ]
  },
  {
    "code": "300324",
    "name": "旋极信息",
    "hot_rank": 62,
    "hot_rank_chg": -44,
    "stock_cnt": 5786,
    "price": "6.42",
    "change": "-5.17",
    "market_id": "33",
    "circulate_market_value": "10978093100.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "泛在电力物联网",
        "change_pct": -1.01
      },
      {
        "name": "数字孪生",
        "change_pct": -1.83
      },
      {
        "name": "半导体",
        "change_pct": -1.42
      },
      {
        "name": "国产软件",
        "change_pct": -1.57
      },
      {
        "name": "人工智能",
        "change_pct": -1.89
      },
      {
        "name": "网络安全",
        "change_pct": -1.06
      },
      {
        "name": "云计算数据中心",
        "change_pct": -1.73
      },
      {
        "name": "大飞机",
        "change_pct": -2.14
      },
      {
        "name": "北斗导航",
        "change_pct": -2.54
      },
      {
        "name": "军民融合",
        "change_pct": -1.95
      },
      {
        "name": "京津冀",
        "change_pct": -1.94
      },
      {
        "name": "物联网",
        "change_pct": -1.61
      },
      {
        "name": "大数据",
        "change_pct": -1.65
      },
      {
        "name": "智慧城市",
        "change_pct": -1.8
      },
      {
        "name": "电子发票",
        "change_pct": -2.33
      },
      {
        "name": "军工",
        "change_pct": -2.0
      },
      {
        "name": "无人机",
        "change_pct": -2.32
      },
      {
        "name": "智能制造",
        "change_pct": -1.24
      },
      {
        "name": "工业互联网",
        "change_pct": -1.38
      },
      {
        "name": "独角兽",
        "change_pct": 0.85
      },
      {
        "name": "数字经济",
        "change_pct": -1.55
      },
      {
        "name": "国产芯片",
        "change_pct": -1.79
      },
      {
        "name": "腾讯概念股",
        "change_pct": -1.86
      },
      {
        "name": "信创",
        "change_pct": -1.4
      },
      {
        "name": "BIPV概念",
        "change_pct": -2.01
      },
      {
        "name": "航天",
        "change_pct": -2.14
      },
      {
        "name": "数字人民币",
        "change_pct": -1.52
      },
      {
        "name": "智慧政务",
        "change_pct": -1.68
      },
      {
        "name": "医疗信息化",
        "change_pct": -1.88
      },
      {
        "name": "云游戏",
        "change_pct": -2.2
      },
      {
        "name": "华为产业链",
        "change_pct": -1.88
      },
      {
        "name": "物理AI",
        "change_pct": -2.05
      },
      {
        "name": "时空大数据",
        "change_pct": -2.65
      },
      {
        "name": "AI算力芯片",
        "change_pct": -2.03
      },
      {
        "name": "军工信息化",
        "change_pct": -2.23
      },
      {
        "name": "财税改革",
        "change_pct": -1.02
      },
      {
        "name": "区块链",
        "change_pct": -1.65
      }
    ]
  },
  {
    "code": "600127",
    "name": "金健米业",
    "hot_rank": 65,
    "hot_rank_chg": 4,
    "stock_cnt": 5786,
    "price": "8.52",
    "change": "-6.48",
    "market_id": "17",
    "circulate_market_value": "5467993000.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "乳业（奶粉）",
        "change_pct": -4.16
      },
      {
        "name": "农业种植",
        "change_pct": -2.94
      },
      {
        "name": "湖南国企改革",
        "change_pct": -2.2
      },
      {
        "name": "乡村振兴",
        "change_pct": -1.59
      },
      {
        "name": "休闲食品",
        "change_pct": -2.95
      },
      {
        "name": "食品",
        "change_pct": -2.44
      },
      {
        "name": "食品安全",
        "change_pct": -1.5
      },
      {
        "name": "社区团购",
        "change_pct": -3.18
      },
      {
        "name": "大农业",
        "change_pct": -1.94
      },
      {
        "name": "预制菜",
        "change_pct": -2.18
      },
      {
        "name": "人造肉",
        "change_pct": -2.74
      },
      {
        "name": "国企改革",
        "change_pct": -1.45
      }
    ]
  },
  {
    "code": "002226",
    "name": "江南化工",
    "hot_rank": 68,
    "hot_rank_chg": -28,
    "stock_cnt": 5786,
    "price": "5.79",
    "change": "-6.31",
    "market_id": "33",
    "circulate_market_value": "15337236000.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "央企改革",
        "change_pct": -1.32
      },
      {
        "name": "一带一路",
        "change_pct": -1.43
      },
      {
        "name": "人工智能",
        "change_pct": -1.89
      },
      {
        "name": "军工集团",
        "change_pct": -2.03
      },
      {
        "name": "民爆",
        "change_pct": -2.89
      },
      {
        "name": "风电",
        "change_pct": -1.11
      },
      {
        "name": "汽车零部件",
        "change_pct": -0.92
      },
      {
        "name": "军工",
        "change_pct": -2.0
      },
      {
        "name": "独角兽",
        "change_pct": 0.85
      },
      {
        "name": "国企改革",
        "change_pct": -1.45
      },
      {
        "name": "中国特化集团概念",
        "change_pct": -3.34
      },
      {
        "name": "雅江电站概念股",
        "change_pct": -1.36
      }
    ]
  },
  {
    "code": "600722",
    "name": "金牛化工",
    "hot_rank": 71,
    "hot_rank_chg": -19,
    "stock_cnt": 5786,
    "price": "12.42",
    "change": "-7.04",
    "market_id": "17",
    "circulate_market_value": "8449570400.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "甲醇",
        "change_pct": -1.25
      },
      {
        "name": "强势人气股",
        "change_pct": -1.54
      },
      {
        "name": "风电",
        "change_pct": -1.11
      },
      {
        "name": "雄安新区",
        "change_pct": -1.97
      },
      {
        "name": "煤化工",
        "change_pct": -1.31
      }
    ]
  },
  {
    "code": "000409",
    "name": "云鼎科技",
    "hot_rank": 72,
    "hot_rank_chg": 63,
    "stock_cnt": 5786,
    "price": "10.01",
    "change": "3.20",
    "market_id": "33",
    "circulate_market_value": "5916620600.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "国产软件",
        "change_pct": -1.57
      },
      {
        "name": "5G",
        "change_pct": -2.09
      },
      {
        "name": "强势人气股",
        "change_pct": -1.54
      },
      {
        "name": "人工智能",
        "change_pct": -1.89
      },
      {
        "name": "云计算数据中心",
        "change_pct": -1.73
      },
      {
        "name": "北斗导航",
        "change_pct": -2.54
      },
      {
        "name": "军民融合",
        "change_pct": -1.95
      },
      {
        "name": "山东国企改革",
        "change_pct": -1.62
      },
      {
        "name": "军工",
        "change_pct": -2.0
      },
      {
        "name": "智能制造",
        "change_pct": -1.24
      },
      {
        "name": "工业互联网",
        "change_pct": -1.38
      },
      {
        "name": "数字经济",
        "change_pct": -1.55
      },
      {
        "name": "腾讯概念股",
        "change_pct": -1.86
      },
      {
        "name": "华为昇腾",
        "change_pct": -2.35
      },
      {
        "name": "东数西算/算力",
        "change_pct": -1.93
      },
      {
        "name": "数据要素",
        "change_pct": -1.62
      },
      {
        "name": "国企改革",
        "change_pct": -1.45
      },
      {
        "name": "华为鸿蒙",
        "change_pct": -1.83
      },
      {
        "name": "华为产业链",
        "change_pct": -1.88
      },
      {
        "name": "煤矿安全",
        "change_pct": -0.84
      },
      {
        "name": "时空大数据",
        "change_pct": -2.65
      },
      {
        "name": "AI大模型/智能体",
        "change_pct": -1.84
      },
      {
        "name": "智能电网",
        "change_pct": -1.16
      },
      {
        "name": "多模态",
        "change_pct": -1.83
      }
    ]
  },
  {
    "code": "000889",
    "name": "中嘉博创",
    "hot_rank": 73,
    "hot_rank_chg": 24,
    "stock_cnt": 5786,
    "price": "3.84",
    "change": "-6.11",
    "market_id": "33",
    "circulate_market_value": "3340029900.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "金融科技",
        "change_pct": -1.69
      },
      {
        "name": "强势人气股",
        "change_pct": -1.54
      },
      {
        "name": "5G消息/RCS",
        "change_pct": -2.39
      },
      {
        "name": "华为产业链",
        "change_pct": -1.88
      },
      {
        "name": "Kimi概念",
        "change_pct": -2.23
      },
      {
        "name": "智谱AI",
        "change_pct": -2.37
      },
      {
        "name": "区块链",
        "change_pct": -1.65
      }
    ]
  },
  {
    "code": "002069",
    "name": "獐子岛",
    "hot_rank": 79,
    "hot_rank_chg": 125,
    "stock_cnt": 5786,
    "price": "4.07",
    "change": "-4.46",
    "market_id": "33",
    "circulate_market_value": "2890579900.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "振兴东北",
        "change_pct": -1.89
      },
      {
        "name": "食品",
        "change_pct": -2.44
      },
      {
        "name": "预制菜",
        "change_pct": -2.18
      },
      {
        "name": "水产养殖",
        "change_pct": -3.3
      },
      {
        "name": "地摊经济",
        "change_pct": -2.77
      }
    ]
  },
  {
    "code": "600838",
    "name": "上海九百",
    "hot_rank": 82,
    "hot_rank_chg": 97,
    "stock_cnt": 5786,
    "price": "8.70",
    "change": "-6.65",
    "market_id": "17",
    "circulate_market_value": "3487673200.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "上海国企改革",
        "change_pct": -1.69
      },
      {
        "name": "新零售",
        "change_pct": -3.18
      },
      {
        "name": "强势人气股",
        "change_pct": -1.54
      },
      {
        "name": "物业管理",
        "change_pct": -3.09
      },
      {
        "name": "国企改革",
        "change_pct": -1.45
      },
      {
        "name": "地摊经济",
        "change_pct": -2.77
      }
    ]
  },
  {
    "code": "002104",
    "name": "恒宝股份",
    "hot_rank": 89,
    "hot_rank_chg": -38,
    "stock_cnt": 5786,
    "price": "9.53",
    "change": "-3.64",
    "market_id": "33",
    "circulate_market_value": "5790634300.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "车联网/车路云",
        "change_pct": -1.5
      },
      {
        "name": "一带一路",
        "change_pct": -1.43
      },
      {
        "name": "金融科技",
        "change_pct": -1.69
      },
      {
        "name": "移动支付",
        "change_pct": -1.53
      },
      {
        "name": "物联网",
        "change_pct": -1.61
      },
      {
        "name": "数字经济",
        "change_pct": -1.55
      },
      {
        "name": "电子身份证",
        "change_pct": -1.4
      },
      {
        "name": "ETC",
        "change_pct": -1.54
      },
      {
        "name": "数字人民币",
        "change_pct": -1.52
      },
      {
        "name": "智慧政务",
        "change_pct": -1.68
      },
      {
        "name": "eSIM",
        "change_pct": -2.2
      },
      {
        "name": "华为产业链",
        "change_pct": -1.88
      },
      {
        "name": "区块链",
        "change_pct": -1.65
      },
      {
        "name": "RWA",
        "change_pct": -2.3
      }
    ]
  },
  {
    "code": "002467",
    "name": "二六三",
    "hot_rank": 90,
    "hot_rank_chg": 213,
    "stock_cnt": 5786,
    "price": "4.54",
    "change": "-1.52",
    "market_id": "33",
    "circulate_market_value": "6209792900.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "一带一路",
        "change_pct": -1.43
      },
      {
        "name": "人工智能",
        "change_pct": -1.89
      },
      {
        "name": "云计算数据中心",
        "change_pct": -1.73
      },
      {
        "name": "直播/短视频",
        "change_pct": -2.51
      },
      {
        "name": "物联网",
        "change_pct": -1.61
      },
      {
        "name": "教育",
        "change_pct": -2.23
      },
      {
        "name": "小米概念股",
        "change_pct": -1.94
      },
      {
        "name": "数字经济",
        "change_pct": -1.55
      },
      {
        "name": "腾讯概念股",
        "change_pct": -1.86
      },
      {
        "name": "信创",
        "change_pct": -1.4
      },
      {
        "name": "元宇宙",
        "change_pct": -2.41
      },
      {
        "name": "虚拟数字人",
        "change_pct": -2.31
      },
      {
        "name": "东数西算/算力",
        "change_pct": -1.93
      },
      {
        "name": "web3.0",
        "change_pct": -2.07
      },
      {
        "name": "AIGC概念",
        "change_pct": -2.23
      },
      {
        "name": "教育信息化",
        "change_pct": -2.15
      },
      {
        "name": "在线教育",
        "change_pct": -3.42
      },
      {
        "name": "智慧政务",
        "change_pct": -1.68
      },
      {
        "name": "华为鸿蒙",
        "change_pct": -1.83
      },
      {
        "name": "网红/MCN",
        "change_pct": -2.5
      },
      {
        "name": "远程办公",
        "change_pct": -1.81
      },
      {
        "name": "5G消息/RCS",
        "change_pct": -2.39
      },
      {
        "name": "词元概念/Token",
        "change_pct": -1.93
      },
      {
        "name": "算力租赁",
        "change_pct": -2.19
      },
      {
        "name": "AI大模型/智能体",
        "change_pct": -1.84
      },
      {
        "name": "智谱AI",
        "change_pct": -2.37
      },
      {
        "name": "区块链",
        "change_pct": -1.65
      }
    ]
  },
  {
    "code": "002724",
    "name": "海洋王",
    "hot_rank": 93,
    "hot_rank_chg": 41,
    "stock_cnt": 5786,
    "price": "10.44",
    "change": "10.01",
    "market_id": "33",
    "circulate_market_value": "5920859600.00",
    "change_type": "1",
    "change_section": 1,
    "change_days": 1,
    "change_reason": "专业照明",
    "xgb_concepts": [
      {
        "name": "石墨烯",
        "change_pct": -2.26
      },
      {
        "name": "军民融合",
        "change_pct": -1.95
      },
      {
        "name": "物联网",
        "change_pct": -1.61
      },
      {
        "name": "LED",
        "change_pct": -1.81
      },
      {
        "name": "军工",
        "change_pct": -2.0
      },
      {
        "name": "智慧灯杆",
        "change_pct": -1.14
      },
      {
        "name": "海洋经济",
        "change_pct": -1.46
      }
    ]
  },
  {
    "code": "002081",
    "name": "金螳螂",
    "hot_rank": 94,
    "hot_rank_chg": -11,
    "stock_cnt": 5786,
    "price": "4.38",
    "change": "-5.40",
    "market_id": "33",
    "circulate_market_value": "11618171500.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "强势人气股",
        "change_pct": -1.54
      },
      {
        "name": "装修装饰",
        "change_pct": -2.42
      },
      {
        "name": "装配式建筑",
        "change_pct": -2.26
      },
      {
        "name": "破净股",
        "change_pct": -1.6
      },
      {
        "name": "航天",
        "change_pct": -2.14
      },
      {
        "name": "旧改",
        "change_pct": -2.5
      }
    ]
  },
  {
    "code": "603708",
    "name": "家家悦",
    "hot_rank": 97,
    "hot_rank_chg": -2,
    "stock_cnt": 5786,
    "price": "10.42",
    "change": "-9.55",
    "market_id": "17",
    "circulate_market_value": "6451109900.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "新零售",
        "change_pct": -3.18
      },
      {
        "name": "社区团购",
        "change_pct": -3.18
      },
      {
        "name": "大消费",
        "change_pct": -1.31
      }
    ]
  },
  {
    "code": "600715",
    "name": "文投控股",
    "hot_rank": 98,
    "hot_rank_chg": 13,
    "stock_cnt": 5786,
    "price": "2.07",
    "change": "-4.61",
    "market_id": "17",
    "circulate_market_value": "5925110500.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "手游",
        "change_pct": -2.19
      },
      {
        "name": "强势人气股",
        "change_pct": -1.54
      },
      {
        "name": "游戏",
        "change_pct": -2.34
      },
      {
        "name": "影视",
        "change_pct": -0.92
      },
      {
        "name": "低价股",
        "change_pct": -2.08
      },
      {
        "name": "国企改革",
        "change_pct": -1.45
      },
      {
        "name": "短剧/互动影游",
        "change_pct": -2.05
      },
      {
        "name": "AI视频",
        "change_pct": -2.04
      }
    ]
  }
];
const RECOMMENDED = [];
const ALL_STOCKS = [{"code": "002086", "name": "东方海洋", "hot_rank": 1, "hot_rank_chg": 5, "stock_cnt": 5786, "price": "6.07", "change": "3.94", "market_id": "33", "circulate_market_value": "9596495600.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "精准医疗", "change_pct": -1.54}, {"name": "体外诊断", "change_pct": -1.82}, {"name": "医疗器械", "change_pct": -1.82}, {"name": "强势人气股", "change_pct": -1.54}, {"name": "基因测序", "change_pct": -1.76}, {"name": "预制菜", "change_pct": -2.18}, {"name": "水产养殖", "change_pct": -3.3}, {"name": "新冠病毒防治", "change_pct": -1.81}, {"name": "海洋经济", "change_pct": -1.46}]}, {"code": "002131", "name": "利欧股份", "hot_rank": 2, "hot_rank_chg": 8, "stock_cnt": 5786, "price": "4.77", "change": "2.80", "market_id": "33", "circulate_market_value": "27927381000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "人工智能", "change_pct": -1.89}, {"name": "云计算数据中心", "change_pct": -1.73}, {"name": "水利", "change_pct": -1.62}, {"name": "直播/短视频", "change_pct": -2.51}, {"name": "大数据", "change_pct": -1.65}, {"name": "园林", "change_pct": -1.85}, {"name": "独角兽", "change_pct": 0.85}, {"name": "小米概念股", "change_pct": -1.94}, {"name": "数字经济", "change_pct": -1.55}, {"name": "腾讯概念股", "change_pct": -1.86}, {"name": "传媒", "change_pct": -2.09}, {"name": "理想汽车概念股", "change_pct": -0.9}, {"name": "第三代半导体", "change_pct": -1.53}, {"name": "快手概念股", "change_pct": -2.39}, {"name": "IGBT", "change_pct": -1.25}, {"name": "虚拟数字人", "change_pct": -2.31}, {"name": "AIGC概念", "change_pct": -2.23}, {"name": "字节跳动概念股", "change_pct": -2.13}, {"name": "氮化镓", "change_pct": -1.72}, {"name": "AI营销", "change_pct": -2.81}, {"name": "华为产业链", "change_pct": -1.88}, {"name": "回购", "change_pct": -1.74}, {"name": "AI大模型/智能体", "change_pct": -1.84}, {"name": "多模态", "change_pct": -1.83}, {"name": "AI视频", "change_pct": -2.04}, {"name": "液冷服务器", "change_pct": -1.45}, {"name": "小红书概念股", "change_pct": -2.4}, {"name": "区块链", "change_pct": -1.65}]}, {"code": "000521", "name": "长虹美菱", "hot_rank": 3, "hot_rank_chg": 31, "stock_cnt": 5786, "price": "6.46", "change": "6.42", "market_id": "33", "circulate_market_value": "5654366100.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "医疗器械", "change_pct": -1.82}, {"name": "一带一路", "change_pct": -1.43}, {"name": "强势人气股", "change_pct": -1.54}, {"name": "人工智能", "change_pct": -1.89}, {"name": "冷链", "change_pct": -1.23}, {"name": "小家电", "change_pct": -1.87}, {"name": "白色家电", "change_pct": -0.55}, {"name": "家电", "change_pct": -1.61}, {"name": "智能制造", "change_pct": -1.24}, {"name": "工业互联网", "change_pct": -1.38}, {"name": "独角兽", "change_pct": 0.85}, {"name": "热泵", "change_pct": -1.26}, {"name": "垃圾分类", "change_pct": -1.48}, {"name": "新冠病毒防治", "change_pct": -1.81}, {"name": "C2M", "change_pct": -1.84}, {"name": "生物安全", "change_pct": -1.06}, {"name": "出海龙头", "change_pct": -0.91}]}, {"code": "600410", "name": "华胜天成", "hot_rank": 4, "hot_rank_chg": -3, "stock_cnt": 5786, "price": "29.32", "change": "-1.51", "market_id": "17", "circulate_market_value": "32149224000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600839", "name": "四川长虹", "hot_rank": 5, "hot_rank_chg": -1, "stock_cnt": 5786, "price": "8.84", "change": "-5.76", "market_id": "17", "circulate_market_value": "40796234000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "超高清视频", "change_pct": -2.11}, {"name": "国产软件", "change_pct": -1.57}, {"name": "锂电池", "change_pct": -1.69}, {"name": "强势人气股", "change_pct": -1.54}, {"name": "人工智能", "change_pct": -1.89}, {"name": "云计算数据中心", "change_pct": -1.73}, {"name": "养老产业", "change_pct": -2.26}, {"name": "大飞机", "change_pct": -2.14}, {"name": "军民融合", "change_pct": -1.95}, {"name": "物联网", "change_pct": -1.61}, {"name": "大数据", "change_pct": -1.65}, {"name": "智慧城市", "change_pct": -1.8}, {"name": "军工", "change_pct": -2.0}, {"name": "新能源汽车", "change_pct": -1.3}, {"name": "机器人", "change_pct": -1.19}, {"name": "黑色家电", "change_pct": -2.74}, {"name": "家电", "change_pct": -1.61}, {"name": "储能", "change_pct": -1.43}, {"name": "智能制造", "change_pct": -1.24}, {"name": "工业互联网", "change_pct": -1.38}, {"name": "数字经济", "change_pct": -1.55}, {"name": "百度概念股", "change_pct": -1.65}, {"name": "NFT", "change_pct": -2.07}, {"name": "跨境支付", "change_pct": -1.34}, {"name": "华为海思", "change_pct": -2.51}, {"name": "云游戏", "change_pct": -2.2}, {"name": "网红/MCN", "change_pct": -2.5}, {"name": "华为产业链", "change_pct": -1.88}, {"name": "毫米波雷达", "change_pct": -2.55}, {"name": "服务器", "change_pct": -2.49}, {"name": "AI大模型/智能体", "change_pct": -1.84}, {"name": "星闪概念", "change_pct": -2.06}, {"name": "低空经济", "change_pct": -1.98}]}, {"code": "002261", "name": "拓维信息", "hot_rank": 6, "hot_rank_chg": -3, "stock_cnt": 5786, "price": "34.95", "change": "-1.72", "market_id": "33", "circulate_market_value": "40056387000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "000158", "name": "常山北明", "hot_rank": 7, "hot_rank_chg": -5, "stock_cnt": 5786, "price": "25.11", "change": "0.44", "market_id": "33", "circulate_market_value": "39941062000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002642", "name": "荣联科技", "hot_rank": 8, "hot_rank_chg": 7, "stock_cnt": 5786, "price": "13.00", "change": "5.69", "market_id": "33", "circulate_market_value": "8600544100.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "000721", "name": "西安饮食", "hot_rank": 9, "hot_rank_chg": 39, "stock_cnt": 5786, "price": "7.55", "change": "10.06", "market_id": "33", "circulate_market_value": "3868320300.00", "change_type": "1", "change_section": "6", "change_days": "4", "change_reason": "餐饮", "xgb_concepts": [{"name": "强势人气股", "change_pct": -1.54}, {"name": "旅游", "change_pct": -0.03}, {"name": "教育", "change_pct": -2.23}, {"name": "独角兽", "change_pct": 0.85}, {"name": "预制菜", "change_pct": -2.18}, {"name": "字节跳动概念股", "change_pct": -2.13}, {"name": "国企改革", "change_pct": -1.45}, {"name": "职业教育", "change_pct": -1.72}, {"name": "餐饮", "change_pct": 0.09}, {"name": "地摊经济", "change_pct": -2.77}, {"name": "陕西国企改革", "change_pct": -0.7}]}, {"code": "002268", "name": "电科网安", "hot_rank": 10, "hot_rank_chg": 1, "stock_cnt": 5786, "price": "22.08", "change": "7.92", "market_id": "33", "circulate_market_value": "18660014000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002242", "name": "九阳股份", "hot_rank": 11, "hot_rank_chg": -6, "stock_cnt": 5786, "price": "35.15", "change": "-5.76", "market_id": "33", "circulate_market_value": "26776062000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002197", "name": "证通电子", "hot_rank": 12, "hot_rank_chg": 0, "stock_cnt": 5786, "price": "11.75", "change": "3.43", "market_id": "33", "circulate_market_value": "6274500100.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "国产软件", "change_pct": -1.57}, {"name": "深圳本地股", "change_pct": -2.11}, {"name": "ST摘帽", "change_pct": -2.1}, {"name": "金融科技", "change_pct": -1.69}, {"name": "强势人气股", "change_pct": -1.54}, {"name": "网络安全", "change_pct": -1.06}, {"name": "充电桩", "change_pct": -1.32}, {"name": "云计算数据中心", "change_pct": -1.73}, {"name": "移动支付", "change_pct": -1.53}, {"name": "教育", "change_pct": -2.23}, {"name": "智慧城市", "change_pct": -1.8}, {"name": "粤港澳大湾区", "change_pct": -2.05}, {"name": "LED", "change_pct": -1.81}, {"name": "新能源汽车", "change_pct": -1.3}, {"name": "机器人", "change_pct": -1.19}, {"name": "数字经济", "change_pct": -1.55}, {"name": "国产芯片", "change_pct": -1.79}, {"name": "阿里巴巴概念股", "change_pct": -2.0}, {"name": "腾讯概念股", "change_pct": -1.86}, {"name": "信创", "change_pct": -1.4}, {"name": "NFT", "change_pct": -2.07}, {"name": "东数西算/算力", "change_pct": -1.93}, {"name": "数字乡村", "change_pct": -1.77}, {"name": "教育信息化", "change_pct": -2.15}, {"name": "数字人民币", "change_pct": -1.52}, {"name": "智慧政务", "change_pct": -1.68}, {"name": "医疗信息化", "change_pct": -1.88}, {"name": "华为鸿蒙", "change_pct": -1.83}, {"name": "华为云·鲲鹏", "change_pct": -2.02}, {"name": "智慧灯杆", "change_pct": -1.14}, {"name": "华为产业链", "change_pct": -1.88}, {"name": "算力租赁", "change_pct": -2.19}]}, {"code": "000525", "name": "红太阳", "hot_rank": 13, "hot_rank_chg": 16, "stock_cnt": 5786, "price": "5.66", "change": "-0.18", "market_id": "33", "circulate_market_value": "6292561600.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "强势人气股", "change_pct": -1.54}, {"name": "草铵膦", "change_pct": -1.33}, {"name": "农药", "change_pct": -1.66}, {"name": "长寿药NMN", "change_pct": -2.55}, {"name": "大农业", "change_pct": -1.94}, {"name": "虫害防治", "change_pct": -1.66}]}, {"code": "002456", "name": "欧菲光", "hot_rank": 14, "hot_rank_chg": 35, "stock_cnt": 5786, "price": "6.36", "change": "10.04", "market_id": "33", "circulate_market_value": "21096150000.00", "change_type": "1", "change_section": "2", "change_days": "2", "change_reason": "机器视觉", "xgb_concepts": [{"name": "定增破发", "change_pct": -1.61}, {"name": "折叠屏", "change_pct": -1.71}, {"name": "手机产业链", "change_pct": -2.04}, {"name": "超高清视频", "change_pct": -2.11}, {"name": "深圳本地股", "change_pct": -2.11}, {"name": "无人驾驶", "change_pct": -1.66}, {"name": "VR&AR", "change_pct": -2.12}, {"name": "光通信", "change_pct": -2.35}, {"name": "3D感应", "change_pct": -1.24}, {"name": "人脸识别", "change_pct": -1.75}, {"name": "3D玻璃", "change_pct": -1.93}, {"name": "指纹识别", "change_pct": -1.11}, {"name": "汽车零部件", "change_pct": -0.92}, {"name": "虹膜识别", "change_pct": -1.49}, {"name": "机器人", "change_pct": -1.19}, {"name": "机器视觉", "change_pct": -1.35}, {"name": "无人机", "change_pct": -2.32}, {"name": "智能制造", "change_pct": -1.24}, {"name": "小米概念股", "change_pct": -1.94}, {"name": "激光雷达", "change_pct": -1.5}, {"name": "元宇宙", "change_pct": -2.41}, {"name": "电子后视镜", "change_pct": -1.62}, {"name": "传感器", "change_pct": -1.59}, {"name": "华为产业链", "change_pct": -1.88}, {"name": "毫米波雷达", "change_pct": -2.55}, {"name": "智能眼镜/MR头显", "change_pct": -2.25}, {"name": "人形机器人", "change_pct": -0.8}, {"name": "星闪概念", "change_pct": -2.06}, {"name": "智能座舱", "change_pct": -1.74}, {"name": "玻璃基板封装", "change_pct": -2.06}]}, {"code": "603030", "name": "全筑股份", "hot_rank": 15, "hot_rank_chg": 30, "stock_cnt": 5786, "price": "2.58", "change": "0.39", "market_id": "17", "circulate_market_value": "3397688500.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "跨境电商", "change_pct": -2.22}, {"name": "长三角一体化", "change_pct": -1.24}, {"name": "强势人气股", "change_pct": -1.54}, {"name": "装修装饰", "change_pct": -2.42}, {"name": "装配式建筑", "change_pct": -2.26}, {"name": "建筑节能", "change_pct": -2.32}, {"name": "新型城镇化", "change_pct": -1.95}, {"name": "低价股", "change_pct": -2.08}, {"name": "光刻机（胶）", "change_pct": -0.32}, {"name": "旧改", "change_pct": -2.5}]}, {"code": "000536", "name": "华映科技", "hot_rank": 16, "hot_rank_chg": -8, "stock_cnt": 5786, "price": "4.16", "change": "-7.35", "market_id": "33", "circulate_market_value": "11494963300.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "手机产业链", "change_pct": -2.04}, {"name": "强势人气股", "change_pct": -1.54}, {"name": "福建自贸/海西概念", "change_pct": -0.33}, {"name": "OLED", "change_pct": -1.85}, {"name": "3D玻璃", "change_pct": -1.93}, {"name": "液晶面板/LCD", "change_pct": -1.97}, {"name": "国企改革", "change_pct": -1.45}, {"name": "华为产业链", "change_pct": -1.88}, {"name": "自贸区", "change_pct": -1.16}]}, {"code": "600280", "name": "中央商场", "hot_rank": 17, "hot_rank_chg": 33, "stock_cnt": 5786, "price": "3.39", "change": "-3.14", "market_id": "17", "circulate_market_value": "3825054900.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "新零售", "change_pct": -3.18}, {"name": "强势人气股", "change_pct": -1.54}]}, {"code": "000066", "name": "中国长城", "hot_rank": 18, "hot_rank_chg": -11, "stock_cnt": 5786, "price": "13.07", "change": "-1.58", "market_id": "33", "circulate_market_value": "42158459000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002579", "name": "中京电子", "hot_rank": 19, "hot_rank_chg": -5, "stock_cnt": 5786, "price": "15.29", "change": "-4.85", "market_id": "33", "circulate_market_value": "8920770900.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "000530", "name": "冰山冷热", "hot_rank": 20, "hot_rank_chg": 8, "stock_cnt": 5786, "price": "10.99", "change": "-5.34", "market_id": "33", "circulate_market_value": "6595282800.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "体育产业", "change_pct": -2.24}, {"name": "边缘计算", "change_pct": -2.26}, {"name": "股权转让", "change_pct": -1.93}, {"name": "核电", "change_pct": -1.29}, {"name": "海工装备", "change_pct": -0.82}, {"name": "强势人气股", "change_pct": -1.54}, {"name": "云计算数据中心", "change_pct": -1.73}, {"name": "冷链", "change_pct": -1.23}, {"name": "地热", "change_pct": -1.32}, {"name": "储能", "change_pct": -1.43}, {"name": "碳中和", "change_pct": -1.24}, {"name": "独角兽", "change_pct": 0.85}, {"name": "冰雪产业", "change_pct": -1.61}, {"name": "汽车热管理", "change_pct": -0.9}, {"name": "热泵", "change_pct": -1.26}, {"name": "液冷服务器", "change_pct": -1.45}, {"name": "蜜雪冰城概念股", "change_pct": -2.65}, {"name": "海洋经济", "change_pct": -1.46}]}, {"code": "600467", "name": "好当家", "hot_rank": 21, "hot_rank_chg": 40, "stock_cnt": 5786, "price": "3.42", "change": "4.27", "market_id": "17", "circulate_market_value": "4996600500.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "中药", "change_pct": -1.99}, {"name": "强势人气股", "change_pct": -1.54}, {"name": "冷链", "change_pct": -1.23}, {"name": "医药", "change_pct": -2.02}, {"name": "食品", "change_pct": -2.44}, {"name": "食品安全", "change_pct": -1.5}, {"name": "预制菜", "change_pct": -2.18}, {"name": "水产养殖", "change_pct": -3.3}, {"name": "海洋经济", "change_pct": -1.46}]}, {"code": "000062", "name": "深圳华强", "hot_rank": 22, "hot_rank_chg": -13, "stock_cnt": 5786, "price": "25.65", "change": "-10.00", "market_id": "33", "circulate_market_value": "26798142000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "603038", "name": "华立股份", "hot_rank": 23, "hot_rank_chg": 31, "stock_cnt": 5786, "price": "16.07", "change": "1.65", "market_id": "17", "circulate_market_value": "4317641100.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "003029", "name": "吉大正元", "hot_rank": 24, "hot_rank_chg": 13, "stock_cnt": 5786, "price": "24.39", "change": "5.04", "market_id": "33", "circulate_market_value": "4282470300.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002148", "name": "北纬科技", "hot_rank": 26, "hot_rank_chg": 31, "stock_cnt": 5786, "price": "8.63", "change": "0.58", "market_id": "33", "circulate_market_value": "3892359700.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "车联网/车路云", "change_pct": -1.5}, {"name": "手游", "change_pct": -2.19}, {"name": "强势人气股", "change_pct": -1.54}, {"name": "游戏", "change_pct": -2.34}, {"name": "物联网", "change_pct": -1.61}, {"name": "机器人", "change_pct": -1.19}, {"name": "无人机", "change_pct": -2.32}, {"name": "国产芯片", "change_pct": -1.79}, {"name": "5G消息/RCS", "change_pct": -2.39}, {"name": "低空经济", "change_pct": -1.98}, {"name": "无人物流车", "change_pct": -1.31}]}, {"code": "301316", "name": "慧博云通", "hot_rank": 27, "hot_rank_chg": 138, "stock_cnt": 5786, "price": "56.86", "change": "8.12", "market_id": "33", "circulate_market_value": "22246326000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "000678", "name": "襄阳轴承", "hot_rank": 28, "hot_rank_chg": 5, "stock_cnt": 5786, "price": "17.96", "change": "2.81", "market_id": "33", "circulate_market_value": "8254627900.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002685", "name": "华东重机", "hot_rank": 29, "hot_rank_chg": -8, "stock_cnt": 5786, "price": "8.47", "change": "0.24", "market_id": "33", "circulate_market_value": "8534281500.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "一带一路", "change_pct": -1.43}, {"name": "强势人气股", "change_pct": -1.54}, {"name": "工业自动化", "change_pct": -1.13}, {"name": "机械", "change_pct": -0.94}, {"name": "智能制造", "change_pct": -1.24}, {"name": "国产芯片", "change_pct": -1.79}, {"name": "信创", "change_pct": -1.4}, {"name": "传感器", "change_pct": -1.59}, {"name": "AI算力芯片", "change_pct": -2.03}]}, {"code": "603232", "name": "格尔软件", "hot_rank": 30, "hot_rank_chg": -13, "stock_cnt": 5786, "price": "21.56", "change": "-1.37", "market_id": "17", "circulate_market_value": "4986827900.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002331", "name": "皖通科技", "hot_rank": 31, "hot_rank_chg": 297, "stock_cnt": 5786, "price": "8.34", "change": "7.89", "market_id": "33", "circulate_market_value": "3365845500.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "车联网/车路云", "change_pct": -1.5}, {"name": "国产软件", "change_pct": -1.57}, {"name": "智慧城市", "change_pct": -1.8}, {"name": "智慧物流", "change_pct": -1.33}, {"name": "智慧安防", "change_pct": -1.77}, {"name": "智能制造", "change_pct": -1.24}, {"name": "数字经济", "change_pct": -1.55}, {"name": "数据要素", "change_pct": -1.62}, {"name": "ETC", "change_pct": -1.54}, {"name": "华为鸿蒙", "change_pct": -1.83}, {"name": "华为产业链", "change_pct": -1.88}, {"name": "军工信息化", "change_pct": -2.23}, {"name": "区块链", "change_pct": -1.65}]}, {"code": "002272", "name": "川润股份", "hot_rank": 32, "hot_rank_chg": 41, "stock_cnt": 5786, "price": "14.54", "change": "1.47", "market_id": "33", "circulate_market_value": "6091253400.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002843", "name": "泰嘉股份", "hot_rank": 33, "hot_rank_chg": 188, "stock_cnt": 5786, "price": "16.16", "change": "-4.61", "market_id": "33", "circulate_market_value": "4046970800.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002384", "name": "东山精密", "hot_rank": 35, "hot_rank_chg": -16, "stock_cnt": 5786, "price": "72.75", "change": "-2.97", "market_id": "33", "circulate_market_value": "100854905000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002065", "name": "东华软件", "hot_rank": 36, "hot_rank_chg": -5, "stock_cnt": 5786, "price": "6.69", "change": "-6.95", "market_id": "33", "circulate_market_value": "19706996000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "车联网/车路云", "change_pct": -1.5}, {"name": "数字孪生", "change_pct": -1.83}, {"name": "国产软件", "change_pct": -1.57}, {"name": "健康中国", "change_pct": -1.25}, {"name": "无人驾驶", "change_pct": -1.66}, {"name": "金融科技", "change_pct": -1.69}, {"name": "人工智能", "change_pct": -1.89}, {"name": "互联网医疗", "change_pct": -1.58}, {"name": "VR&AR", "change_pct": -2.12}, {"name": "网络安全", "change_pct": -1.06}, {"name": "云计算数据中心", "change_pct": -1.73}, {"name": "养老产业", "change_pct": -2.26}, {"name": "水利", "change_pct": -1.62}, {"name": "物联网", "change_pct": -1.61}, {"name": "大数据", "change_pct": -1.65}, {"name": "教育", "change_pct": -2.23}, {"name": "智慧城市", "change_pct": -1.8}, {"name": "雄安新区", "change_pct": -1.97}, {"name": "智能制造", "change_pct": -1.24}, {"name": "乡村振兴", "change_pct": -1.59}, {"name": "工业互联网", "change_pct": -1.38}, {"name": "数字经济", "change_pct": -1.55}, {"name": "腾讯概念股", "change_pct": -1.86}, {"name": "虚拟电厂", "change_pct": -1.11}, {"name": "信创", "change_pct": -1.4}, {"name": "华为昇腾", "change_pct": -2.35}, {"name": "元宇宙", "change_pct": -2.41}, {"name": "东数西算/算力", "change_pct": -1.93}, {"name": "跨境支付", "change_pct": -1.34}, {"name": "DRGs概念", "change_pct": -1.82}, {"name": "数据要素", "change_pct": -1.62}, {"name": "数字乡村", "change_pct": -1.77}, {"name": "教育信息化", "change_pct": -2.15}, {"name": "在线教育", "change_pct": -3.42}, {"name": "智慧政务", "change_pct": -1.68}, {"name": "医疗信息化", "change_pct": -1.88}, {"name": "华为鸿蒙", "change_pct": -1.83}, {"name": "华为云·鲲鹏", "change_pct": -2.02}, {"name": "卫星互联网", "change_pct": -1.63}, {"name": "华为产业链", "change_pct": -1.88}, {"name": "超节点", "change_pct": -1.92}, {"name": "算力租赁", "change_pct": -2.19}, {"name": "服务器", "change_pct": -2.49}, {"name": "AI大模型/智能体", "change_pct": -1.84}, {"name": "智谱AI", "change_pct": -2.37}, {"name": "DeepSeek概念股", "change_pct": -1.91}, {"name": "AI医疗", "change_pct": -1.75}, {"name": "区块链", "change_pct": -1.65}]}, {"code": "601579", "name": "会稽山", "hot_rank": 37, "hot_rank_chg": 6, "stock_cnt": 5786, "price": "24.79", "change": "2.35", "market_id": "17", "circulate_market_value": "11885897900.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "603009", "name": "北特科技", "hot_rank": 38, "hot_rank_chg": 87, "stock_cnt": 5786, "price": "69.53", "change": "2.78", "market_id": "17", "circulate_market_value": "24084484000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600460", "name": "士兰微", "hot_rank": 39, "hot_rank_chg": 0, "stock_cnt": 5786, "price": "23.99", "change": "-2.04", "market_id": "17", "circulate_market_value": "39921084000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "000555", "name": "神州信息", "hot_rank": 41, "hot_rank_chg": -21, "stock_cnt": 5786, "price": "14.76", "change": "9.98", "market_id": "33", "circulate_market_value": "14389773000.00", "change_type": "1", "change_section": "9", "change_days": "5", "change_reason": "量子科技"}, {"code": "600198", "name": "大唐电信", "hot_rank": 42, "hot_rank_chg": 26, "stock_cnt": 5786, "price": "8.26", "change": "9.99", "market_id": "17", "circulate_market_value": "10754105400.00", "change_type": "1", "change_section": "6", "change_days": "4", "change_reason": "量子科技", "xgb_concepts": [{"name": "车联网/车路云", "change_pct": -1.5}, {"name": "半导体", "change_pct": -1.42}, {"name": "央企改革", "change_pct": -1.32}, {"name": "5G", "change_pct": -2.09}, {"name": "强势人气股", "change_pct": -1.54}, {"name": "网络安全", "change_pct": -1.06}, {"name": "移动支付", "change_pct": -1.53}, {"name": "人脸识别", "change_pct": -1.75}, {"name": "物联网", "change_pct": -1.61}, {"name": "指纹识别", "change_pct": -1.11}, {"name": "智慧城市", "change_pct": -1.8}, {"name": "国产芯片", "change_pct": -1.79}, {"name": "汽车芯片", "change_pct": -2.54}, {"name": "国企改革", "change_pct": -1.45}, {"name": "卫星互联网", "change_pct": -1.63}, {"name": "IPv6", "change_pct": -0.5}, {"name": "后量子密码", "change_pct": 0.14}]}, {"code": "002786", "name": "银宝山新", "hot_rank": 43, "hot_rank_chg": 489, "stock_cnt": 5786, "price": "7.04", "change": "10.00", "market_id": "33", "circulate_market_value": "3462703200.00", "change_type": "1", "change_section": "2", "change_days": "2", "change_reason": "半导体装备", "xgb_concepts": [{"name": "债转股 · AMC", "change_pct": -2.67}, {"name": "半导体", "change_pct": -1.42}, {"name": "央企改革", "change_pct": -1.32}, {"name": "股权转让", "change_pct": -1.93}, {"name": "5G", "change_pct": -2.09}, {"name": "VR&AR", "change_pct": -2.12}, {"name": "大飞机", "change_pct": -2.14}, {"name": "新能源汽车", "change_pct": -1.3}, {"name": "机器人", "change_pct": -1.19}, {"name": "智能制造", "change_pct": -1.24}, {"name": "3D打印", "change_pct": -1.58}, {"name": "新能源车零部件", "change_pct": -0.84}, {"name": "国企改革", "change_pct": -1.45}, {"name": "新冠病毒防治", "change_pct": -1.81}, {"name": "华为产业链", "change_pct": -1.88}, {"name": "智能座舱", "change_pct": -1.74}]}, {"code": "000888", "name": "峨眉山A", "hot_rank": 44, "hot_rank_chg": 233, "stock_cnt": 5786, "price": "11.92", "change": "9.96", "market_id": "33", "circulate_market_value": "6280804200.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "文旅产业", "xgb_concepts": [{"name": "旅游", "change_pct": -0.03}, {"name": "大数据", "change_pct": -1.65}, {"name": "冰雪产业", "change_pct": -1.61}, {"name": "全息概念", "change_pct": -1.83}, {"name": "NFT", "change_pct": -2.07}, {"name": "智慧政务", "change_pct": -1.68}, {"name": "大消费", "change_pct": -1.31}, {"name": "低空经济", "change_pct": -1.98}]}, {"code": "000547", "name": "航天发展", "hot_rank": 45, "hot_rank_chg": 36, "stock_cnt": 5786, "price": "11.21", "change": "-1.06", "market_id": "33", "circulate_market_value": "17814047000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "央企改革", "change_pct": -1.32}, {"name": "5G", "change_pct": -2.09}, {"name": "VR&AR", "change_pct": -2.12}, {"name": "网络安全", "change_pct": -1.06}, {"name": "军工集团", "change_pct": -2.03}, {"name": "福建自贸/海西概念", "change_pct": -0.33}, {"name": "大数据", "change_pct": -1.65}, {"name": "军工", "change_pct": -2.0}, {"name": "无人机", "change_pct": -2.32}, {"name": "信创", "change_pct": -1.4}, {"name": "航天", "change_pct": -2.14}, {"name": "国企改革", "change_pct": -1.45}, {"name": "智慧政务", "change_pct": -1.68}, {"name": "卫星互联网", "change_pct": -1.63}, {"name": "华为产业链", "change_pct": -1.88}, {"name": "自贸区", "change_pct": -1.16}, {"name": "低空经济", "change_pct": -1.98}, {"name": "军工信息化", "change_pct": -2.23}]}, {"code": "300308", "name": "中际旭创", "hot_rank": 46, "hot_rank_chg": -33, "stock_cnt": 5786, "price": "399.78", "change": "-4.13", "market_id": "33", "circulate_market_value": "441470630000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "300502", "name": "新易盛", "hot_rank": 47, "hot_rank_chg": -31, "stock_cnt": 5786, "price": "176.50", "change": "-4.70", "market_id": "33", "circulate_market_value": "221458740000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "603466", "name": "风语筑", "hot_rank": 48, "hot_rank_chg": 10, "stock_cnt": 5786, "price": "15.79", "change": "-1.00", "market_id": "17", "circulate_market_value": "9392396700.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002194", "name": "武汉凡谷", "hot_rank": 49, "hot_rank_chg": 800, "stock_cnt": 5786, "price": "9.14", "change": "2.35", "market_id": "33", "circulate_market_value": "4703875000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "手机产业链", "change_pct": -2.04}, {"name": "5G", "change_pct": -2.09}, {"name": "光通信", "change_pct": -2.35}, {"name": "教育", "change_pct": -2.23}, {"name": "毫米波通信", "change_pct": -1.47}, {"name": "6G", "change_pct": -1.98}, {"name": "卫星互联网", "change_pct": -1.63}, {"name": "华为产业链", "change_pct": -1.88}, {"name": "毫米波雷达", "change_pct": -2.55}, {"name": "5.5G概念", "change_pct": -1.84}]}, {"code": "002708", "name": "光洋股份", "hot_rank": 50, "hot_rank_chg": 12, "stock_cnt": 5786, "price": "29.12", "change": "-1.66", "market_id": "33", "circulate_market_value": "15658848000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "003040", "name": "楚天龙", "hot_rank": 51, "hot_rank_chg": -21, "stock_cnt": 5786, "price": "13.55", "change": "-3.76", "market_id": "33", "circulate_market_value": "6190321000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "603019", "name": "中科曙光", "hot_rank": 52, "hot_rank_chg": 149, "stock_cnt": 5786, "price": "85.85", "change": "3.87", "market_id": "17", "circulate_market_value": "125535906000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "603316", "name": "诚邦股份", "hot_rank": 53, "hot_rank_chg": 396, "stock_cnt": 5786, "price": "11.33", "change": "10.00", "market_id": "17", "circulate_market_value": "2994111100.00", "change_type": "1", "change_section": "2", "change_days": "2", "change_reason": "半导体存储", "xgb_concepts": [{"name": "半导体", "change_pct": -1.42}, {"name": "云计算数据中心", "change_pct": -1.73}, {"name": "水利", "change_pct": -1.62}, {"name": "园林", "change_pct": -1.85}, {"name": "地下管廊", "change_pct": -1.43}, {"name": "PPP", "change_pct": -0.9}, {"name": "新型城镇化", "change_pct": -1.95}, {"name": "内存", "change_pct": -1.73}, {"name": "闪存", "change_pct": -1.4}]}, {"code": "600255", "name": "鑫科材料", "hot_rank": 54, "hot_rank_chg": 188, "stock_cnt": 5786, "price": "3.12", "change": "9.86", "market_id": "17", "circulate_market_value": "5635178500.00", "change_type": "1", "change_section": "2", "change_days": "2", "change_reason": "高速铜连接", "xgb_concepts": [{"name": "有色 · 铜", "change_pct": -1.9}, {"name": "有色金属", "change_pct": -1.98}, {"name": "低价股", "change_pct": -2.08}, {"name": "国企改革", "change_pct": -1.45}, {"name": "铜缆高速连接器", "change_pct": -2.09}]}, {"code": "600664", "name": "哈药股份", "hot_rank": 55, "hot_rank_chg": 15, "stock_cnt": 5786, "price": "4.82", "change": "-6.23", "market_id": "17", "circulate_market_value": "12139217600.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "跨境电商", "change_pct": -2.22}, {"name": "工业大麻", "change_pct": -2.48}, {"name": "中药", "change_pct": -1.99}, {"name": "保健品", "change_pct": -1.83}, {"name": "民营医院", "change_pct": -2.2}, {"name": "医药", "change_pct": -2.02}, {"name": "化学原料药", "change_pct": -2.06}, {"name": "流感", "change_pct": -2.02}, {"name": "振兴东北", "change_pct": -1.89}, {"name": "食品", "change_pct": -2.44}, {"name": "肝炎概念", "change_pct": -2.0}]}, {"code": "002297", "name": "博云新材", "hot_rank": 56, "hot_rank_chg": 170, "stock_cnt": 5786, "price": "14.16", "change": "5.51", "market_id": "33", "circulate_market_value": "8115164200.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "000034", "name": "神州数码", "hot_rank": 57, "hot_rank_chg": -31, "stock_cnt": 5786, "price": "24.75", "change": "-8.16", "market_id": "33", "circulate_market_value": "21016409000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "000417", "name": "合百集团", "hot_rank": 58, "hot_rank_chg": 131, "stock_cnt": 5786, "price": "6.33", "change": "-1.25", "market_id": "33", "circulate_market_value": "4931243800.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "跨境电商", "change_pct": -2.22}, {"name": "新零售", "change_pct": -3.18}, {"name": "人工智能", "change_pct": -1.89}, {"name": "安徽国企改革", "change_pct": -1.41}, {"name": "充电桩", "change_pct": -1.32}, {"name": "直播/短视频", "change_pct": -2.51}, {"name": "冷链", "change_pct": -1.23}, {"name": "新能源汽车", "change_pct": -1.3}, {"name": "破净股", "change_pct": -1.6}, {"name": "国企改革", "change_pct": -1.45}, {"name": "地摊经济", "change_pct": -2.77}, {"name": "首发经济", "change_pct": -3.15}]}, {"code": "603893", "name": "瑞芯微", "hot_rank": 59, "hot_rank_chg": -23, "stock_cnt": 5786, "price": "219.70", "change": "-9.61", "market_id": "17", "circulate_market_value": "93009720000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002195", "name": "岩山科技", "hot_rank": 60, "hot_rank_chg": -36, "stock_cnt": 5786, "price": "5.95", "change": "3.30", "market_id": "33", "circulate_market_value": "33414209000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "国产软件", "change_pct": -1.57}, {"name": "无人驾驶", "change_pct": -1.66}, {"name": "人工智能", "change_pct": -1.89}, {"name": "网络安全", "change_pct": -1.06}, {"name": "大数据", "change_pct": -1.65}, {"name": "脑科学/脑机接口", "change_pct": -2.12}, {"name": "百度概念股", "change_pct": -1.65}, {"name": "阿里巴巴概念股", "change_pct": -2.0}, {"name": "腾讯概念股", "change_pct": -1.86}, {"name": "字节跳动概念股", "change_pct": -2.13}, {"name": "华为鸿蒙", "change_pct": -1.83}, {"name": "自动刹车", "change_pct": -0.99}, {"name": "AI PC", "change_pct": -2.46}, {"name": "华为产业链", "change_pct": -1.88}, {"name": "AI大模型/智能体", "change_pct": -1.84}, {"name": "短剧/互动影游", "change_pct": -2.05}, {"name": "AI医疗", "change_pct": -1.75}, {"name": "区块链", "change_pct": -1.65}]}, {"code": "603080", "name": "新疆火炬", "hot_rank": 61, "hot_rank_chg": 172, "stock_cnt": 5786, "price": "23.99", "change": "0.46", "market_id": "17", "circulate_market_value": "3394585000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "300324", "name": "旋极信息", "hot_rank": 62, "hot_rank_chg": -44, "stock_cnt": 5786, "price": "6.42", "change": "-5.17", "market_id": "33", "circulate_market_value": "10978093100.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "泛在电力物联网", "change_pct": -1.01}, {"name": "数字孪生", "change_pct": -1.83}, {"name": "半导体", "change_pct": -1.42}, {"name": "国产软件", "change_pct": -1.57}, {"name": "人工智能", "change_pct": -1.89}, {"name": "网络安全", "change_pct": -1.06}, {"name": "云计算数据中心", "change_pct": -1.73}, {"name": "大飞机", "change_pct": -2.14}, {"name": "北斗导航", "change_pct": -2.54}, {"name": "军民融合", "change_pct": -1.95}, {"name": "京津冀", "change_pct": -1.94}, {"name": "物联网", "change_pct": -1.61}, {"name": "大数据", "change_pct": -1.65}, {"name": "智慧城市", "change_pct": -1.8}, {"name": "电子发票", "change_pct": -2.33}, {"name": "军工", "change_pct": -2.0}, {"name": "无人机", "change_pct": -2.32}, {"name": "智能制造", "change_pct": -1.24}, {"name": "工业互联网", "change_pct": -1.38}, {"name": "独角兽", "change_pct": 0.85}, {"name": "数字经济", "change_pct": -1.55}, {"name": "国产芯片", "change_pct": -1.79}, {"name": "腾讯概念股", "change_pct": -1.86}, {"name": "信创", "change_pct": -1.4}, {"name": "BIPV概念", "change_pct": -2.01}, {"name": "航天", "change_pct": -2.14}, {"name": "数字人民币", "change_pct": -1.52}, {"name": "智慧政务", "change_pct": -1.68}, {"name": "医疗信息化", "change_pct": -1.88}, {"name": "云游戏", "change_pct": -2.2}, {"name": "华为产业链", "change_pct": -1.88}, {"name": "物理AI", "change_pct": -2.05}, {"name": "时空大数据", "change_pct": -2.65}, {"name": "AI算力芯片", "change_pct": -2.03}, {"name": "军工信息化", "change_pct": -2.23}, {"name": "财税改革", "change_pct": -1.02}, {"name": "区块链", "change_pct": -1.65}]}, {"code": "002771", "name": "真视通", "hot_rank": 63, "hot_rank_chg": 21, "stock_cnt": 5786, "price": "15.19", "change": "-2.63", "market_id": "33", "circulate_market_value": "2743197900.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "603919", "name": "金徽酒", "hot_rank": 64, "hot_rank_chg": 11, "stock_cnt": 5786, "price": "18.80", "change": "-4.03", "market_id": "17", "circulate_market_value": "9536487900.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600127", "name": "金健米业", "hot_rank": 65, "hot_rank_chg": 4, "stock_cnt": 5786, "price": "8.52", "change": "-6.48", "market_id": "17", "circulate_market_value": "5467993000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "乳业（奶粉）", "change_pct": -4.16}, {"name": "农业种植", "change_pct": -2.94}, {"name": "湖南国企改革", "change_pct": -2.2}, {"name": "乡村振兴", "change_pct": -1.59}, {"name": "休闲食品", "change_pct": -2.95}, {"name": "食品", "change_pct": -2.44}, {"name": "食品安全", "change_pct": -1.5}, {"name": "社区团购", "change_pct": -3.18}, {"name": "大农业", "change_pct": -1.94}, {"name": "预制菜", "change_pct": -2.18}, {"name": "人造肉", "change_pct": -2.74}, {"name": "国企改革", "change_pct": -1.45}]}, {"code": "301661", "name": "猎奇智能", "hot_rank": 66, "hot_rank_chg": -39, "stock_cnt": 5786, "price": "442.00", "change": "-4.12", "market_id": "33", "circulate_market_value": "4040328200.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "603112", "name": "华翔股份", "hot_rank": 67, "hot_rank_chg": 249, "stock_cnt": 5786, "price": "19.74", "change": "2.92", "market_id": "17", "circulate_market_value": "10553133100.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002226", "name": "江南化工", "hot_rank": 68, "hot_rank_chg": -28, "stock_cnt": 5786, "price": "5.79", "change": "-6.31", "market_id": "33", "circulate_market_value": "15337236000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "央企改革", "change_pct": -1.32}, {"name": "一带一路", "change_pct": -1.43}, {"name": "人工智能", "change_pct": -1.89}, {"name": "军工集团", "change_pct": -2.03}, {"name": "民爆", "change_pct": -2.89}, {"name": "风电", "change_pct": -1.11}, {"name": "汽车零部件", "change_pct": -0.92}, {"name": "军工", "change_pct": -2.0}, {"name": "独角兽", "change_pct": 0.85}, {"name": "国企改革", "change_pct": -1.45}, {"name": "中国特化集团概念", "change_pct": -3.34}, {"name": "雅江电站概念股", "change_pct": -1.36}]}, {"code": "002338", "name": "奥普光电", "hot_rank": 69, "hot_rank_chg": 290, "stock_cnt": 5786, "price": "44.85", "change": "10.01", "market_id": "33", "circulate_market_value": "10764000000.00", "change_type": "1", "change_section": "2", "change_days": "2", "change_reason": "高端装备智能制造园区"}, {"code": "300750", "name": "宁德时代", "hot_rank": 70, "hot_rank_chg": -35, "stock_cnt": 5786, "price": "200.23", "change": "-0.51", "market_id": "33", "circulate_market_value": "853103360000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600722", "name": "金牛化工", "hot_rank": 71, "hot_rank_chg": -19, "stock_cnt": 5786, "price": "12.42", "change": "-7.04", "market_id": "17", "circulate_market_value": "8449570400.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "甲醇", "change_pct": -1.25}, {"name": "强势人气股", "change_pct": -1.54}, {"name": "风电", "change_pct": -1.11}, {"name": "雄安新区", "change_pct": -1.97}, {"name": "煤化工", "change_pct": -1.31}]}, {"code": "000409", "name": "云鼎科技", "hot_rank": 72, "hot_rank_chg": 63, "stock_cnt": 5786, "price": "10.01", "change": "3.20", "market_id": "33", "circulate_market_value": "5916620600.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "国产软件", "change_pct": -1.57}, {"name": "5G", "change_pct": -2.09}, {"name": "强势人气股", "change_pct": -1.54}, {"name": "人工智能", "change_pct": -1.89}, {"name": "云计算数据中心", "change_pct": -1.73}, {"name": "北斗导航", "change_pct": -2.54}, {"name": "军民融合", "change_pct": -1.95}, {"name": "山东国企改革", "change_pct": -1.62}, {"name": "军工", "change_pct": -2.0}, {"name": "智能制造", "change_pct": -1.24}, {"name": "工业互联网", "change_pct": -1.38}, {"name": "数字经济", "change_pct": -1.55}, {"name": "腾讯概念股", "change_pct": -1.86}, {"name": "华为昇腾", "change_pct": -2.35}, {"name": "东数西算/算力", "change_pct": -1.93}, {"name": "数据要素", "change_pct": -1.62}, {"name": "国企改革", "change_pct": -1.45}, {"name": "华为鸿蒙", "change_pct": -1.83}, {"name": "华为产业链", "change_pct": -1.88}, {"name": "煤矿安全", "change_pct": -0.84}, {"name": "时空大数据", "change_pct": -2.65}, {"name": "AI大模型/智能体", "change_pct": -1.84}, {"name": "智能电网", "change_pct": -1.16}, {"name": "多模态", "change_pct": -1.83}]}, {"code": "000889", "name": "中嘉博创", "hot_rank": 73, "hot_rank_chg": 24, "stock_cnt": 5786, "price": "3.84", "change": "-6.11", "market_id": "33", "circulate_market_value": "3340029900.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "金融科技", "change_pct": -1.69}, {"name": "强势人气股", "change_pct": -1.54}, {"name": "5G消息/RCS", "change_pct": -2.39}, {"name": "华为产业链", "change_pct": -1.88}, {"name": "Kimi概念", "change_pct": -2.23}, {"name": "智谱AI", "change_pct": -2.37}, {"name": "区块链", "change_pct": -1.65}]}, {"code": "300394", "name": "天孚通信", "hot_rank": 74, "hot_rank_chg": -49, "stock_cnt": 5786, "price": "134.16", "change": "-4.17", "market_id": "33", "circulate_market_value": "146018140000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "001255", "name": "博菲电气", "hot_rank": 75, "hot_rank_chg": 131, "stock_cnt": 5786, "price": "30.69", "change": "10.00", "market_id": "33", "circulate_market_value": "2369691000.00", "change_type": "1", "change_section": "5", "change_days": "4", "change_reason": "绝缘材料"}, {"code": "688836", "name": "宇树科技", "hot_rank": 76, "hot_rank_chg": -53, "stock_cnt": 5786, "price": "713.51", "change": "-3.48", "market_id": "17", "circulate_market_value": "21467889000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "605179", "name": "一鸣食品", "hot_rank": 77, "hot_rank_chg": 71, "stock_cnt": 5786, "price": "19.06", "change": "-3.15", "market_id": "17", "circulate_market_value": "7643060000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "000995", "name": "皇台酒业", "hot_rank": 78, "hot_rank_chg": -14, "stock_cnt": 5786, "price": "17.09", "change": "-1.84", "market_id": "33", "circulate_market_value": "3031902700.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002069", "name": "獐子岛", "hot_rank": 79, "hot_rank_chg": 125, "stock_cnt": 5786, "price": "4.07", "change": "-4.46", "market_id": "33", "circulate_market_value": "2890579900.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "振兴东北", "change_pct": -1.89}, {"name": "食品", "change_pct": -2.44}, {"name": "预制菜", "change_pct": -2.18}, {"name": "水产养殖", "change_pct": -3.3}, {"name": "地摊经济", "change_pct": -2.77}]}, {"code": "000823", "name": "超声电子", "hot_rank": 80, "hot_rank_chg": 16, "stock_cnt": 5786, "price": "19.93", "change": "0.15", "market_id": "33", "circulate_market_value": "11856998100.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600206", "name": "有研新材", "hot_rank": 81, "hot_rank_chg": -28, "stock_cnt": 5786, "price": "41.24", "change": "-4.05", "market_id": "17", "circulate_market_value": "34911859000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600838", "name": "上海九百", "hot_rank": 82, "hot_rank_chg": 97, "stock_cnt": 5786, "price": "8.70", "change": "-6.65", "market_id": "17", "circulate_market_value": "3487673200.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "上海国企改革", "change_pct": -1.69}, {"name": "新零售", "change_pct": -3.18}, {"name": "强势人气股", "change_pct": -1.54}, {"name": "物业管理", "change_pct": -3.09}, {"name": "国企改革", "change_pct": -1.45}, {"name": "地摊经济", "change_pct": -2.77}]}, {"code": "002164", "name": "宁波东力", "hot_rank": 83, "hot_rank_chg": -4, "stock_cnt": 5786, "price": "27.59", "change": "10.01", "market_id": "33", "circulate_market_value": "13236996200.00", "change_type": "1", "change_section": "13", "change_days": "7", "change_reason": "精密减速器"}, {"code": "600418", "name": "江淮汽车", "hot_rank": 84, "hot_rank_chg": -6, "stock_cnt": 5786, "price": "18.40", "change": "-3.87", "market_id": "17", "circulate_market_value": "41476879000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "300339", "name": "润和软件", "hot_rank": 85, "hot_rank_chg": -63, "stock_cnt": 5786, "price": "40.82", "change": "-4.25", "market_id": "33", "circulate_market_value": "31745170000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "603118", "name": "共进股份", "hot_rank": 86, "hot_rank_chg": -31, "stock_cnt": 5786, "price": "14.86", "change": "-2.62", "market_id": "17", "circulate_market_value": "11698927400.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "601138", "name": "工业富联", "hot_rank": 87, "hot_rank_chg": -22, "stock_cnt": 5786, "price": "37.46", "change": "-3.20", "market_id": "17", "circulate_market_value": "743359700000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002281", "name": "光迅科技", "hot_rank": 88, "hot_rank_chg": -21, "stock_cnt": 5786, "price": "106.12", "change": "-2.10", "market_id": "33", "circulate_market_value": "83413477000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002104", "name": "恒宝股份", "hot_rank": 89, "hot_rank_chg": -38, "stock_cnt": 5786, "price": "9.53", "change": "-3.64", "market_id": "33", "circulate_market_value": "5790634300.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "车联网/车路云", "change_pct": -1.5}, {"name": "一带一路", "change_pct": -1.43}, {"name": "金融科技", "change_pct": -1.69}, {"name": "移动支付", "change_pct": -1.53}, {"name": "物联网", "change_pct": -1.61}, {"name": "数字经济", "change_pct": -1.55}, {"name": "电子身份证", "change_pct": -1.4}, {"name": "ETC", "change_pct": -1.54}, {"name": "数字人民币", "change_pct": -1.52}, {"name": "智慧政务", "change_pct": -1.68}, {"name": "eSIM", "change_pct": -2.2}, {"name": "华为产业链", "change_pct": -1.88}, {"name": "区块链", "change_pct": -1.65}, {"name": "RWA", "change_pct": -2.3}]}, {"code": "002467", "name": "二六三", "hot_rank": 90, "hot_rank_chg": 213, "stock_cnt": 5786, "price": "4.54", "change": "-1.52", "market_id": "33", "circulate_market_value": "6209792900.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "一带一路", "change_pct": -1.43}, {"name": "人工智能", "change_pct": -1.89}, {"name": "云计算数据中心", "change_pct": -1.73}, {"name": "直播/短视频", "change_pct": -2.51}, {"name": "物联网", "change_pct": -1.61}, {"name": "教育", "change_pct": -2.23}, {"name": "小米概念股", "change_pct": -1.94}, {"name": "数字经济", "change_pct": -1.55}, {"name": "腾讯概念股", "change_pct": -1.86}, {"name": "信创", "change_pct": -1.4}, {"name": "元宇宙", "change_pct": -2.41}, {"name": "虚拟数字人", "change_pct": -2.31}, {"name": "东数西算/算力", "change_pct": -1.93}, {"name": "web3.0", "change_pct": -2.07}, {"name": "AIGC概念", "change_pct": -2.23}, {"name": "教育信息化", "change_pct": -2.15}, {"name": "在线教育", "change_pct": -3.42}, {"name": "智慧政务", "change_pct": -1.68}, {"name": "华为鸿蒙", "change_pct": -1.83}, {"name": "网红/MCN", "change_pct": -2.5}, {"name": "远程办公", "change_pct": -1.81}, {"name": "5G消息/RCS", "change_pct": -2.39}, {"name": "词元概念/Token", "change_pct": -1.93}, {"name": "算力租赁", "change_pct": -2.19}, {"name": "AI大模型/智能体", "change_pct": -1.84}, {"name": "智谱AI", "change_pct": -2.37}, {"name": "区块链", "change_pct": -1.65}]}, {"code": "002436", "name": "兴森科技", "hot_rank": 91, "hot_rank_chg": -45, "stock_cnt": 5786, "price": "30.73", "change": "-4.24", "market_id": "33", "circulate_market_value": "46645945000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002149", "name": "西部材料", "hot_rank": 92, "hot_rank_chg": 21, "stock_cnt": 5786, "price": "30.11", "change": "-2.24", "market_id": "33", "circulate_market_value": "14697869000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002724", "name": "海洋王", "hot_rank": 93, "hot_rank_chg": 41, "stock_cnt": 5786, "price": "10.44", "change": "10.01", "market_id": "33", "circulate_market_value": "5920859600.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "专业照明", "xgb_concepts": [{"name": "石墨烯", "change_pct": -2.26}, {"name": "军民融合", "change_pct": -1.95}, {"name": "物联网", "change_pct": -1.61}, {"name": "LED", "change_pct": -1.81}, {"name": "军工", "change_pct": -2.0}, {"name": "智慧灯杆", "change_pct": -1.14}, {"name": "海洋经济", "change_pct": -1.46}]}, {"code": "002081", "name": "金螳螂", "hot_rank": 94, "hot_rank_chg": -11, "stock_cnt": 5786, "price": "4.38", "change": "-5.40", "market_id": "33", "circulate_market_value": "11618171500.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "强势人气股", "change_pct": -1.54}, {"name": "装修装饰", "change_pct": -2.42}, {"name": "装配式建筑", "change_pct": -2.26}, {"name": "破净股", "change_pct": -1.6}, {"name": "航天", "change_pct": -2.14}, {"name": "旧改", "change_pct": -2.5}]}, {"code": "603051", "name": "鹿山新材", "hot_rank": 95, "hot_rank_chg": 214, "stock_cnt": 5786, "price": "28.91", "change": "7.79", "market_id": "17", "circulate_market_value": "4672807000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "603273", "name": "天元智能", "hot_rank": 96, "hot_rank_chg": 224, "stock_cnt": 5786, "price": "15.09", "change": "3.85", "market_id": "17", "circulate_market_value": "3233989200.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "603708", "name": "家家悦", "hot_rank": 97, "hot_rank_chg": -2, "stock_cnt": 5786, "price": "10.42", "change": "-9.55", "market_id": "17", "circulate_market_value": "6451109900.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "新零售", "change_pct": -3.18}, {"name": "社区团购", "change_pct": -3.18}, {"name": "大消费", "change_pct": -1.31}]}, {"code": "600715", "name": "文投控股", "hot_rank": 98, "hot_rank_chg": 13, "stock_cnt": 5786, "price": "2.07", "change": "-4.61", "market_id": "17", "circulate_market_value": "5925110500.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "手游", "change_pct": -2.19}, {"name": "强势人气股", "change_pct": -1.54}, {"name": "游戏", "change_pct": -2.34}, {"name": "影视", "change_pct": -0.92}, {"name": "低价股", "change_pct": -2.08}, {"name": "国企改革", "change_pct": -1.45}, {"name": "短剧/互动影游", "change_pct": -2.05}, {"name": "AI视频", "change_pct": -2.04}]}, {"code": "301313", "name": "凡拓数创", "hot_rank": 99, "hot_rank_chg": -58, "stock_cnt": 5786, "price": "81.37", "change": "-2.91", "market_id": "33", "circulate_market_value": "6401704600.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600371", "name": "万向德农", "hot_rank": 100, "hot_rank_chg": 2, "stock_cnt": 5786, "price": "13.00", "change": "-5.11", "market_id": "17", "circulate_market_value": "3803514000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}];
const LIMIT_UP_POOL = [];
const RISK_STOCKS = {"688130": "[立案调查] 晶华微：晶华微关于立案调查进展暨风险提示公告", "688613": "[立案调查] 奥精医疗：奥精医疗：关于立案调查进展暨风险提示公告", "920964": "[立案调查] [临时公告]润农节水:关于公司董事、常务副总经理被立案调查和留置的公告", "524990": "[立案调查] 26宏桂02：申万宏源证券有限公司关于广西宏桂资本运营集团有限公司高级管理人员被", "524505": "[立案调查] 25宏桂01：申万宏源证券有限公司关于广西宏桂资本运营集团有限公司高级管理人员被", "524784": "[立案调查] 26宏桂01：申万宏源证券有限公司关于广西宏桂资本运营集团有限公司高级管理人员被", "524583": "[立案调查] 25宏桂02：申万宏源证券有限公司关于广西宏桂资本运营集团有限公司高级管理人员被", "300347": "[立案调查] 泰格医药：关于公司实际控制人被中国证券监督管理委员会立案调查的进展公告", "688121": "[立案调查] *ST卓然：关于公司立案调查进展暨退市风险提示公告", "002731": "[立案调查] *ST萃华：关于立案调查进展暨未在规定期限内披露定期报告暨股票可能被终止上市的第", "603922": "[立案调查] ST金鸿顺：金鸿顺关于立案调查进展暨风险提示公告", "603199": "[立案调查] 九华旅游：九华旅游关于副总经理被立案审查调查并留置的公告", "301139": "[立案调查] 元道通信：关于立案调查进展暨风险提示的公告", "688496": "[立案调查] 清越科技：清越科技关于立案调查进展暨风险提示公告", "603008": "[立案调查] 喜临门：喜临门健康睡眠科技股份公司关于立案调查进展暨风险提示公告", "524341": "[立案调查] 25蓉环KV2：东方金诚国际信用评估有限公司关于成都环境投资集团有限公司副董事长", "524488": "[立案调查] 25蓉环YK1：东方金诚国际信用评估有限公司关于成都环境投资集团有限公司副董事长", "920305": "[立案调查] [临时公告]*ST云创:关于公司股票可能被终止上市暨立案调查进展的第六次风险提示", "000638": "[立案调查] *ST万方：关于立案调查进展暨风险提示公告", "524256": "[立案调查] 25蓉环G1：关于成都环境投资集团有限公司副董事长、董事会秘书接受立案调查与留置", "524697": "[立案调查] 26蓉环V1：关于成都环境投资集团有限公司副董事长、董事会秘书接受立案调查与留置", "920370": "[立案调查] [临时公告]新安洁:关于董事长被立案调查和留置的公告", "603169": "[立案调查] 兰石重装：兰石重装关于公司副总经理被留置并立案调查的公告", "300391": "[立案调查] *ST长药：关于立案调查进展暨风险提示公告", "300344": "[立案调查] ST立方：关于立案调查事项进展暨风险提示的公告", "600581": "[立案调查] 八一钢铁：八一钢铁关于中国证券监督管理委员会对控股股东立案调查的公告", "603388": "[立案调查] *ST元成：元成环境股份有限公司关于立案调查进展暨风险提示公告", "300379": "[立案调查] *ST东通：关于立案调查进展暨风险提示公告", "688692": "[立案调查] 达梦数据：关于公司董事兼高级副总经理被立案调查的公告", "000851": "[立案调查] *ST高鸿：关于立案调查进展暨风险提示公告", "300900": "[立案调查] 广联航空：中证鹏元关于关注广联航空工业股份有限公司控股股东、实际控制人、董事长被", "300276": "[立案调查] 三丰智能：关于公司董事被立案调查的公告", "600200": "[立案调查] *ST苏吴：江苏吴中医药发展股份有限公司关于立案调查进展暨风险提示公告", "920023": "[行政处罚事先告知书] [临时公告]*ST田野:关于公司及相关当事人收到中国证券监督管理委员会广西监管局", "148759": "[行政处罚事先告知书] 24天材K3：中信证券股份有限公司关于天山材料股份有限公司及相关当事人收到《行政", "000877": "[行政处罚事先告知书] 天山股份：中信证券股份有限公司关于天山材料股份有限公司及相关当事人收到《行政处罚", "148712": "[行政处罚事先告知书] 24天山K1：中信证券股份有限公司关于天山材料股份有限公司及相关当事人收到《行政", "600476": "[行政处罚事先告知书] *ST湘邮：湖南湘邮科技股份有限公司关于收到中国证券监督管理委员会湖南监管局《行", "002963": "[行政处罚事先告知书] 豪尔赛：关于收到《行政处罚事先告知书》的公告", "300663": "[行政处罚事先告知书] 科蓝软件：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "000820": "[行政处罚事先告知书] 神雾节能：关于收到《行政处罚事先告知书》的公告", "688225": "[行政处罚事先告知书] 亚信集团：关于公司财务总监因非本公司事项收到行政处罚事先告知书暨辞去职务的公告", "300670": "[行政处罚事先告知书] 大烨智能：关于收到《行政处罚事先告知书》的公告", "300500": "[行政处罚事先告知书] 启迪设计：关于收到中国证券监督管理委员会江苏监管局《行政处罚事先告知书》的公告", "301030": "[行政处罚事先告知书] *ST仕净：关于收到《行政处罚事先告知书》的公告", "688033": "[行政处罚事先告知书] *ST天宜：关于公司收到中国证券监督管理委员会北京监管局《行政处罚事先告知书》的", "000892": "[行政处罚事先告知书] 欢瑞世纪：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "920249": "[行政处罚事先告知书] [临时公告]利尔达:关于公司及相关当事人收到中国证券监督管理委员会浙江监管局行政", "000593": "[行政处罚事先告知书] 德龙汇能：关于公司董事长因非本公司事项收到《行政处罚事先告知书》的公告", "002855": "[行政处罚事先告知书] 捷荣技术：关于收到《行政处罚事先告知书》的补充公告", "300169": "[行政处罚事先告知书] 天晟新材：关于收到《行政处罚事先告知书》的公告", "603599": "[行政处罚事先告知书] 广信股份：关于控股股东收到行政处罚事先告知书的公告", "002535": "[行政处罚事先告知书] 林州重机：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "002717": "[行政处罚事先告知书] *ST岭南：关于收到万安县住房和城乡建设局《行政处罚事先告知书》的公告", "600095": "[行政处罚事先告知书] 湘财股份：湘财股份关于子公司收到中国证券监督管理委员会湖南监管局行政处罚事先告知", "002670": "[行政处罚事先告知书] 国盛证券：关于公司及相关当事人收到《行政处罚事先告知书》及《行政监管措施事先告知", "000909": "[行政处罚事先告知书] *ST数源：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "002424": "[行政处罚事先告知书] ST百灵：关于实际控制人收到《行政处罚事先告知书》的公告", "603828": "[行政处罚事先告知书] *ST利达：柯利达关于收到中国证券监督管理委员会江苏监管局《行政处罚事先告知书》", "603363": "[行政处罚事先告知书] 傲农生物：福建傲农生物科技集团股份有限公司关于公司及相关当事人收到中国证券监督管", "301117": "[行政处罚事先告知书] 佳缘科技：关于收到《行政处罚事先告知书》的公告", "600080": "[行政处罚事先告知书] ST金花：金花企业（集团）股份有限公司关于公司董事长收到中国证券监督管理委员会陕", "600299": "[行政处罚事先告知书] 安迪苏：安迪苏关于公司副总经理因非本公司事项收到行政处罚事先告知书的公告", "002779": "[行政处罚事先告知书] 中坚科技：关于收到中国证券监督管理委员会浙江监管局行政处罚事先告知书的公告", "300152": "[行政处罚事先告知书] *ST动力：关于公司及相关人员收到河北监管局行政处罚事先告知书的公告", "603773": "[行政处罚事先告知书] 沃格光电：江西沃格光电集团股份有限公司关于控股股东、实际控制人及持股5%以上股东", "002536": "[行政处罚事先告知书] 飞龙股份：关于独立董事因非本公司事项收到《行政处罚事先告知书》的公告", "002108": "[行政处罚事先告知书] 沧州明珠：沧州明珠关于独立董事因非本公司事项收到《行政处罚事先告知书》的公告", "600530": "[行政处罚事先告知书] 交大昂立：关于收到《行政处罚事先告知书》的公告", "600439": "[行政处罚事先告知书] 瑞贝卡：关于收到《行政处罚事先告知书》的公告", "603300": "[行政处罚事先告知书] 海南华铁：浙江海控南科华铁数智科技股份有限公司关于收到《行政处罚事先告知书》的公", "300278": "[行政处罚事先告知书] 华昌达：关于公司董事长因非本公司事项收到《行政处罚事先告知书》的公告", "603717": "[行政处罚事先告知书] 天域生物：关于实际控制人收到中国证券监督管理委员会行政处罚事先告知书的公告", "002528": "[行政处罚事先告知书] *ST英飞：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "000911": "[行政处罚事先告知书] *ST广糖：广西农投糖业集团股份有限公司关于公司及相关当事人收到《行政处罚事先告", "600735": "[行政处罚事先告知书] ST新华锦：新华锦关于收到《行政处罚事先告知书》的公告", "300716": "[行政处罚事先告知书] *ST泉为：关于收到《行政处罚事先告知书》的公告", "002759": "[行政处罚事先告知书] 天际股份：关于收到《行政处罚事先告知书》的公告", "002342": "[行政处罚事先告知书] 巨力索具：关于收到中国证券监督管理委员会河北监管局《行政处罚事先告知书》的公告", "600525": "[行政处罚事先告知书] ST长园：关于收到《行政处罚事先告知书》的公告", "300087": "[行政处罚事先告知书] 荃银高科：关于收到《行政处罚事先告知书》的公告", "688793": "[行政处罚事先告知书] 倍轻松：关于实际控制人收到《行政处罚事先告知书》的公告", "002217": "[行政处罚事先告知书] 合力泰：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "300096": "[行政处罚事先告知书] ST易联众：关于收到《行政处罚事先告知书》的公告", "688189": "[行政处罚事先告知书] 南新制药：关于收到《行政处罚事先告知书》的公告", "300831": "[行政处罚事先告知书] 派瑞股份：关于收到《行政处罚事先告知书》的公告", "000716": "[行政处罚事先告知书] 黑芝麻：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "603733": "[行政处罚事先告知书] 仙鹤股份：仙鹤股份有限公司关于实际控制人之一收到行政处罚事先告知书的公告", "605199": "[行政处罚事先告知书] ST葫芦娃：葫芦娃关于收到中国证券监督管理委员会海南监管局《行政处罚事先告知书》", "600850": "[行政处罚事先告知书] 电科数字：中电科数字技术股份有限公司关于收到中国证券监督管理委员会上海监管局《行", "300163": "[行政处罚事先告知书] 先锋新材：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "002193": "[行政处罚事先告知书] 如意集团：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "601718": "[行政处罚事先告知书] 际华集团：际华集团关于收到中国证券监督管理委员会行政处罚事先告知书的公告", "000567": "[行政处罚事先告知书] 海德股份：关于公司及相关人员收到《行政处罚事先告知书》的公告", "600157": "[行政处罚事先告知书] 永泰能源：永泰能源集团股份有限公司关于公司实际控制人因非本公司事项收到中国证券监", "300201": "[行政处罚事先告知书] 海伦哲：关于第一大股东之控股股东及其实际控制人因非本公司事项收到《行政处罚事先告", "601212": "[行政处罚事先告知书] 白银有色：白银有色集团股份有限公司关于公司董事长因非本公司事项收到《行政处罚事先", "688270": "[行政处罚事先告知书] 臻镭科技：浙江臻镭科技股份有限公司关于收到《行政处罚事先告知书》的公告", "603377": "[行政处罚事先告知书] ST东时：关于实际控制人收到北京证监局《行政处罚事先告知书》的公告", "300205": "[行政处罚事先告知书] *ST天喻：关于收到中国证券监督管理委员会湖北监管局《行政处罚事先告知书》的公告", "600082": "[行政处罚事先告知书] 海泰发展：天津海泰科技发展股份有限公司关于收到中国证券监督管理委员会天津监管局《", "600599": "[行政处罚事先告知书] *ST熊猫：*ST熊猫关于收到中国证监会湖南监管局《行政处罚事先告知书》的公告", "600759": "[行政处罚事先告知书] 洲际油气：洲际油气股份有限公司关于公司股东收到行政处罚事先告知书的公告", "002598": "[行政处罚事先告知书] 山东章鼓：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "300081": "[行政处罚事先告知书] 恒信东方：关于收到中国证券监督管理委员会北京监管局《行政处罚事先告知书》的公告", "002159": "[行政处罚事先告知书] 三特索道：关于公司及相关责任人收到《行政处罚事先告知书》的公告", "002538": "[行政处罚事先告知书] 司尔特：关于公司及相关当事人收到中国证监会安徽监管局《行政处罚及市场禁入事先告知", "600481": "[行政处罚事先告知书] 双良节能：双良节能系统股份有限公司关于公司及控股股东收到行政处罚事先告知书的公告", "688209": "[行政处罚事先告知书] 英集芯：英集芯关于收到《行政处罚事先告知书》的公告", "300209": "[行政处罚事先告知书] 行云科技：关于股东收到《行政处罚事先告知书》的公告", "603789": "[行政处罚事先告知书] *ST星农：*ST星农关于收到《行政处罚事先告知书》的公告", "300796": "[行政处罚事先告知书] 贝斯美：关于实际控制人收到《行政处罚事先告知书》的公告", "601162": "[行政处罚事先告知书] 天风证券：天风证券股份有限公司关于收到中国证券监督管理委员会福建监管局《行政处罚", "300111": "[行政处罚事先告知书] 向日葵：关于收到《行政处罚事先告知书》的公告", "688575": "[行政处罚事先告知书] 亚辉龙：关于收到行政处罚事先告知书的公告", "603398": "[行政处罚事先告知书] *ST沐邦：江西沐邦高科股份有限公司关于公司及相关当事人收到《行政处罚事先告知书", "600753": "[行政处罚事先告知书] *ST海钦：海钦股份关于收到《行政处罚事先告知书》的公告", "002512": "[行政处罚事先告知书] 达华智能：关于收到中国证券监督管理委员会福建监管局《行政处罚事先告知书》的公告", "688005": "[行政处罚事先告知书] 容百科技：关于收到《行政处罚事先告知书》的公告", "603421": "[行政处罚事先告知书] 鼎信通讯：鼎信通讯关于公司董事兼副总经理收到行政处罚事先告知书的公告"};