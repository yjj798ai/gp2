const UPDATE_TIME = "2026-11-30 05:50";
const THS_HOT = [
  {
    "name": "华为昇腾",
    "rise": 6.08,
    "rate": 0,
    "tag": "17家涨停",
    "hotTag": "10天8次上榜",
    "rankChg": 0,
    "etfName": "软件ETF",
    "code": "886058"
  },
  {
    "name": "人形机器人",
    "rise": 5.4,
    "rate": 0,
    "tag": "33家涨停",
    "hotTag": "连续32天上榜",
    "rankChg": 0,
    "etfName": "机器人ETF",
    "code": "886069"
  },
  {
    "name": "华为盘古",
    "rise": 6.65,
    "rate": 0,
    "tag": "7家涨停",
    "hotTag": "",
    "rankChg": 0,
    "etfName": "软件ETF",
    "code": "886094"
  },
  {
    "name": "算力租赁",
    "rise": 4.11,
    "rate": 0,
    "tag": "15家涨停",
    "hotTag": "连续18天上榜",
    "rankChg": 0,
    "etfName": "创业板算力ETF",
    "code": "886050"
  },
  {
    "name": "国家大基金持股",
    "rise": 6.92,
    "rate": 0,
    "tag": "3家涨停",
    "hotTag": "10天9次上榜",
    "rankChg": 0,
    "etfName": "芯片ETF",
    "code": "885893"
  },
  {
    "name": "机器人概念",
    "rise": 4.24,
    "rate": 0,
    "tag": "61家涨停",
    "hotTag": "连续31天上榜",
    "rankChg": 2,
    "etfName": "机器人ETF",
    "code": "885517"
  },
  {
    "name": "光刻机",
    "rise": 7.21,
    "rate": 0,
    "tag": "3家涨停",
    "hotTag": "10天9次上榜",
    "rankChg": -1,
    "etfName": "半导体设备ETF",
    "code": "886054"
  },
  {
    "name": "共封装光学(CPO)",
    "rise": 5.27,
    "rate": 0,
    "tag": "17家涨停",
    "hotTag": "连续340天上榜",
    "rankChg": -1,
    "etfName": "科创创业人工智能ETF",
    "code": "886033"
  },
  {
    "name": "东数西算(算力)",
    "rise": 4.7,
    "rate": 0,
    "tag": "36家涨停",
    "hotTag": "10天10次上榜",
    "rankChg": 0,
    "etfName": "创业板算力ETF",
    "code": "885957"
  },
  {
    "name": "存储芯片",
    "rise": 6.26,
    "rate": 0,
    "tag": "12家涨停",
    "hotTag": "连续293天上榜",
    "rankChg": 0,
    "etfName": "芯片ETF",
    "code": "886042"
  },
  {
    "name": "PCB概念",
    "rise": 4.4,
    "rate": 0,
    "tag": "11家涨停",
    "hotTag": "连续163天上榜",
    "rankChg": 0,
    "etfName": "消费电子ETF",
    "code": "885959"
  },
  {
    "name": "工业母机",
    "rise": 6.11,
    "rate": 0,
    "tag": "13家涨停",
    "hotTag": "首次上榜",
    "rankChg": 1,
    "etfName": "机器人ETF",
    "code": "885930"
  },
  {
    "name": "商业航天",
    "rise": 4.13,
    "rate": 0,
    "tag": "18家涨停",
    "hotTag": "连续269天上榜",
    "rankChg": -1,
    "etfName": "卫星ETF",
    "code": "886078"
  },
  {
    "name": "华为概念",
    "rise": 4.04,
    "rate": 0,
    "tag": "53家涨停",
    "hotTag": "5天3次上榜",
    "rankChg": 0,
    "etfName": "通信ETF",
    "code": "885806"
  },
  {
    "name": "创新药",
    "rise": 1.59,
    "rate": 0,
    "tag": "2家涨停",
    "hotTag": "连续170天上榜",
    "rankChg": 0,
    "etfName": "科创创新药ETF",
    "code": "886015"
  },
  {
    "name": "AI应用",
    "rise": 3.42,
    "rate": 0,
    "tag": "28家涨停",
    "hotTag": "连续98天上榜",
    "rankChg": 0,
    "etfName": "软件ETF",
    "code": "886108"
  },
  {
    "name": "华为欧拉",
    "rise": 6.79,
    "rate": 0,
    "tag": "6家涨停",
    "hotTag": "5天3次上榜",
    "rankChg": 0,
    "etfName": "工业软件ETF",
    "code": "885982"
  },
  {
    "name": "光刻胶",
    "rise": 4.67,
    "rate": 0,
    "tag": "4家涨停",
    "hotTag": "连续11天上榜",
    "rankChg": 1,
    "etfName": "半导体设备ETF",
    "code": "885864"
  },
  {
    "name": "芯片概念",
    "rise": 4.96,
    "rate": 0,
    "tag": "47家涨停",
    "hotTag": "连续50天上榜",
    "rankChg": -1,
    "etfName": "芯片ETF",
    "code": "885756"
  },
  {
    "name": "猪肉",
    "rise": 1.25,
    "rate": 0,
    "tag": "",
    "hotTag": "连续33天上榜",
    "rankChg": 0,
    "etfName": "农牧渔ETF",
    "code": "885573"
  }
];
const THS_EVENTS = [
  {
    "title": "特斯拉拟收购德国机床制造商 Emag，加强 Optimus 人形机器人供应链掌控",
    "desc": "",
    "heat": 975504,
    "direction": "机床+机器人",
    "themes": [
      "机床+机器人",
      "人形机器人",
      "工业母机"
    ],
    "stocks": [
      {
        "name": "恒进感应",
        "code": "920870",
        "chg": 30.0
      }
    ]
  },
  {
    "title": "华为云灵衢昇腾950智算集群服务面向全球（海外）商用",
    "desc": "",
    "heat": 973795,
    "direction": "华为昇腾",
    "themes": [
      "华为昇腾",
      "华为概念"
    ],
    "stocks": [
      {
        "name": "汉鑫科技",
        "code": "920092",
        "chg": 29.971533
      }
    ]
  },
  {
    "title": "DeepSeek×昇腾950适配再提升：FlashMLA稀疏注意力算子Prefill达98.5%硬件峰值",
    "desc": "",
    "heat": 842644,
    "direction": "国产算力",
    "themes": [
      "国资云",
      "算力租赁",
      "东数西算(算力)",
      "DeepSeek概念",
      "华为昇腾"
    ],
    "stocks": [
      {
        "name": "汉鑫科技",
        "code": "920092",
        "chg": 29.971533
      }
    ]
  },
  {
    "title": "三大存储芯片巨头，开盘大涨",
    "desc": "",
    "heat": 745825,
    "direction": "存储芯片",
    "themes": [
      "存储芯片",
      "半导体",
      "半导体设备"
    ],
    "stocks": [
      {
        "name": "精测电子",
        "code": "300567",
        "chg": 20.001991
      }
    ]
  },
  {
    "title": "全国微短剧累计用户规模突破8.5亿 市场迈入千亿量级",
    "desc": "",
    "heat": 459905,
    "direction": "短剧",
    "themes": [
      "AI漫剧",
      "红果短剧",
      "短剧游戏",
      "AI视频",
      "影视院线"
    ],
    "stocks": [
      {
        "name": "百纳千成",
        "code": "300291",
        "chg": 11.909263
      }
    ]
  },
  {
    "title": "国内金价集体回调超600元，水贝商户直呼忙到没时间吃饭",
    "desc": "",
    "heat": 309568,
    "direction": "黄金",
    "themes": [
      "贵金属",
      "白银",
      "黄金概念"
    ],
    "stocks": [
      {
        "name": "菜百股份",
        "code": "605599",
        "chg": 6.482107
      }
    ]
  },
  {
    "title": "实验猴价格居高不下，一只实验猴飙涨至26万元",
    "desc": "",
    "heat": 230201,
    "direction": "实验猴",
    "themes": [
      "实验猴"
    ],
    "stocks": [
      {
        "name": "迈威生物-U",
        "code": "688062",
        "chg": 10.692853
      }
    ]
  }
];
const XGT_HOT = [
  {
    "name": "高带宽存储器HBM",
    "change": "+7.66%",
    "stock": "",
    "stockChange": "",
    "desc": ""
  },
  {
    "name": "芯粒Chiplet",
    "change": "+7.15%",
    "stock": "",
    "stockChange": "",
    "desc": ""
  },
  {
    "name": "EDA设计软件",
    "change": "+7.15%",
    "stock": "",
    "stockChange": "",
    "desc": ""
  },
  {
    "name": "大硅片",
    "change": "+6.84%",
    "stock": "",
    "stockChange": "",
    "desc": ""
  },
  {
    "name": "磁电存储",
    "change": "+6.76%",
    "stock": "",
    "stockChange": "",
    "desc": ""
  },
  {
    "name": "减速器",
    "change": "+6.72%",
    "stock": "",
    "stockChange": "",
    "desc": ""
  },
  {
    "name": "液态金属",
    "change": "+6.72%",
    "stock": "",
    "stockChange": "",
    "desc": ""
  },
  {
    "name": "CPU概念",
    "change": "+6.64%",
    "stock": "",
    "stockChange": "",
    "desc": ""
  },
  {
    "name": "闪存",
    "change": "+6.6%",
    "stock": "",
    "stockChange": "",
    "desc": ""
  },
  {
    "name": "内存",
    "change": "+6.57%",
    "stock": "",
    "stockChange": "",
    "desc": ""
  },
  {
    "name": "超节点",
    "change": "+6.57%",
    "stock": "",
    "stockChange": "",
    "desc": ""
  },
  {
    "name": "中芯国际概念股",
    "change": "+6.4%",
    "stock": "",
    "stockChange": "",
    "desc": ""
  },
  {
    "name": "光电共封装CPO",
    "change": "+6.38%",
    "stock": "",
    "stockChange": "",
    "desc": ""
  },
  {
    "name": "算力一体机",
    "change": "+6.35%",
    "stock": "",
    "stockChange": "",
    "desc": ""
  },
  {
    "name": "大基金概念",
    "change": "+6.34%",
    "stock": "",
    "stockChange": "",
    "desc": ""
  },
  {
    "name": "量子计算",
    "change": "+6.18%",
    "stock": "",
    "stockChange": "",
    "desc": ""
  },
  {
    "name": "人形机器人",
    "change": "+6.09%",
    "stock": "",
    "stockChange": "",
    "desc": ""
  },
  {
    "name": "物理AI",
    "change": "+6.06%",
    "stock": "",
    "stockChange": "",
    "desc": ""
  },
  {
    "name": "工业母机",
    "change": "+6.05%",
    "stock": "",
    "stockChange": "",
    "desc": ""
  },
  {
    "name": "玻纤",
    "change": "+6.02%",
    "stock": "",
    "stockChange": "",
    "desc": ""
  }
];
const PREV_RECOMMENDED = [];
const CHEAP_STOCKS = [
  {
    "code": "600839",
    "name": "四川长虹",
    "hot_rank": 7,
    "hot_rank_chg": 1,
    "stock_cnt": 5792,
    "price": "7.29",
    "change": "9.96",
    "market_id": "17",
    "circulate_market_value": "33643048000.00",
    "change_type": "1",
    "change_section": "2",
    "change_days": "2",
    "change_reason": "华为欧拉",
    "xgb_concepts": [
      {
        "name": "超高清视频",
        "change_pct": 3.44
      },
      {
        "name": "国产软件",
        "change_pct": 3.95
      },
      {
        "name": "锂电池",
        "change_pct": 2.96
      },
      {
        "name": "人工智能",
        "change_pct": 3.55
      },
      {
        "name": "云计算数据中心",
        "change_pct": 4.52
      },
      {
        "name": "养老产业",
        "change_pct": 1.71
      },
      {
        "name": "大飞机",
        "change_pct": 3.43
      },
      {
        "name": "军民融合",
        "change_pct": 3.6
      },
      {
        "name": "物联网",
        "change_pct": 3.85
      },
      {
        "name": "大数据",
        "change_pct": 3.44
      },
      {
        "name": "智慧城市",
        "change_pct": 3.48
      },
      {
        "name": "军工",
        "change_pct": 3.43
      },
      {
        "name": "新能源汽车",
        "change_pct": 3.22
      },
      {
        "name": "机器人",
        "change_pct": 4.92
      },
      {
        "name": "黑色家电",
        "change_pct": 3.23
      },
      {
        "name": "家电",
        "change_pct": 2.93
      },
      {
        "name": "储能",
        "change_pct": 2.87
      },
      {
        "name": "智能制造",
        "change_pct": 4.47
      },
      {
        "name": "工业互联网",
        "change_pct": 4.3
      },
      {
        "name": "数字经济",
        "change_pct": 3.58
      },
      {
        "name": "百度概念股",
        "change_pct": 2.96
      },
      {
        "name": "NFT",
        "change_pct": 3.36
      },
      {
        "name": "跨境支付",
        "change_pct": 4.42
      },
      {
        "name": "华为海思",
        "change_pct": 5.1
      },
      {
        "name": "云游戏",
        "change_pct": 3.14
      },
      {
        "name": "网红/MCN",
        "change_pct": 2.76
      },
      {
        "name": "华为产业链",
        "change_pct": 3.9
      },
      {
        "name": "毫米波雷达",
        "change_pct": 4.16
      },
      {
        "name": "服务器",
        "change_pct": 5.08
      },
      {
        "name": "AI大模型/智能体",
        "change_pct": 3.31
      },
      {
        "name": "星闪概念",
        "change_pct": 3.87
      },
      {
        "name": "低空经济",
        "change_pct": 3.35
      }
    ]
  },
  {
    "code": "600186",
    "name": "莲花控股",
    "hot_rank": 8,
    "hot_rank_chg": 12,
    "stock_cnt": 5792,
    "price": "10.41",
    "change": "8.32",
    "market_id": "17",
    "circulate_market_value": "18624930000.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "调味品",
        "change_pct": 1.72
      },
      {
        "name": "纯碱",
        "change_pct": 0.83
      },
      {
        "name": "食品",
        "change_pct": 1.62
      },
      {
        "name": "土壤修复",
        "change_pct": 1.3
      },
      {
        "name": "东数西算/算力",
        "change_pct": 4.4
      },
      {
        "name": "OpenClaw概念",
        "change_pct": 4.6
      },
      {
        "name": "算力租赁",
        "change_pct": 4.57
      },
      {
        "name": "DeepSeek概念股",
        "change_pct": 4.58
      }
    ]
  },
  {
    "code": "002685",
    "name": "华东重机",
    "hot_rank": 9,
    "hot_rank_chg": 8,
    "stock_cnt": 5792,
    "price": "8.15",
    "change": "5.71",
    "market_id": "33",
    "circulate_market_value": "8211852900.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "一带一路",
        "change_pct": 1.94
      },
      {
        "name": "强势人气股",
        "change_pct": 5.61
      },
      {
        "name": "工业自动化",
        "change_pct": 5.06
      },
      {
        "name": "机械",
        "change_pct": 2.74
      },
      {
        "name": "智能制造",
        "change_pct": 4.47
      },
      {
        "name": "国产芯片",
        "change_pct": 5.09
      },
      {
        "name": "信创",
        "change_pct": 4.62
      },
      {
        "name": "AI算力芯片",
        "change_pct": 5.26
      }
    ]
  },
  {
    "code": "002197",
    "name": "证通电子",
    "hot_rank": 10,
    "hot_rank_chg": -6,
    "stock_cnt": 5792,
    "price": "8.54",
    "change": "10.05",
    "market_id": "33",
    "circulate_market_value": "4560360100.00",
    "change_type": "1",
    "change_section": "9",
    "change_days": "5",
    "change_reason": "算力租赁",
    "xgb_concepts": [
      {
        "name": "国产软件",
        "change_pct": 3.95
      },
      {
        "name": "深圳本地股",
        "change_pct": 2.46
      },
      {
        "name": "ST摘帽",
        "change_pct": 2.7
      },
      {
        "name": "金融科技",
        "change_pct": 3.51
      },
      {
        "name": "强势人气股",
        "change_pct": 5.61
      },
      {
        "name": "网络安全",
        "change_pct": 5.05
      },
      {
        "name": "充电桩",
        "change_pct": 3.32
      },
      {
        "name": "云计算数据中心",
        "change_pct": 4.52
      },
      {
        "name": "移动支付",
        "change_pct": 3.89
      },
      {
        "name": "教育",
        "change_pct": 2.62
      },
      {
        "name": "智慧城市",
        "change_pct": 3.48
      },
      {
        "name": "粤港澳大湾区",
        "change_pct": 1.97
      },
      {
        "name": "LED",
        "change_pct": 3.47
      },
      {
        "name": "新能源汽车",
        "change_pct": 3.22
      },
      {
        "name": "机器人",
        "change_pct": 4.92
      },
      {
        "name": "数字经济",
        "change_pct": 3.58
      },
      {
        "name": "国产芯片",
        "change_pct": 5.09
      },
      {
        "name": "阿里巴巴概念股",
        "change_pct": 3.98
      },
      {
        "name": "腾讯概念股",
        "change_pct": 3.87
      },
      {
        "name": "信创",
        "change_pct": 4.62
      },
      {
        "name": "NFT",
        "change_pct": 3.36
      },
      {
        "name": "东数西算/算力",
        "change_pct": 4.4
      },
      {
        "name": "数字乡村",
        "change_pct": 3.1
      },
      {
        "name": "教育信息化",
        "change_pct": 2.98
      },
      {
        "name": "数字人民币",
        "change_pct": 4.2
      },
      {
        "name": "智慧政务",
        "change_pct": 4.25
      },
      {
        "name": "医疗信息化",
        "change_pct": 3.49
      },
      {
        "name": "华为鸿蒙",
        "change_pct": 4.32
      },
      {
        "name": "华为云·鲲鹏",
        "change_pct": 4.68
      },
      {
        "name": "智慧灯杆",
        "change_pct": 3.29
      },
      {
        "name": "华为产业链",
        "change_pct": 3.9
      },
      {
        "name": "算力租赁",
        "change_pct": 4.57
      }
    ]
  },
  {
    "code": "002148",
    "name": "北纬科技",
    "hot_rank": 13,
    "hot_rank_chg": 11,
    "stock_cnt": 5792,
    "price": "10.96",
    "change": "2.91",
    "market_id": "33",
    "circulate_market_value": "4947761900.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "车联网/车路云",
        "change_pct": 3.65
      },
      {
        "name": "手游",
        "change_pct": 2.63
      },
      {
        "name": "强势人气股",
        "change_pct": 5.61
      },
      {
        "name": "游戏",
        "change_pct": 2.79
      },
      {
        "name": "物联网",
        "change_pct": 3.85
      },
      {
        "name": "机器人",
        "change_pct": 4.92
      },
      {
        "name": "无人机",
        "change_pct": 3.39
      },
      {
        "name": "国产芯片",
        "change_pct": 5.09
      },
      {
        "name": "5G消息/RCS",
        "change_pct": 3.77
      },
      {
        "name": "低空经济",
        "change_pct": 3.35
      },
      {
        "name": "无人物流车",
        "change_pct": 3.5
      }
    ]
  },
  {
    "code": "603030",
    "name": "全筑股份",
    "hot_rank": 15,
    "hot_rank_chg": -9,
    "stock_cnt": 5792,
    "price": "3.48",
    "change": "10.13",
    "market_id": "17",
    "circulate_market_value": "4582928600.00",
    "change_type": "1",
    "change_section": "10",
    "change_days": "8",
    "change_reason": "边缘AI算力",
    "xgb_concepts": [
      {
        "name": "跨境电商",
        "change_pct": 2.34
      },
      {
        "name": "长三角一体化",
        "change_pct": 1.22
      },
      {
        "name": "强势人气股",
        "change_pct": 5.61
      },
      {
        "name": "装修装饰",
        "change_pct": 2.78
      },
      {
        "name": "装配式建筑",
        "change_pct": 2.05
      },
      {
        "name": "建筑节能",
        "change_pct": 2.64
      },
      {
        "name": "新型城镇化",
        "change_pct": 2.3
      },
      {
        "name": "光刻机（胶）",
        "change_pct": 5.8
      },
      {
        "name": "旧改",
        "change_pct": 2.07
      }
    ]
  },
  {
    "code": "002086",
    "name": "东方海洋",
    "hot_rank": 16,
    "hot_rank_chg": 9,
    "stock_cnt": 5792,
    "price": "4.63",
    "change": "6.68",
    "market_id": "33",
    "circulate_market_value": "7319897000.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "精准医疗",
        "change_pct": 2.69
      },
      {
        "name": "体外诊断",
        "change_pct": 1.81
      },
      {
        "name": "医疗器械",
        "change_pct": 2.27
      },
      {
        "name": "强势人气股",
        "change_pct": 5.61
      },
      {
        "name": "基因测序",
        "change_pct": 2.26
      },
      {
        "name": "预制菜",
        "change_pct": 1.41
      },
      {
        "name": "水产养殖",
        "change_pct": 3.47
      },
      {
        "name": "新冠病毒防治",
        "change_pct": 2.03
      },
      {
        "name": "海洋经济",
        "change_pct": 2.62
      }
    ]
  },
  {
    "code": "002081",
    "name": "金螳螂",
    "hot_rank": 18,
    "hot_rank_chg": 10,
    "stock_cnt": 5792,
    "price": "5.30",
    "change": "9.96",
    "market_id": "33",
    "circulate_market_value": "14058518000.00",
    "change_type": "1",
    "change_section": "3",
    "change_days": "3",
    "change_reason": "洁净室",
    "xgb_concepts": [
      {
        "name": "装修装饰",
        "change_pct": 2.78
      },
      {
        "name": "装配式建筑",
        "change_pct": 2.05
      },
      {
        "name": "航天",
        "change_pct": 4.15
      },
      {
        "name": "旧改",
        "change_pct": 2.07
      }
    ]
  },
  {
    "code": "300324",
    "name": "旋极信息",
    "hot_rank": 23,
    "hot_rank_chg": -10,
    "stock_cnt": 5792,
    "price": "6.66",
    "change": "10.08",
    "market_id": "33",
    "circulate_market_value": "11388489100.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "泛在电力物联网",
        "change_pct": 3.2
      },
      {
        "name": "数字孪生",
        "change_pct": 3.78
      },
      {
        "name": "半导体",
        "change_pct": 5.72
      },
      {
        "name": "国产软件",
        "change_pct": 3.95
      },
      {
        "name": "人工智能",
        "change_pct": 3.55
      },
      {
        "name": "网络安全",
        "change_pct": 5.05
      },
      {
        "name": "云计算数据中心",
        "change_pct": 4.52
      },
      {
        "name": "大飞机",
        "change_pct": 3.43
      },
      {
        "name": "北斗导航",
        "change_pct": 3.51
      },
      {
        "name": "军民融合",
        "change_pct": 3.6
      },
      {
        "name": "京津冀",
        "change_pct": 2.0
      },
      {
        "name": "物联网",
        "change_pct": 3.85
      },
      {
        "name": "大数据",
        "change_pct": 3.44
      },
      {
        "name": "智慧城市",
        "change_pct": 3.48
      },
      {
        "name": "电子发票",
        "change_pct": 2.57
      },
      {
        "name": "军工",
        "change_pct": 3.43
      },
      {
        "name": "无人机",
        "change_pct": 3.39
      },
      {
        "name": "智能制造",
        "change_pct": 4.47
      },
      {
        "name": "工业互联网",
        "change_pct": 4.3
      },
      {
        "name": "独角兽",
        "change_pct": 0.85
      },
      {
        "name": "数字经济",
        "change_pct": 3.58
      },
      {
        "name": "国产芯片",
        "change_pct": 5.09
      },
      {
        "name": "腾讯概念股",
        "change_pct": 3.87
      },
      {
        "name": "信创",
        "change_pct": 4.62
      },
      {
        "name": "BIPV概念",
        "change_pct": 2.55
      },
      {
        "name": "航天",
        "change_pct": 4.15
      },
      {
        "name": "数字人民币",
        "change_pct": 4.2
      },
      {
        "name": "智慧政务",
        "change_pct": 4.25
      },
      {
        "name": "医疗信息化",
        "change_pct": 3.49
      },
      {
        "name": "云游戏",
        "change_pct": 3.14
      },
      {
        "name": "华为产业链",
        "change_pct": 3.9
      },
      {
        "name": "物理AI",
        "change_pct": 6.06
      },
      {
        "name": "时空大数据",
        "change_pct": 4.28
      },
      {
        "name": "AI算力芯片",
        "change_pct": 5.26
      },
      {
        "name": "军工信息化",
        "change_pct": 3.22
      },
      {
        "name": "财税改革",
        "change_pct": 4.95
      },
      {
        "name": "区块链",
        "change_pct": 3.01
      }
    ]
  },
  {
    "code": "002642",
    "name": "荣联科技",
    "hot_rank": 25,
    "hot_rank_chg": -14,
    "stock_cnt": 5792,
    "price": "10.08",
    "change": "10.04",
    "market_id": "33",
    "circulate_market_value": "6668729600.00",
    "change_type": "1",
    "change_section": "7",
    "change_days": "5",
    "change_reason": "存储设备集采",
    "xgb_concepts": [
      {
        "name": "车联网/车路云",
        "change_pct": 3.65
      },
      {
        "name": "边缘计算",
        "change_pct": 4.65
      },
      {
        "name": "泛在电力物联网",
        "change_pct": 3.2
      },
      {
        "name": "数字孪生",
        "change_pct": 3.78
      },
      {
        "name": "精准医疗",
        "change_pct": 2.69
      },
      {
        "name": "国产软件",
        "change_pct": 3.95
      },
      {
        "name": "金融科技",
        "change_pct": 3.51
      },
      {
        "name": "强势人气股",
        "change_pct": 5.61
      },
      {
        "name": "人工智能",
        "change_pct": 3.55
      },
      {
        "name": "网络安全",
        "change_pct": 5.05
      },
      {
        "name": "云计算数据中心",
        "change_pct": 4.52
      },
      {
        "name": "基因测序",
        "change_pct": 2.26
      },
      {
        "name": "物联网",
        "change_pct": 3.85
      },
      {
        "name": "山东国企改革",
        "change_pct": 1.61
      },
      {
        "name": "大数据",
        "change_pct": 3.44
      },
      {
        "name": "智慧城市",
        "change_pct": 3.48
      },
      {
        "name": "智慧物流",
        "change_pct": 3.3
      },
      {
        "name": "智能制造",
        "change_pct": 4.47
      },
      {
        "name": "工业互联网",
        "change_pct": 4.3
      },
      {
        "name": "独角兽",
        "change_pct": 0.85
      },
      {
        "name": "数字经济",
        "change_pct": 3.58
      },
      {
        "name": "腾讯概念股",
        "change_pct": 3.87
      },
      {
        "name": "信创",
        "change_pct": 4.62
      },
      {
        "name": "国资云",
        "change_pct": 3.07
      },
      {
        "name": "东数西算/算力",
        "change_pct": 4.4
      },
      {
        "name": "数字乡村",
        "change_pct": 3.1
      },
      {
        "name": "国企改革",
        "change_pct": 1.54
      },
      {
        "name": "智慧政务",
        "change_pct": 4.25
      },
      {
        "name": "新冠病毒防治",
        "change_pct": 2.03
      },
      {
        "name": "远程办公",
        "change_pct": 3.36
      },
      {
        "name": "华为产业链",
        "change_pct": 3.9
      },
      {
        "name": "算力租赁",
        "change_pct": 4.57
      },
      {
        "name": "AI大模型/智能体",
        "change_pct": 3.31
      },
      {
        "name": "星闪概念",
        "change_pct": 3.87
      }
    ]
  },
  {
    "code": "600715",
    "name": "文投控股",
    "hot_rank": 26,
    "hot_rank_chg": 28,
    "stock_cnt": 5792,
    "price": "3.03",
    "change": "10.18",
    "market_id": "17",
    "circulate_market_value": "8672987900.00",
    "change_type": "1",
    "change_section": 1,
    "change_days": 1,
    "change_reason": "AI漫剧",
    "xgb_concepts": [
      {
        "name": "手游",
        "change_pct": 2.63
      },
      {
        "name": "强势人气股",
        "change_pct": 5.61
      },
      {
        "name": "游戏",
        "change_pct": 2.79
      },
      {
        "name": "影视",
        "change_pct": 4.78
      },
      {
        "name": "低价股",
        "change_pct": 0.94
      },
      {
        "name": "国企改革",
        "change_pct": 1.54
      },
      {
        "name": "短剧/互动影游",
        "change_pct": 3.71
      },
      {
        "name": "AI视频",
        "change_pct": 3.72
      }
    ]
  },
  {
    "code": "600103",
    "name": "青山纸业",
    "hot_rank": 27,
    "hot_rank_chg": 6,
    "stock_cnt": 5792,
    "price": "4.22",
    "change": "4.19",
    "market_id": "17",
    "circulate_market_value": "9358151900.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "造纸",
        "change_pct": 1.66
      },
      {
        "name": "强势人气股",
        "change_pct": 5.61
      },
      {
        "name": "云计算数据中心",
        "change_pct": 4.52
      },
      {
        "name": "光通信",
        "change_pct": 5.43
      },
      {
        "name": "林业",
        "change_pct": 1.88
      },
      {
        "name": "军民融合",
        "change_pct": 3.6
      },
      {
        "name": "军工",
        "change_pct": 3.43
      },
      {
        "name": "人造肉",
        "change_pct": 1.28
      }
    ]
  },
  {
    "code": "002122",
    "name": "汇洲智能",
    "hot_rank": 30,
    "hot_rank_chg": -1,
    "stock_cnt": 5792,
    "price": "4.13",
    "change": "-1.20",
    "market_id": "33",
    "circulate_market_value": "8205573000.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "ST摘帽",
        "change_pct": 2.7
      },
      {
        "name": "强势人气股",
        "change_pct": 5.61
      },
      {
        "name": "人工智能",
        "change_pct": 3.55
      },
      {
        "name": "云计算数据中心",
        "change_pct": 4.52
      },
      {
        "name": "智慧停车",
        "change_pct": 2.64
      },
      {
        "name": "大数据",
        "change_pct": 3.44
      },
      {
        "name": "风电",
        "change_pct": 2.4
      },
      {
        "name": "智能制造",
        "change_pct": 4.47
      },
      {
        "name": "工业母机",
        "change_pct": 6.06
      }
    ]
  },
  {
    "code": "000889",
    "name": "中嘉博创",
    "hot_rank": 33,
    "hot_rank_chg": -11,
    "stock_cnt": 5792,
    "price": "4.73",
    "change": "10.00",
    "market_id": "33",
    "circulate_market_value": "4114151400.00",
    "change_type": "1",
    "change_section": "3",
    "change_days": "3",
    "change_reason": "算力销售",
    "xgb_concepts": [
      {
        "name": "金融科技",
        "change_pct": 3.51
      },
      {
        "name": "5G消息/RCS",
        "change_pct": 3.77
      },
      {
        "name": "华为产业链",
        "change_pct": 3.9
      },
      {
        "name": "Kimi概念",
        "change_pct": 3.85
      },
      {
        "name": "智谱AI",
        "change_pct": 5.78
      },
      {
        "name": "区块链",
        "change_pct": 3.01
      }
    ]
  },
  {
    "code": "600467",
    "name": "好当家",
    "hot_rank": 36,
    "hot_rank_chg": 5,
    "stock_cnt": 5792,
    "price": "4.18",
    "change": "10.00",
    "market_id": "17",
    "circulate_market_value": "6106956200.00",
    "change_type": "1",
    "change_section": "13",
    "change_days": "8",
    "change_reason": "海参全产业链",
    "xgb_concepts": [
      {
        "name": "中药",
        "change_pct": 1.28
      },
      {
        "name": "强势人气股",
        "change_pct": 5.61
      },
      {
        "name": "冷链",
        "change_pct": 2.15
      },
      {
        "name": "医药",
        "change_pct": 1.67
      },
      {
        "name": "食品",
        "change_pct": 1.62
      },
      {
        "name": "食品安全",
        "change_pct": 2.23
      },
      {
        "name": "预制菜",
        "change_pct": 1.41
      },
      {
        "name": "水产养殖",
        "change_pct": 3.47
      },
      {
        "name": "海洋经济",
        "change_pct": 2.62
      }
    ]
  },
  {
    "code": "002651",
    "name": "利君股份",
    "hot_rank": 39,
    "hot_rank_chg": -5,
    "stock_cnt": 5792,
    "price": "10.10",
    "change": "5.65",
    "market_id": "33",
    "circulate_market_value": "5711182800.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "业绩爆雷",
        "change_pct": 1.66
      },
      {
        "name": "通用航空",
        "change_pct": 2.65
      },
      {
        "name": "强势人气股",
        "change_pct": 5.61
      },
      {
        "name": "大飞机",
        "change_pct": 3.43
      },
      {
        "name": "军工",
        "change_pct": 3.43
      },
      {
        "name": "无人机",
        "change_pct": 3.39
      },
      {
        "name": "航天",
        "change_pct": 4.15
      }
    ]
  },
  {
    "code": "003040",
    "name": "楚天龙",
    "hot_rank": 40,
    "hot_rank_chg": 43,
    "stock_cnt": 5792,
    "price": "12.83",
    "change": "5.42",
    "market_id": "33",
    "circulate_market_value": "5865957300.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "车联网/车路云",
        "change_pct": 3.65
      },
      {
        "name": "金融科技",
        "change_pct": 3.51
      },
      {
        "name": "人工智能",
        "change_pct": 3.55
      },
      {
        "name": "物联网",
        "change_pct": 3.85
      },
      {
        "name": "数字经济",
        "change_pct": 3.58
      },
      {
        "name": "国产操作系统",
        "change_pct": 5.02
      },
      {
        "name": "电子身份证",
        "change_pct": 5.22
      },
      {
        "name": "数字人民币",
        "change_pct": 4.2
      },
      {
        "name": "智慧政务",
        "change_pct": 4.25
      },
      {
        "name": "eSIM",
        "change_pct": 4.41
      },
      {
        "name": "华为产业链",
        "change_pct": 3.9
      },
      {
        "name": "AI大模型/智能体",
        "change_pct": 3.31
      },
      {
        "name": "区块链",
        "change_pct": 3.01
      }
    ]
  },
  {
    "code": "600589",
    "name": "大位科技",
    "hot_rank": 43,
    "hot_rank_chg": 76,
    "stock_cnt": 5792,
    "price": "6.52",
    "change": "9.95",
    "market_id": "17",
    "circulate_market_value": "9639623700.00",
    "change_type": "1",
    "change_section": "2",
    "change_days": "2",
    "change_reason": "算力租赁",
    "xgb_concepts": [
      {
        "name": "云计算数据中心",
        "change_pct": 4.52
      },
      {
        "name": "东数西算/算力",
        "change_pct": 4.4
      },
      {
        "name": "算力租赁",
        "change_pct": 4.57
      }
    ]
  },
  {
    "code": "002298",
    "name": "中电鑫龙",
    "hot_rank": 44,
    "hot_rank_chg": 20,
    "stock_cnt": 5792,
    "price": "8.54",
    "change": "10.05",
    "market_id": "33",
    "circulate_market_value": "5681875600.00",
    "change_type": "1",
    "change_section": "3",
    "change_days": "3",
    "change_reason": "算力基础设施",
    "xgb_concepts": [
      {
        "name": "泛在电力物联网",
        "change_pct": 3.2
      },
      {
        "name": "国产软件",
        "change_pct": 3.95
      },
      {
        "name": "锂电池",
        "change_pct": 2.96
      },
      {
        "name": "人工智能",
        "change_pct": 3.55
      },
      {
        "name": "充电桩",
        "change_pct": 3.32
      },
      {
        "name": "云计算数据中心",
        "change_pct": 4.52
      },
      {
        "name": "军民融合",
        "change_pct": 3.6
      },
      {
        "name": "磁悬浮",
        "change_pct": 2.66
      },
      {
        "name": "人脸识别",
        "change_pct": 2.9
      },
      {
        "name": "水利",
        "change_pct": 2.04
      },
      {
        "name": "物联网",
        "change_pct": 3.85
      },
      {
        "name": "大数据",
        "change_pct": 3.44
      },
      {
        "name": "智慧城市",
        "change_pct": 3.48
      },
      {
        "name": "军工",
        "change_pct": 3.43
      },
      {
        "name": "PPP",
        "change_pct": -0.9
      },
      {
        "name": "新能源汽车",
        "change_pct": 3.22
      },
      {
        "name": "储能",
        "change_pct": 2.87
      },
      {
        "name": "智慧安防",
        "change_pct": 3.61
      },
      {
        "name": "无人机",
        "change_pct": 3.39
      },
      {
        "name": "虚拟电厂",
        "change_pct": 2.96
      },
      {
        "name": "信创",
        "change_pct": 4.62
      },
      {
        "name": "元宇宙",
        "change_pct": 3.77
      },
      {
        "name": "东数西算/算力",
        "change_pct": 4.4
      },
      {
        "name": "新型城镇化",
        "change_pct": 2.3
      },
      {
        "name": "AIGC概念",
        "change_pct": 3.44
      },
      {
        "name": "数字乡村",
        "change_pct": 3.1
      },
      {
        "name": "华为海思",
        "change_pct": 5.1
      },
      {
        "name": "闪存",
        "change_pct": 6.61
      },
      {
        "name": "UWB超宽带",
        "change_pct": 3.28
      },
      {
        "name": "智慧政务",
        "change_pct": 4.25
      },
      {
        "name": "特高压",
        "change_pct": 2.86
      },
      {
        "name": "华为云·鲲鹏",
        "change_pct": 4.68
      },
      {
        "name": "华为产业链",
        "change_pct": 3.9
      },
      {
        "name": "时空大数据",
        "change_pct": 4.28
      },
      {
        "name": "服务器",
        "change_pct": 5.08
      },
      {
        "name": "智能电网",
        "change_pct": 3.25
      },
      {
        "name": "磁电存储",
        "change_pct": 6.78
      },
      {
        "name": "军工信息化",
        "change_pct": 3.22
      },
      {
        "name": "光纤概念",
        "change_pct": 4.95
      },
      {
        "name": "雅江电站概念股",
        "change_pct": 2.33
      }
    ]
  },
  {
    "code": "600814",
    "name": "杭州解百",
    "hot_rank": 47,
    "hot_rank_chg": 20,
    "stock_cnt": 5792,
    "price": "10.10",
    "change": "5.98",
    "market_id": "17",
    "circulate_market_value": "7424293800.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "新零售",
        "change_pct": 2.27
      },
      {
        "name": "强势人气股",
        "change_pct": 5.61
      },
      {
        "name": "浙江国企改革",
        "change_pct": 2.13
      },
      {
        "name": "国企改革",
        "change_pct": 1.54
      },
      {
        "name": "医美",
        "change_pct": 0.48
      }
    ]
  },
  {
    "code": "002565",
    "name": "顺灏股份",
    "hot_rank": 51,
    "hot_rank_chg": 6,
    "stock_cnt": 5792,
    "price": "10.20",
    "change": "10.03",
    "market_id": "33",
    "circulate_market_value": "10811542800.00",
    "change_type": "1",
    "change_section": "6",
    "change_days": "4",
    "change_reason": "太空算力",
    "xgb_concepts": [
      {
        "name": "工业大麻",
        "change_pct": 2.36
      },
      {
        "name": "电子烟",
        "change_pct": 4.49
      },
      {
        "name": "一带一路",
        "change_pct": 1.94
      },
      {
        "name": "造纸",
        "change_pct": 1.66
      },
      {
        "name": "强势人气股",
        "change_pct": 5.61
      },
      {
        "name": "包装印刷",
        "change_pct": 2.53
      },
      {
        "name": "卫星互联网",
        "change_pct": 4.12
      },
      {
        "name": "太空算力",
        "change_pct": 5.28
      }
    ]
  },
  {
    "code": "002872",
    "name": "天圣制药",
    "hot_rank": 52,
    "hot_rank_chg": 4,
    "stock_cnt": 5792,
    "price": "9.45",
    "change": "10.01",
    "market_id": "33",
    "circulate_market_value": "2030976400.00",
    "change_type": "1",
    "change_section": "5",
    "change_days": "5",
    "change_reason": "摘帽",
    "xgb_concepts": [
      {
        "name": "中药",
        "change_pct": 1.32
      },
      {
        "name": "优化生育（三孩）",
        "change_pct": 1.88
      },
      {
        "name": "ST摘帽",
        "change_pct": 2.82
      },
      {
        "name": "强势人气股",
        "change_pct": 5.63
      },
      {
        "name": "复牌股",
        "change_pct": 4.96
      },
      {
        "name": "医药",
        "change_pct": 1.7
      },
      {
        "name": "肝炎概念",
        "change_pct": 1.68
      },
      {
        "name": "新冠病毒防治",
        "change_pct": 2.09
      }
    ]
  },
  {
    "code": "300047",
    "name": "天源迪科",
    "hot_rank": 59,
    "hot_rank_chg": 16,
    "stock_cnt": 5792,
    "price": "10.44",
    "change": "20.00",
    "market_id": "33",
    "circulate_market_value": "6061211600.00",
    "change_type": "1",
    "change_section": "2",
    "change_days": "2",
    "change_reason": "华为昇腾",
    "xgb_concepts": [
      {
        "name": "车联网/车路云",
        "change_pct": 3.77
      },
      {
        "name": "国产软件",
        "change_pct": 4.06
      },
      {
        "name": "蚂蚁集团概念股",
        "change_pct": 3.29
      },
      {
        "name": "金融科技",
        "change_pct": 3.6
      },
      {
        "name": "人工智能",
        "change_pct": 3.69
      },
      {
        "name": "网络安全",
        "change_pct": 5.16
      },
      {
        "name": "云计算数据中心",
        "change_pct": 4.67
      },
      {
        "name": "移动支付",
        "change_pct": 4.01
      },
      {
        "name": "军民融合",
        "change_pct": 3.74
      },
      {
        "name": "大数据",
        "change_pct": 3.55
      },
      {
        "name": "教育",
        "change_pct": 2.72
      },
      {
        "name": "智慧城市",
        "change_pct": 3.59
      },
      {
        "name": "粤港澳大湾区",
        "change_pct": 2.06
      },
      {
        "name": "军工",
        "change_pct": 3.57
      },
      {
        "name": "机器人",
        "change_pct": 5.09
      },
      {
        "name": "数字经济",
        "change_pct": 3.69
      },
      {
        "name": "阿里巴巴概念股",
        "change_pct": 4.1
      },
      {
        "name": "腾讯概念股",
        "change_pct": 3.98
      },
      {
        "name": "华为昇腾",
        "change_pct": 5.08
      },
      {
        "name": "东数西算/算力",
        "change_pct": 4.53
      },
      {
        "name": "职业教育",
        "change_pct": 3.23
      },
      {
        "name": "在线教育",
        "change_pct": 3.53
      },
      {
        "name": "数字人民币",
        "change_pct": 4.29
      },
      {
        "name": "智慧政务",
        "change_pct": 4.37
      },
      {
        "name": "华为鸿蒙",
        "change_pct": 4.41
      },
      {
        "name": "华为云·鲲鹏",
        "change_pct": 4.79
      },
      {
        "name": "5G消息/RCS",
        "change_pct": 3.88
      },
      {
        "name": "华为产业链",
        "change_pct": 4.03
      },
      {
        "name": "时空大数据",
        "change_pct": 4.4
      },
      {
        "name": "AI大模型/智能体",
        "change_pct": 3.42
      },
      {
        "name": "磁电存储",
        "change_pct": 6.82
      },
      {
        "name": "智谱AI",
        "change_pct": 5.9
      },
      {
        "name": "区块链",
        "change_pct": 3.12
      },
      {
        "name": "RWA",
        "change_pct": 3.38
      }
    ]
  },
  {
    "code": "002548",
    "name": "金新农",
    "hot_rank": 61,
    "hot_rank_chg": 9,
    "stock_cnt": 5792,
    "price": "5.24",
    "change": "6.94",
    "market_id": "33",
    "circulate_market_value": "4215430600.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "饲料",
        "change_pct": 1.97
      },
      {
        "name": "养猪",
        "change_pct": 1.33
      },
      {
        "name": "强势人气股",
        "change_pct": 5.61
      },
      {
        "name": "大农业",
        "change_pct": 1.93
      }
    ]
  },
  {
    "code": "000725",
    "name": "京东方A",
    "hot_rank": 67,
    "hot_rank_chg": -7,
    "stock_cnt": 5792,
    "price": "4.72",
    "change": "-1.67",
    "market_id": "33",
    "circulate_market_value": "166032140000.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "折叠屏",
        "change_pct": 4.95
      },
      {
        "name": "手机产业链",
        "change_pct": 4.52
      },
      {
        "name": "超高清视频",
        "change_pct": 3.56
      },
      {
        "name": "苹果产业链",
        "change_pct": 5.56
      },
      {
        "name": "电竞",
        "change_pct": 1.89
      },
      {
        "name": "半导体",
        "change_pct": 5.9
      },
      {
        "name": "人工智能",
        "change_pct": 3.69
      },
      {
        "name": "互联网医疗",
        "change_pct": 1.62
      },
      {
        "name": "VR&AR",
        "change_pct": 4.78
      },
      {
        "name": "OLED",
        "change_pct": 4.66
      },
      {
        "name": "京津冀",
        "change_pct": 2.12
      },
      {
        "name": "物联网",
        "change_pct": 3.97
      },
      {
        "name": "指纹识别",
        "change_pct": 4.48
      },
      {
        "name": "汽车零部件",
        "change_pct": 3.92
      },
      {
        "name": "白马股",
        "change_pct": -0.04
      },
      {
        "name": "智能制造",
        "change_pct": 4.61
      },
      {
        "name": "小米概念股",
        "change_pct": 4.41
      },
      {
        "name": "国产芯片",
        "change_pct": 5.28
      },
      {
        "name": "液晶面板/LCD",
        "change_pct": 3.74
      },
      {
        "name": "全息概念",
        "change_pct": 3.91
      },
      {
        "name": "理想汽车概念股",
        "change_pct": 3.79
      },
      {
        "name": "MicroLED",
        "change_pct": 4.71
      },
      {
        "name": "钙钛矿电池",
        "change_pct": 4.03
      },
      {
        "name": "智能手表",
        "change_pct": 4.71
      },
      {
        "name": "MiniLED",
        "change_pct": 3.38
      },
      {
        "name": "传感器",
        "change_pct": 4.41
      },
      {
        "name": "大硅片",
        "change_pct": 7.04
      },
      {
        "name": "AI PC",
        "change_pct": 5.45
      },
      {
        "name": "华为产业链",
        "change_pct": 4.03
      },
      {
        "name": "光电共封装CPO",
        "change_pct": 6.56
      },
      {
        "name": "智能眼镜/MR头显",
        "change_pct": 4.71
      },
      {
        "name": "玻璃基板封装",
        "change_pct": 4.76
      }
    ]
  },
  {
    "code": "600156",
    "name": "华升股份",
    "hot_rank": 73,
    "hot_rank_chg": 13,
    "stock_cnt": 5792,
    "price": "10.61",
    "change": "0.95",
    "market_id": "17",
    "circulate_market_value": "4266394500.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "跨境电商",
        "change_pct": 2.41
      },
      {
        "name": "强势人气股",
        "change_pct": 5.63
      },
      {
        "name": "云计算数据中心",
        "change_pct": 4.67
      },
      {
        "name": "纺织服装",
        "change_pct": 1.87
      },
      {
        "name": "湖南国企改革",
        "change_pct": 1.77
      },
      {
        "name": "外贸受益概念",
        "change_pct": 2.69
      },
      {
        "name": "东数西算/算力",
        "change_pct": 4.53
      },
      {
        "name": "国企改革",
        "change_pct": 1.62
      },
      {
        "name": "新冠病毒防治",
        "change_pct": 2.09
      },
      {
        "name": "液冷服务器",
        "change_pct": 5.29
      }
    ]
  },
  {
    "code": "600127",
    "name": "金健米业",
    "hot_rank": 74,
    "hot_rank_chg": 7,
    "stock_cnt": 5792,
    "price": "9.69",
    "change": "6.02",
    "market_id": "17",
    "circulate_market_value": "6218879400.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "乳业（奶粉）",
        "change_pct": 1.78
      },
      {
        "name": "农业种植",
        "change_pct": 2.91
      },
      {
        "name": "湖南国企改革",
        "change_pct": 1.77
      },
      {
        "name": "乡村振兴",
        "change_pct": 2.39
      },
      {
        "name": "休闲食品",
        "change_pct": 1.89
      },
      {
        "name": "食品",
        "change_pct": 1.66
      },
      {
        "name": "食品安全",
        "change_pct": 2.3
      },
      {
        "name": "社区团购",
        "change_pct": 2.44
      },
      {
        "name": "大农业",
        "change_pct": 1.99
      },
      {
        "name": "预制菜",
        "change_pct": 1.45
      },
      {
        "name": "人造肉",
        "change_pct": 1.32
      },
      {
        "name": "国企改革",
        "change_pct": 1.62
      }
    ]
  },
  {
    "code": "600280",
    "name": "中央商场",
    "hot_rank": 76,
    "hot_rank_chg": -11,
    "stock_cnt": 5792,
    "price": "3.67",
    "change": "7.62",
    "market_id": "17",
    "circulate_market_value": "4140988700.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "新零售",
        "change_pct": 2.36
      },
      {
        "name": "强势人气股",
        "change_pct": 5.63
      }
    ]
  },
  {
    "code": "601398",
    "name": "工商银行",
    "hot_rank": 83,
    "hot_rank_chg": 23,
    "stock_cnt": 5792,
    "price": "8.96",
    "change": "-1.54",
    "market_id": "17",
    "circulate_market_value": "2415725400000.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "社保重仓",
        "change_pct": 2.47
      },
      {
        "name": "高股息",
        "change_pct": -0.47
      },
      {
        "name": "银行",
        "change_pct": -0.85
      },
      {
        "name": "白马股",
        "change_pct": -0.04
      },
      {
        "name": "破净股",
        "change_pct": 0.48
      },
      {
        "name": "大金融",
        "change_pct": -0.39
      }
    ]
  },
  {
    "code": "600667",
    "name": "太极实业",
    "hot_rank": 84,
    "hot_rank_chg": 38,
    "stock_cnt": 5792,
    "price": "12.82",
    "change": "7.10",
    "market_id": "17",
    "circulate_market_value": "26813571000.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "长三角一体化",
        "change_pct": 1.27
      },
      {
        "name": "半导体",
        "change_pct": 5.9
      },
      {
        "name": "光伏",
        "change_pct": 3.25
      },
      {
        "name": "风电",
        "change_pct": 2.5
      },
      {
        "name": "江苏国企改革",
        "change_pct": 1.14
      },
      {
        "name": "国产芯片",
        "change_pct": 5.28
      },
      {
        "name": "BIPV概念",
        "change_pct": 2.62
      },
      {
        "name": "内存",
        "change_pct": 6.73
      },
      {
        "name": "国企改革",
        "change_pct": 1.62
      },
      {
        "name": "闪存",
        "change_pct": 6.81
      },
      {
        "name": "中芯国际概念股",
        "change_pct": 6.52
      }
    ]
  },
  {
    "code": "600261",
    "name": "阳光照明",
    "hot_rank": 86,
    "hot_rank_chg": 60,
    "stock_cnt": 5792,
    "price": "4.18",
    "change": "6.09",
    "market_id": "17",
    "circulate_market_value": "5580521400.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "氢能源/燃料电池",
        "change_pct": 2.57
      },
      {
        "name": "物联网",
        "change_pct": 3.97
      },
      {
        "name": "LED",
        "change_pct": 3.6
      },
      {
        "name": "卫星互联网",
        "change_pct": 4.26
      }
    ]
  },
  {
    "code": "002584",
    "name": "西陇科学",
    "hot_rank": 90,
    "hot_rank_chg": 11,
    "stock_cnt": 5792,
    "price": "9.16",
    "change": "-0.11",
    "market_id": "33",
    "circulate_market_value": "4407236300.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "体外诊断",
        "change_pct": 1.81
      },
      {
        "name": "医疗器械",
        "change_pct": 2.27
      },
      {
        "name": "锂电池",
        "change_pct": 2.96
      },
      {
        "name": "基因测序",
        "change_pct": 2.26
      },
      {
        "name": "PCB板",
        "change_pct": 4.75
      },
      {
        "name": "医药",
        "change_pct": 1.67
      },
      {
        "name": "新能源汽车",
        "change_pct": 3.22
      },
      {
        "name": "化学原料药",
        "change_pct": 1.52
      },
      {
        "name": "食品安全",
        "change_pct": 2.23
      },
      {
        "name": "辅助生殖",
        "change_pct": 1.59
      },
      {
        "name": "光刻机（胶）",
        "change_pct": 5.8
      },
      {
        "name": "异丙醇",
        "change_pct": 1.49
      },
      {
        "name": "新冠病毒防治",
        "change_pct": 2.03
      },
      {
        "name": "磷酸铁锂",
        "change_pct": 1.88
      }
    ]
  },
  {
    "code": "601188",
    "name": "龙江交通",
    "hot_rank": 93,
    "hot_rank_chg": 43,
    "stock_cnt": 5792,
    "price": "4.27",
    "change": "2.15",
    "market_id": "17",
    "circulate_market_value": "5574356500.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "强势人气股",
        "change_pct": 5.63
      },
      {
        "name": "高速公路",
        "change_pct": -0.75
      },
      {
        "name": "振兴东北",
        "change_pct": 1.72
      },
      {
        "name": "黑龙江自贸区",
        "change_pct": 0.21
      }
    ]
  },
  {
    "code": "600797",
    "name": "浙大网新",
    "hot_rank": 94,
    "hot_rank_chg": 85,
    "stock_cnt": 5792,
    "price": "6.49",
    "change": "10.00",
    "market_id": "17",
    "circulate_market_value": "6668646100.00",
    "change_type": "1",
    "change_section": "2",
    "change_days": "2",
    "change_reason": "算力租赁",
    "xgb_concepts": [
      {
        "name": "长三角一体化",
        "change_pct": 1.27
      },
      {
        "name": "国产软件",
        "change_pct": 4.06
      },
      {
        "name": "蚂蚁集团概念股",
        "change_pct": 3.29
      },
      {
        "name": "金融科技",
        "change_pct": 3.6
      },
      {
        "name": "人工智能",
        "change_pct": 3.69
      },
      {
        "name": "互联网医疗",
        "change_pct": 1.62
      },
      {
        "name": "网络安全",
        "change_pct": 5.16
      },
      {
        "name": "云计算数据中心",
        "change_pct": 4.67
      },
      {
        "name": "移动支付",
        "change_pct": 4.01
      },
      {
        "name": "高铁轨交",
        "change_pct": 2.99
      },
      {
        "name": "人脸识别",
        "change_pct": 2.99
      },
      {
        "name": "物联网",
        "change_pct": 3.97
      },
      {
        "name": "大数据",
        "change_pct": 3.55
      },
      {
        "name": "智慧城市",
        "change_pct": 3.59
      },
      {
        "name": "高校系",
        "change_pct": 4.62
      },
      {
        "name": "国产操作系统",
        "change_pct": 5.13
      },
      {
        "name": "阿里巴巴概念股",
        "change_pct": 4.1
      },
      {
        "name": "腾讯概念股",
        "change_pct": 3.98
      },
      {
        "name": "虚拟电厂",
        "change_pct": 3.06
      },
      {
        "name": "信创",
        "change_pct": 4.74
      },
      {
        "name": "东数西算/算力",
        "change_pct": 4.53
      },
      {
        "name": "智慧政务",
        "change_pct": 4.37
      },
      {
        "name": "医疗信息化",
        "change_pct": 3.57
      },
      {
        "name": "华为产业链",
        "change_pct": 4.03
      },
      {
        "name": "算力租赁",
        "change_pct": 4.67
      },
      {
        "name": "ChatGPT",
        "change_pct": 4.78
      },
      {
        "name": "AI大模型/智能体",
        "change_pct": 3.42
      },
      {
        "name": "DeepSeek概念股",
        "change_pct": 4.72
      },
      {
        "name": "区块链",
        "change_pct": 3.12
      }
    ]
  }
];
const RECOMMENDED = [];
const ALL_STOCKS = [{"code": "002242", "name": "九阳股份", "hot_rank": 1, "hot_rank_chg": 2, "stock_cnt": 5792, "price": "46.37", "change": "10.01", "market_id": "33", "circulate_market_value": "35323072000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600410", "name": "华胜天成", "hot_rank": 2, "hot_rank_chg": -1, "stock_cnt": 5792, "price": "22.99", "change": "10.00", "market_id": "17", "circulate_market_value": "25208413000.00", "change_type": "1", "change_section": "2", "change_days": "2", "change_reason": "华为昇腾"}, {"code": "000158", "name": "常山北明", "hot_rank": 3, "hot_rank_chg": -1, "stock_cnt": 5792, "price": "16.80", "change": "10.02", "market_id": "33", "circulate_market_value": "26722813000.00", "change_type": "1", "change_section": "3", "change_days": "3", "change_reason": "华为昇腾"}, {"code": "002261", "name": "拓维信息", "hot_rank": 4, "hot_rank_chg": 1, "stock_cnt": 5792, "price": "25.37", "change": "10.02", "market_id": "33", "circulate_market_value": "29076696000.00", "change_type": "1", "change_section": "3", "change_days": "3", "change_reason": "华为昇腾"}, {"code": "000530", "name": "冰山冷热", "hot_rank": 5, "hot_rank_chg": 11, "stock_cnt": 5792, "price": "16.06", "change": "3.95", "market_id": "33", "circulate_market_value": "9637874600.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002384", "name": "东山精密", "hot_rank": 6, "hot_rank_chg": 6, "stock_cnt": 5792, "price": "85.92", "change": "7.68", "market_id": "33", "circulate_market_value": "119085036000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600839", "name": "四川长虹", "hot_rank": 7, "hot_rank_chg": 1, "stock_cnt": 5792, "price": "7.29", "change": "9.96", "market_id": "17", "circulate_market_value": "33643048000.00", "change_type": "1", "change_section": "2", "change_days": "2", "change_reason": "华为欧拉", "xgb_concepts": [{"name": "超高清视频", "change_pct": 3.44}, {"name": "国产软件", "change_pct": 3.95}, {"name": "锂电池", "change_pct": 2.96}, {"name": "人工智能", "change_pct": 3.55}, {"name": "云计算数据中心", "change_pct": 4.52}, {"name": "养老产业", "change_pct": 1.71}, {"name": "大飞机", "change_pct": 3.43}, {"name": "军民融合", "change_pct": 3.6}, {"name": "物联网", "change_pct": 3.85}, {"name": "大数据", "change_pct": 3.44}, {"name": "智慧城市", "change_pct": 3.48}, {"name": "军工", "change_pct": 3.43}, {"name": "新能源汽车", "change_pct": 3.22}, {"name": "机器人", "change_pct": 4.92}, {"name": "黑色家电", "change_pct": 3.23}, {"name": "家电", "change_pct": 2.93}, {"name": "储能", "change_pct": 2.87}, {"name": "智能制造", "change_pct": 4.47}, {"name": "工业互联网", "change_pct": 4.3}, {"name": "数字经济", "change_pct": 3.58}, {"name": "百度概念股", "change_pct": 2.96}, {"name": "NFT", "change_pct": 3.36}, {"name": "跨境支付", "change_pct": 4.42}, {"name": "华为海思", "change_pct": 5.1}, {"name": "云游戏", "change_pct": 3.14}, {"name": "网红/MCN", "change_pct": 2.76}, {"name": "华为产业链", "change_pct": 3.9}, {"name": "毫米波雷达", "change_pct": 4.16}, {"name": "服务器", "change_pct": 5.08}, {"name": "AI大模型/智能体", "change_pct": 3.31}, {"name": "星闪概念", "change_pct": 3.87}, {"name": "低空经济", "change_pct": 3.35}]}, {"code": "600186", "name": "莲花控股", "hot_rank": 8, "hot_rank_chg": 12, "stock_cnt": 5792, "price": "10.41", "change": "8.32", "market_id": "17", "circulate_market_value": "18624930000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "调味品", "change_pct": 1.72}, {"name": "纯碱", "change_pct": 0.83}, {"name": "食品", "change_pct": 1.62}, {"name": "土壤修复", "change_pct": 1.3}, {"name": "东数西算/算力", "change_pct": 4.4}, {"name": "OpenClaw概念", "change_pct": 4.6}, {"name": "算力租赁", "change_pct": 4.57}, {"name": "DeepSeek概念股", "change_pct": 4.58}]}, {"code": "002685", "name": "华东重机", "hot_rank": 9, "hot_rank_chg": 8, "stock_cnt": 5792, "price": "8.15", "change": "5.71", "market_id": "33", "circulate_market_value": "8211852900.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "一带一路", "change_pct": 1.94}, {"name": "强势人气股", "change_pct": 5.61}, {"name": "工业自动化", "change_pct": 5.06}, {"name": "机械", "change_pct": 2.74}, {"name": "智能制造", "change_pct": 4.47}, {"name": "国产芯片", "change_pct": 5.09}, {"name": "信创", "change_pct": 4.62}, {"name": "AI算力芯片", "change_pct": 5.26}]}, {"code": "002197", "name": "证通电子", "hot_rank": 10, "hot_rank_chg": -6, "stock_cnt": 5792, "price": "8.54", "change": "10.05", "market_id": "33", "circulate_market_value": "4560360100.00", "change_type": "1", "change_section": "9", "change_days": "5", "change_reason": "算力租赁", "xgb_concepts": [{"name": "国产软件", "change_pct": 3.95}, {"name": "深圳本地股", "change_pct": 2.46}, {"name": "ST摘帽", "change_pct": 2.7}, {"name": "金融科技", "change_pct": 3.51}, {"name": "强势人气股", "change_pct": 5.61}, {"name": "网络安全", "change_pct": 5.05}, {"name": "充电桩", "change_pct": 3.32}, {"name": "云计算数据中心", "change_pct": 4.52}, {"name": "移动支付", "change_pct": 3.89}, {"name": "教育", "change_pct": 2.62}, {"name": "智慧城市", "change_pct": 3.48}, {"name": "粤港澳大湾区", "change_pct": 1.97}, {"name": "LED", "change_pct": 3.47}, {"name": "新能源汽车", "change_pct": 3.22}, {"name": "机器人", "change_pct": 4.92}, {"name": "数字经济", "change_pct": 3.58}, {"name": "国产芯片", "change_pct": 5.09}, {"name": "阿里巴巴概念股", "change_pct": 3.98}, {"name": "腾讯概念股", "change_pct": 3.87}, {"name": "信创", "change_pct": 4.62}, {"name": "NFT", "change_pct": 3.36}, {"name": "东数西算/算力", "change_pct": 4.4}, {"name": "数字乡村", "change_pct": 3.1}, {"name": "教育信息化", "change_pct": 2.98}, {"name": "数字人民币", "change_pct": 4.2}, {"name": "智慧政务", "change_pct": 4.25}, {"name": "医疗信息化", "change_pct": 3.49}, {"name": "华为鸿蒙", "change_pct": 4.32}, {"name": "华为云·鲲鹏", "change_pct": 4.68}, {"name": "智慧灯杆", "change_pct": 3.29}, {"name": "华为产业链", "change_pct": 3.9}, {"name": "算力租赁", "change_pct": 4.57}]}, {"code": "002579", "name": "中京电子", "hot_rank": 11, "hot_rank_chg": -2, "stock_cnt": 5792, "price": "21.00", "change": "-0.47", "market_id": "33", "circulate_market_value": "12252203400.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "000678", "name": "襄阳轴承", "hot_rank": 12, "hot_rank_chg": 15, "stock_cnt": 5792, "price": "21.23", "change": "2.91", "market_id": "33", "circulate_market_value": "9757558500.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002148", "name": "北纬科技", "hot_rank": 13, "hot_rank_chg": 11, "stock_cnt": 5792, "price": "10.96", "change": "2.91", "market_id": "33", "circulate_market_value": "4947761900.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "车联网/车路云", "change_pct": 3.65}, {"name": "手游", "change_pct": 2.63}, {"name": "强势人气股", "change_pct": 5.61}, {"name": "游戏", "change_pct": 2.79}, {"name": "物联网", "change_pct": 3.85}, {"name": "机器人", "change_pct": 4.92}, {"name": "无人机", "change_pct": 3.39}, {"name": "国产芯片", "change_pct": 5.09}, {"name": "5G消息/RCS", "change_pct": 3.77}, {"name": "低空经济", "change_pct": 3.35}, {"name": "无人物流车", "change_pct": 3.5}]}, {"code": "300339", "name": "润和软件", "hot_rank": 14, "hot_rank_chg": 0, "stock_cnt": 5792, "price": "41.63", "change": "20.01", "market_id": "33", "circulate_market_value": "32375096000.00", "change_type": "1", "change_section": "2", "change_days": "2", "change_reason": "开源鸿蒙"}, {"code": "603030", "name": "全筑股份", "hot_rank": 15, "hot_rank_chg": -9, "stock_cnt": 5792, "price": "3.48", "change": "10.13", "market_id": "17", "circulate_market_value": "4582928600.00", "change_type": "1", "change_section": "10", "change_days": "8", "change_reason": "边缘AI算力", "xgb_concepts": [{"name": "跨境电商", "change_pct": 2.34}, {"name": "长三角一体化", "change_pct": 1.22}, {"name": "强势人气股", "change_pct": 5.61}, {"name": "装修装饰", "change_pct": 2.78}, {"name": "装配式建筑", "change_pct": 2.05}, {"name": "建筑节能", "change_pct": 2.64}, {"name": "新型城镇化", "change_pct": 2.3}, {"name": "光刻机（胶）", "change_pct": 5.8}, {"name": "旧改", "change_pct": 2.07}]}, {"code": "002086", "name": "东方海洋", "hot_rank": 16, "hot_rank_chg": 9, "stock_cnt": 5792, "price": "4.63", "change": "6.68", "market_id": "33", "circulate_market_value": "7319897000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "精准医疗", "change_pct": 2.69}, {"name": "体外诊断", "change_pct": 1.81}, {"name": "医疗器械", "change_pct": 2.27}, {"name": "强势人气股", "change_pct": 5.61}, {"name": "基因测序", "change_pct": 2.26}, {"name": "预制菜", "change_pct": 1.41}, {"name": "水产养殖", "change_pct": 3.47}, {"name": "新冠病毒防治", "change_pct": 2.03}, {"name": "海洋经济", "change_pct": 2.62}]}, {"code": "300308", "name": "中际旭创", "hot_rank": 17, "hot_rank_chg": -10, "stock_cnt": 5792, "price": "518.00", "change": "0.36", "market_id": "33", "circulate_market_value": "574947370000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002081", "name": "金螳螂", "hot_rank": 18, "hot_rank_chg": 10, "stock_cnt": 5792, "price": "5.30", "change": "9.96", "market_id": "33", "circulate_market_value": "14058518000.00", "change_type": "1", "change_section": "3", "change_days": "3", "change_reason": "洁净室", "xgb_concepts": [{"name": "装修装饰", "change_pct": 2.78}, {"name": "装配式建筑", "change_pct": 2.05}, {"name": "航天", "change_pct": 4.15}, {"name": "旧改", "change_pct": 2.07}]}, {"code": "600825", "name": "新华传媒", "hot_rank": 19, "hot_rank_chg": 32, "stock_cnt": 5792, "price": "13.60", "change": "10.03", "market_id": "17", "circulate_market_value": "14210475000.00", "change_type": "1", "change_section": "2", "change_days": "2", "change_reason": ""}, {"code": "600722", "name": "金牛化工", "hot_rank": 20, "hot_rank_chg": 12, "stock_cnt": 5792, "price": "16.12", "change": "6.33", "market_id": "17", "circulate_market_value": "10966753200.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "300502", "name": "新易盛", "hot_rank": 21, "hot_rank_chg": -11, "stock_cnt": 5792, "price": "233.00", "change": "2.72", "market_id": "33", "circulate_market_value": "292350630000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "603960", "name": "克来机电", "hot_rank": 22, "hot_rank_chg": -7, "stock_cnt": 5792, "price": "23.54", "change": "4.53", "market_id": "17", "circulate_market_value": "6169516600.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "300324", "name": "旋极信息", "hot_rank": 23, "hot_rank_chg": -10, "stock_cnt": 5792, "price": "6.66", "change": "10.08", "market_id": "33", "circulate_market_value": "11388489100.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "泛在电力物联网", "change_pct": 3.2}, {"name": "数字孪生", "change_pct": 3.78}, {"name": "半导体", "change_pct": 5.72}, {"name": "国产软件", "change_pct": 3.95}, {"name": "人工智能", "change_pct": 3.55}, {"name": "网络安全", "change_pct": 5.05}, {"name": "云计算数据中心", "change_pct": 4.52}, {"name": "大飞机", "change_pct": 3.43}, {"name": "北斗导航", "change_pct": 3.51}, {"name": "军民融合", "change_pct": 3.6}, {"name": "京津冀", "change_pct": 2.0}, {"name": "物联网", "change_pct": 3.85}, {"name": "大数据", "change_pct": 3.44}, {"name": "智慧城市", "change_pct": 3.48}, {"name": "电子发票", "change_pct": 2.57}, {"name": "军工", "change_pct": 3.43}, {"name": "无人机", "change_pct": 3.39}, {"name": "智能制造", "change_pct": 4.47}, {"name": "工业互联网", "change_pct": 4.3}, {"name": "独角兽", "change_pct": 0.85}, {"name": "数字经济", "change_pct": 3.58}, {"name": "国产芯片", "change_pct": 5.09}, {"name": "腾讯概念股", "change_pct": 3.87}, {"name": "信创", "change_pct": 4.62}, {"name": "BIPV概念", "change_pct": 2.55}, {"name": "航天", "change_pct": 4.15}, {"name": "数字人民币", "change_pct": 4.2}, {"name": "智慧政务", "change_pct": 4.25}, {"name": "医疗信息化", "change_pct": 3.49}, {"name": "云游戏", "change_pct": 3.14}, {"name": "华为产业链", "change_pct": 3.9}, {"name": "物理AI", "change_pct": 6.06}, {"name": "时空大数据", "change_pct": 4.28}, {"name": "AI算力芯片", "change_pct": 5.26}, {"name": "军工信息化", "change_pct": 3.22}, {"name": "财税改革", "change_pct": 4.95}, {"name": "区块链", "change_pct": 3.01}]}, {"code": "688836", "name": "宇树科技", "hot_rank": 24, "hot_rank_chg": -6, "stock_cnt": 5792, "price": "828.87", "change": "3.78", "market_id": "17", "circulate_market_value": "24938808000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002642", "name": "荣联科技", "hot_rank": 25, "hot_rank_chg": -14, "stock_cnt": 5792, "price": "10.08", "change": "10.04", "market_id": "33", "circulate_market_value": "6668729600.00", "change_type": "1", "change_section": "7", "change_days": "5", "change_reason": "存储设备集采", "xgb_concepts": [{"name": "车联网/车路云", "change_pct": 3.65}, {"name": "边缘计算", "change_pct": 4.65}, {"name": "泛在电力物联网", "change_pct": 3.2}, {"name": "数字孪生", "change_pct": 3.78}, {"name": "精准医疗", "change_pct": 2.69}, {"name": "国产软件", "change_pct": 3.95}, {"name": "金融科技", "change_pct": 3.51}, {"name": "强势人气股", "change_pct": 5.61}, {"name": "人工智能", "change_pct": 3.55}, {"name": "网络安全", "change_pct": 5.05}, {"name": "云计算数据中心", "change_pct": 4.52}, {"name": "基因测序", "change_pct": 2.26}, {"name": "物联网", "change_pct": 3.85}, {"name": "山东国企改革", "change_pct": 1.61}, {"name": "大数据", "change_pct": 3.44}, {"name": "智慧城市", "change_pct": 3.48}, {"name": "智慧物流", "change_pct": 3.3}, {"name": "智能制造", "change_pct": 4.47}, {"name": "工业互联网", "change_pct": 4.3}, {"name": "独角兽", "change_pct": 0.85}, {"name": "数字经济", "change_pct": 3.58}, {"name": "腾讯概念股", "change_pct": 3.87}, {"name": "信创", "change_pct": 4.62}, {"name": "国资云", "change_pct": 3.07}, {"name": "东数西算/算力", "change_pct": 4.4}, {"name": "数字乡村", "change_pct": 3.1}, {"name": "国企改革", "change_pct": 1.54}, {"name": "智慧政务", "change_pct": 4.25}, {"name": "新冠病毒防治", "change_pct": 2.03}, {"name": "远程办公", "change_pct": 3.36}, {"name": "华为产业链", "change_pct": 3.9}, {"name": "算力租赁", "change_pct": 4.57}, {"name": "AI大模型/智能体", "change_pct": 3.31}, {"name": "星闪概念", "change_pct": 3.87}]}, {"code": "600715", "name": "文投控股", "hot_rank": 26, "hot_rank_chg": 28, "stock_cnt": 5792, "price": "3.03", "change": "10.18", "market_id": "17", "circulate_market_value": "8672987900.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "AI漫剧", "xgb_concepts": [{"name": "手游", "change_pct": 2.63}, {"name": "强势人气股", "change_pct": 5.61}, {"name": "游戏", "change_pct": 2.79}, {"name": "影视", "change_pct": 4.78}, {"name": "低价股", "change_pct": 0.94}, {"name": "国企改革", "change_pct": 1.54}, {"name": "短剧/互动影游", "change_pct": 3.71}, {"name": "AI视频", "change_pct": 3.72}]}, {"code": "600103", "name": "青山纸业", "hot_rank": 27, "hot_rank_chg": 6, "stock_cnt": 5792, "price": "4.22", "change": "4.19", "market_id": "17", "circulate_market_value": "9358151900.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "造纸", "change_pct": 1.66}, {"name": "强势人气股", "change_pct": 5.61}, {"name": "云计算数据中心", "change_pct": 4.52}, {"name": "光通信", "change_pct": 5.43}, {"name": "林业", "change_pct": 1.88}, {"name": "军民融合", "change_pct": 3.6}, {"name": "军工", "change_pct": 3.43}, {"name": "人造肉", "change_pct": 1.28}]}, {"code": "600206", "name": "有研新材", "hot_rank": 28, "hot_rank_chg": 8, "stock_cnt": 5792, "price": "43.46", "change": "7.10", "market_id": "17", "circulate_market_value": "36791208000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600584", "name": "长电科技", "hot_rank": 29, "hot_rank_chg": 2, "stock_cnt": 5792, "price": "57.84", "change": "10.00", "market_id": "17", "circulate_market_value": "103499739000.00", "change_type": "1", "change_section": "2", "change_days": "2", "change_reason": ""}, {"code": "002122", "name": "汇洲智能", "hot_rank": 30, "hot_rank_chg": -1, "stock_cnt": 5792, "price": "4.13", "change": "-1.20", "market_id": "33", "circulate_market_value": "8205573000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "ST摘帽", "change_pct": 2.7}, {"name": "强势人气股", "change_pct": 5.61}, {"name": "人工智能", "change_pct": 3.55}, {"name": "云计算数据中心", "change_pct": 4.52}, {"name": "智慧停车", "change_pct": 2.64}, {"name": "大数据", "change_pct": 3.44}, {"name": "风电", "change_pct": 2.4}, {"name": "智能制造", "change_pct": 4.47}, {"name": "工业母机", "change_pct": 6.06}]}, {"code": "002771", "name": "真视通", "hot_rank": 31, "hot_rank_chg": -10, "stock_cnt": 5792, "price": "21.78", "change": "3.22", "market_id": "33", "circulate_market_value": "3933301500.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "000823", "name": "超声电子", "hot_rank": 32, "hot_rank_chg": 16, "stock_cnt": 5792, "price": "23.00", "change": "1.95", "market_id": "33", "circulate_market_value": "13683440000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "000889", "name": "中嘉博创", "hot_rank": 33, "hot_rank_chg": -11, "stock_cnt": 5792, "price": "4.73", "change": "10.00", "market_id": "33", "circulate_market_value": "4114151400.00", "change_type": "1", "change_section": "3", "change_days": "3", "change_reason": "算力销售", "xgb_concepts": [{"name": "金融科技", "change_pct": 3.51}, {"name": "5G消息/RCS", "change_pct": 3.77}, {"name": "华为产业链", "change_pct": 3.9}, {"name": "Kimi概念", "change_pct": 3.85}, {"name": "智谱AI", "change_pct": 5.78}, {"name": "区块链", "change_pct": 3.01}]}, {"code": "301391", "name": "卡莱特", "hot_rank": 34, "hot_rank_chg": -8, "stock_cnt": 5792, "price": "82.56", "change": "20.00", "market_id": "33", "circulate_market_value": "7664496500.00", "change_type": "1", "change_section": "2", "change_days": "2", "change_reason": "华为昇腾"}, {"code": "300394", "name": "天孚通信", "hot_rank": 35, "hot_rank_chg": -16, "stock_cnt": 5792, "price": "162.20", "change": "1.05", "market_id": "33", "circulate_market_value": "176536540000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600467", "name": "好当家", "hot_rank": 36, "hot_rank_chg": 5, "stock_cnt": 5792, "price": "4.18", "change": "10.00", "market_id": "17", "circulate_market_value": "6106956200.00", "change_type": "1", "change_section": "13", "change_days": "8", "change_reason": "海参全产业链", "xgb_concepts": [{"name": "中药", "change_pct": 1.28}, {"name": "强势人气股", "change_pct": 5.61}, {"name": "冷链", "change_pct": 2.15}, {"name": "医药", "change_pct": 1.67}, {"name": "食品", "change_pct": 1.62}, {"name": "食品安全", "change_pct": 2.23}, {"name": "预制菜", "change_pct": 1.41}, {"name": "水产养殖", "change_pct": 3.47}, {"name": "海洋经济", "change_pct": 2.62}]}, {"code": "002708", "name": "光洋股份", "hot_rank": 37, "hot_rank_chg": 25, "stock_cnt": 5792, "price": "28.15", "change": "10.00", "market_id": "33", "circulate_market_value": "15137244000.00", "change_type": "1", "change_section": "6", "change_days": "4", "change_reason": "机器人关节"}, {"code": "002436", "name": "兴森科技", "hot_rank": 38, "hot_rank_chg": 46, "stock_cnt": 5792, "price": "29.05", "change": "10.00", "market_id": "33", "circulate_market_value": "44095825000.00", "change_type": "1", "change_section": "2", "change_days": "2", "change_reason": "封装基板"}, {"code": "002651", "name": "利君股份", "hot_rank": 39, "hot_rank_chg": -5, "stock_cnt": 5792, "price": "10.10", "change": "5.65", "market_id": "33", "circulate_market_value": "5711182800.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "业绩爆雷", "change_pct": 1.66}, {"name": "通用航空", "change_pct": 2.65}, {"name": "强势人气股", "change_pct": 5.61}, {"name": "大飞机", "change_pct": 3.43}, {"name": "军工", "change_pct": 3.43}, {"name": "无人机", "change_pct": 3.39}, {"name": "航天", "change_pct": 4.15}]}, {"code": "003040", "name": "楚天龙", "hot_rank": 40, "hot_rank_chg": 43, "stock_cnt": 5792, "price": "12.83", "change": "5.42", "market_id": "33", "circulate_market_value": "5865957300.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "车联网/车路云", "change_pct": 3.65}, {"name": "金融科技", "change_pct": 3.51}, {"name": "人工智能", "change_pct": 3.55}, {"name": "物联网", "change_pct": 3.85}, {"name": "数字经济", "change_pct": 3.58}, {"name": "国产操作系统", "change_pct": 5.02}, {"name": "电子身份证", "change_pct": 5.22}, {"name": "数字人民币", "change_pct": 4.2}, {"name": "智慧政务", "change_pct": 4.25}, {"name": "eSIM", "change_pct": 4.41}, {"name": "华为产业链", "change_pct": 3.9}, {"name": "AI大模型/智能体", "change_pct": 3.31}, {"name": "区块链", "change_pct": 3.01}]}, {"code": "002281", "name": "光迅科技", "hot_rank": 41, "hot_rank_chg": 36, "stock_cnt": 5792, "price": "95.76", "change": "10.01", "market_id": "33", "circulate_market_value": "75270209000.00", "change_type": "1", "change_section": "2", "change_days": "2", "change_reason": "光模块"}, {"code": "603386", "name": "骏亚科技", "hot_rank": 42, "hot_rank_chg": 16, "stock_cnt": 5792, "price": "17.57", "change": "10.02", "market_id": "17", "circulate_market_value": "5733487400.00", "change_type": "1", "change_section": "7", "change_days": "4", "change_reason": "PCB"}, {"code": "600589", "name": "大位科技", "hot_rank": 43, "hot_rank_chg": 76, "stock_cnt": 5792, "price": "6.52", "change": "9.95", "market_id": "17", "circulate_market_value": "9639623700.00", "change_type": "1", "change_section": "2", "change_days": "2", "change_reason": "算力租赁", "xgb_concepts": [{"name": "云计算数据中心", "change_pct": 4.52}, {"name": "东数西算/算力", "change_pct": 4.4}, {"name": "算力租赁", "change_pct": 4.57}]}, {"code": "002298", "name": "中电鑫龙", "hot_rank": 44, "hot_rank_chg": 20, "stock_cnt": 5792, "price": "8.54", "change": "10.05", "market_id": "33", "circulate_market_value": "5681875600.00", "change_type": "1", "change_section": "3", "change_days": "3", "change_reason": "算力基础设施", "xgb_concepts": [{"name": "泛在电力物联网", "change_pct": 3.2}, {"name": "国产软件", "change_pct": 3.95}, {"name": "锂电池", "change_pct": 2.96}, {"name": "人工智能", "change_pct": 3.55}, {"name": "充电桩", "change_pct": 3.32}, {"name": "云计算数据中心", "change_pct": 4.52}, {"name": "军民融合", "change_pct": 3.6}, {"name": "磁悬浮", "change_pct": 2.66}, {"name": "人脸识别", "change_pct": 2.9}, {"name": "水利", "change_pct": 2.04}, {"name": "物联网", "change_pct": 3.85}, {"name": "大数据", "change_pct": 3.44}, {"name": "智慧城市", "change_pct": 3.48}, {"name": "军工", "change_pct": 3.43}, {"name": "PPP", "change_pct": -0.9}, {"name": "新能源汽车", "change_pct": 3.22}, {"name": "储能", "change_pct": 2.87}, {"name": "智慧安防", "change_pct": 3.61}, {"name": "无人机", "change_pct": 3.39}, {"name": "虚拟电厂", "change_pct": 2.96}, {"name": "信创", "change_pct": 4.62}, {"name": "元宇宙", "change_pct": 3.77}, {"name": "东数西算/算力", "change_pct": 4.4}, {"name": "新型城镇化", "change_pct": 2.3}, {"name": "AIGC概念", "change_pct": 3.44}, {"name": "数字乡村", "change_pct": 3.1}, {"name": "华为海思", "change_pct": 5.1}, {"name": "闪存", "change_pct": 6.61}, {"name": "UWB超宽带", "change_pct": 3.28}, {"name": "智慧政务", "change_pct": 4.25}, {"name": "特高压", "change_pct": 2.86}, {"name": "华为云·鲲鹏", "change_pct": 4.68}, {"name": "华为产业链", "change_pct": 3.9}, {"name": "时空大数据", "change_pct": 4.28}, {"name": "服务器", "change_pct": 5.08}, {"name": "智能电网", "change_pct": 3.25}, {"name": "磁电存储", "change_pct": 6.78}, {"name": "军工信息化", "change_pct": 3.22}, {"name": "光纤概念", "change_pct": 4.95}, {"name": "雅江电站概念股", "change_pct": 2.33}]}, {"code": "688825", "name": "长鑫科技", "hot_rank": 45, "hot_rank_chg": -22, "stock_cnt": 5792, "price": "38.71", "change": "4.82", "market_id": "17", "circulate_market_value": "174312640000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600619", "name": "海立股份", "hot_rank": 46, "hot_rank_chg": 44, "stock_cnt": 5792, "price": "15.92", "change": "10.02", "market_id": "17", "circulate_market_value": "12563662800.00", "change_type": "1", "change_section": "2", "change_days": "2", "change_reason": "光刻机冷却"}, {"code": "600814", "name": "杭州解百", "hot_rank": 47, "hot_rank_chg": 20, "stock_cnt": 5792, "price": "10.10", "change": "5.98", "market_id": "17", "circulate_market_value": "7424293800.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "新零售", "change_pct": 2.27}, {"name": "强势人气股", "change_pct": 5.61}, {"name": "浙江国企改革", "change_pct": 2.13}, {"name": "国企改革", "change_pct": 1.54}, {"name": "医美", "change_pct": 0.48}]}, {"code": "000062", "name": "深圳华强", "hot_rank": 48, "hot_rank_chg": 45, "stock_cnt": 5792, "price": "20.24", "change": "10.00", "market_id": "33", "circulate_market_value": "21145980000.00", "change_type": "1", "change_section": "2", "change_days": "2", "change_reason": "华为昇腾"}, {"code": "603986", "name": "兆易创新", "hot_rank": 49, "hot_rank_chg": -14, "stock_cnt": 5792, "price": "238.54", "change": "9.75", "market_id": "17", "circulate_market_value": "159993150000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600487", "name": "亨通光电", "hot_rank": 50, "hot_rank_chg": 11, "stock_cnt": 5792, "price": "41.01", "change": "7.55", "market_id": "17", "circulate_market_value": "100624033000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002565", "name": "顺灏股份", "hot_rank": 51, "hot_rank_chg": 6, "stock_cnt": 5792, "price": "10.20", "change": "10.03", "market_id": "33", "circulate_market_value": "10811542800.00", "change_type": "1", "change_section": "6", "change_days": "4", "change_reason": "太空算力", "xgb_concepts": [{"name": "工业大麻", "change_pct": 2.36}, {"name": "电子烟", "change_pct": 4.49}, {"name": "一带一路", "change_pct": 1.94}, {"name": "造纸", "change_pct": 1.66}, {"name": "强势人气股", "change_pct": 5.61}, {"name": "包装印刷", "change_pct": 2.53}, {"name": "卫星互联网", "change_pct": 4.12}, {"name": "太空算力", "change_pct": 5.28}]}, {"code": "002872", "name": "天圣制药", "hot_rank": 52, "hot_rank_chg": 4, "stock_cnt": 5792, "price": "9.45", "change": "10.01", "market_id": "33", "circulate_market_value": "2030976400.00", "change_type": "1", "change_section": "5", "change_days": "5", "change_reason": "摘帽", "xgb_concepts": [{"name": "中药", "change_pct": 1.32}, {"name": "优化生育（三孩）", "change_pct": 1.88}, {"name": "ST摘帽", "change_pct": 2.82}, {"name": "强势人气股", "change_pct": 5.63}, {"name": "复牌股", "change_pct": 4.96}, {"name": "医药", "change_pct": 1.7}, {"name": "肝炎概念", "change_pct": 1.68}, {"name": "新冠病毒防治", "change_pct": 2.09}]}, {"code": "601138", "name": "工业富联", "hot_rank": 53, "hot_rank_chg": 6, "stock_cnt": 5792, "price": "45.50", "change": "1.70", "market_id": "17", "circulate_market_value": "902906200000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "603629", "name": "利通电子", "hot_rank": 54, "hot_rank_chg": 19, "stock_cnt": 5792, "price": "68.59", "change": "10.01", "market_id": "17", "circulate_market_value": "24824600000.00", "change_type": "1", "change_section": "2", "change_days": "2", "change_reason": "算力租赁"}, {"code": "300085", "name": "银之杰", "hot_rank": 55, "hot_rank_chg": -13, "stock_cnt": 5792, "price": "31.13", "change": "6.10", "market_id": "33", "circulate_market_value": "18575493000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002185", "name": "华天科技", "hot_rank": 56, "hot_rank_chg": -10, "stock_cnt": 5792, "price": "14.72", "change": "5.98", "market_id": "33", "circulate_market_value": "49018600000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "605577", "name": "龙版传媒", "hot_rank": 57, "hot_rank_chg": 53, "stock_cnt": 5792, "price": "20.81", "change": "2.97", "market_id": "17", "circulate_market_value": "9248888900.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002077", "name": "大港股份", "hot_rank": 58, "hot_rank_chg": -14, "stock_cnt": 5792, "price": "14.25", "change": "1.28", "market_id": "33", "circulate_market_value": "8269966300.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "300047", "name": "天源迪科", "hot_rank": 59, "hot_rank_chg": 16, "stock_cnt": 5792, "price": "10.44", "change": "20.00", "market_id": "33", "circulate_market_value": "6061211600.00", "change_type": "1", "change_section": "2", "change_days": "2", "change_reason": "华为昇腾", "xgb_concepts": [{"name": "车联网/车路云", "change_pct": 3.77}, {"name": "国产软件", "change_pct": 4.06}, {"name": "蚂蚁集团概念股", "change_pct": 3.29}, {"name": "金融科技", "change_pct": 3.6}, {"name": "人工智能", "change_pct": 3.69}, {"name": "网络安全", "change_pct": 5.16}, {"name": "云计算数据中心", "change_pct": 4.67}, {"name": "移动支付", "change_pct": 4.01}, {"name": "军民融合", "change_pct": 3.74}, {"name": "大数据", "change_pct": 3.55}, {"name": "教育", "change_pct": 2.72}, {"name": "智慧城市", "change_pct": 3.59}, {"name": "粤港澳大湾区", "change_pct": 2.06}, {"name": "军工", "change_pct": 3.57}, {"name": "机器人", "change_pct": 5.09}, {"name": "数字经济", "change_pct": 3.69}, {"name": "阿里巴巴概念股", "change_pct": 4.1}, {"name": "腾讯概念股", "change_pct": 3.98}, {"name": "华为昇腾", "change_pct": 5.08}, {"name": "东数西算/算力", "change_pct": 4.53}, {"name": "职业教育", "change_pct": 3.23}, {"name": "在线教育", "change_pct": 3.53}, {"name": "数字人民币", "change_pct": 4.29}, {"name": "智慧政务", "change_pct": 4.37}, {"name": "华为鸿蒙", "change_pct": 4.41}, {"name": "华为云·鲲鹏", "change_pct": 4.79}, {"name": "5G消息/RCS", "change_pct": 3.88}, {"name": "华为产业链", "change_pct": 4.03}, {"name": "时空大数据", "change_pct": 4.4}, {"name": "AI大模型/智能体", "change_pct": 3.42}, {"name": "磁电存储", "change_pct": 6.82}, {"name": "智谱AI", "change_pct": 5.9}, {"name": "区块链", "change_pct": 3.12}, {"name": "RWA", "change_pct": 3.38}]}, {"code": "000815", "name": "美利云", "hot_rank": 60, "hot_rank_chg": 38, "stock_cnt": 5792, "price": "16.07", "change": "1.77", "market_id": "33", "circulate_market_value": "11179829600.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002548", "name": "金新农", "hot_rank": 61, "hot_rank_chg": 9, "stock_cnt": 5792, "price": "5.24", "change": "6.94", "market_id": "33", "circulate_market_value": "4215430600.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "饲料", "change_pct": 1.97}, {"name": "养猪", "change_pct": 1.33}, {"name": "强势人气股", "change_pct": 5.61}, {"name": "大农业", "change_pct": 1.93}]}, {"code": "603220", "name": "中贝通信", "hot_rank": 62, "hot_rank_chg": 32, "stock_cnt": 5792, "price": "16.78", "change": "10.03", "market_id": "17", "circulate_market_value": "9000098100.00", "change_type": "1", "change_section": "2", "change_days": "2", "change_reason": "算力租赁"}, {"code": "600183", "name": "生益科技", "hot_rank": 63, "hot_rank_chg": 0, "stock_cnt": 5792, "price": "73.26", "change": "7.67", "market_id": "17", "circulate_market_value": "176684720000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "000034", "name": "神州数码", "hot_rank": 64, "hot_rank_chg": -12, "stock_cnt": 5792, "price": "23.49", "change": "10.02", "market_id": "33", "circulate_market_value": "19946483000.00", "change_type": "1", "change_section": "2", "change_days": "2", "change_reason": "超节点"}, {"code": "002119", "name": "康强电子", "hot_rank": 65, "hot_rank_chg": 101, "stock_cnt": 5792, "price": "19.93", "change": "9.99", "market_id": "33", "circulate_market_value": "7479410100.00", "change_type": "1", "change_section": "2", "change_days": "2", "change_reason": "半导体封装材料"}, {"code": "002815", "name": "崇达技术", "hot_rank": 66, "hot_rank_chg": -26, "stock_cnt": 5792, "price": "17.37", "change": "3.45", "market_id": "33", "circulate_market_value": "13498888000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "000725", "name": "京东方A", "hot_rank": 67, "hot_rank_chg": -7, "stock_cnt": 5792, "price": "4.72", "change": "-1.67", "market_id": "33", "circulate_market_value": "166032140000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "折叠屏", "change_pct": 4.95}, {"name": "手机产业链", "change_pct": 4.52}, {"name": "超高清视频", "change_pct": 3.56}, {"name": "苹果产业链", "change_pct": 5.56}, {"name": "电竞", "change_pct": 1.89}, {"name": "半导体", "change_pct": 5.9}, {"name": "人工智能", "change_pct": 3.69}, {"name": "互联网医疗", "change_pct": 1.62}, {"name": "VR&AR", "change_pct": 4.78}, {"name": "OLED", "change_pct": 4.66}, {"name": "京津冀", "change_pct": 2.12}, {"name": "物联网", "change_pct": 3.97}, {"name": "指纹识别", "change_pct": 4.48}, {"name": "汽车零部件", "change_pct": 3.92}, {"name": "白马股", "change_pct": -0.04}, {"name": "智能制造", "change_pct": 4.61}, {"name": "小米概念股", "change_pct": 4.41}, {"name": "国产芯片", "change_pct": 5.28}, {"name": "液晶面板/LCD", "change_pct": 3.74}, {"name": "全息概念", "change_pct": 3.91}, {"name": "理想汽车概念股", "change_pct": 3.79}, {"name": "MicroLED", "change_pct": 4.71}, {"name": "钙钛矿电池", "change_pct": 4.03}, {"name": "智能手表", "change_pct": 4.71}, {"name": "MiniLED", "change_pct": 3.38}, {"name": "传感器", "change_pct": 4.41}, {"name": "大硅片", "change_pct": 7.04}, {"name": "AI PC", "change_pct": 5.45}, {"name": "华为产业链", "change_pct": 4.03}, {"name": "光电共封装CPO", "change_pct": 6.56}, {"name": "智能眼镜/MR头显", "change_pct": 4.71}, {"name": "玻璃基板封装", "change_pct": 4.76}]}, {"code": "600176", "name": "中国巨石", "hot_rank": 68, "hot_rank_chg": -30, "stock_cnt": 5792, "price": "30.91", "change": "8.76", "market_id": "17", "circulate_market_value": "122761755000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "000938", "name": "紫光股份", "hot_rank": 69, "hot_rank_chg": 11, "stock_cnt": 5792, "price": "25.27", "change": "7.25", "market_id": "33", "circulate_market_value": "72302637000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "301316", "name": "慧博云通", "hot_rank": 70, "hot_rank_chg": 32, "stock_cnt": 5792, "price": "46.38", "change": "20.00", "market_id": "33", "circulate_market_value": "18146053000.00", "change_type": "1", "change_section": "2", "change_days": "2", "change_reason": "华为昇腾"}, {"code": "605488", "name": "福莱新材", "hot_rank": 71, "hot_rank_chg": 43, "stock_cnt": 5792, "price": "58.20", "change": "7.18", "market_id": "17", "circulate_market_value": "17368473000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002156", "name": "通富微电", "hot_rank": 72, "hot_rank_chg": -4, "stock_cnt": 5792, "price": "43.74", "change": "9.00", "market_id": "33", "circulate_market_value": "66373360000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600156", "name": "华升股份", "hot_rank": 73, "hot_rank_chg": 13, "stock_cnt": 5792, "price": "10.61", "change": "0.95", "market_id": "17", "circulate_market_value": "4266394500.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "跨境电商", "change_pct": 2.41}, {"name": "强势人气股", "change_pct": 5.63}, {"name": "云计算数据中心", "change_pct": 4.67}, {"name": "纺织服装", "change_pct": 1.87}, {"name": "湖南国企改革", "change_pct": 1.77}, {"name": "外贸受益概念", "change_pct": 2.69}, {"name": "东数西算/算力", "change_pct": 4.53}, {"name": "国企改革", "change_pct": 1.62}, {"name": "新冠病毒防治", "change_pct": 2.09}, {"name": "液冷服务器", "change_pct": 5.29}]}, {"code": "600127", "name": "金健米业", "hot_rank": 74, "hot_rank_chg": 7, "stock_cnt": 5792, "price": "9.69", "change": "6.02", "market_id": "17", "circulate_market_value": "6218879400.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "乳业（奶粉）", "change_pct": 1.78}, {"name": "农业种植", "change_pct": 2.91}, {"name": "湖南国企改革", "change_pct": 1.77}, {"name": "乡村振兴", "change_pct": 2.39}, {"name": "休闲食品", "change_pct": 1.89}, {"name": "食品", "change_pct": 1.66}, {"name": "食品安全", "change_pct": 2.3}, {"name": "社区团购", "change_pct": 2.44}, {"name": "大农业", "change_pct": 1.99}, {"name": "预制菜", "change_pct": 1.45}, {"name": "人造肉", "change_pct": 1.32}, {"name": "国企改革", "change_pct": 1.62}]}, {"code": "002463", "name": "沪电股份", "hot_rank": 75, "hot_rank_chg": -9, "stock_cnt": 5792, "price": "92.57", "change": "3.78", "market_id": "33", "circulate_market_value": "178899760000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600280", "name": "中央商场", "hot_rank": 76, "hot_rank_chg": -11, "stock_cnt": 5792, "price": "3.67", "change": "7.62", "market_id": "17", "circulate_market_value": "4140988700.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "新零售", "change_pct": 2.36}, {"name": "强势人气股", "change_pct": 5.63}]}, {"code": "001309", "name": "德明利", "hot_rank": 77, "hot_rank_chg": 10, "stock_cnt": 5792, "price": "190.77", "change": "10.00", "market_id": "33", "circulate_market_value": "44338398000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "301236", "name": "软通动力", "hot_rank": 78, "hot_rank_chg": -48, "stock_cnt": 5792, "price": "40.61", "change": "13.25", "market_id": "33", "circulate_market_value": "35247241000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "300604", "name": "长川科技", "hot_rank": 79, "hot_rank_chg": -26, "stock_cnt": 5792, "price": "231.59", "change": "15.44", "market_id": "33", "circulate_market_value": "114125117000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "603186", "name": "华正新材", "hot_rank": 80, "hot_rank_chg": 82, "stock_cnt": 5792, "price": "137.78", "change": "10.00", "market_id": "17", "circulate_market_value": "21602598000.00", "change_type": "1", "change_section": "2", "change_days": "2", "change_reason": "高速覆铜板"}, {"code": "600641", "name": "先导基电", "hot_rank": 81, "hot_rank_chg": 123, "stock_cnt": 5792, "price": "30.45", "change": "9.69", "market_id": "17", "circulate_market_value": "28337681000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002164", "name": "宁波东力", "hot_rank": 82, "hot_rank_chg": -4, "stock_cnt": 5792, "price": "25.49", "change": "10.01", "market_id": "33", "circulate_market_value": "12229468400.00", "change_type": "1", "change_section": "6", "change_days": "5", "change_reason": "精密减速器"}, {"code": "601398", "name": "工商银行", "hot_rank": 83, "hot_rank_chg": 23, "stock_cnt": 5792, "price": "8.96", "change": "-1.54", "market_id": "17", "circulate_market_value": "2415725400000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "社保重仓", "change_pct": 2.47}, {"name": "高股息", "change_pct": -0.47}, {"name": "银行", "change_pct": -0.85}, {"name": "白马股", "change_pct": -0.04}, {"name": "破净股", "change_pct": 0.48}, {"name": "大金融", "change_pct": -0.39}]}, {"code": "600667", "name": "太极实业", "hot_rank": 84, "hot_rank_chg": 38, "stock_cnt": 5792, "price": "12.82", "change": "7.10", "market_id": "17", "circulate_market_value": "26813571000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "长三角一体化", "change_pct": 1.27}, {"name": "半导体", "change_pct": 5.9}, {"name": "光伏", "change_pct": 3.25}, {"name": "风电", "change_pct": 2.5}, {"name": "江苏国企改革", "change_pct": 1.14}, {"name": "国产芯片", "change_pct": 5.28}, {"name": "BIPV概念", "change_pct": 2.62}, {"name": "内存", "change_pct": 6.73}, {"name": "国企改革", "change_pct": 1.62}, {"name": "闪存", "change_pct": 6.81}, {"name": "中芯国际概念股", "change_pct": 6.52}]}, {"code": "000988", "name": "华工科技", "hot_rank": 85, "hot_rank_chg": -16, "stock_cnt": 5792, "price": "70.96", "change": "9.98", "market_id": "33", "circulate_market_value": "71313782000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600261", "name": "阳光照明", "hot_rank": 86, "hot_rank_chg": 60, "stock_cnt": 5792, "price": "4.18", "change": "6.09", "market_id": "17", "circulate_market_value": "5580521400.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "氢能源/燃料电池", "change_pct": 2.57}, {"name": "物联网", "change_pct": 3.97}, {"name": "LED", "change_pct": 3.6}, {"name": "卫星互联网", "change_pct": 4.26}]}, {"code": "603466", "name": "风语筑", "hot_rank": 87, "hot_rank_chg": 30, "stock_cnt": 5792, "price": "17.20", "change": "4.56", "market_id": "17", "circulate_market_value": "10231109800.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "603324", "name": "盛剑科技", "hot_rank": 88, "hot_rank_chg": -45, "stock_cnt": 5792, "price": "38.01", "change": "1.63", "market_id": "17", "circulate_market_value": "5544838700.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "300750", "name": "宁德时代", "hot_rank": 89, "hot_rank_chg": -40, "stock_cnt": 5792, "price": "214.15", "change": "-0.81", "market_id": "33", "circulate_market_value": "912411150000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002584", "name": "西陇科学", "hot_rank": 90, "hot_rank_chg": 11, "stock_cnt": 5792, "price": "9.16", "change": "-0.11", "market_id": "33", "circulate_market_value": "4407236300.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "体外诊断", "change_pct": 1.81}, {"name": "医疗器械", "change_pct": 2.27}, {"name": "锂电池", "change_pct": 2.96}, {"name": "基因测序", "change_pct": 2.26}, {"name": "PCB板", "change_pct": 4.75}, {"name": "医药", "change_pct": 1.67}, {"name": "新能源汽车", "change_pct": 3.22}, {"name": "化学原料药", "change_pct": 1.52}, {"name": "食品安全", "change_pct": 2.23}, {"name": "辅助生殖", "change_pct": 1.59}, {"name": "光刻机（胶）", "change_pct": 5.8}, {"name": "异丙醇", "change_pct": 1.49}, {"name": "新冠病毒防治", "change_pct": 2.03}, {"name": "磷酸铁锂", "change_pct": 1.88}]}, {"code": "000636", "name": "风华高科", "hot_rank": 91, "hot_rank_chg": 37, "stock_cnt": 5792, "price": "31.42", "change": "6.26", "market_id": "33", "circulate_market_value": "36054135000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "300059", "name": "东方财富", "hot_rank": 92, "hot_rank_chg": -37, "stock_cnt": 5792, "price": "18.95", "change": "-0.94", "market_id": "33", "circulate_market_value": "256006460000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "601188", "name": "龙江交通", "hot_rank": 93, "hot_rank_chg": 43, "stock_cnt": 5792, "price": "4.27", "change": "2.15", "market_id": "17", "circulate_market_value": "5574356500.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "强势人气股", "change_pct": 5.63}, {"name": "高速公路", "change_pct": -0.75}, {"name": "振兴东北", "change_pct": 1.72}, {"name": "黑龙江自贸区", "change_pct": 0.21}]}, {"code": "600797", "name": "浙大网新", "hot_rank": 94, "hot_rank_chg": 85, "stock_cnt": 5792, "price": "6.49", "change": "10.00", "market_id": "17", "circulate_market_value": "6668646100.00", "change_type": "1", "change_section": "2", "change_days": "2", "change_reason": "算力租赁", "xgb_concepts": [{"name": "长三角一体化", "change_pct": 1.27}, {"name": "国产软件", "change_pct": 4.06}, {"name": "蚂蚁集团概念股", "change_pct": 3.29}, {"name": "金融科技", "change_pct": 3.6}, {"name": "人工智能", "change_pct": 3.69}, {"name": "互联网医疗", "change_pct": 1.62}, {"name": "网络安全", "change_pct": 5.16}, {"name": "云计算数据中心", "change_pct": 4.67}, {"name": "移动支付", "change_pct": 4.01}, {"name": "高铁轨交", "change_pct": 2.99}, {"name": "人脸识别", "change_pct": 2.99}, {"name": "物联网", "change_pct": 3.97}, {"name": "大数据", "change_pct": 3.55}, {"name": "智慧城市", "change_pct": 3.59}, {"name": "高校系", "change_pct": 4.62}, {"name": "国产操作系统", "change_pct": 5.13}, {"name": "阿里巴巴概念股", "change_pct": 4.1}, {"name": "腾讯概念股", "change_pct": 3.98}, {"name": "虚拟电厂", "change_pct": 3.06}, {"name": "信创", "change_pct": 4.74}, {"name": "东数西算/算力", "change_pct": 4.53}, {"name": "智慧政务", "change_pct": 4.37}, {"name": "医疗信息化", "change_pct": 3.57}, {"name": "华为产业链", "change_pct": 4.03}, {"name": "算力租赁", "change_pct": 4.67}, {"name": "ChatGPT", "change_pct": 4.78}, {"name": "AI大模型/智能体", "change_pct": 3.42}, {"name": "DeepSeek概念股", "change_pct": 4.72}, {"name": "区块链", "change_pct": 3.12}]}, {"code": "301313", "name": "凡拓数创", "hot_rank": 95, "hot_rank_chg": -6, "stock_cnt": 5792, "price": "95.19", "change": "18.85", "market_id": "33", "circulate_market_value": "7488979500.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "601869", "name": "长飞光纤", "hot_rank": 96, "hot_rank_chg": 13, "stock_cnt": 5792, "price": "243.58", "change": "10.00", "market_id": "17", "circulate_market_value": "98975887000.00", "change_type": "1", "change_section": "2", "change_days": "2", "change_reason": "光通信"}, {"code": "002371", "name": "北方华创", "hot_rank": 97, "hot_rank_chg": -21, "stock_cnt": 5792, "price": "576.09", "change": "9.29", "market_id": "33", "circulate_market_value": "419222880000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "001219", "name": "青岛食品", "hot_rank": 98, "hot_rank_chg": 5, "stock_cnt": 5792, "price": "17.94", "change": "3.16", "market_id": "33", "circulate_market_value": "3412143200.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "603236", "name": "移远通信", "hot_rank": 99, "hot_rank_chg": 55, "stock_cnt": 5792, "price": "94.22", "change": "10.01", "market_id": "17", "circulate_market_value": "38287389000.00", "change_type": "1", "change_section": "2", "change_days": "2", "change_reason": "端侧AI"}, {"code": "603083", "name": "剑桥科技", "hot_rank": 100, "hot_rank_chg": 61, "stock_cnt": 5792, "price": "112.66", "change": "6.66", "market_id": "17", "circulate_market_value": "31047786000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}];
const LIMIT_UP_POOL = [];
const RISK_STOCKS = {"920964": "[立案调查] [临时公告]润农节水:关于公司董事、常务副总经理被立案调查和留置的公告", "524990": "[立案调查] 26宏桂02：申万宏源证券有限公司关于广西宏桂资本运营集团有限公司高级管理人员被", "524505": "[立案调查] 25宏桂01：申万宏源证券有限公司关于广西宏桂资本运营集团有限公司高级管理人员被", "524784": "[立案调查] 26宏桂01：申万宏源证券有限公司关于广西宏桂资本运营集团有限公司高级管理人员被", "524583": "[立案调查] 25宏桂02：申万宏源证券有限公司关于广西宏桂资本运营集团有限公司高级管理人员被", "300347": "[立案调查] 泰格医药：关于公司实际控制人被中国证券监督管理委员会立案调查的进展公告", "688121": "[立案调查] *ST卓然：关于公司立案调查进展暨退市风险提示公告", "002731": "[立案调查] *ST萃华：关于立案调查进展暨未在规定期限内披露定期报告暨股票可能被终止上市的第", "603922": "[立案调查] ST金鸿顺：金鸿顺关于立案调查进展暨风险提示公告", "603199": "[立案调查] 九华旅游：九华旅游关于副总经理被立案审查调查并留置的公告", "301139": "[立案调查] 元道通信：关于立案调查进展暨风险提示的公告", "688496": "[立案调查] 清越科技：清越科技关于立案调查进展暨风险提示公告", "603008": "[立案调查] 喜临门：喜临门健康睡眠科技股份公司关于立案调查进展暨风险提示公告", "524341": "[立案调查] 25蓉环KV2：东方金诚国际信用评估有限公司关于成都环境投资集团有限公司副董事长", "524488": "[立案调查] 25蓉环YK1：东方金诚国际信用评估有限公司关于成都环境投资集团有限公司副董事长", "920305": "[立案调查] [临时公告]*ST云创:关于公司股票可能被终止上市暨立案调查进展的第六次风险提示", "000638": "[立案调查] *ST万方：关于立案调查进展暨风险提示公告", "524256": "[立案调查] 25蓉环G1：关于成都环境投资集团有限公司副董事长、董事会秘书接受立案调查与留置", "524697": "[立案调查] 26蓉环V1：关于成都环境投资集团有限公司副董事长、董事会秘书接受立案调查与留置", "920370": "[立案调查] [临时公告]新安洁:关于董事长被立案调查和留置的公告", "603169": "[立案调查] 兰石重装：兰石重装关于公司副总经理被留置并立案调查的公告", "300391": "[立案调查] *ST长药：关于立案调查进展暨风险提示公告", "300344": "[立案调查] ST立方：关于立案调查事项进展暨风险提示的公告", "600581": "[立案调查] 八一钢铁：八一钢铁关于中国证券监督管理委员会对控股股东立案调查的公告", "603388": "[立案调查] *ST元成：元成环境股份有限公司关于立案调查进展暨风险提示公告", "300379": "[立案调查] *ST东通：关于立案调查进展暨风险提示公告", "688692": "[立案调查] 达梦数据：关于公司董事兼高级副总经理被立案调查的公告", "000851": "[立案调查] *ST高鸿：关于立案调查进展暨风险提示公告", "300900": "[立案调查] 广联航空：中证鹏元关于关注广联航空工业股份有限公司控股股东、实际控制人、董事长被", "300276": "[立案调查] 三丰智能：关于公司董事被立案调查的公告", "600200": "[立案调查] *ST苏吴：江苏吴中医药发展股份有限公司关于立案调查进展暨风险提示公告", "430090": "[立案调查] [临时公告]同辉信息:关于立案调查进展暨风险提示公告", "000820": "[行政处罚事先告知书] 神雾节能：关于收到《行政处罚事先告知书》的公告", "688225": "[行政处罚事先告知书] 亚信集团：关于公司财务总监因非本公司事项收到行政处罚事先告知书暨辞去职务的公告", "300670": "[行政处罚事先告知书] 大烨智能：关于收到《行政处罚事先告知书》的公告", "300500": "[行政处罚事先告知书] 启迪设计：关于收到中国证券监督管理委员会江苏监管局《行政处罚事先告知书》的公告", "301030": "[行政处罚事先告知书] *ST仕净：关于收到《行政处罚事先告知书》的公告", "688033": "[行政处罚事先告知书] *ST天宜：关于公司收到中国证券监督管理委员会北京监管局《行政处罚事先告知书》的", "000892": "[行政处罚事先告知书] 欢瑞世纪：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "920249": "[行政处罚事先告知书] [临时公告]利尔达:关于公司及相关当事人收到中国证券监督管理委员会浙江监管局行政", "000593": "[行政处罚事先告知书] 德龙汇能：关于公司董事长因非本公司事项收到《行政处罚事先告知书》的公告", "002855": "[行政处罚事先告知书] 捷荣技术：关于收到《行政处罚事先告知书》的补充公告", "300169": "[行政处罚事先告知书] 天晟新材：关于收到《行政处罚事先告知书》的公告", "603599": "[行政处罚事先告知书] 广信股份：关于控股股东收到行政处罚事先告知书的公告", "002535": "[行政处罚事先告知书] 林州重机：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "002717": "[行政处罚事先告知书] *ST岭南：关于收到万安县住房和城乡建设局《行政处罚事先告知书》的公告", "600095": "[行政处罚事先告知书] 湘财股份：湘财股份关于子公司收到中国证券监督管理委员会湖南监管局行政处罚事先告知", "002670": "[行政处罚事先告知书] 国盛证券：关于公司及相关当事人收到《行政处罚事先告知书》及《行政监管措施事先告知", "000909": "[行政处罚事先告知书] *ST数源：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "002424": "[行政处罚事先告知书] ST百灵：关于实际控制人收到《行政处罚事先告知书》的公告", "603828": "[行政处罚事先告知书] *ST利达：柯利达关于收到中国证券监督管理委员会江苏监管局《行政处罚事先告知书》", "603363": "[行政处罚事先告知书] 傲农生物：福建傲农生物科技集团股份有限公司关于公司及相关当事人收到中国证券监督管", "301117": "[行政处罚事先告知书] 佳缘科技：关于收到《行政处罚事先告知书》的公告", "600080": "[行政处罚事先告知书] ST金花：金花企业（集团）股份有限公司关于公司董事长收到中国证券监督管理委员会陕", "600299": "[行政处罚事先告知书] 安迪苏：安迪苏关于公司副总经理因非本公司事项收到行政处罚事先告知书的公告", "002779": "[行政处罚事先告知书] 中坚科技：关于收到中国证券监督管理委员会浙江监管局行政处罚事先告知书的公告", "300152": "[行政处罚事先告知书] *ST动力：关于公司及相关人员收到河北监管局行政处罚事先告知书的公告", "603773": "[行政处罚事先告知书] 沃格光电：江西沃格光电集团股份有限公司关于控股股东、实际控制人及持股5%以上股东", "002536": "[行政处罚事先告知书] 飞龙股份：关于独立董事因非本公司事项收到《行政处罚事先告知书》的公告", "002108": "[行政处罚事先告知书] 沧州明珠：沧州明珠关于独立董事因非本公司事项收到《行政处罚事先告知书》的公告", "600530": "[行政处罚事先告知书] 交大昂立：关于收到《行政处罚事先告知书》的公告", "600439": "[行政处罚事先告知书] 瑞贝卡：关于收到《行政处罚事先告知书》的公告", "603300": "[行政处罚事先告知书] 海南华铁：浙江海控南科华铁数智科技股份有限公司关于收到《行政处罚事先告知书》的公", "300278": "[行政处罚事先告知书] 华昌达：关于公司董事长因非本公司事项收到《行政处罚事先告知书》的公告", "603717": "[行政处罚事先告知书] 天域生物：关于实际控制人收到中国证券监督管理委员会行政处罚事先告知书的公告", "000911": "[行政处罚事先告知书] *ST广糖：广西农投糖业集团股份有限公司关于公司及相关当事人收到《行政处罚事先告", "002528": "[行政处罚事先告知书] *ST英飞：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "600735": "[行政处罚事先告知书] ST新华锦：新华锦关于收到《行政处罚事先告知书》的公告", "300716": "[行政处罚事先告知书] *ST泉为：关于收到《行政处罚事先告知书》的公告", "002759": "[行政处罚事先告知书] 天际股份：关于收到《行政处罚事先告知书》的公告", "002342": "[行政处罚事先告知书] 巨力索具：关于收到中国证券监督管理委员会河北监管局《行政处罚事先告知书》的公告", "600525": "[行政处罚事先告知书] ST长园：关于收到《行政处罚事先告知书》的公告", "300087": "[行政处罚事先告知书] 荃银高科：关于收到《行政处罚事先告知书》的公告", "688793": "[行政处罚事先告知书] 倍轻松：关于实际控制人收到《行政处罚事先告知书》的公告", "002217": "[行政处罚事先告知书] 合力泰：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "300096": "[行政处罚事先告知书] ST易联众：关于收到《行政处罚事先告知书》的公告", "688189": "[行政处罚事先告知书] 南新制药：关于收到《行政处罚事先告知书》的公告", "300831": "[行政处罚事先告知书] 派瑞股份：关于收到《行政处罚事先告知书》的公告", "000716": "[行政处罚事先告知书] 黑芝麻：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "603733": "[行政处罚事先告知书] 仙鹤股份：仙鹤股份有限公司关于实际控制人之一收到行政处罚事先告知书的公告", "605199": "[行政处罚事先告知书] ST葫芦娃：葫芦娃关于收到中国证券监督管理委员会海南监管局《行政处罚事先告知书》", "600850": "[行政处罚事先告知书] 电科数字：中电科数字技术股份有限公司关于收到中国证券监督管理委员会上海监管局《行", "300163": "[行政处罚事先告知书] 先锋新材：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "002193": "[行政处罚事先告知书] 如意集团：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "601718": "[行政处罚事先告知书] 际华集团：际华集团关于收到中国证券监督管理委员会行政处罚事先告知书的公告", "600157": "[行政处罚事先告知书] 永泰能源：永泰能源集团股份有限公司关于公司实际控制人因非本公司事项收到中国证券监", "300201": "[行政处罚事先告知书] 海伦哲：关于第一大股东之控股股东及其实际控制人因非本公司事项收到《行政处罚事先告", "000567": "[行政处罚事先告知书] 海德股份：关于公司及相关人员收到《行政处罚事先告知书》的公告", "601212": "[行政处罚事先告知书] 白银有色：白银有色集团股份有限公司关于公司董事长因非本公司事项收到《行政处罚事先", "688270": "[行政处罚事先告知书] 臻镭科技：浙江臻镭科技股份有限公司关于收到《行政处罚事先告知书》的公告", "603377": "[行政处罚事先告知书] ST东时：关于实际控制人收到北京证监局《行政处罚事先告知书》的公告", "300205": "[行政处罚事先告知书] *ST天喻：关于收到中国证券监督管理委员会湖北监管局《行政处罚事先告知书》的公告", "600082": "[行政处罚事先告知书] 海泰发展：天津海泰科技发展股份有限公司关于收到中国证券监督管理委员会天津监管局《", "600599": "[行政处罚事先告知书] *ST熊猫：*ST熊猫关于收到中国证监会湖南监管局《行政处罚事先告知书》的公告", "600759": "[行政处罚事先告知书] 洲际油气：洲际油气股份有限公司关于公司股东收到行政处罚事先告知书的公告", "002598": "[行政处罚事先告知书] 山东章鼓：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "300081": "[行政处罚事先告知书] 恒信东方：关于收到中国证券监督管理委员会北京监管局《行政处罚事先告知书》的公告", "002159": "[行政处罚事先告知书] 三特索道：关于公司及相关责任人收到《行政处罚事先告知书》的公告", "002538": "[行政处罚事先告知书] 司尔特：关于公司及相关当事人收到中国证监会安徽监管局《行政处罚及市场禁入事先告知", "600481": "[行政处罚事先告知书] 双良节能：双良节能系统股份有限公司关于公司及控股股东收到行政处罚事先告知书的公告", "688209": "[行政处罚事先告知书] 英集芯：英集芯关于收到《行政处罚事先告知书》的公告", "300209": "[行政处罚事先告知书] 行云科技：关于股东收到《行政处罚事先告知书》的公告", "603789": "[行政处罚事先告知书] *ST星农：*ST星农关于收到《行政处罚事先告知书》的公告", "300796": "[行政处罚事先告知书] 贝斯美：关于实际控制人收到《行政处罚事先告知书》的公告", "601162": "[行政处罚事先告知书] 天风证券：天风证券股份有限公司关于收到中国证券监督管理委员会福建监管局《行政处罚", "300111": "[行政处罚事先告知书] 向日葵：关于收到《行政处罚事先告知书》的公告", "603398": "[行政处罚事先告知书] *ST沐邦：江西沐邦高科股份有限公司关于公司及相关当事人收到《行政处罚事先告知书", "688575": "[行政处罚事先告知书] 亚辉龙：关于收到行政处罚事先告知书的公告", "600753": "[行政处罚事先告知书] *ST海钦：海钦股份关于收到《行政处罚事先告知书》的公告", "002512": "[行政处罚事先告知书] 达华智能：关于收到中国证券监督管理委员会福建监管局《行政处罚事先告知书》的公告", "688005": "[行政处罚事先告知书] 容百科技：关于收到《行政处罚事先告知书》的公告", "603421": "[行政处罚事先告知书] 鼎信通讯：鼎信通讯关于公司董事兼副总经理收到行政处罚事先告知书的公告", "000821": "[行政处罚事先告知书] 京山轻机：关于收到中国证券监督管理委员会湖北监管局《行政处罚事先告知书》整改情况", "920198": "[行政处罚事先告知书] [临时公告]微创光电:关于公司及相关当事人收到中国证券监督管理委员会湖北监管局行", "688669": "[行政处罚事先告知书] 聚石化学：关于收到《行政处罚事先告知书》的公告", "600107": "[行政处罚事先告知书] ST尔雅：关于公司及相关人员收到《行政处罚事先告知书》的公告", "600338": "[行政处罚事先告知书] 西藏珠峰：关于公司控股股东收到中国证券监督管理委员会行政处罚事先告知书的公告", "002055": "[行政处罚事先告知书] 得润电子：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "920748": "[行政处罚事先告知书] [临时公告]路桥信息:关于公司及相关当事人收到中国证券监督管理委员会厦门监管局行"};