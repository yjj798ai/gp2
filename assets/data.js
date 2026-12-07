const UPDATE_TIME = "2026-12-07 18:15";
const THS_HOT = [
  {
    "name": "华为昇腾",
    "rise": -2.55,
    "rate": 0,
    "tag": "4家涨停",
    "hotTag": "10天9次上榜",
    "rankChg": 0,
    "etfName": "软件ETF",
    "code": "886058"
  },
  {
    "name": "白酒概念",
    "rise": 2.36,
    "rate": 0,
    "tag": "3家涨停",
    "hotTag": "5天4次上榜",
    "rankChg": 1,
    "etfName": "消费ETF",
    "code": "885525"
  },
  {
    "name": "量子科技",
    "rise": -3.01,
    "rate": 0,
    "tag": "6家涨停",
    "hotTag": "10天8次上榜",
    "rankChg": -1,
    "etfName": "云计算ETF",
    "code": "885730"
  },
  {
    "name": "超级品牌",
    "rise": 2.08,
    "rate": 0,
    "tag": "2家涨停",
    "hotTag": "5天3次上榜",
    "rankChg": 0,
    "etfName": "食品饮料ETF",
    "code": "885761"
  },
  {
    "name": "华为概念",
    "rise": -2.41,
    "rate": 0,
    "tag": "12家涨停",
    "hotTag": "10天9次上榜",
    "rankChg": 0,
    "etfName": "通信ETF",
    "code": "885806"
  },
  {
    "name": "脑机接口",
    "rise": -0.64,
    "rate": 0,
    "tag": "4家涨停",
    "hotTag": "5天3次上榜",
    "rankChg": 0,
    "etfName": "",
    "code": "886047"
  },
  {
    "name": "高股息精选",
    "rise": 1.48,
    "rate": 0,
    "tag": "3家涨停",
    "hotTag": "",
    "rankChg": 0,
    "etfName": "红利ETF",
    "code": "886072"
  },
  {
    "name": "人形机器人",
    "rise": -2.8,
    "rate": 0,
    "tag": "6家涨停",
    "hotTag": "连续38天上榜",
    "rankChg": 0,
    "etfName": "机器人ETF",
    "code": "886069"
  },
  {
    "name": "机器人概念",
    "rise": -2.33,
    "rate": 0,
    "tag": "12家涨停",
    "hotTag": "连续37天上榜",
    "rankChg": 0,
    "etfName": "机器人ETF",
    "code": "885517"
  },
  {
    "name": "共封装光学(CPO)",
    "rise": -4.29,
    "rate": 0,
    "tag": "3家涨停",
    "hotTag": "连续346天上榜",
    "rankChg": 0,
    "etfName": "科创创业人工智能ETF",
    "code": "886033"
  },
  {
    "name": "商业航天",
    "rise": -3.4,
    "rate": 0,
    "tag": "2家涨停",
    "hotTag": "连续275天上榜",
    "rankChg": 0,
    "etfName": "卫星ETF",
    "code": "886078"
  },
  {
    "name": "网络安全",
    "rise": -1.94,
    "rate": 0,
    "tag": "7家涨停",
    "hotTag": "10天8次上榜",
    "rankChg": 0,
    "etfName": "大数据ETF",
    "code": "885459"
  },
  {
    "name": "东数西算(算力)",
    "rise": -2.31,
    "rate": 0,
    "tag": "6家涨停",
    "hotTag": "连续16天上榜",
    "rankChg": 0,
    "etfName": "创业板算力ETF",
    "code": "885957"
  },
  {
    "name": "算力租赁",
    "rise": -2.36,
    "rate": 0,
    "tag": "3家涨停",
    "hotTag": "连续24天上榜",
    "rankChg": 2,
    "etfName": "创业板算力ETF",
    "code": "886050"
  },
  {
    "name": "创新药",
    "rise": -0.15,
    "rate": 0,
    "tag": "1家涨停",
    "hotTag": "连续176天上榜",
    "rankChg": 0,
    "etfName": "科创创新药ETF",
    "code": "886015"
  },
  {
    "name": "猪肉",
    "rise": 0.24,
    "rate": 0,
    "tag": "",
    "hotTag": "10天9次上榜",
    "rankChg": -2,
    "etfName": "农牧渔ETF",
    "code": "885573"
  },
  {
    "name": "人工智能",
    "rise": -1.65,
    "rate": 0,
    "tag": "16家涨停",
    "hotTag": "连续53天上榜",
    "rankChg": 0,
    "etfName": "科创创业人工智能ETF",
    "code": "885728"
  },
  {
    "name": "芯片概念",
    "rise": -3.27,
    "rate": 0,
    "tag": "8家涨停",
    "hotTag": "连续56天上榜",
    "rankChg": 0,
    "etfName": "芯片ETF",
    "code": "885756"
  },
  {
    "name": "光刻机",
    "rise": -6.76,
    "rate": 0,
    "tag": "",
    "hotTag": "10天9次上榜",
    "rankChg": 1,
    "etfName": "半导体设备ETF",
    "code": "886054"
  },
  {
    "name": "AI智能体",
    "rise": -1.65,
    "rate": 0,
    "tag": "8家涨停",
    "hotTag": "首次上榜",
    "rankChg": -1,
    "etfName": "软件ETF",
    "code": "886099"
  }
];
const THS_EVENTS = [
  {
    "title": "机构：2027年部分白酒企业业绩有望恢复增长",
    "desc": "",
    "heat": 513694,
    "direction": "白酒",
    "themes": [
      "一线酒企",
      "二线酒企",
      "三线酒企",
      "白酒"
    ],
    "stocks": [
      {
        "name": "金徽酒",
        "code": "603919",
        "chg": 10.0
      }
    ]
  },
  {
    "title": "脑机接口产业加速破局 产业链协同打开发展新空间",
    "desc": "",
    "heat": 129860,
    "direction": "脑机接口",
    "themes": [
      "脑机接口",
      "忆阻器神经动力学芯片"
    ],
    "stocks": [
      {
        "name": "澳洋健康",
        "code": "002172",
        "chg": 10.06865
      }
    ]
  },
  {
    "title": "马斯克：特斯拉 Optimus 人形机器人预计 2027 年 Q4 规模化生产",
    "desc": "",
    "heat": 118171,
    "direction": "人形机器人",
    "themes": [
      "人形机器人"
    ],
    "stocks": [
      {
        "name": "恒而达",
        "code": "300946",
        "chg": 20.006175
      }
    ]
  },
  {
    "title": "刚刚，全线拉升！两大消息引爆！比特币、黄金、白银上涨",
    "desc": "",
    "heat": 90321,
    "direction": "贵金属",
    "themes": [
      "贵金属",
      "黄金概念",
      "白银"
    ],
    "stocks": [
      {
        "name": "株冶集团",
        "code": "600961",
        "chg": 7.371168
      }
    ]
  },
  {
    "title": "我国发布重复使用火箭标准体系",
    "desc": "",
    "heat": 65446,
    "direction": "商业航天",
    "themes": [
      "商业航天"
    ],
    "stocks": [
      {
        "name": "三棵树",
        "code": "603737",
        "chg": 10.009488
      }
    ]
  },
  {
    "title": "特斯拉FSD将向中国车主陆续推送",
    "desc": "",
    "heat": 37133,
    "direction": "无人驾驶",
    "themes": [
      "无人驾驶",
      "特斯拉概念"
    ],
    "stocks": [
      {
        "name": "岩山科技",
        "code": "002195",
        "chg": 10.03861
      }
    ]
  },
  {
    "title": "“算力金属”爆发，铟价格大涨350%",
    "desc": "",
    "heat": 11116,
    "direction": "磷化铟",
    "themes": [
      "磷化铟",
      "金属铟"
    ],
    "stocks": [
      {
        "name": "株冶集团",
        "code": "600961",
        "chg": 7.371168
      }
    ]
  },
  {
    "title": "旅游“十五五”规划明确量化目标",
    "desc": "",
    "heat": 10000,
    "direction": "旅游及酒店",
    "themes": [
      "旅游概念",
      "旅游及酒店"
    ],
    "stocks": [
      {
        "name": "西安饮食",
        "code": "000721",
        "chg": 10.05291
      }
    ]
  }
];
const XGT_HOT = [];
const PREV_RECOMMENDED = [];
const CHEAP_STOCKS = [
  {
    "code": "603778",
    "name": "国晟科技",
    "hot_rank": 1,
    "hot_rank_chg": 467,
    "stock_cnt": 5867,
    "price": "5.03",
    "change": "-1.37",
    "market_id": "17",
    "circulate_market_value": "3233571400.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "园林",
        "change_pct": -2.17
      },
      {
        "name": "光伏",
        "change_pct": -1.69
      },
      {
        "name": "固态电池",
        "change_pct": -2.08
      },
      {
        "name": "钙钛矿电池",
        "change_pct": -2.69
      },
      {
        "name": "异质结电池HJT",
        "change_pct": -2.1
      }
    ]
  },
  {
    "code": "600839",
    "name": "四川长虹",
    "hot_rank": 3,
    "hot_rank_chg": -1,
    "stock_cnt": 5867,
    "price": "9.26",
    "change": "7.67",
    "market_id": "17",
    "circulate_market_value": "42734517000.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "超高清视频",
        "change_pct": -2.42
      },
      {
        "name": "国产软件",
        "change_pct": -2.54
      },
      {
        "name": "锂电池",
        "change_pct": -1.96
      },
      {
        "name": "强势人气股",
        "change_pct": -1.77
      },
      {
        "name": "人工智能",
        "change_pct": -1.96
      },
      {
        "name": "云计算数据中心",
        "change_pct": -2.57
      },
      {
        "name": "养老产业",
        "change_pct": 0.05
      },
      {
        "name": "大飞机",
        "change_pct": -3.29
      },
      {
        "name": "军民融合",
        "change_pct": -3.06
      },
      {
        "name": "物联网",
        "change_pct": -2.2
      },
      {
        "name": "大数据",
        "change_pct": -2.27
      },
      {
        "name": "智慧城市",
        "change_pct": -2.26
      },
      {
        "name": "军工",
        "change_pct": -3.09
      },
      {
        "name": "新能源汽车",
        "change_pct": -1.92
      },
      {
        "name": "机器人",
        "change_pct": -2.46
      },
      {
        "name": "黑色家电",
        "change_pct": 0.12
      },
      {
        "name": "家电",
        "change_pct": -0.43
      },
      {
        "name": "储能",
        "change_pct": -1.66
      },
      {
        "name": "智能制造",
        "change_pct": -2.44
      },
      {
        "name": "工业互联网",
        "change_pct": -1.94
      },
      {
        "name": "数字经济",
        "change_pct": -1.75
      },
      {
        "name": "百度概念股",
        "change_pct": -1.18
      },
      {
        "name": "NFT",
        "change_pct": -1.48
      },
      {
        "name": "跨境支付",
        "change_pct": -1.6
      },
      {
        "name": "华为海思",
        "change_pct": -1.9
      },
      {
        "name": "云游戏",
        "change_pct": -1.55
      },
      {
        "name": "网红/MCN",
        "change_pct": -0.56
      },
      {
        "name": "华为产业链",
        "change_pct": -2.4
      },
      {
        "name": "毫米波雷达",
        "change_pct": -3.35
      },
      {
        "name": "服务器",
        "change_pct": -1.88
      },
      {
        "name": "AI大模型/智能体",
        "change_pct": -1.61
      },
      {
        "name": "星闪概念",
        "change_pct": -2.37
      },
      {
        "name": "低空经济",
        "change_pct": -3.12
      }
    ]
  },
  {
    "code": "002086",
    "name": "东方海洋",
    "hot_rank": 6,
    "hot_rank_chg": -1,
    "stock_cnt": 5867,
    "price": "5.31",
    "change": "8.15",
    "market_id": "33",
    "circulate_market_value": "8394957400.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "精准医疗",
        "change_pct": -0.4
      },
      {
        "name": "体外诊断",
        "change_pct": -0.38
      },
      {
        "name": "医疗器械",
        "change_pct": -0.86
      },
      {
        "name": "强势人气股",
        "change_pct": -1.77
      },
      {
        "name": "基因测序",
        "change_pct": -0.56
      },
      {
        "name": "预制菜",
        "change_pct": 0.58
      },
      {
        "name": "水产养殖",
        "change_pct": -0.73
      },
      {
        "name": "新冠病毒防治",
        "change_pct": -0.45
      },
      {
        "name": "海洋经济",
        "change_pct": -2.07
      }
    ]
  },
  {
    "code": "000536",
    "name": "华映科技",
    "hot_rank": 8,
    "hot_rank_chg": 3,
    "stock_cnt": 5867,
    "price": "4.37",
    "change": "10.08",
    "market_id": "33",
    "circulate_market_value": "12075237900.00",
    "change_type": "1",
    "change_section": "4",
    "change_days": "4",
    "change_reason": "显示面板",
    "xgb_concepts": [
      {
        "name": "手机产业链",
        "change_pct": -3.31
      },
      {
        "name": "强势人气股",
        "change_pct": -1.77
      },
      {
        "name": "福建自贸/海西概念",
        "change_pct": 0.02
      },
      {
        "name": "OLED",
        "change_pct": -3.05
      },
      {
        "name": "3D玻璃",
        "change_pct": -1.86
      },
      {
        "name": "液晶面板/LCD",
        "change_pct": -3.51
      },
      {
        "name": "国企改革",
        "change_pct": -0.64
      },
      {
        "name": "华为产业链",
        "change_pct": -2.4
      },
      {
        "name": "自贸区",
        "change_pct": 0.11
      }
    ]
  },
  {
    "code": "002195",
    "name": "岩山科技",
    "hot_rank": 12,
    "hot_rank_chg": 22,
    "stock_cnt": 5867,
    "price": "5.70",
    "change": "10.04",
    "market_id": "33",
    "circulate_market_value": "32010251000.00",
    "change_type": "1",
    "change_section": 1,
    "change_days": 1,
    "change_reason": "脑机接口",
    "xgb_concepts": [
      {
        "name": "国产软件",
        "change_pct": -2.54
      },
      {
        "name": "无人驾驶",
        "change_pct": -2.71
      },
      {
        "name": "人工智能",
        "change_pct": -1.96
      },
      {
        "name": "网络安全",
        "change_pct": -1.76
      },
      {
        "name": "大数据",
        "change_pct": -2.27
      },
      {
        "name": "脑科学/脑机接口",
        "change_pct": -0.84
      },
      {
        "name": "百度概念股",
        "change_pct": -1.18
      },
      {
        "name": "阿里巴巴概念股",
        "change_pct": -1.67
      },
      {
        "name": "腾讯概念股",
        "change_pct": -1.46
      },
      {
        "name": "字节跳动概念股",
        "change_pct": -2.2
      },
      {
        "name": "华为鸿蒙",
        "change_pct": -1.22
      },
      {
        "name": "自动刹车",
        "change_pct": -3.43
      },
      {
        "name": "AI PC",
        "change_pct": -3.15
      },
      {
        "name": "华为产业链",
        "change_pct": -2.4
      },
      {
        "name": "AI大模型/智能体",
        "change_pct": -1.61
      },
      {
        "name": "短剧/互动影游",
        "change_pct": -2.04
      },
      {
        "name": "AI医疗",
        "change_pct": -0.47
      },
      {
        "name": "区块链",
        "change_pct": -1.6
      }
    ]
  },
  {
    "code": "002197",
    "name": "证通电子",
    "hot_rank": 13,
    "hot_rank_chg": -1,
    "stock_cnt": 5867,
    "price": "10.89",
    "change": "7.61",
    "market_id": "33",
    "circulate_market_value": "5815260100.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "国产软件",
        "change_pct": -2.54
      },
      {
        "name": "深圳本地股",
        "change_pct": -0.84
      },
      {
        "name": "ST摘帽",
        "change_pct": -1.32
      },
      {
        "name": "金融科技",
        "change_pct": -2.0
      },
      {
        "name": "强势人气股",
        "change_pct": -1.77
      },
      {
        "name": "网络安全",
        "change_pct": -1.76
      },
      {
        "name": "充电桩",
        "change_pct": -1.82
      },
      {
        "name": "云计算数据中心",
        "change_pct": -2.57
      },
      {
        "name": "移动支付",
        "change_pct": -1.04
      },
      {
        "name": "教育",
        "change_pct": 0.65
      },
      {
        "name": "智慧城市",
        "change_pct": -2.26
      },
      {
        "name": "粤港澳大湾区",
        "change_pct": 0.26
      },
      {
        "name": "LED",
        "change_pct": -2.56
      },
      {
        "name": "新能源汽车",
        "change_pct": -1.92
      },
      {
        "name": "机器人",
        "change_pct": -2.46
      },
      {
        "name": "数字经济",
        "change_pct": -1.75
      },
      {
        "name": "国产芯片",
        "change_pct": -3.08
      },
      {
        "name": "阿里巴巴概念股",
        "change_pct": -1.67
      },
      {
        "name": "腾讯概念股",
        "change_pct": -1.46
      },
      {
        "name": "信创",
        "change_pct": -2.26
      },
      {
        "name": "NFT",
        "change_pct": -1.48
      },
      {
        "name": "东数西算/算力",
        "change_pct": -1.99
      },
      {
        "name": "数字乡村",
        "change_pct": -1.48
      },
      {
        "name": "教育信息化",
        "change_pct": -0.53
      },
      {
        "name": "数字人民币",
        "change_pct": -1.46
      },
      {
        "name": "智慧政务",
        "change_pct": -1.59
      },
      {
        "name": "医疗信息化",
        "change_pct": -1.71
      },
      {
        "name": "华为鸿蒙",
        "change_pct": -1.22
      },
      {
        "name": "华为云·鲲鹏",
        "change_pct": -1.92
      },
      {
        "name": "智慧灯杆",
        "change_pct": -1.9
      },
      {
        "name": "华为产业链",
        "change_pct": -2.4
      },
      {
        "name": "算力租赁",
        "change_pct": -2.13
      }
    ]
  },
  {
    "code": "000521",
    "name": "长虹美菱",
    "hot_rank": 14,
    "hot_rank_chg": 38,
    "stock_cnt": 5867,
    "price": "5.52",
    "change": "9.96",
    "market_id": "33",
    "circulate_market_value": "4831594500.00",
    "change_type": "1",
    "change_section": "2",
    "change_days": "2",
    "change_reason": "量子科技",
    "xgb_concepts": [
      {
        "name": "密集调研",
        "change_pct": -0.07
      },
      {
        "name": "医疗器械",
        "change_pct": -0.86
      },
      {
        "name": "一带一路",
        "change_pct": -0.71
      },
      {
        "name": "人工智能",
        "change_pct": -1.96
      },
      {
        "name": "冷链",
        "change_pct": -1.03
      },
      {
        "name": "小家电",
        "change_pct": 0.25
      },
      {
        "name": "白色家电",
        "change_pct": -0.7
      },
      {
        "name": "家电",
        "change_pct": -0.43
      },
      {
        "name": "破净股",
        "change_pct": 0.22
      },
      {
        "name": "智能制造",
        "change_pct": -2.44
      },
      {
        "name": "工业互联网",
        "change_pct": -1.94
      },
      {
        "name": "独角兽",
        "change_pct": 0.85
      },
      {
        "name": "热泵",
        "change_pct": -1.69
      },
      {
        "name": "垃圾分类",
        "change_pct": -0.81
      },
      {
        "name": "新冠病毒防治",
        "change_pct": -0.45
      },
      {
        "name": "C2M",
        "change_pct": -0.11
      },
      {
        "name": "生物安全",
        "change_pct": -0.27
      },
      {
        "name": "出海龙头",
        "change_pct": 1.22
      }
    ]
  },
  {
    "code": "000555",
    "name": "神州信息",
    "hot_rank": 16,
    "hot_rank_chg": 5,
    "stock_cnt": 5867,
    "price": "12.98",
    "change": "10.00",
    "market_id": "33",
    "circulate_market_value": "12654421200.00",
    "change_type": "1",
    "change_section": "7",
    "change_days": "4",
    "change_reason": "量子科技",
    "xgb_concepts": [
      {
        "name": "国产软件",
        "change_pct": -2.54
      },
      {
        "name": "量子通信",
        "change_pct": -1.46
      },
      {
        "name": "金融科技",
        "change_pct": -2.0
      },
      {
        "name": "强势人气股",
        "change_pct": -1.77
      },
      {
        "name": "人工智能",
        "change_pct": -1.96
      },
      {
        "name": "网络安全",
        "change_pct": -1.76
      },
      {
        "name": "云计算数据中心",
        "change_pct": -2.57
      },
      {
        "name": "物联网",
        "change_pct": -2.2
      },
      {
        "name": "大数据",
        "change_pct": -2.27
      },
      {
        "name": "智慧城市",
        "change_pct": -2.26
      },
      {
        "name": "乡村振兴",
        "change_pct": -0.27
      },
      {
        "name": "独角兽",
        "change_pct": 0.85
      },
      {
        "name": "数字经济",
        "change_pct": -1.75
      },
      {
        "name": "阿里巴巴概念股",
        "change_pct": -1.67
      },
      {
        "name": "腾讯概念股",
        "change_pct": -1.46
      },
      {
        "name": "信创",
        "change_pct": -2.26
      },
      {
        "name": "华为昇腾",
        "change_pct": -2.52
      },
      {
        "name": "跨境支付",
        "change_pct": -1.6
      },
      {
        "name": "数据要素",
        "change_pct": -2.45
      },
      {
        "name": "数字乡村",
        "change_pct": -1.48
      },
      {
        "name": "数字人民币",
        "change_pct": -1.46
      },
      {
        "name": "智慧政务",
        "change_pct": -1.59
      },
      {
        "name": "华为鸿蒙",
        "change_pct": -1.22
      },
      {
        "name": "华为云·鲲鹏",
        "change_pct": -1.92
      },
      {
        "name": "AI营销",
        "change_pct": -3.08
      },
      {
        "name": "华为产业链",
        "change_pct": -2.4
      },
      {
        "name": "AI大模型/智能体",
        "change_pct": -1.61
      },
      {
        "name": "财税改革",
        "change_pct": -1.47
      },
      {
        "name": "区块链",
        "change_pct": -1.6
      }
    ]
  },
  {
    "code": "002065",
    "name": "东华软件",
    "hot_rank": 21,
    "hot_rank_chg": -4,
    "stock_cnt": 5867,
    "price": "7.99",
    "change": "8.71",
    "market_id": "33",
    "circulate_market_value": "23536458000.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "车联网/车路云",
        "change_pct": -1.85
      },
      {
        "name": "数字孪生",
        "change_pct": -1.95
      },
      {
        "name": "国产软件",
        "change_pct": -2.54
      },
      {
        "name": "健康中国",
        "change_pct": 1.16
      },
      {
        "name": "无人驾驶",
        "change_pct": -2.71
      },
      {
        "name": "金融科技",
        "change_pct": -2.0
      },
      {
        "name": "人工智能",
        "change_pct": -1.96
      },
      {
        "name": "互联网医疗",
        "change_pct": -0.18
      },
      {
        "name": "VR&AR",
        "change_pct": -3.21
      },
      {
        "name": "网络安全",
        "change_pct": -1.76
      },
      {
        "name": "云计算数据中心",
        "change_pct": -2.57
      },
      {
        "name": "养老产业",
        "change_pct": 0.05
      },
      {
        "name": "水利",
        "change_pct": -1.3
      },
      {
        "name": "物联网",
        "change_pct": -2.2
      },
      {
        "name": "大数据",
        "change_pct": -2.27
      },
      {
        "name": "教育",
        "change_pct": 0.65
      },
      {
        "name": "智慧城市",
        "change_pct": -2.26
      },
      {
        "name": "雄安新区",
        "change_pct": -1.12
      },
      {
        "name": "智能制造",
        "change_pct": -2.44
      },
      {
        "name": "乡村振兴",
        "change_pct": -0.27
      },
      {
        "name": "工业互联网",
        "change_pct": -1.94
      },
      {
        "name": "数字经济",
        "change_pct": -1.75
      },
      {
        "name": "腾讯概念股",
        "change_pct": -1.46
      },
      {
        "name": "虚拟电厂",
        "change_pct": -1.5
      },
      {
        "name": "信创",
        "change_pct": -2.26
      },
      {
        "name": "华为昇腾",
        "change_pct": -2.52
      },
      {
        "name": "元宇宙",
        "change_pct": -2.09
      },
      {
        "name": "东数西算/算力",
        "change_pct": -1.99
      },
      {
        "name": "跨境支付",
        "change_pct": -1.6
      },
      {
        "name": "DRGs概念",
        "change_pct": -1.92
      },
      {
        "name": "数据要素",
        "change_pct": -2.45
      },
      {
        "name": "数字乡村",
        "change_pct": -1.48
      },
      {
        "name": "教育信息化",
        "change_pct": -0.53
      },
      {
        "name": "在线教育",
        "change_pct": -0.29
      },
      {
        "name": "智慧政务",
        "change_pct": -1.59
      },
      {
        "name": "医疗信息化",
        "change_pct": -1.71
      },
      {
        "name": "华为鸿蒙",
        "change_pct": -1.22
      },
      {
        "name": "华为云·鲲鹏",
        "change_pct": -1.92
      },
      {
        "name": "卫星互联网",
        "change_pct": -3.68
      },
      {
        "name": "华为产业链",
        "change_pct": -2.4
      },
      {
        "name": "超节点",
        "change_pct": -1.2
      },
      {
        "name": "算力租赁",
        "change_pct": -2.13
      },
      {
        "name": "服务器",
        "change_pct": -1.88
      },
      {
        "name": "AI大模型/智能体",
        "change_pct": -1.61
      },
      {
        "name": "智谱AI",
        "change_pct": -2.53
      },
      {
        "name": "DeepSeek概念股",
        "change_pct": -2.27
      },
      {
        "name": "AI医疗",
        "change_pct": -0.47
      },
      {
        "name": "区块链",
        "change_pct": -1.6
      }
    ]
  },
  {
    "code": "002685",
    "name": "华东重机",
    "hot_rank": 22,
    "hot_rank_chg": -4,
    "stock_cnt": 5867,
    "price": "8.10",
    "change": "5.61",
    "market_id": "33",
    "circulate_market_value": "8161473500.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "一带一路",
        "change_pct": -0.71
      },
      {
        "name": "强势人气股",
        "change_pct": -1.77
      },
      {
        "name": "工业自动化",
        "change_pct": -2.87
      },
      {
        "name": "机械",
        "change_pct": -0.5
      },
      {
        "name": "智能制造",
        "change_pct": -2.44
      },
      {
        "name": "国产芯片",
        "change_pct": -3.08
      },
      {
        "name": "信创",
        "change_pct": -2.26
      },
      {
        "name": "传感器",
        "change_pct": -2.87
      },
      {
        "name": "AI算力芯片",
        "change_pct": -3.57
      }
    ]
  },
  {
    "code": "000530",
    "name": "冰山冷热",
    "hot_rank": 23,
    "hot_rank_chg": -8,
    "stock_cnt": 5867,
    "price": "11.62",
    "change": "-9.99",
    "market_id": "33",
    "circulate_market_value": "6973356300.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "体育产业",
        "change_pct": -1.11
      },
      {
        "name": "边缘计算",
        "change_pct": -2.75
      },
      {
        "name": "股权转让",
        "change_pct": -1.5
      },
      {
        "name": "核电",
        "change_pct": -1.75
      },
      {
        "name": "海工装备",
        "change_pct": -1.22
      },
      {
        "name": "强势人气股",
        "change_pct": -1.77
      },
      {
        "name": "云计算数据中心",
        "change_pct": -2.57
      },
      {
        "name": "冷链",
        "change_pct": -1.03
      },
      {
        "name": "地热",
        "change_pct": -1.38
      },
      {
        "name": "储能",
        "change_pct": -1.66
      },
      {
        "name": "碳中和",
        "change_pct": -0.49
      },
      {
        "name": "独角兽",
        "change_pct": 0.85
      },
      {
        "name": "冰雪产业",
        "change_pct": 0.38
      },
      {
        "name": "汽车热管理",
        "change_pct": -2.05
      },
      {
        "name": "热泵",
        "change_pct": -1.69
      },
      {
        "name": "液冷服务器",
        "change_pct": -2.59
      },
      {
        "name": "蜜雪冰城概念股",
        "change_pct": -1.2
      },
      {
        "name": "海洋经济",
        "change_pct": -2.07
      }
    ]
  },
  {
    "code": "600280",
    "name": "中央商场",
    "hot_rank": 28,
    "hot_rank_chg": 47,
    "stock_cnt": 5867,
    "price": "3.18",
    "change": "10.04",
    "market_id": "17",
    "circulate_market_value": "3588104600.00",
    "change_type": "1",
    "change_section": 1,
    "change_days": 1,
    "change_reason": "百货零售",
    "xgb_concepts": [
      {
        "name": "新零售",
        "change_pct": 1.32
      },
      {
        "name": "强势人气股",
        "change_pct": -1.77
      }
    ]
  },
  {
    "code": "603030",
    "name": "全筑股份",
    "hot_rank": 30,
    "hot_rank_chg": 0,
    "stock_cnt": 5867,
    "price": "2.83",
    "change": "-9.59",
    "market_id": "17",
    "circulate_market_value": "3726921900.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "跨境电商",
        "change_pct": -0.51
      },
      {
        "name": "长三角一体化",
        "change_pct": -0.15
      },
      {
        "name": "强势人气股",
        "change_pct": -1.77
      },
      {
        "name": "装修装饰",
        "change_pct": -0.12
      },
      {
        "name": "装配式建筑",
        "change_pct": -0.18
      },
      {
        "name": "建筑节能",
        "change_pct": -2.22
      },
      {
        "name": "新型城镇化",
        "change_pct": -1.28
      },
      {
        "name": "低价股",
        "change_pct": -0.63
      },
      {
        "name": "光刻机（胶）",
        "change_pct": -5.78
      },
      {
        "name": "旧改",
        "change_pct": -0.46
      }
    ]
  },
  {
    "code": "000002",
    "name": "万科A",
    "hot_rank": 31,
    "hot_rank_chg": -8,
    "stock_cnt": 5867,
    "price": "3.06",
    "change": "6.62",
    "market_id": "33",
    "circulate_market_value": "29728246000.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "快递物流",
        "change_pct": 0.17
      },
      {
        "name": "深圳本地股",
        "change_pct": -0.84
      },
      {
        "name": "股权转让",
        "change_pct": -1.5
      },
      {
        "name": "房地产",
        "change_pct": 0.17
      },
      {
        "name": "养老产业",
        "change_pct": 0.05
      },
      {
        "name": "冷链",
        "change_pct": -1.03
      },
      {
        "name": "住房租赁",
        "change_pct": 1.88
      },
      {
        "name": "破净股",
        "change_pct": 0.22
      },
      {
        "name": "冰雪产业",
        "change_pct": 0.38
      },
      {
        "name": "物业管理",
        "change_pct": 0.98
      },
      {
        "name": "旧改",
        "change_pct": -0.46
      },
      {
        "name": "REITs",
        "change_pct": 0.65
      }
    ]
  },
  {
    "code": "000525",
    "name": "红太阳",
    "hot_rank": 32,
    "hot_rank_chg": 11,
    "stock_cnt": 5867,
    "price": "5.15",
    "change": "-1.72",
    "market_id": "33",
    "circulate_market_value": "5725564000.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "强势人气股",
        "change_pct": -1.77
      },
      {
        "name": "草铵膦",
        "change_pct": -0.44
      },
      {
        "name": "农药",
        "change_pct": -0.89
      },
      {
        "name": "长寿药NMN",
        "change_pct": 2.19
      },
      {
        "name": "大农业",
        "change_pct": -0.42
      },
      {
        "name": "虫害防治",
        "change_pct": -0.43
      }
    ]
  },
  {
    "code": "000721",
    "name": "西安饮食",
    "hot_rank": 33,
    "hot_rank_chg": 83,
    "stock_cnt": 5867,
    "price": "6.24",
    "change": "10.05",
    "market_id": "33",
    "circulate_market_value": "3197128300.00",
    "change_type": "1",
    "change_section": 1,
    "change_days": 1,
    "change_reason": "中华老字号",
    "xgb_concepts": [
      {
        "name": "旅游",
        "change_pct": 1.81
      },
      {
        "name": "教育",
        "change_pct": 0.65
      },
      {
        "name": "独角兽",
        "change_pct": 0.85
      },
      {
        "name": "预制菜",
        "change_pct": 0.58
      },
      {
        "name": "字节跳动概念股",
        "change_pct": -2.2
      },
      {
        "name": "国企改革",
        "change_pct": -0.64
      },
      {
        "name": "职业教育",
        "change_pct": 0.3
      },
      {
        "name": "餐饮",
        "change_pct": 2.34
      },
      {
        "name": "地摊经济",
        "change_pct": 0.7
      },
      {
        "name": "陕西国企改革",
        "change_pct": -1.29
      }
    ]
  },
  {
    "code": "000711",
    "name": "京蓝科技",
    "hot_rank": 35,
    "hot_rank_chg": 49,
    "stock_cnt": 5867,
    "price": "4.48",
    "change": "10.07",
    "market_id": "33",
    "circulate_market_value": "10559426600.00",
    "change_type": "1",
    "change_section": 1,
    "change_days": 1,
    "change_reason": "铟靶新材",
    "xgb_concepts": [
      {
        "name": "股权转让",
        "change_pct": -1.5
      },
      {
        "name": "ST摘帽",
        "change_pct": -1.32
      },
      {
        "name": "物联网",
        "change_pct": -2.2
      },
      {
        "name": "大数据",
        "change_pct": -2.27
      },
      {
        "name": "固废处理",
        "change_pct": -0.91
      },
      {
        "name": "智慧城市",
        "change_pct": -2.26
      },
      {
        "name": "有色 · 锌",
        "change_pct": 0.9
      },
      {
        "name": "有色金属",
        "change_pct": -1.27
      },
      {
        "name": "PPP",
        "change_pct": -0.9
      },
      {
        "name": "环保",
        "change_pct": -1.49
      },
      {
        "name": "土壤修复",
        "change_pct": -1.0
      },
      {
        "name": "磷化铟",
        "change_pct": -0.35
      }
    ]
  },
  {
    "code": "002226",
    "name": "江南化工",
    "hot_rank": 37,
    "hot_rank_chg": -12,
    "stock_cnt": 5867,
    "price": "6.71",
    "change": "-10.05",
    "market_id": "33",
    "circulate_market_value": "17774241000.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "央企改革",
        "change_pct": -0.95
      },
      {
        "name": "一带一路",
        "change_pct": -0.71
      },
      {
        "name": "人工智能",
        "change_pct": -1.96
      },
      {
        "name": "军工集团",
        "change_pct": -3.26
      },
      {
        "name": "民爆",
        "change_pct": -6.22
      },
      {
        "name": "风电",
        "change_pct": -1.35
      },
      {
        "name": "汽车零部件",
        "change_pct": -2.23
      },
      {
        "name": "军工",
        "change_pct": -3.09
      },
      {
        "name": "独角兽",
        "change_pct": 0.85
      },
      {
        "name": "国企改革",
        "change_pct": -0.64
      },
      {
        "name": "中国特化集团概念",
        "change_pct": -7.44
      },
      {
        "name": "雅江电站概念股",
        "change_pct": -1.2
      }
    ]
  },
  {
    "code": "002076",
    "name": "星光股份",
    "hot_rank": 40,
    "hot_rank_chg": 93,
    "stock_cnt": 5867,
    "price": "2.34",
    "change": "9.86",
    "market_id": "33",
    "circulate_market_value": "2439904500.00",
    "change_type": "1",
    "change_section": "5",
    "change_days": "3",
    "change_reason": "量子科技",
    "xgb_concepts": [
      {
        "name": "锂电池",
        "change_pct": -1.96
      },
      {
        "name": "ST摘帽",
        "change_pct": -1.32
      },
      {
        "name": "量子通信",
        "change_pct": -1.46
      },
      {
        "name": "强势人气股",
        "change_pct": -1.77
      },
      {
        "name": "云计算数据中心",
        "change_pct": -2.57
      },
      {
        "name": "汽车零部件",
        "change_pct": -2.23
      },
      {
        "name": "LED",
        "change_pct": -2.56
      },
      {
        "name": "新能源汽车",
        "change_pct": -1.92
      },
      {
        "name": "宁德时代概念股",
        "change_pct": -1.93
      },
      {
        "name": "低价股",
        "change_pct": -0.63
      },
      {
        "name": "新冠病毒防治",
        "change_pct": -0.45
      },
      {
        "name": "驱蚊概念",
        "change_pct": 2.48
      }
    ]
  },
  {
    "code": "600198",
    "name": "大唐电信",
    "hot_rank": 42,
    "hot_rank_chg": -9,
    "stock_cnt": 5867,
    "price": "8.34",
    "change": "4.12",
    "market_id": "17",
    "circulate_market_value": "10858261400.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "车联网/车路云",
        "change_pct": -1.85
      },
      {
        "name": "半导体",
        "change_pct": -3.78
      },
      {
        "name": "央企改革",
        "change_pct": -0.95
      },
      {
        "name": "5G",
        "change_pct": -3.62
      },
      {
        "name": "强势人气股",
        "change_pct": -1.77
      },
      {
        "name": "网络安全",
        "change_pct": -1.76
      },
      {
        "name": "移动支付",
        "change_pct": -1.04
      },
      {
        "name": "人脸识别",
        "change_pct": -2.48
      },
      {
        "name": "物联网",
        "change_pct": -2.2
      },
      {
        "name": "指纹识别",
        "change_pct": -3.46
      },
      {
        "name": "智慧城市",
        "change_pct": -2.26
      },
      {
        "name": "国产芯片",
        "change_pct": -3.08
      },
      {
        "name": "汽车芯片",
        "change_pct": -3.28
      },
      {
        "name": "国企改革",
        "change_pct": -0.64
      },
      {
        "name": "卫星互联网",
        "change_pct": -3.68
      },
      {
        "name": "IPv6",
        "change_pct": -0.66
      },
      {
        "name": "后量子密码",
        "change_pct": -0.54
      }
    ]
  },
  {
    "code": "002172",
    "name": "澳洋健康",
    "hot_rank": 45,
    "hot_rank_chg": 42,
    "stock_cnt": 5867,
    "price": "4.81",
    "change": "10.07",
    "market_id": "33",
    "circulate_market_value": "3680326900.00",
    "change_type": "1",
    "change_section": 1,
    "change_days": 1,
    "change_reason": "脑机接口",
    "xgb_concepts": [
      {
        "name": "中药",
        "change_pct": 0.4
      },
      {
        "name": "优化生育（三孩）",
        "change_pct": 0.5
      },
      {
        "name": "医药商业",
        "change_pct": 0.97
      },
      {
        "name": "保健品",
        "change_pct": 0.87
      },
      {
        "name": "民营医院",
        "change_pct": 0.8
      },
      {
        "name": "医药",
        "change_pct": -0.26
      },
      {
        "name": "食品",
        "change_pct": 0.88
      },
      {
        "name": "辅助生殖",
        "change_pct": -0.34
      },
      {
        "name": "口腔",
        "change_pct": -1.22
      },
      {
        "name": "医美",
        "change_pct": 1.24
      },
      {
        "name": "新冠病毒防治",
        "change_pct": -0.45
      }
    ]
  },
  {
    "code": "002578",
    "name": "闽发铝业",
    "hot_rank": 46,
    "hot_rank_chg": 68,
    "stock_cnt": 5867,
    "price": "4.54",
    "change": "9.93",
    "market_id": "33",
    "circulate_market_value": "3909678000.00",
    "change_type": "1",
    "change_section": 1,
    "change_days": 1,
    "change_reason": "液冷铝材",
    "xgb_concepts": [
      {
        "name": "有色 · 铝",
        "change_pct": -0.85
      },
      {
        "name": "一带一路",
        "change_pct": -0.71
      },
      {
        "name": "强势人气股",
        "change_pct": -1.77
      },
      {
        "name": "福建自贸/海西概念",
        "change_pct": 0.02
      },
      {
        "name": "光伏",
        "change_pct": -1.69
      },
      {
        "name": "有色金属",
        "change_pct": -1.27
      },
      {
        "name": "新能源汽车",
        "change_pct": -1.92
      },
      {
        "name": "新能源车零部件",
        "change_pct": -2.25
      },
      {
        "name": "自贸区",
        "change_pct": 0.11
      },
      {
        "name": "液冷服务器",
        "change_pct": -2.59
      }
    ]
  },
  {
    "code": "600059",
    "name": "古越龙山",
    "hot_rank": 47,
    "hot_rank_chg": 131,
    "stock_cnt": 5867,
    "price": "8.64",
    "change": "10.06",
    "market_id": "17",
    "circulate_market_value": "7875726400.00",
    "change_type": "1",
    "change_section": 1,
    "change_days": 1,
    "change_reason": "高端黄酒",
    "xgb_concepts": [
      {
        "name": "白酒",
        "change_pct": 4.29
      },
      {
        "name": "浙江国企改革",
        "change_pct": -0.31
      },
      {
        "name": "黄酒",
        "change_pct": 7.87
      },
      {
        "name": "国企改革",
        "change_pct": -0.64
      }
    ]
  },
  {
    "code": "600722",
    "name": "金牛化工",
    "hot_rank": 48,
    "hot_rank_chg": -13,
    "stock_cnt": 5867,
    "price": "12.87",
    "change": "-10.00",
    "market_id": "17",
    "circulate_market_value": "8755714200.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "甲醇",
        "change_pct": -1.36
      },
      {
        "name": "强势人气股",
        "change_pct": -1.77
      },
      {
        "name": "风电",
        "change_pct": -1.35
      },
      {
        "name": "雄安新区",
        "change_pct": -1.12
      },
      {
        "name": "煤化工",
        "change_pct": -0.78
      }
    ]
  },
  {
    "code": "002131",
    "name": "利欧股份",
    "hot_rank": 49,
    "hot_rank_chg": -22,
    "stock_cnt": 5867,
    "price": "4.22",
    "change": "-8.06",
    "market_id": "33",
    "circulate_market_value": "24707243000.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "人工智能",
        "change_pct": -1.96
      },
      {
        "name": "云计算数据中心",
        "change_pct": -2.57
      },
      {
        "name": "水利",
        "change_pct": -1.3
      },
      {
        "name": "直播/短视频",
        "change_pct": -2.58
      },
      {
        "name": "大数据",
        "change_pct": -2.27
      },
      {
        "name": "园林",
        "change_pct": -2.17
      },
      {
        "name": "独角兽",
        "change_pct": 0.85
      },
      {
        "name": "小米概念股",
        "change_pct": -2.89
      },
      {
        "name": "数字经济",
        "change_pct": -1.75
      },
      {
        "name": "腾讯概念股",
        "change_pct": -1.46
      },
      {
        "name": "传媒",
        "change_pct": -1.34
      },
      {
        "name": "理想汽车概念股",
        "change_pct": -2.26
      },
      {
        "name": "第三代半导体",
        "change_pct": -3.05
      },
      {
        "name": "快手概念股",
        "change_pct": -2.1
      },
      {
        "name": "IGBT",
        "change_pct": -2.55
      },
      {
        "name": "虚拟数字人",
        "change_pct": -2.37
      },
      {
        "name": "AIGC概念",
        "change_pct": -2.1
      },
      {
        "name": "字节跳动概念股",
        "change_pct": -2.2
      },
      {
        "name": "氮化镓",
        "change_pct": -2.95
      },
      {
        "name": "AI营销",
        "change_pct": -3.08
      },
      {
        "name": "华为产业链",
        "change_pct": -2.4
      },
      {
        "name": "回购",
        "change_pct": -2.17
      },
      {
        "name": "AI大模型/智能体",
        "change_pct": -1.61
      },
      {
        "name": "多模态",
        "change_pct": -2.26
      },
      {
        "name": "AI视频",
        "change_pct": -2.47
      },
      {
        "name": "液冷服务器",
        "change_pct": -2.59
      },
      {
        "name": "小红书概念股",
        "change_pct": -2.37
      },
      {
        "name": "区块链",
        "change_pct": -1.6
      }
    ]
  },
  {
    "code": "603708",
    "name": "家家悦",
    "hot_rank": 54,
    "hot_rank_chg": 92,
    "stock_cnt": 5867,
    "price": "11.06",
    "change": "10.05",
    "market_id": "17",
    "circulate_market_value": "6847339300.00",
    "change_type": "1",
    "change_section": 1,
    "change_days": 1,
    "change_reason": "连锁超市经营",
    "xgb_concepts": [
      {
        "name": "新零售",
        "change_pct": 1.32
      },
      {
        "name": "社区团购",
        "change_pct": 0.73
      },
      {
        "name": "大消费",
        "change_pct": 3.04
      }
    ]
  },
  {
    "code": "600156",
    "name": "华升股份",
    "hot_rank": 56,
    "hot_rank_chg": 17,
    "stock_cnt": 5867,
    "price": "9.38",
    "change": "5.28",
    "market_id": "17",
    "circulate_market_value": "3771798400.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "跨境电商",
        "change_pct": -0.51
      },
      {
        "name": "强势人气股",
        "change_pct": -1.77
      },
      {
        "name": "云计算数据中心",
        "change_pct": -2.57
      },
      {
        "name": "纺织服装",
        "change_pct": 0.09
      },
      {
        "name": "湖南国企改革",
        "change_pct": -1.18
      },
      {
        "name": "外贸受益概念",
        "change_pct": -1.08
      },
      {
        "name": "东数西算/算力",
        "change_pct": -1.99
      },
      {
        "name": "国企改革",
        "change_pct": -0.64
      },
      {
        "name": "新冠病毒防治",
        "change_pct": -0.45
      },
      {
        "name": "液冷服务器",
        "change_pct": -2.59
      }
    ]
  },
  {
    "code": "002104",
    "name": "恒宝股份",
    "hot_rank": 58,
    "hot_rank_chg": -19,
    "stock_cnt": 5867,
    "price": "10.77",
    "change": "5.28",
    "market_id": "33",
    "circulate_market_value": "6544085100.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "车联网/车路云",
        "change_pct": -1.85
      },
      {
        "name": "一带一路",
        "change_pct": -0.71
      },
      {
        "name": "金融科技",
        "change_pct": -2.0
      },
      {
        "name": "移动支付",
        "change_pct": -1.04
      },
      {
        "name": "物联网",
        "change_pct": -2.2
      },
      {
        "name": "数字经济",
        "change_pct": -1.75
      },
      {
        "name": "电子身份证",
        "change_pct": -1.84
      },
      {
        "name": "ETC",
        "change_pct": -1.63
      },
      {
        "name": "数字人民币",
        "change_pct": -1.46
      },
      {
        "name": "智慧政务",
        "change_pct": -1.59
      },
      {
        "name": "eSIM",
        "change_pct": -2.47
      },
      {
        "name": "华为产业链",
        "change_pct": -2.4
      },
      {
        "name": "区块链",
        "change_pct": -1.6
      },
      {
        "name": "RWA",
        "change_pct": -0.91
      }
    ]
  },
  {
    "code": "000560",
    "name": "我爱我家",
    "hot_rank": 59,
    "hot_rank_chg": 34,
    "stock_cnt": 5867,
    "price": "2.65",
    "change": "5.16",
    "market_id": "33",
    "circulate_market_value": "6208123500.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "新零售",
        "change_pct": 1.32
      },
      {
        "name": "人工智能",
        "change_pct": -1.96
      },
      {
        "name": "VR&AR",
        "change_pct": -3.21
      },
      {
        "name": "京津冀",
        "change_pct": -0.48
      },
      {
        "name": "装修装饰",
        "change_pct": -0.12
      },
      {
        "name": "住房租赁",
        "change_pct": 1.88
      },
      {
        "name": "破净股",
        "change_pct": 0.22
      },
      {
        "name": "数字经济",
        "change_pct": -1.75
      },
      {
        "name": "房产经纪",
        "change_pct": 2.7
      },
      {
        "name": "物业管理",
        "change_pct": 0.98
      },
      {
        "name": "低价股",
        "change_pct": -0.63
      },
      {
        "name": "华为鸿蒙",
        "change_pct": -1.22
      },
      {
        "name": "华为产业链",
        "change_pct": -2.4
      },
      {
        "name": "AI大模型/智能体",
        "change_pct": -1.61
      }
    ]
  },
  {
    "code": "002298",
    "name": "中电鑫龙",
    "hot_rank": 60,
    "hot_rank_chg": -19,
    "stock_cnt": 5867,
    "price": "8.72",
    "change": "0.34",
    "market_id": "33",
    "circulate_market_value": "5801634100.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "泛在电力物联网",
        "change_pct": -1.96
      },
      {
        "name": "国产软件",
        "change_pct": -2.54
      },
      {
        "name": "锂电池",
        "change_pct": -1.96
      },
      {
        "name": "强势人气股",
        "change_pct": -1.77
      },
      {
        "name": "人工智能",
        "change_pct": -1.96
      },
      {
        "name": "充电桩",
        "change_pct": -1.82
      },
      {
        "name": "云计算数据中心",
        "change_pct": -2.57
      },
      {
        "name": "军民融合",
        "change_pct": -3.06
      },
      {
        "name": "磁悬浮",
        "change_pct": -1.82
      },
      {
        "name": "人脸识别",
        "change_pct": -2.48
      },
      {
        "name": "水利",
        "change_pct": -1.3
      },
      {
        "name": "物联网",
        "change_pct": -2.2
      },
      {
        "name": "大数据",
        "change_pct": -2.27
      },
      {
        "name": "智慧城市",
        "change_pct": -2.26
      },
      {
        "name": "军工",
        "change_pct": -3.09
      },
      {
        "name": "PPP",
        "change_pct": -0.9
      },
      {
        "name": "新能源汽车",
        "change_pct": -1.92
      },
      {
        "name": "储能",
        "change_pct": -1.66
      },
      {
        "name": "智慧安防",
        "change_pct": -2.71
      },
      {
        "name": "无人机",
        "change_pct": -3.45
      },
      {
        "name": "虚拟电厂",
        "change_pct": -1.5
      },
      {
        "name": "信创",
        "change_pct": -2.26
      },
      {
        "name": "元宇宙",
        "change_pct": -2.09
      },
      {
        "name": "东数西算/算力",
        "change_pct": -1.99
      },
      {
        "name": "新型城镇化",
        "change_pct": -1.28
      },
      {
        "name": "AIGC概念",
        "change_pct": -2.1
      },
      {
        "name": "数字乡村",
        "change_pct": -1.48
      },
      {
        "name": "华为海思",
        "change_pct": -1.9
      },
      {
        "name": "闪存",
        "change_pct": -4.26
      },
      {
        "name": "UWB超宽带",
        "change_pct": -3.24
      },
      {
        "name": "智慧政务",
        "change_pct": -1.59
      },
      {
        "name": "特高压",
        "change_pct": -1.56
      },
      {
        "name": "华为云·鲲鹏",
        "change_pct": -1.92
      },
      {
        "name": "华为产业链",
        "change_pct": -2.4
      },
      {
        "name": "时空大数据",
        "change_pct": -3.67
      },
      {
        "name": "服务器",
        "change_pct": -1.88
      },
      {
        "name": "智能电网",
        "change_pct": -1.98
      },
      {
        "name": "磁电存储",
        "change_pct": -1.08
      },
      {
        "name": "军工信息化",
        "change_pct": -3.84
      },
      {
        "name": "光纤概念",
        "change_pct": -3.9
      },
      {
        "name": "雅江电站概念股",
        "change_pct": -1.2
      }
    ]
  },
  {
    "code": "002148",
    "name": "北纬科技",
    "hot_rank": 61,
    "hot_rank_chg": 5,
    "stock_cnt": 5867,
    "price": "8.09",
    "change": "-10.01",
    "market_id": "33",
    "circulate_market_value": "3648805300.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "车联网/车路云",
        "change_pct": -1.85
      },
      {
        "name": "手游",
        "change_pct": -1.67
      },
      {
        "name": "强势人气股",
        "change_pct": -1.77
      },
      {
        "name": "游戏",
        "change_pct": -1.94
      },
      {
        "name": "物联网",
        "change_pct": -2.2
      },
      {
        "name": "机器人",
        "change_pct": -2.46
      },
      {
        "name": "无人机",
        "change_pct": -3.45
      },
      {
        "name": "国产芯片",
        "change_pct": -3.08
      },
      {
        "name": "5G消息/RCS",
        "change_pct": -3.55
      },
      {
        "name": "低空经济",
        "change_pct": -3.12
      },
      {
        "name": "无人物流车",
        "change_pct": -2.72
      }
    ]
  },
  {
    "code": "600381",
    "name": "青海春天",
    "hot_rank": 62,
    "hot_rank_chg": 96,
    "stock_cnt": 5867,
    "price": "5.89",
    "change": "8.47",
    "market_id": "17",
    "circulate_market_value": "3457787800.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "中药",
        "change_pct": 0.4
      },
      {
        "name": "白酒",
        "change_pct": 4.29
      },
      {
        "name": "ST摘帽",
        "change_pct": -1.32
      },
      {
        "name": "保健品",
        "change_pct": 0.87
      },
      {
        "name": "医药",
        "change_pct": -0.26
      },
      {
        "name": "食品",
        "change_pct": 0.88
      }
    ]
  },
  {
    "code": "002713",
    "name": "东易日盛",
    "hot_rank": 63,
    "hot_rank_chg": 243,
    "stock_cnt": 5867,
    "price": "7.99",
    "change": "10.05",
    "market_id": "33",
    "circulate_market_value": "4187687300.00",
    "change_type": "1",
    "change_section": 1,
    "change_days": 1,
    "change_reason": "算力运营",
    "xgb_concepts": [
      {
        "name": "ST摘帽",
        "change_pct": -1.32
      },
      {
        "name": "人工智能",
        "change_pct": -1.96
      },
      {
        "name": "云计算数据中心",
        "change_pct": -2.57
      },
      {
        "name": "装修装饰",
        "change_pct": -0.12
      },
      {
        "name": "装配式建筑",
        "change_pct": -0.18
      },
      {
        "name": "小米概念股",
        "change_pct": -2.89
      },
      {
        "name": "数字经济",
        "change_pct": -1.75
      },
      {
        "name": "新型城镇化",
        "change_pct": -1.28
      },
      {
        "name": "AIGC概念",
        "change_pct": -2.1
      }
    ]
  },
  {
    "code": "600177",
    "name": "雅戈尔",
    "hot_rank": 65,
    "hot_rank_chg": 352,
    "stock_cnt": 5867,
    "price": "9.53",
    "change": "2.25",
    "market_id": "17",
    "circulate_market_value": "42917802000.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "高股息",
        "change_pct": 1.24
      },
      {
        "name": "房地产",
        "change_pct": 0.17
      },
      {
        "name": "纺织服装",
        "change_pct": 0.09
      },
      {
        "name": "大消费",
        "change_pct": 3.04
      },
      {
        "name": "C2M",
        "change_pct": -0.11
      }
    ]
  },
  {
    "code": "002900",
    "name": "哈三联",
    "hot_rank": 68,
    "hot_rank_chg": 71,
    "stock_cnt": 5867,
    "price": "11.76",
    "change": "10.01",
    "market_id": "33",
    "circulate_market_value": "2327812000.00",
    "change_type": "1",
    "change_section": 1,
    "change_days": 1,
    "change_reason": "对乙酰氨基酚布洛芬片",
    "xgb_concepts": [
      {
        "name": "创新药",
        "change_pct": -0.27
      },
      {
        "name": "医药",
        "change_pct": -0.26
      },
      {
        "name": "化学原料药",
        "change_pct": -0.28
      },
      {
        "name": "医美",
        "change_pct": 1.24
      },
      {
        "name": "新冠病毒防治",
        "change_pct": -0.45
      },
      {
        "name": "化妆品",
        "change_pct": 1.1
      }
    ]
  },
  {
    "code": "600127",
    "name": "金健米业",
    "hot_rank": 69,
    "hot_rank_chg": -16,
    "stock_cnt": 5867,
    "price": "8.59",
    "change": "-9.29",
    "market_id": "17",
    "circulate_market_value": "5512917800.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "乳业（奶粉）",
        "change_pct": 2.14
      },
      {
        "name": "农业种植",
        "change_pct": -0.24
      },
      {
        "name": "湖南国企改革",
        "change_pct": -1.18
      },
      {
        "name": "乡村振兴",
        "change_pct": -0.27
      },
      {
        "name": "休闲食品",
        "change_pct": 0.94
      },
      {
        "name": "食品",
        "change_pct": 0.88
      },
      {
        "name": "食品安全",
        "change_pct": -1.65
      },
      {
        "name": "社区团购",
        "change_pct": 0.73
      },
      {
        "name": "大农业",
        "change_pct": -0.42
      },
      {
        "name": "预制菜",
        "change_pct": 0.58
      },
      {
        "name": "人造肉",
        "change_pct": 0.11
      },
      {
        "name": "国企改革",
        "change_pct": -0.64
      }
    ]
  },
  {
    "code": "601778",
    "name": "晶科科技",
    "hot_rank": 70,
    "hot_rank_chg": 106,
    "stock_cnt": 5867,
    "price": "2.96",
    "change": "10.04",
    "market_id": "17",
    "circulate_market_value": "11020222300.00",
    "change_type": "1",
    "change_section": 1,
    "change_days": 1,
    "change_reason": "算力租赁",
    "xgb_concepts": [
      {
        "name": "云计算数据中心",
        "change_pct": -2.57
      },
      {
        "name": "光伏",
        "change_pct": -1.69
      },
      {
        "name": "风电",
        "change_pct": -1.35
      },
      {
        "name": "储能",
        "change_pct": -1.66
      },
      {
        "name": "破净股",
        "change_pct": 0.22
      },
      {
        "name": "腾讯概念股",
        "change_pct": -1.46
      },
      {
        "name": "虚拟电厂",
        "change_pct": -1.5
      },
      {
        "name": "BIPV概念",
        "change_pct": -0.46
      },
      {
        "name": "低价股",
        "change_pct": -0.63
      },
      {
        "name": "算电协同",
        "change_pct": -0.92
      }
    ]
  },
  {
    "code": "600715",
    "name": "文投控股",
    "hot_rank": 75,
    "hot_rank_chg": 34,
    "stock_cnt": 5867,
    "price": "2.06",
    "change": "-7.62",
    "market_id": "17",
    "circulate_market_value": "5896486800.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "手游",
        "change_pct": -1.67
      },
      {
        "name": "强势人气股",
        "change_pct": -1.77
      },
      {
        "name": "游戏",
        "change_pct": -1.94
      },
      {
        "name": "影视",
        "change_pct": -2.86
      },
      {
        "name": "低价股",
        "change_pct": -0.63
      },
      {
        "name": "国企改革",
        "change_pct": -0.64
      },
      {
        "name": "短剧/互动影游",
        "change_pct": -2.04
      },
      {
        "name": "AI视频",
        "change_pct": -2.47
      }
    ]
  },
  {
    "code": "000409",
    "name": "云鼎科技",
    "hot_rank": 76,
    "hot_rank_chg": 41,
    "stock_cnt": 5867,
    "price": "10.78",
    "change": "2.86",
    "market_id": "33",
    "circulate_market_value": "6366195700.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "国产软件",
        "change_pct": -2.54
      },
      {
        "name": "5G",
        "change_pct": -3.62
      },
      {
        "name": "强势人气股",
        "change_pct": -1.77
      },
      {
        "name": "人工智能",
        "change_pct": -1.96
      },
      {
        "name": "云计算数据中心",
        "change_pct": -2.57
      },
      {
        "name": "北斗导航",
        "change_pct": -3.6
      },
      {
        "name": "军民融合",
        "change_pct": -3.06
      },
      {
        "name": "山东国企改革",
        "change_pct": -0.69
      },
      {
        "name": "军工",
        "change_pct": -3.09
      },
      {
        "name": "智能制造",
        "change_pct": -2.44
      },
      {
        "name": "工业互联网",
        "change_pct": -1.94
      },
      {
        "name": "数字经济",
        "change_pct": -1.75
      },
      {
        "name": "腾讯概念股",
        "change_pct": -1.46
      },
      {
        "name": "华为昇腾",
        "change_pct": -2.52
      },
      {
        "name": "东数西算/算力",
        "change_pct": -1.99
      },
      {
        "name": "数据要素",
        "change_pct": -2.45
      },
      {
        "name": "国企改革",
        "change_pct": -0.64
      },
      {
        "name": "华为鸿蒙",
        "change_pct": -1.22
      },
      {
        "name": "华为产业链",
        "change_pct": -2.4
      },
      {
        "name": "煤矿安全",
        "change_pct": -1.45
      },
      {
        "name": "时空大数据",
        "change_pct": -3.67
      },
      {
        "name": "AI大模型/智能体",
        "change_pct": -1.61
      },
      {
        "name": "智能电网",
        "change_pct": -1.98
      },
      {
        "name": "多模态",
        "change_pct": -2.26
      }
    ]
  },
  {
    "code": "600467",
    "name": "好当家",
    "hot_rank": 78,
    "hot_rank_chg": 44,
    "stock_cnt": 5867,
    "price": "2.98",
    "change": "-9.97",
    "market_id": "17",
    "circulate_market_value": "4353763000.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "中药",
        "change_pct": 0.4
      },
      {
        "name": "强势人气股",
        "change_pct": -1.77
      },
      {
        "name": "冷链",
        "change_pct": -1.03
      },
      {
        "name": "医药",
        "change_pct": -0.26
      },
      {
        "name": "食品",
        "change_pct": 0.88
      },
      {
        "name": "食品安全",
        "change_pct": -1.65
      },
      {
        "name": "预制菜",
        "change_pct": 0.58
      },
      {
        "name": "低价股",
        "change_pct": -0.63
      },
      {
        "name": "水产养殖",
        "change_pct": -0.73
      },
      {
        "name": "海洋经济",
        "change_pct": -2.07
      }
    ]
  },
  {
    "code": "600825",
    "name": "新华传媒",
    "hot_rank": 79,
    "hot_rank_chg": 69,
    "stock_cnt": 5867,
    "price": "9.40",
    "change": "-5.91",
    "market_id": "17",
    "circulate_market_value": "9821945800.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "资产重组",
        "change_pct": -2.31
      },
      {
        "name": "上海国企改革",
        "change_pct": -0.08
      },
      {
        "name": "独角兽",
        "change_pct": 0.85
      },
      {
        "name": "传媒",
        "change_pct": -1.34
      },
      {
        "name": "国企改革",
        "change_pct": -0.64
      }
    ]
  },
  {
    "code": "000417",
    "name": "合百集团",
    "hot_rank": 83,
    "hot_rank_chg": -16,
    "stock_cnt": 5867,
    "price": "6.35",
    "change": "2.75",
    "market_id": "33",
    "circulate_market_value": "4946824300.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "跨境电商",
        "change_pct": -0.51
      },
      {
        "name": "新零售",
        "change_pct": 1.32
      },
      {
        "name": "人工智能",
        "change_pct": -1.96
      },
      {
        "name": "安徽国企改革",
        "change_pct": -0.32
      },
      {
        "name": "充电桩",
        "change_pct": -1.82
      },
      {
        "name": "直播/短视频",
        "change_pct": -2.58
      },
      {
        "name": "冷链",
        "change_pct": -1.03
      },
      {
        "name": "新能源汽车",
        "change_pct": -1.92
      },
      {
        "name": "破净股",
        "change_pct": 0.22
      },
      {
        "name": "国企改革",
        "change_pct": -0.64
      },
      {
        "name": "地摊经济",
        "change_pct": 0.7
      },
      {
        "name": "首发经济",
        "change_pct": 1.09
      }
    ]
  },
  {
    "code": "600186",
    "name": "莲花控股",
    "hot_rank": 90,
    "hot_rank_chg": -14,
    "stock_cnt": 5867,
    "price": "9.44",
    "change": "-7.63",
    "market_id": "17",
    "circulate_market_value": "16889465000.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "调味品",
        "change_pct": 1.25
      },
      {
        "name": "纯碱",
        "change_pct": -0.58
      },
      {
        "name": "食品",
        "change_pct": 0.88
      },
      {
        "name": "土壤修复",
        "change_pct": -1.0
      },
      {
        "name": "东数西算/算力",
        "change_pct": -1.99
      },
      {
        "name": "OpenClaw概念",
        "change_pct": -2.04
      },
      {
        "name": "算力租赁",
        "change_pct": -2.13
      },
      {
        "name": "DeepSeek概念股",
        "change_pct": -2.27
      }
    ]
  },
  {
    "code": "002724",
    "name": "海洋王",
    "hot_rank": 93,
    "hot_rank_chg": 17,
    "stock_cnt": 5867,
    "price": "9.26",
    "change": "-10.01",
    "market_id": "33",
    "circulate_market_value": "5251643600.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "石墨烯",
        "change_pct": -2.25
      },
      {
        "name": "军民融合",
        "change_pct": -3.06
      },
      {
        "name": "物联网",
        "change_pct": -2.2
      },
      {
        "name": "LED",
        "change_pct": -2.56
      },
      {
        "name": "军工",
        "change_pct": -3.09
      },
      {
        "name": "智慧灯杆",
        "change_pct": -1.9
      },
      {
        "name": "海洋经济",
        "change_pct": -2.07
      }
    ]
  },
  {
    "code": "000890",
    "name": "法尔胜",
    "hot_rank": 96,
    "hot_rank_chg": 311,
    "stock_cnt": 5867,
    "price": "5.39",
    "change": "10.00",
    "market_id": "33",
    "circulate_market_value": "2261056700.00",
    "change_type": "1",
    "change_section": 1,
    "change_days": 1,
    "change_reason": "环保业务",
    "xgb_concepts": [
      {
        "name": "光通信",
        "change_pct": -4.43
      },
      {
        "name": "固废处理",
        "change_pct": -0.91
      },
      {
        "name": "环保",
        "change_pct": -1.49
      },
      {
        "name": "独角兽",
        "change_pct": 0.85
      },
      {
        "name": "光纤概念",
        "change_pct": -3.9
      }
    ]
  },
  {
    "code": "600120",
    "name": "浙江东方",
    "hot_rank": 97,
    "hot_rank_chg": -18,
    "stock_cnt": 5867,
    "price": "4.76",
    "change": "3.48",
    "market_id": "17",
    "circulate_market_value": "16257216000.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "债转股 · AMC",
        "change_pct": 0.18
      },
      {
        "name": "期货概念",
        "change_pct": -0.71
      },
      {
        "name": "量子通信",
        "change_pct": -1.46
      },
      {
        "name": "浙江国企改革",
        "change_pct": -0.31
      },
      {
        "name": "信托",
        "change_pct": 0.75
      },
      {
        "name": "破净股",
        "change_pct": 0.22
      },
      {
        "name": "独角兽",
        "change_pct": 0.85
      },
      {
        "name": "大金融",
        "change_pct": -0.1
      },
      {
        "name": "国企改革",
        "change_pct": -0.64
      },
      {
        "name": "供应链金融",
        "change_pct": -0.44
      },
      {
        "name": "DeepSeek概念股",
        "change_pct": -2.27
      }
    ]
  },
  {
    "code": "600103",
    "name": "青山纸业",
    "hot_rank": 98,
    "hot_rank_chg": -13,
    "stock_cnt": 5867,
    "price": "3.30",
    "change": "1.54",
    "market_id": "17",
    "circulate_market_value": "7300685900.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "造纸",
        "change_pct": 0.41
      },
      {
        "name": "强势人气股",
        "change_pct": -1.77
      },
      {
        "name": "云计算数据中心",
        "change_pct": -2.57
      },
      {
        "name": "光通信",
        "change_pct": -4.43
      },
      {
        "name": "林业",
        "change_pct": -0.42
      },
      {
        "name": "军民融合",
        "change_pct": -3.06
      },
      {
        "name": "军工",
        "change_pct": -3.09
      },
      {
        "name": "人造肉",
        "change_pct": 0.11
      }
    ]
  }
];
const RECOMMENDED = [];
const ALL_STOCKS = [{"code": "603778", "name": "国晟科技", "hot_rank": 1, "hot_rank_chg": 467, "stock_cnt": 5867, "price": "5.03", "change": "-1.37", "market_id": "17", "circulate_market_value": "3233571400.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "园林", "change_pct": -2.17}, {"name": "光伏", "change_pct": -1.69}, {"name": "固态电池", "change_pct": -2.08}, {"name": "钙钛矿电池", "change_pct": -2.69}, {"name": "异质结电池HJT", "change_pct": -2.1}]}, {"code": "600410", "name": "华胜天成", "hot_rank": 2, "hot_rank_chg": -1, "stock_cnt": 5867, "price": "28.49", "change": "3.60", "market_id": "17", "circulate_market_value": "31239134000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600839", "name": "四川长虹", "hot_rank": 3, "hot_rank_chg": -1, "stock_cnt": 5867, "price": "9.26", "change": "7.67", "market_id": "17", "circulate_market_value": "42734517000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "超高清视频", "change_pct": -2.42}, {"name": "国产软件", "change_pct": -2.54}, {"name": "锂电池", "change_pct": -1.96}, {"name": "强势人气股", "change_pct": -1.77}, {"name": "人工智能", "change_pct": -1.96}, {"name": "云计算数据中心", "change_pct": -2.57}, {"name": "养老产业", "change_pct": 0.05}, {"name": "大飞机", "change_pct": -3.29}, {"name": "军民融合", "change_pct": -3.06}, {"name": "物联网", "change_pct": -2.2}, {"name": "大数据", "change_pct": -2.27}, {"name": "智慧城市", "change_pct": -2.26}, {"name": "军工", "change_pct": -3.09}, {"name": "新能源汽车", "change_pct": -1.92}, {"name": "机器人", "change_pct": -2.46}, {"name": "黑色家电", "change_pct": 0.12}, {"name": "家电", "change_pct": -0.43}, {"name": "储能", "change_pct": -1.66}, {"name": "智能制造", "change_pct": -2.44}, {"name": "工业互联网", "change_pct": -1.94}, {"name": "数字经济", "change_pct": -1.75}, {"name": "百度概念股", "change_pct": -1.18}, {"name": "NFT", "change_pct": -1.48}, {"name": "跨境支付", "change_pct": -1.6}, {"name": "华为海思", "change_pct": -1.9}, {"name": "云游戏", "change_pct": -1.55}, {"name": "网红/MCN", "change_pct": -0.56}, {"name": "华为产业链", "change_pct": -2.4}, {"name": "毫米波雷达", "change_pct": -3.35}, {"name": "服务器", "change_pct": -1.88}, {"name": "AI大模型/智能体", "change_pct": -1.61}, {"name": "星闪概念", "change_pct": -2.37}, {"name": "低空经济", "change_pct": -3.12}]}, {"code": "002242", "name": "九阳股份", "hot_rank": 4, "hot_rank_chg": 0, "stock_cnt": 5867, "price": "36.30", "change": "1.97", "market_id": "33", "circulate_market_value": "27652092000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "000158", "name": "常山北明", "hot_rank": 5, "hot_rank_chg": -2, "stock_cnt": 5867, "price": "23.72", "change": "-1.94", "market_id": "33", "circulate_market_value": "37730067000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002086", "name": "东方海洋", "hot_rank": 6, "hot_rank_chg": -1, "stock_cnt": 5867, "price": "5.31", "change": "8.15", "market_id": "33", "circulate_market_value": "8394957400.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "精准医疗", "change_pct": -0.4}, {"name": "体外诊断", "change_pct": -0.38}, {"name": "医疗器械", "change_pct": -0.86}, {"name": "强势人气股", "change_pct": -1.77}, {"name": "基因测序", "change_pct": -0.56}, {"name": "预制菜", "change_pct": 0.58}, {"name": "水产养殖", "change_pct": -0.73}, {"name": "新冠病毒防治", "change_pct": -0.45}, {"name": "海洋经济", "change_pct": -2.07}]}, {"code": "000062", "name": "深圳华强", "hot_rank": 7, "hot_rank_chg": 1, "stock_cnt": 5867, "price": "29.34", "change": "10.01", "market_id": "33", "circulate_market_value": "30653314000.00", "change_type": "1", "change_section": "7", "change_days": "5", "change_reason": "华为昇腾"}, {"code": "000536", "name": "华映科技", "hot_rank": 8, "hot_rank_chg": 3, "stock_cnt": 5867, "price": "4.37", "change": "10.08", "market_id": "33", "circulate_market_value": "12075237900.00", "change_type": "1", "change_section": "4", "change_days": "4", "change_reason": "显示面板", "xgb_concepts": [{"name": "手机产业链", "change_pct": -3.31}, {"name": "强势人气股", "change_pct": -1.77}, {"name": "福建自贸/海西概念", "change_pct": 0.02}, {"name": "OLED", "change_pct": -3.05}, {"name": "3D玻璃", "change_pct": -1.86}, {"name": "液晶面板/LCD", "change_pct": -3.51}, {"name": "国企改革", "change_pct": -0.64}, {"name": "华为产业链", "change_pct": -2.4}, {"name": "自贸区", "change_pct": 0.11}]}, {"code": "002261", "name": "拓维信息", "hot_rank": 9, "hot_rank_chg": -2, "stock_cnt": 5867, "price": "33.00", "change": "1.98", "market_id": "33", "circulate_market_value": "37821481000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "000066", "name": "中国长城", "hot_rank": 10, "hot_rank_chg": -4, "stock_cnt": 5867, "price": "14.55", "change": "2.68", "market_id": "33", "circulate_market_value": "46932332000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002268", "name": "电科网安", "hot_rank": 11, "hot_rank_chg": 13, "stock_cnt": 5867, "price": "18.60", "change": "9.99", "market_id": "33", "circulate_market_value": "15719033000.00", "change_type": "1", "change_section": "6", "change_days": "4", "change_reason": "后量子密码"}, {"code": "002195", "name": "岩山科技", "hot_rank": 12, "hot_rank_chg": 22, "stock_cnt": 5867, "price": "5.70", "change": "10.04", "market_id": "33", "circulate_market_value": "32010251000.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "脑机接口", "xgb_concepts": [{"name": "国产软件", "change_pct": -2.54}, {"name": "无人驾驶", "change_pct": -2.71}, {"name": "人工智能", "change_pct": -1.96}, {"name": "网络安全", "change_pct": -1.76}, {"name": "大数据", "change_pct": -2.27}, {"name": "脑科学/脑机接口", "change_pct": -0.84}, {"name": "百度概念股", "change_pct": -1.18}, {"name": "阿里巴巴概念股", "change_pct": -1.67}, {"name": "腾讯概念股", "change_pct": -1.46}, {"name": "字节跳动概念股", "change_pct": -2.2}, {"name": "华为鸿蒙", "change_pct": -1.22}, {"name": "自动刹车", "change_pct": -3.43}, {"name": "AI PC", "change_pct": -3.15}, {"name": "华为产业链", "change_pct": -2.4}, {"name": "AI大模型/智能体", "change_pct": -1.61}, {"name": "短剧/互动影游", "change_pct": -2.04}, {"name": "AI医疗", "change_pct": -0.47}, {"name": "区块链", "change_pct": -1.6}]}, {"code": "002197", "name": "证通电子", "hot_rank": 13, "hot_rank_chg": -1, "stock_cnt": 5867, "price": "10.89", "change": "7.61", "market_id": "33", "circulate_market_value": "5815260100.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "国产软件", "change_pct": -2.54}, {"name": "深圳本地股", "change_pct": -0.84}, {"name": "ST摘帽", "change_pct": -1.32}, {"name": "金融科技", "change_pct": -2.0}, {"name": "强势人气股", "change_pct": -1.77}, {"name": "网络安全", "change_pct": -1.76}, {"name": "充电桩", "change_pct": -1.82}, {"name": "云计算数据中心", "change_pct": -2.57}, {"name": "移动支付", "change_pct": -1.04}, {"name": "教育", "change_pct": 0.65}, {"name": "智慧城市", "change_pct": -2.26}, {"name": "粤港澳大湾区", "change_pct": 0.26}, {"name": "LED", "change_pct": -2.56}, {"name": "新能源汽车", "change_pct": -1.92}, {"name": "机器人", "change_pct": -2.46}, {"name": "数字经济", "change_pct": -1.75}, {"name": "国产芯片", "change_pct": -3.08}, {"name": "阿里巴巴概念股", "change_pct": -1.67}, {"name": "腾讯概念股", "change_pct": -1.46}, {"name": "信创", "change_pct": -2.26}, {"name": "NFT", "change_pct": -1.48}, {"name": "东数西算/算力", "change_pct": -1.99}, {"name": "数字乡村", "change_pct": -1.48}, {"name": "教育信息化", "change_pct": -0.53}, {"name": "数字人民币", "change_pct": -1.46}, {"name": "智慧政务", "change_pct": -1.59}, {"name": "医疗信息化", "change_pct": -1.71}, {"name": "华为鸿蒙", "change_pct": -1.22}, {"name": "华为云·鲲鹏", "change_pct": -1.92}, {"name": "智慧灯杆", "change_pct": -1.9}, {"name": "华为产业链", "change_pct": -2.4}, {"name": "算力租赁", "change_pct": -2.13}]}, {"code": "000521", "name": "长虹美菱", "hot_rank": 14, "hot_rank_chg": 38, "stock_cnt": 5867, "price": "5.52", "change": "9.96", "market_id": "33", "circulate_market_value": "4831594500.00", "change_type": "1", "change_section": "2", "change_days": "2", "change_reason": "量子科技", "xgb_concepts": [{"name": "密集调研", "change_pct": -0.07}, {"name": "医疗器械", "change_pct": -0.86}, {"name": "一带一路", "change_pct": -0.71}, {"name": "人工智能", "change_pct": -1.96}, {"name": "冷链", "change_pct": -1.03}, {"name": "小家电", "change_pct": 0.25}, {"name": "白色家电", "change_pct": -0.7}, {"name": "家电", "change_pct": -0.43}, {"name": "破净股", "change_pct": 0.22}, {"name": "智能制造", "change_pct": -2.44}, {"name": "工业互联网", "change_pct": -1.94}, {"name": "独角兽", "change_pct": 0.85}, {"name": "热泵", "change_pct": -1.69}, {"name": "垃圾分类", "change_pct": -0.81}, {"name": "新冠病毒防治", "change_pct": -0.45}, {"name": "C2M", "change_pct": -0.11}, {"name": "生物安全", "change_pct": -0.27}, {"name": "出海龙头", "change_pct": 1.22}]}, {"code": "603232", "name": "格尔软件", "hot_rank": 15, "hot_rank_chg": 4, "stock_cnt": 5867, "price": "21.31", "change": "10.02", "market_id": "17", "circulate_market_value": "4929002900.00", "change_type": "1", "change_section": "6", "change_days": "5", "change_reason": "抗量子密码"}, {"code": "000555", "name": "神州信息", "hot_rank": 16, "hot_rank_chg": 5, "stock_cnt": 5867, "price": "12.98", "change": "10.00", "market_id": "33", "circulate_market_value": "12654421200.00", "change_type": "1", "change_section": "7", "change_days": "4", "change_reason": "量子科技", "xgb_concepts": [{"name": "国产软件", "change_pct": -2.54}, {"name": "量子通信", "change_pct": -1.46}, {"name": "金融科技", "change_pct": -2.0}, {"name": "强势人气股", "change_pct": -1.77}, {"name": "人工智能", "change_pct": -1.96}, {"name": "网络安全", "change_pct": -1.76}, {"name": "云计算数据中心", "change_pct": -2.57}, {"name": "物联网", "change_pct": -2.2}, {"name": "大数据", "change_pct": -2.27}, {"name": "智慧城市", "change_pct": -2.26}, {"name": "乡村振兴", "change_pct": -0.27}, {"name": "独角兽", "change_pct": 0.85}, {"name": "数字经济", "change_pct": -1.75}, {"name": "阿里巴巴概念股", "change_pct": -1.67}, {"name": "腾讯概念股", "change_pct": -1.46}, {"name": "信创", "change_pct": -2.26}, {"name": "华为昇腾", "change_pct": -2.52}, {"name": "跨境支付", "change_pct": -1.6}, {"name": "数据要素", "change_pct": -2.45}, {"name": "数字乡村", "change_pct": -1.48}, {"name": "数字人民币", "change_pct": -1.46}, {"name": "智慧政务", "change_pct": -1.59}, {"name": "华为鸿蒙", "change_pct": -1.22}, {"name": "华为云·鲲鹏", "change_pct": -1.92}, {"name": "AI营销", "change_pct": -3.08}, {"name": "华为产业链", "change_pct": -2.4}, {"name": "AI大模型/智能体", "change_pct": -1.61}, {"name": "财税改革", "change_pct": -1.47}, {"name": "区块链", "change_pct": -1.6}]}, {"code": "002579", "name": "中京电子", "hot_rank": 17, "hot_rank_chg": -1, "stock_cnt": 5867, "price": "16.31", "change": "-9.99", "market_id": "33", "circulate_market_value": "9515878000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002642", "name": "荣联科技", "hot_rank": 18, "hot_rank_chg": -4, "stock_cnt": 5867, "price": "13.45", "change": "-2.32", "market_id": "33", "circulate_market_value": "8898255200.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600887", "name": "伊利股份", "hot_rank": 19, "hot_rank_chg": 35, "stock_cnt": 5867, "price": "34.95", "change": "4.67", "market_id": "17", "circulate_market_value": "219972840000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "603038", "name": "华立股份", "hot_rank": 20, "hot_rank_chg": 61, "stock_cnt": 5867, "price": "14.37", "change": "10.03", "market_id": "17", "circulate_market_value": "3860890000.00", "change_type": "1", "change_section": "2", "change_days": "2", "change_reason": "量子科技"}, {"code": "002065", "name": "东华软件", "hot_rank": 21, "hot_rank_chg": -4, "stock_cnt": 5867, "price": "7.99", "change": "8.71", "market_id": "33", "circulate_market_value": "23536458000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "车联网/车路云", "change_pct": -1.85}, {"name": "数字孪生", "change_pct": -1.95}, {"name": "国产软件", "change_pct": -2.54}, {"name": "健康中国", "change_pct": 1.16}, {"name": "无人驾驶", "change_pct": -2.71}, {"name": "金融科技", "change_pct": -2.0}, {"name": "人工智能", "change_pct": -1.96}, {"name": "互联网医疗", "change_pct": -0.18}, {"name": "VR&AR", "change_pct": -3.21}, {"name": "网络安全", "change_pct": -1.76}, {"name": "云计算数据中心", "change_pct": -2.57}, {"name": "养老产业", "change_pct": 0.05}, {"name": "水利", "change_pct": -1.3}, {"name": "物联网", "change_pct": -2.2}, {"name": "大数据", "change_pct": -2.27}, {"name": "教育", "change_pct": 0.65}, {"name": "智慧城市", "change_pct": -2.26}, {"name": "雄安新区", "change_pct": -1.12}, {"name": "智能制造", "change_pct": -2.44}, {"name": "乡村振兴", "change_pct": -0.27}, {"name": "工业互联网", "change_pct": -1.94}, {"name": "数字经济", "change_pct": -1.75}, {"name": "腾讯概念股", "change_pct": -1.46}, {"name": "虚拟电厂", "change_pct": -1.5}, {"name": "信创", "change_pct": -2.26}, {"name": "华为昇腾", "change_pct": -2.52}, {"name": "元宇宙", "change_pct": -2.09}, {"name": "东数西算/算力", "change_pct": -1.99}, {"name": "跨境支付", "change_pct": -1.6}, {"name": "DRGs概念", "change_pct": -1.92}, {"name": "数据要素", "change_pct": -2.45}, {"name": "数字乡村", "change_pct": -1.48}, {"name": "教育信息化", "change_pct": -0.53}, {"name": "在线教育", "change_pct": -0.29}, {"name": "智慧政务", "change_pct": -1.59}, {"name": "医疗信息化", "change_pct": -1.71}, {"name": "华为鸿蒙", "change_pct": -1.22}, {"name": "华为云·鲲鹏", "change_pct": -1.92}, {"name": "卫星互联网", "change_pct": -3.68}, {"name": "华为产业链", "change_pct": -2.4}, {"name": "超节点", "change_pct": -1.2}, {"name": "算力租赁", "change_pct": -2.13}, {"name": "服务器", "change_pct": -1.88}, {"name": "AI大模型/智能体", "change_pct": -1.61}, {"name": "智谱AI", "change_pct": -2.53}, {"name": "DeepSeek概念股", "change_pct": -2.27}, {"name": "AI医疗", "change_pct": -0.47}, {"name": "区块链", "change_pct": -1.6}]}, {"code": "002685", "name": "华东重机", "hot_rank": 22, "hot_rank_chg": -4, "stock_cnt": 5867, "price": "8.10", "change": "5.61", "market_id": "33", "circulate_market_value": "8161473500.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "一带一路", "change_pct": -0.71}, {"name": "强势人气股", "change_pct": -1.77}, {"name": "工业自动化", "change_pct": -2.87}, {"name": "机械", "change_pct": -0.5}, {"name": "智能制造", "change_pct": -2.44}, {"name": "国产芯片", "change_pct": -3.08}, {"name": "信创", "change_pct": -2.26}, {"name": "传感器", "change_pct": -2.87}, {"name": "AI算力芯片", "change_pct": -3.57}]}, {"code": "000530", "name": "冰山冷热", "hot_rank": 23, "hot_rank_chg": -8, "stock_cnt": 5867, "price": "11.62", "change": "-9.99", "market_id": "33", "circulate_market_value": "6973356300.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "体育产业", "change_pct": -1.11}, {"name": "边缘计算", "change_pct": -2.75}, {"name": "股权转让", "change_pct": -1.5}, {"name": "核电", "change_pct": -1.75}, {"name": "海工装备", "change_pct": -1.22}, {"name": "强势人气股", "change_pct": -1.77}, {"name": "云计算数据中心", "change_pct": -2.57}, {"name": "冷链", "change_pct": -1.03}, {"name": "地热", "change_pct": -1.38}, {"name": "储能", "change_pct": -1.66}, {"name": "碳中和", "change_pct": -0.49}, {"name": "独角兽", "change_pct": 0.85}, {"name": "冰雪产业", "change_pct": 0.38}, {"name": "汽车热管理", "change_pct": -2.05}, {"name": "热泵", "change_pct": -1.69}, {"name": "液冷服务器", "change_pct": -2.59}, {"name": "蜜雪冰城概念股", "change_pct": -1.2}, {"name": "海洋经济", "change_pct": -2.07}]}, {"code": "000034", "name": "神州数码", "hot_rank": 24, "hot_rank_chg": -4, "stock_cnt": 5867, "price": "29.30", "change": "2.06", "market_id": "33", "circulate_market_value": "24880032000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "300308", "name": "中际旭创", "hot_rank": 25, "hot_rank_chg": -15, "stock_cnt": 5867, "price": "409.60", "change": "-6.91", "market_id": "33", "circulate_market_value": "452314700000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "603919", "name": "金徽酒", "hot_rank": 26, "hot_rank_chg": 31, "stock_cnt": 5867, "price": "18.92", "change": "10.00", "market_id": "17", "circulate_market_value": "9597359100.00", "change_type": "1", "change_section": "2", "change_days": "2", "change_reason": "白酒"}, {"code": "603118", "name": "共进股份", "hot_rank": 27, "hot_rank_chg": 43, "stock_cnt": 5867, "price": "15.53", "change": "9.99", "market_id": "17", "circulate_market_value": "12226402600.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "算力"}, {"code": "600280", "name": "中央商场", "hot_rank": 28, "hot_rank_chg": 47, "stock_cnt": 5867, "price": "3.18", "change": "10.04", "market_id": "17", "circulate_market_value": "3588104600.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "百货零售", "xgb_concepts": [{"name": "新零售", "change_pct": 1.32}, {"name": "强势人气股", "change_pct": -1.77}]}, {"code": "002384", "name": "东山精密", "hot_rank": 29, "hot_rank_chg": -16, "stock_cnt": 5867, "price": "72.85", "change": "-9.59", "market_id": "33", "circulate_market_value": "100993538000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "603030", "name": "全筑股份", "hot_rank": 30, "hot_rank_chg": 0, "stock_cnt": 5867, "price": "2.83", "change": "-9.59", "market_id": "17", "circulate_market_value": "3726921900.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "跨境电商", "change_pct": -0.51}, {"name": "长三角一体化", "change_pct": -0.15}, {"name": "强势人气股", "change_pct": -1.77}, {"name": "装修装饰", "change_pct": -0.12}, {"name": "装配式建筑", "change_pct": -0.18}, {"name": "建筑节能", "change_pct": -2.22}, {"name": "新型城镇化", "change_pct": -1.28}, {"name": "低价股", "change_pct": -0.63}, {"name": "光刻机（胶）", "change_pct": -5.78}, {"name": "旧改", "change_pct": -0.46}]}, {"code": "000002", "name": "万科A", "hot_rank": 31, "hot_rank_chg": -8, "stock_cnt": 5867, "price": "3.06", "change": "6.62", "market_id": "33", "circulate_market_value": "29728246000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "快递物流", "change_pct": 0.17}, {"name": "深圳本地股", "change_pct": -0.84}, {"name": "股权转让", "change_pct": -1.5}, {"name": "房地产", "change_pct": 0.17}, {"name": "养老产业", "change_pct": 0.05}, {"name": "冷链", "change_pct": -1.03}, {"name": "住房租赁", "change_pct": 1.88}, {"name": "破净股", "change_pct": 0.22}, {"name": "冰雪产业", "change_pct": 0.38}, {"name": "物业管理", "change_pct": 0.98}, {"name": "旧改", "change_pct": -0.46}, {"name": "REITs", "change_pct": 0.65}]}, {"code": "000525", "name": "红太阳", "hot_rank": 32, "hot_rank_chg": 11, "stock_cnt": 5867, "price": "5.15", "change": "-1.72", "market_id": "33", "circulate_market_value": "5725564000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "强势人气股", "change_pct": -1.77}, {"name": "草铵膦", "change_pct": -0.44}, {"name": "农药", "change_pct": -0.89}, {"name": "长寿药NMN", "change_pct": 2.19}, {"name": "大农业", "change_pct": -0.42}, {"name": "虫害防治", "change_pct": -0.43}]}, {"code": "000721", "name": "西安饮食", "hot_rank": 33, "hot_rank_chg": 83, "stock_cnt": 5867, "price": "6.24", "change": "10.05", "market_id": "33", "circulate_market_value": "3197128300.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "中华老字号", "xgb_concepts": [{"name": "旅游", "change_pct": 1.81}, {"name": "教育", "change_pct": 0.65}, {"name": "独角兽", "change_pct": 0.85}, {"name": "预制菜", "change_pct": 0.58}, {"name": "字节跳动概念股", "change_pct": -2.2}, {"name": "国企改革", "change_pct": -0.64}, {"name": "职业教育", "change_pct": 0.3}, {"name": "餐饮", "change_pct": 2.34}, {"name": "地摊经济", "change_pct": 0.7}, {"name": "陕西国企改革", "change_pct": -1.29}]}, {"code": "003040", "name": "楚天龙", "hot_rank": 34, "hot_rank_chg": -12, "stock_cnt": 5867, "price": "15.22", "change": "6.06", "market_id": "33", "circulate_market_value": "6953260900.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "000711", "name": "京蓝科技", "hot_rank": 35, "hot_rank_chg": 49, "stock_cnt": 5867, "price": "4.48", "change": "10.07", "market_id": "33", "circulate_market_value": "10559426600.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "铟靶新材", "xgb_concepts": [{"name": "股权转让", "change_pct": -1.5}, {"name": "ST摘帽", "change_pct": -1.32}, {"name": "物联网", "change_pct": -2.2}, {"name": "大数据", "change_pct": -2.27}, {"name": "固废处理", "change_pct": -0.91}, {"name": "智慧城市", "change_pct": -2.26}, {"name": "有色 · 锌", "change_pct": 0.9}, {"name": "有色金属", "change_pct": -1.27}, {"name": "PPP", "change_pct": -0.9}, {"name": "环保", "change_pct": -1.49}, {"name": "土壤修复", "change_pct": -1.0}, {"name": "磷化铟", "change_pct": -0.35}]}, {"code": "002226", "name": "江南化工", "hot_rank": 37, "hot_rank_chg": -12, "stock_cnt": 5867, "price": "6.71", "change": "-10.05", "market_id": "33", "circulate_market_value": "17774241000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "央企改革", "change_pct": -0.95}, {"name": "一带一路", "change_pct": -0.71}, {"name": "人工智能", "change_pct": -1.96}, {"name": "军工集团", "change_pct": -3.26}, {"name": "民爆", "change_pct": -6.22}, {"name": "风电", "change_pct": -1.35}, {"name": "汽车零部件", "change_pct": -2.23}, {"name": "军工", "change_pct": -3.09}, {"name": "独角兽", "change_pct": 0.85}, {"name": "国企改革", "change_pct": -0.64}, {"name": "中国特化集团概念", "change_pct": -7.44}, {"name": "雅江电站概念股", "change_pct": -1.2}]}, {"code": "600519", "name": "贵州茅台", "hot_rank": 38, "hot_rank_chg": -1, "stock_cnt": 5867, "price": "1532.88", "change": "1.31", "market_id": "17", "circulate_market_value": "1916225100000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002173", "name": "创新医疗", "hot_rank": 39, "hot_rank_chg": 7, "stock_cnt": 5867, "price": "17.25", "change": "10.01", "market_id": "33", "circulate_market_value": "7259921800.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "脑机接口"}, {"code": "002076", "name": "星光股份", "hot_rank": 40, "hot_rank_chg": 93, "stock_cnt": 5867, "price": "2.34", "change": "9.86", "market_id": "33", "circulate_market_value": "2439904500.00", "change_type": "1", "change_section": "5", "change_days": "3", "change_reason": "量子科技", "xgb_concepts": [{"name": "锂电池", "change_pct": -1.96}, {"name": "ST摘帽", "change_pct": -1.32}, {"name": "量子通信", "change_pct": -1.46}, {"name": "强势人气股", "change_pct": -1.77}, {"name": "云计算数据中心", "change_pct": -2.57}, {"name": "汽车零部件", "change_pct": -2.23}, {"name": "LED", "change_pct": -2.56}, {"name": "新能源汽车", "change_pct": -1.92}, {"name": "宁德时代概念股", "change_pct": -1.93}, {"name": "低价股", "change_pct": -0.63}, {"name": "新冠病毒防治", "change_pct": -0.45}, {"name": "驱蚊概念", "change_pct": 2.48}]}, {"code": "002771", "name": "真视通", "hot_rank": 41, "hot_rank_chg": 7, "stock_cnt": 5867, "price": "16.19", "change": "4.86", "market_id": "33", "circulate_market_value": "2923790200.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600198", "name": "大唐电信", "hot_rank": 42, "hot_rank_chg": -9, "stock_cnt": 5867, "price": "8.34", "change": "4.12", "market_id": "17", "circulate_market_value": "10858261400.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "车联网/车路云", "change_pct": -1.85}, {"name": "半导体", "change_pct": -3.78}, {"name": "央企改革", "change_pct": -0.95}, {"name": "5G", "change_pct": -3.62}, {"name": "强势人气股", "change_pct": -1.77}, {"name": "网络安全", "change_pct": -1.76}, {"name": "移动支付", "change_pct": -1.04}, {"name": "人脸识别", "change_pct": -2.48}, {"name": "物联网", "change_pct": -2.2}, {"name": "指纹识别", "change_pct": -3.46}, {"name": "智慧城市", "change_pct": -2.26}, {"name": "国产芯片", "change_pct": -3.08}, {"name": "汽车芯片", "change_pct": -3.28}, {"name": "国企改革", "change_pct": -0.64}, {"name": "卫星互联网", "change_pct": -3.68}, {"name": "IPv6", "change_pct": -0.66}, {"name": "后量子密码", "change_pct": -0.54}]}, {"code": "601579", "name": "会稽山", "hot_rank": 43, "hot_rank_chg": 65, "stock_cnt": 5867, "price": "22.02", "change": "9.99", "market_id": "17", "circulate_market_value": "10557784300.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "中高档黄酒"}, {"code": "000995", "name": "皇台酒业", "hot_rank": 44, "hot_rank_chg": -16, "stock_cnt": 5867, "price": "18.20", "change": "7.44", "market_id": "33", "circulate_market_value": "3228825600.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002172", "name": "澳洋健康", "hot_rank": 45, "hot_rank_chg": 42, "stock_cnt": 5867, "price": "4.81", "change": "10.07", "market_id": "33", "circulate_market_value": "3680326900.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "脑机接口", "xgb_concepts": [{"name": "中药", "change_pct": 0.4}, {"name": "优化生育（三孩）", "change_pct": 0.5}, {"name": "医药商业", "change_pct": 0.97}, {"name": "保健品", "change_pct": 0.87}, {"name": "民营医院", "change_pct": 0.8}, {"name": "医药", "change_pct": -0.26}, {"name": "食品", "change_pct": 0.88}, {"name": "辅助生殖", "change_pct": -0.34}, {"name": "口腔", "change_pct": -1.22}, {"name": "医美", "change_pct": 1.24}, {"name": "新冠病毒防治", "change_pct": -0.45}]}, {"code": "002578", "name": "闽发铝业", "hot_rank": 46, "hot_rank_chg": 68, "stock_cnt": 5867, "price": "4.54", "change": "9.93", "market_id": "33", "circulate_market_value": "3909678000.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "液冷铝材", "xgb_concepts": [{"name": "有色 · 铝", "change_pct": -0.85}, {"name": "一带一路", "change_pct": -0.71}, {"name": "强势人气股", "change_pct": -1.77}, {"name": "福建自贸/海西概念", "change_pct": 0.02}, {"name": "光伏", "change_pct": -1.69}, {"name": "有色金属", "change_pct": -1.27}, {"name": "新能源汽车", "change_pct": -1.92}, {"name": "新能源车零部件", "change_pct": -2.25}, {"name": "自贸区", "change_pct": 0.11}, {"name": "液冷服务器", "change_pct": -2.59}]}, {"code": "600059", "name": "古越龙山", "hot_rank": 47, "hot_rank_chg": 131, "stock_cnt": 5867, "price": "8.64", "change": "10.06", "market_id": "17", "circulate_market_value": "7875726400.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "高端黄酒", "xgb_concepts": [{"name": "白酒", "change_pct": 4.29}, {"name": "浙江国企改革", "change_pct": -0.31}, {"name": "黄酒", "change_pct": 7.87}, {"name": "国企改革", "change_pct": -0.64}]}, {"code": "600722", "name": "金牛化工", "hot_rank": 48, "hot_rank_chg": -13, "stock_cnt": 5867, "price": "12.87", "change": "-10.00", "market_id": "17", "circulate_market_value": "8755714200.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "甲醇", "change_pct": -1.36}, {"name": "强势人气股", "change_pct": -1.77}, {"name": "风电", "change_pct": -1.35}, {"name": "雄安新区", "change_pct": -1.12}, {"name": "煤化工", "change_pct": -0.78}]}, {"code": "002131", "name": "利欧股份", "hot_rank": 49, "hot_rank_chg": -22, "stock_cnt": 5867, "price": "4.22", "change": "-8.06", "market_id": "33", "circulate_market_value": "24707243000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "人工智能", "change_pct": -1.96}, {"name": "云计算数据中心", "change_pct": -2.57}, {"name": "水利", "change_pct": -1.3}, {"name": "直播/短视频", "change_pct": -2.58}, {"name": "大数据", "change_pct": -2.27}, {"name": "园林", "change_pct": -2.17}, {"name": "独角兽", "change_pct": 0.85}, {"name": "小米概念股", "change_pct": -2.89}, {"name": "数字经济", "change_pct": -1.75}, {"name": "腾讯概念股", "change_pct": -1.46}, {"name": "传媒", "change_pct": -1.34}, {"name": "理想汽车概念股", "change_pct": -2.26}, {"name": "第三代半导体", "change_pct": -3.05}, {"name": "快手概念股", "change_pct": -2.1}, {"name": "IGBT", "change_pct": -2.55}, {"name": "虚拟数字人", "change_pct": -2.37}, {"name": "AIGC概念", "change_pct": -2.1}, {"name": "字节跳动概念股", "change_pct": -2.2}, {"name": "氮化镓", "change_pct": -2.95}, {"name": "AI营销", "change_pct": -3.08}, {"name": "华为产业链", "change_pct": -2.4}, {"name": "回购", "change_pct": -2.17}, {"name": "AI大模型/智能体", "change_pct": -1.61}, {"name": "多模态", "change_pct": -2.26}, {"name": "AI视频", "change_pct": -2.47}, {"name": "液冷服务器", "change_pct": -2.59}, {"name": "小红书概念股", "change_pct": -2.37}, {"name": "区块链", "change_pct": -1.6}]}, {"code": "003029", "name": "吉大正元", "hot_rank": 50, "hot_rank_chg": 19, "stock_cnt": 5867, "price": "21.89", "change": "0.05", "market_id": "33", "circulate_market_value": "3843512700.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "300502", "name": "新易盛", "hot_rank": 51, "hot_rank_chg": -42, "stock_cnt": 5867, "price": "180.63", "change": "-8.08", "market_id": "33", "circulate_market_value": "226640750000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600809", "name": "山西汾酒", "hot_rank": 52, "hot_rank_chg": 4, "stock_cnt": 5867, "price": "159.83", "change": "8.54", "market_id": "17", "circulate_market_value": "194986880000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002032", "name": "苏泊尔", "hot_rank": 53, "hot_rank_chg": 411, "stock_cnt": 5867, "price": "53.85", "change": "3.52", "market_id": "33", "circulate_market_value": "42921417000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "603708", "name": "家家悦", "hot_rank": 54, "hot_rank_chg": 92, "stock_cnt": 5867, "price": "11.06", "change": "10.05", "market_id": "17", "circulate_market_value": "6847339300.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "连锁超市经营", "xgb_concepts": [{"name": "新零售", "change_pct": 1.32}, {"name": "社区团购", "change_pct": 0.73}, {"name": "大消费", "change_pct": 3.04}]}, {"code": "002832", "name": "比音勒芬", "hot_rank": 55, "hot_rank_chg": 609, "stock_cnt": 5867, "price": "30.12", "change": "3.40", "market_id": "33", "circulate_market_value": "11654555000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600156", "name": "华升股份", "hot_rank": 56, "hot_rank_chg": 17, "stock_cnt": 5867, "price": "9.38", "change": "5.28", "market_id": "17", "circulate_market_value": "3771798400.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "跨境电商", "change_pct": -0.51}, {"name": "强势人气股", "change_pct": -1.77}, {"name": "云计算数据中心", "change_pct": -2.57}, {"name": "纺织服装", "change_pct": 0.09}, {"name": "湖南国企改革", "change_pct": -1.18}, {"name": "外贸受益概念", "change_pct": -1.08}, {"name": "东数西算/算力", "change_pct": -1.99}, {"name": "国企改革", "change_pct": -0.64}, {"name": "新冠病毒防治", "change_pct": -0.45}, {"name": "液冷服务器", "change_pct": -2.59}]}, {"code": "688795", "name": "摩尔线程", "hot_rank": 57, "hot_rank_chg": -31, "stock_cnt": 5867, "price": "285.05", "change": "4.58", "market_id": "17", "circulate_market_value": "68955407000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002104", "name": "恒宝股份", "hot_rank": 58, "hot_rank_chg": -19, "stock_cnt": 5867, "price": "10.77", "change": "5.28", "market_id": "33", "circulate_market_value": "6544085100.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "车联网/车路云", "change_pct": -1.85}, {"name": "一带一路", "change_pct": -0.71}, {"name": "金融科技", "change_pct": -2.0}, {"name": "移动支付", "change_pct": -1.04}, {"name": "物联网", "change_pct": -2.2}, {"name": "数字经济", "change_pct": -1.75}, {"name": "电子身份证", "change_pct": -1.84}, {"name": "ETC", "change_pct": -1.63}, {"name": "数字人民币", "change_pct": -1.46}, {"name": "智慧政务", "change_pct": -1.59}, {"name": "eSIM", "change_pct": -2.47}, {"name": "华为产业链", "change_pct": -2.4}, {"name": "区块链", "change_pct": -1.6}, {"name": "RWA", "change_pct": -0.91}]}, {"code": "000560", "name": "我爱我家", "hot_rank": 59, "hot_rank_chg": 34, "stock_cnt": 5867, "price": "2.65", "change": "5.16", "market_id": "33", "circulate_market_value": "6208123500.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "新零售", "change_pct": 1.32}, {"name": "人工智能", "change_pct": -1.96}, {"name": "VR&AR", "change_pct": -3.21}, {"name": "京津冀", "change_pct": -0.48}, {"name": "装修装饰", "change_pct": -0.12}, {"name": "住房租赁", "change_pct": 1.88}, {"name": "破净股", "change_pct": 0.22}, {"name": "数字经济", "change_pct": -1.75}, {"name": "房产经纪", "change_pct": 2.7}, {"name": "物业管理", "change_pct": 0.98}, {"name": "低价股", "change_pct": -0.63}, {"name": "华为鸿蒙", "change_pct": -1.22}, {"name": "华为产业链", "change_pct": -2.4}, {"name": "AI大模型/智能体", "change_pct": -1.61}]}, {"code": "002298", "name": "中电鑫龙", "hot_rank": 60, "hot_rank_chg": -19, "stock_cnt": 5867, "price": "8.72", "change": "0.34", "market_id": "33", "circulate_market_value": "5801634100.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "泛在电力物联网", "change_pct": -1.96}, {"name": "国产软件", "change_pct": -2.54}, {"name": "锂电池", "change_pct": -1.96}, {"name": "强势人气股", "change_pct": -1.77}, {"name": "人工智能", "change_pct": -1.96}, {"name": "充电桩", "change_pct": -1.82}, {"name": "云计算数据中心", "change_pct": -2.57}, {"name": "军民融合", "change_pct": -3.06}, {"name": "磁悬浮", "change_pct": -1.82}, {"name": "人脸识别", "change_pct": -2.48}, {"name": "水利", "change_pct": -1.3}, {"name": "物联网", "change_pct": -2.2}, {"name": "大数据", "change_pct": -2.27}, {"name": "智慧城市", "change_pct": -2.26}, {"name": "军工", "change_pct": -3.09}, {"name": "PPP", "change_pct": -0.9}, {"name": "新能源汽车", "change_pct": -1.92}, {"name": "储能", "change_pct": -1.66}, {"name": "智慧安防", "change_pct": -2.71}, {"name": "无人机", "change_pct": -3.45}, {"name": "虚拟电厂", "change_pct": -1.5}, {"name": "信创", "change_pct": -2.26}, {"name": "元宇宙", "change_pct": -2.09}, {"name": "东数西算/算力", "change_pct": -1.99}, {"name": "新型城镇化", "change_pct": -1.28}, {"name": "AIGC概念", "change_pct": -2.1}, {"name": "数字乡村", "change_pct": -1.48}, {"name": "华为海思", "change_pct": -1.9}, {"name": "闪存", "change_pct": -4.26}, {"name": "UWB超宽带", "change_pct": -3.24}, {"name": "智慧政务", "change_pct": -1.59}, {"name": "特高压", "change_pct": -1.56}, {"name": "华为云·鲲鹏", "change_pct": -1.92}, {"name": "华为产业链", "change_pct": -2.4}, {"name": "时空大数据", "change_pct": -3.67}, {"name": "服务器", "change_pct": -1.88}, {"name": "智能电网", "change_pct": -1.98}, {"name": "磁电存储", "change_pct": -1.08}, {"name": "军工信息化", "change_pct": -3.84}, {"name": "光纤概念", "change_pct": -3.9}, {"name": "雅江电站概念股", "change_pct": -1.2}]}, {"code": "002148", "name": "北纬科技", "hot_rank": 61, "hot_rank_chg": 5, "stock_cnt": 5867, "price": "8.09", "change": "-10.01", "market_id": "33", "circulate_market_value": "3648805300.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "车联网/车路云", "change_pct": -1.85}, {"name": "手游", "change_pct": -1.67}, {"name": "强势人气股", "change_pct": -1.77}, {"name": "游戏", "change_pct": -1.94}, {"name": "物联网", "change_pct": -2.2}, {"name": "机器人", "change_pct": -2.46}, {"name": "无人机", "change_pct": -3.45}, {"name": "国产芯片", "change_pct": -3.08}, {"name": "5G消息/RCS", "change_pct": -3.55}, {"name": "低空经济", "change_pct": -3.12}, {"name": "无人物流车", "change_pct": -2.72}]}, {"code": "600381", "name": "青海春天", "hot_rank": 62, "hot_rank_chg": 96, "stock_cnt": 5867, "price": "5.89", "change": "8.47", "market_id": "17", "circulate_market_value": "3457787800.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "中药", "change_pct": 0.4}, {"name": "白酒", "change_pct": 4.29}, {"name": "ST摘帽", "change_pct": -1.32}, {"name": "保健品", "change_pct": 0.87}, {"name": "医药", "change_pct": -0.26}, {"name": "食品", "change_pct": 0.88}]}, {"code": "002713", "name": "东易日盛", "hot_rank": 63, "hot_rank_chg": 243, "stock_cnt": 5867, "price": "7.99", "change": "10.05", "market_id": "33", "circulate_market_value": "4187687300.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "算力运营", "xgb_concepts": [{"name": "ST摘帽", "change_pct": -1.32}, {"name": "人工智能", "change_pct": -1.96}, {"name": "云计算数据中心", "change_pct": -2.57}, {"name": "装修装饰", "change_pct": -0.12}, {"name": "装配式建筑", "change_pct": -0.18}, {"name": "小米概念股", "change_pct": -2.89}, {"name": "数字经济", "change_pct": -1.75}, {"name": "新型城镇化", "change_pct": -1.28}, {"name": "AIGC概念", "change_pct": -2.1}]}, {"code": "000858", "name": "五粮液", "hot_rank": 64, "hot_rank_chg": -22, "stock_cnt": 5867, "price": "76.84", "change": "3.20", "market_id": "33", "circulate_market_value": "298255490000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600177", "name": "雅戈尔", "hot_rank": 65, "hot_rank_chg": 352, "stock_cnt": 5867, "price": "9.53", "change": "2.25", "market_id": "17", "circulate_market_value": "42917802000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "高股息", "change_pct": 1.24}, {"name": "房地产", "change_pct": 0.17}, {"name": "纺织服装", "change_pct": 0.09}, {"name": "大消费", "change_pct": 3.04}, {"name": "C2M", "change_pct": -0.11}]}, {"code": "002990", "name": "盛视科技", "hot_rank": 66, "hot_rank_chg": 151, "stock_cnt": 5867, "price": "36.66", "change": "9.99", "market_id": "33", "circulate_market_value": "5067722200.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "机器人"}, {"code": "600371", "name": "万向德农", "hot_rank": 67, "hot_rank_chg": -22, "stock_cnt": 5867, "price": "14.02", "change": "5.33", "market_id": "17", "circulate_market_value": "4101943600.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002900", "name": "哈三联", "hot_rank": 68, "hot_rank_chg": 71, "stock_cnt": 5867, "price": "11.76", "change": "10.01", "market_id": "33", "circulate_market_value": "2327812000.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "对乙酰氨基酚布洛芬片", "xgb_concepts": [{"name": "创新药", "change_pct": -0.27}, {"name": "医药", "change_pct": -0.26}, {"name": "化学原料药", "change_pct": -0.28}, {"name": "医美", "change_pct": 1.24}, {"name": "新冠病毒防治", "change_pct": -0.45}, {"name": "化妆品", "change_pct": 1.1}]}, {"code": "600127", "name": "金健米业", "hot_rank": 69, "hot_rank_chg": -16, "stock_cnt": 5867, "price": "8.59", "change": "-9.29", "market_id": "17", "circulate_market_value": "5512917800.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "乳业（奶粉）", "change_pct": 2.14}, {"name": "农业种植", "change_pct": -0.24}, {"name": "湖南国企改革", "change_pct": -1.18}, {"name": "乡村振兴", "change_pct": -0.27}, {"name": "休闲食品", "change_pct": 0.94}, {"name": "食品", "change_pct": 0.88}, {"name": "食品安全", "change_pct": -1.65}, {"name": "社区团购", "change_pct": 0.73}, {"name": "大农业", "change_pct": -0.42}, {"name": "预制菜", "change_pct": 0.58}, {"name": "人造肉", "change_pct": 0.11}, {"name": "国企改革", "change_pct": -0.64}]}, {"code": "601778", "name": "晶科科技", "hot_rank": 70, "hot_rank_chg": 106, "stock_cnt": 5867, "price": "2.96", "change": "10.04", "market_id": "17", "circulate_market_value": "11020222300.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "算力租赁", "xgb_concepts": [{"name": "云计算数据中心", "change_pct": -2.57}, {"name": "光伏", "change_pct": -1.69}, {"name": "风电", "change_pct": -1.35}, {"name": "储能", "change_pct": -1.66}, {"name": "破净股", "change_pct": 0.22}, {"name": "腾讯概念股", "change_pct": -1.46}, {"name": "虚拟电厂", "change_pct": -1.5}, {"name": "BIPV概念", "change_pct": -0.46}, {"name": "低价股", "change_pct": -0.63}, {"name": "算电协同", "change_pct": -0.92}]}, {"code": "688825", "name": "长鑫科技", "hot_rank": 71, "hot_rank_chg": -42, "stock_cnt": 5867, "price": "39.00", "change": "-0.76", "market_id": "17", "circulate_market_value": "175618520000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "000678", "name": "襄阳轴承", "hot_rank": 72, "hot_rank_chg": 11, "stock_cnt": 5867, "price": "15.88", "change": "-4.85", "market_id": "33", "circulate_market_value": "7298635300.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "001255", "name": "博菲电气", "hot_rank": 73, "hot_rank_chg": 160, "stock_cnt": 5867, "price": "28.06", "change": "10.00", "market_id": "33", "circulate_market_value": "2166618800.00", "change_type": "1", "change_section": "3", "change_days": "3", "change_reason": "回购"}, {"code": "688836", "name": "宇树科技", "hot_rank": 74, "hot_rank_chg": -36, "stock_cnt": 5867, "price": "700.99", "change": "-1.13", "market_id": "17", "circulate_market_value": "21091191000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600715", "name": "文投控股", "hot_rank": 75, "hot_rank_chg": 34, "stock_cnt": 5867, "price": "2.06", "change": "-7.62", "market_id": "17", "circulate_market_value": "5896486800.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "手游", "change_pct": -1.67}, {"name": "强势人气股", "change_pct": -1.77}, {"name": "游戏", "change_pct": -1.94}, {"name": "影视", "change_pct": -2.86}, {"name": "低价股", "change_pct": -0.63}, {"name": "国企改革", "change_pct": -0.64}, {"name": "短剧/互动影游", "change_pct": -2.04}, {"name": "AI视频", "change_pct": -2.47}]}, {"code": "000409", "name": "云鼎科技", "hot_rank": 76, "hot_rank_chg": 41, "stock_cnt": 5867, "price": "10.78", "change": "2.86", "market_id": "33", "circulate_market_value": "6366195700.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "国产软件", "change_pct": -2.54}, {"name": "5G", "change_pct": -3.62}, {"name": "强势人气股", "change_pct": -1.77}, {"name": "人工智能", "change_pct": -1.96}, {"name": "云计算数据中心", "change_pct": -2.57}, {"name": "北斗导航", "change_pct": -3.6}, {"name": "军民融合", "change_pct": -3.06}, {"name": "山东国企改革", "change_pct": -0.69}, {"name": "军工", "change_pct": -3.09}, {"name": "智能制造", "change_pct": -2.44}, {"name": "工业互联网", "change_pct": -1.94}, {"name": "数字经济", "change_pct": -1.75}, {"name": "腾讯概念股", "change_pct": -1.46}, {"name": "华为昇腾", "change_pct": -2.52}, {"name": "东数西算/算力", "change_pct": -1.99}, {"name": "数据要素", "change_pct": -2.45}, {"name": "国企改革", "change_pct": -0.64}, {"name": "华为鸿蒙", "change_pct": -1.22}, {"name": "华为产业链", "change_pct": -2.4}, {"name": "煤矿安全", "change_pct": -1.45}, {"name": "时空大数据", "change_pct": -3.67}, {"name": "AI大模型/智能体", "change_pct": -1.61}, {"name": "智能电网", "change_pct": -1.98}, {"name": "多模态", "change_pct": -2.26}]}, {"code": "603960", "name": "克来机电", "hot_rank": 77, "hot_rank_chg": 41, "stock_cnt": 5867, "price": "16.52", "change": "-9.97", "market_id": "17", "circulate_market_value": "4331509300.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600467", "name": "好当家", "hot_rank": 78, "hot_rank_chg": 44, "stock_cnt": 5867, "price": "2.98", "change": "-9.97", "market_id": "17", "circulate_market_value": "4353763000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "中药", "change_pct": 0.4}, {"name": "强势人气股", "change_pct": -1.77}, {"name": "冷链", "change_pct": -1.03}, {"name": "医药", "change_pct": -0.26}, {"name": "食品", "change_pct": 0.88}, {"name": "食品安全", "change_pct": -1.65}, {"name": "预制菜", "change_pct": 0.58}, {"name": "低价股", "change_pct": -0.63}, {"name": "水产养殖", "change_pct": -0.73}, {"name": "海洋经济", "change_pct": -2.07}]}, {"code": "600825", "name": "新华传媒", "hot_rank": 79, "hot_rank_chg": 69, "stock_cnt": 5867, "price": "9.40", "change": "-5.91", "market_id": "17", "circulate_market_value": "9821945800.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "资产重组", "change_pct": -2.31}, {"name": "上海国企改革", "change_pct": -0.08}, {"name": "独角兽", "change_pct": 0.85}, {"name": "传媒", "change_pct": -1.34}, {"name": "国企改革", "change_pct": -0.64}]}, {"code": "003005", "name": "竞业达", "hot_rank": 80, "hot_rank_chg": 296, "stock_cnt": 5867, "price": "13.20", "change": "10.00", "market_id": "33", "circulate_market_value": "1771369700.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "人形机器人实验系统"}, {"code": "603838", "name": "四通股份", "hot_rank": 81, "hot_rank_chg": 239, "stock_cnt": 5867, "price": "14.15", "change": "10.03", "market_id": "17", "circulate_market_value": "4528226400.00", "change_type": "1", "change_section": "2", "change_days": "2", "change_reason": "重大资产重组"}, {"code": "002396", "name": "星网锐捷", "hot_rank": 82, "hot_rank_chg": -8, "stock_cnt": 5867, "price": "24.98", "change": "4.39", "market_id": "33", "circulate_market_value": "18920229000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "000417", "name": "合百集团", "hot_rank": 83, "hot_rank_chg": -16, "stock_cnt": 5867, "price": "6.35", "change": "2.75", "market_id": "33", "circulate_market_value": "4946824300.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "跨境电商", "change_pct": -0.51}, {"name": "新零售", "change_pct": 1.32}, {"name": "人工智能", "change_pct": -1.96}, {"name": "安徽国企改革", "change_pct": -0.32}, {"name": "充电桩", "change_pct": -1.82}, {"name": "直播/短视频", "change_pct": -2.58}, {"name": "冷链", "change_pct": -1.03}, {"name": "新能源汽车", "change_pct": -1.92}, {"name": "破净股", "change_pct": 0.22}, {"name": "国企改革", "change_pct": -0.64}, {"name": "地摊经济", "change_pct": 0.7}, {"name": "首发经济", "change_pct": 1.09}]}, {"code": "300741", "name": "华宝股份", "hot_rank": 84, "hot_rank_chg": 103, "stock_cnt": 5867, "price": "19.55", "change": "20.01", "market_id": "33", "circulate_market_value": "12040398300.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "新型烟草"}, {"code": "601138", "name": "工业富联", "hot_rank": 86, "hot_rank_chg": -46, "stock_cnt": 5867, "price": "38.28", "change": "-7.29", "market_id": "17", "circulate_market_value": "759631850000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "301311", "name": "昆船智能", "hot_rank": 87, "hot_rank_chg": 44, "stock_cnt": 5867, "price": "20.20", "change": "20.02", "market_id": "33", "circulate_market_value": "4848000000.00", "change_type": "1", "change_section": "3", "change_days": "2", "change_reason": "烟草装备"}, {"code": "002568", "name": "百润股份", "hot_rank": 88, "hot_rank_chg": 201, "stock_cnt": 5867, "price": "18.92", "change": "10.00", "market_id": "33", "circulate_market_value": "14362057000.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "威士忌"}, {"code": "603324", "name": "盛剑科技", "hot_rank": 89, "hot_rank_chg": 64, "stock_cnt": 5867, "price": "28.50", "change": "-10.01", "market_id": "17", "circulate_market_value": "4157535000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600186", "name": "莲花控股", "hot_rank": 90, "hot_rank_chg": -14, "stock_cnt": 5867, "price": "9.44", "change": "-7.63", "market_id": "17", "circulate_market_value": "16889465000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "调味品", "change_pct": 1.25}, {"name": "纯碱", "change_pct": -0.58}, {"name": "食品", "change_pct": 0.88}, {"name": "土壤修复", "change_pct": -1.0}, {"name": "东数西算/算力", "change_pct": -1.99}, {"name": "OpenClaw概念", "change_pct": -2.04}, {"name": "算力租赁", "change_pct": -2.13}, {"name": "DeepSeek概念股", "change_pct": -2.27}]}, {"code": "600900", "name": "长江电力", "hot_rank": 91, "hot_rank_chg": 50, "stock_cnt": 5867, "price": "31.15", "change": "0.00", "market_id": "17", "circulate_market_value": "762184980000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002281", "name": "光迅科技", "hot_rank": 92, "hot_rank_chg": -43, "stock_cnt": 5867, "price": "106.50", "change": "-4.91", "market_id": "33", "circulate_market_value": "83712169000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002724", "name": "海洋王", "hot_rank": 93, "hot_rank_chg": 17, "stock_cnt": 5867, "price": "9.26", "change": "-10.01", "market_id": "33", "circulate_market_value": "5251643600.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "石墨烯", "change_pct": -2.25}, {"name": "军民融合", "change_pct": -3.06}, {"name": "物联网", "change_pct": -2.2}, {"name": "LED", "change_pct": -2.56}, {"name": "军工", "change_pct": -3.09}, {"name": "智慧灯杆", "change_pct": -1.9}, {"name": "海洋经济", "change_pct": -2.07}]}, {"code": "300085", "name": "银之杰", "hot_rank": 94, "hot_rank_chg": -16, "stock_cnt": 5867, "price": "27.10", "change": "-8.17", "market_id": "33", "circulate_market_value": "16170763000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600895", "name": "张江高科", "hot_rank": 95, "hot_rank_chg": -48, "stock_cnt": 5867, "price": "28.28", "change": "-9.99", "market_id": "17", "circulate_market_value": "43796940000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "000890", "name": "法尔胜", "hot_rank": 96, "hot_rank_chg": 311, "stock_cnt": 5867, "price": "5.39", "change": "10.00", "market_id": "33", "circulate_market_value": "2261056700.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "环保业务", "xgb_concepts": [{"name": "光通信", "change_pct": -4.43}, {"name": "固废处理", "change_pct": -0.91}, {"name": "环保", "change_pct": -1.49}, {"name": "独角兽", "change_pct": 0.85}, {"name": "光纤概念", "change_pct": -3.9}]}, {"code": "600120", "name": "浙江东方", "hot_rank": 97, "hot_rank_chg": -18, "stock_cnt": 5867, "price": "4.76", "change": "3.48", "market_id": "17", "circulate_market_value": "16257216000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "债转股 · AMC", "change_pct": 0.18}, {"name": "期货概念", "change_pct": -0.71}, {"name": "量子通信", "change_pct": -1.46}, {"name": "浙江国企改革", "change_pct": -0.31}, {"name": "信托", "change_pct": 0.75}, {"name": "破净股", "change_pct": 0.22}, {"name": "独角兽", "change_pct": 0.85}, {"name": "大金融", "change_pct": -0.1}, {"name": "国企改革", "change_pct": -0.64}, {"name": "供应链金融", "change_pct": -0.44}, {"name": "DeepSeek概念股", "change_pct": -2.27}]}, {"code": "600103", "name": "青山纸业", "hot_rank": 98, "hot_rank_chg": -13, "stock_cnt": 5867, "price": "3.30", "change": "1.54", "market_id": "17", "circulate_market_value": "7300685900.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "造纸", "change_pct": 0.41}, {"name": "强势人气股", "change_pct": -1.77}, {"name": "云计算数据中心", "change_pct": -2.57}, {"name": "光通信", "change_pct": -4.43}, {"name": "林业", "change_pct": -0.42}, {"name": "军民融合", "change_pct": -3.06}, {"name": "军工", "change_pct": -3.09}, {"name": "人造肉", "change_pct": 0.11}]}, {"code": "300750", "name": "宁德时代", "hot_rank": 99, "hot_rank_chg": -55, "stock_cnt": 5867, "price": "205.80", "change": "0.38", "market_id": "33", "circulate_market_value": "876835000000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002594", "name": "比亚迪", "hot_rank": 100, "hot_rank_chg": 20, "stock_cnt": 5867, "price": "73.63", "change": "1.98", "market_id": "33", "circulate_market_value": "256752870000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}];
const LIMIT_UP_POOL = [{"code": "603983", "name": "丸美生物", "price": 30.72, "change_pct": 9.99, "reason": "公司主营化妆品，首推全人源胶原蛋白，适用于医美术后修复等多种护肤场景", "plates": ["大消费"], "limit_up_days": 1, "turnover_ratio": 0.98, "first_limit_up": 1796608172, "break_limit_up_times": 0}, {"code": "000711", "name": "京蓝科技", "price": 4.48, "change_pct": 10.07, "reason": "近日，京蓝科技禄丰产业园区勤丰片区铟靶新材二期生产线成功试产出7N级高纯铟产品，依托国内首次产业化落地的高纯铟提纯新技术，此次试产出的7N级高纯铟产品纯度达到99.99999%，杂质总含量不超过千万分之一", "plates": ["其他"], "limit_up_days": 1, "turnover_ratio": 3.04, "first_limit_up": 1796607024, "break_limit_up_times": 0}, {"code": "600053", "name": "*ST九鼎", "price": 6.33, "change_pct": 10.09, "reason": "公司拟2.13亿收购南京神源生智能科技53.29%股权，将切入机器人产业链关键环节", "plates": ["ST股"], "limit_up_days": 1, "turnover_ratio": 0.69, "first_limit_up": 1796608134, "break_limit_up_times": 1}, {"code": "603838", "name": "四通股份", "price": 14.15, "change_pct": 10.03, "reason": "公司拟收购胜创光电51%股权，切入高速光模块及光纤连接领域，同时出售亏损业务及资产，向全资子公司划转卫生陶瓷及日用艺术陶瓷业务资产", "plates": ["资产重组"], "limit_up_days": 2, "turnover_ratio": 0.11, "first_limit_up": 1796606700, "break_limit_up_times": 0}, {"code": "003005", "name": "竞业达", "price": 13.2, "change_pct": 10.0, "reason": "1、公司通过子公司元宇动力在河北怀来建设大型算力中心，提供算力调度、云服务及咨询运营；\n2、公司“星空教育大模型”通过国家网信办备案，累计完成文生文、文生图、文生视频等7项深度合成算法备案，形成教育垂类大模型+深度合成算法+应用落地的完整AI服务体系", "plates": ["云计算数据中心"], "limit_up_days": 1, "turnover_ratio": 3.27, "first_limit_up": 1796607699, "break_limit_up_times": 0}, {"code": "002568", "name": "百润股份", "price": 18.92, "change_pct": 10.0, "reason": "国内预调鸡尾酒龙头，旗下拥有知名品牌“RIO”预调酒，上半年净利润预计增长19.51%—25.94%", "plates": ["大消费"], "limit_up_days": 1, "turnover_ratio": 3.83, "first_limit_up": 1796612313, "break_limit_up_times": 1}, {"code": "002578", "name": "闽发铝业", "price": 4.54, "change_pct": 9.93, "reason": "1、光伏边框、储能托架类铝型材均为公司工业型材板块的成熟产品；\n2、公司液冷服务器用铝型材已开始小批量供货，正积极推进相关领域的市场拓展与技术优化，稳步提升产品交付能力；\n3、公司位于福建省南安市，为海西板块的铝型材龙头企业，表示将重点拓展机器人等工业铝型材及高端装备铝型材赛道", "plates": ["其他"], "limit_up_days": 1, "turnover_ratio": 15.11, "first_limit_up": 1796607051, "break_limit_up_times": 2}, {"code": "600059", "name": "古越龙山", "price": 8.64, "change_pct": 10.06, "reason": "公司拥有中国最大的黄酒生产基地，有少量的白酒生产和销售", "plates": ["大消费"], "limit_up_days": 1, "turnover_ratio": 8.97, "first_limit_up": 1796624415, "break_limit_up_times": 4}, {"code": "603038", "name": "华立股份", "price": 14.37, "change_pct": 10.03, "reason": "公司与上海图灵智算量子科技股份有限公司共建的华立股份量子智算中心9月2日在郑州正式启动，双方将围绕多类水务场景深度探索量子计算、量子安全技术融合，打造“量子+水务”行业应用标杆", "plates": ["后量子密码"], "limit_up_days": 2, "turnover_ratio": 1.4, "first_limit_up": 1796606700, "break_limit_up_times": 0}, {"code": "603610", "name": "麒盛科技", "price": 9.91, "change_pct": 9.99, "reason": "公司深耕AI睡眠算法、健康监测技术，稳步布局脑机接口等前沿硬科技领域，旗下品牌“舒福德”发布全球首款AI睡眠智能体“AI小舒”，通过AI算法将智能床升级为主动健康管理平台", "plates": ["脑科学/脑机接口"], "limit_up_days": 1, "turnover_ratio": 2.13, "first_limit_up": 1796608087, "break_limit_up_times": 3}, {"code": "000721", "name": "西安饮食", "price": 6.24, "change_pct": 10.05, "reason": "公司大股东为西安曲江新区国有资产管理委员会，拥有西安饭庄、德发长酒店、西安烤鸭店、大香港酒楼、西安永宁兴业酒店有限责任公司等20家分公司、17家子公司，目前已开业2家社区餐饮便民店", "plates": ["大消费"], "limit_up_days": 1, "turnover_ratio": 6.25, "first_limit_up": 1796607474, "break_limit_up_times": 0}, {"code": "603708", "name": "家家悦", "price": 11.06, "change_pct": 10.05, "reason": "公司主营连锁超市经营，持续发力自有品牌，加快存量门店调整改造和场景优化", "plates": ["大消费"], "limit_up_days": 1, "turnover_ratio": 7.14, "first_limit_up": 1796611817, "break_limit_up_times": 0}, {"code": "601778", "name": "晶科科技", "price": 2.96, "change_pct": 10.04, "reason": "1、公司战略收购网银互联交割仪式举行；网银互联拥有20余年IDC运营及交付经验，提供GPU算力、服务器托管等服务，已服务客户2000余家；\n2、国内领先的光伏电站投资运营商；公司有针对AIDC的绿色能源微电网解决方案，合作有腾讯、阿里云的数据中心项目", "plates": ["云计算数据中心"], "limit_up_days": 1, "turnover_ratio": 5.27, "first_limit_up": 1796610918, "break_limit_up_times": 1}, {"code": "002172", "name": "澳洋健康", "price": 4.81, "change_pct": 10.07, "reason": "1、公司旗下港城康复医院首家脑机接口智能康复病房于5月8日揭牌启用，形成脑机接口与康复医疗结合的落地场景；\n2、公司计划以全资子公司澳洋老年病医院为业务主体，拟投资3500万元开展张家港澳洋老年病医院项目，以二级老年病专科医院为设计标准，计划核定床位约105张", "plates": ["脑科学/脑机接口"], "limit_up_days": 1, "turnover_ratio": 13.24, "first_limit_up": 1796608815, "break_limit_up_times": 0}, {"code": "002713", "name": "东易日盛", "price": 7.99, "change_pct": 10.06, "reason": "子公司签5.4亿元数据中心服务协议", "plates": ["云计算数据中心"], "limit_up_days": 1, "turnover_ratio": 2.38, "first_limit_up": 1796607276, "break_limit_up_times": 0}, {"code": "003010", "name": "若羽臣", "price": 29.32, "change_pct": 10.02, "reason": "全球品牌电子商务综合服务商", "plates": ["大消费"], "limit_up_days": 1, "turnover_ratio": 4.44, "first_limit_up": 1796610801, "break_limit_up_times": 0}, {"code": "000555", "name": "神州信息", "price": 12.98, "change_pct": 10.0, "reason": "公司作为国家量子产业联盟首批会员单位，是量子保密通信干线的重要服务商之一，与国盾量子、国翔辰瑞共同出资成立神州国信量子科技，面向量子通信骨干网、城域网、行业专网等领域提供量子通信设备，并为政府、金融等行业客户提供量子通信解决方案及服务", "plates": ["后量子密码"], "limit_up_days": 3, "turnover_ratio": 5.39, "first_limit_up": 1796607003, "break_limit_up_times": 0}, {"code": "603040", "name": "新坐标", "price": 39.82, "change_pct": 10.0, "reason": "公司为国内冷锻细分领域龙头，已完成多类行星滚柱丝杠开发，产品应用包括机器人线性执行关节，并配合客户进行定制化研发、迭代与送样", "plates": ["机器人"], "limit_up_days": 1, "turnover_ratio": 2.65, "first_limit_up": 1796608708, "break_limit_up_times": 0}, {"code": "600356", "name": "恒丰纸业", "price": 10.58, "change_pct": 9.98, "reason": "国内卷烟辅料龙头，五大卷烟辅料供应商之一；公司主要业务为特种纸、纸浆的生产和销售", "plates": ["烟草"], "limit_up_days": 1, "turnover_ratio": 4.47, "first_limit_up": 1796607251, "break_limit_up_times": 2}, {"code": "002789", "name": "*ST建艺", "price": 7.36, "change_pct": 10.01, "reason": "控股子公司中标1.51亿元项目", "plates": ["ST股"], "limit_up_days": 1, "turnover_ratio": 3.59, "first_limit_up": 1796620071, "break_limit_up_times": 1}, {"code": "603112", "name": "华翔股份", "price": 17.44, "change_pct": 10.03, "reason": "白色家电压缩机零部件行业龙头；公司成立全资子公司华翔智创（上海）机器人科技有限公司，涉足智能机器人研发、制造和销售领域", "plates": ["机器人"], "limit_up_days": 1, "turnover_ratio": 6.44, "first_limit_up": 1796608661, "break_limit_up_times": 4}, {"code": "000062", "name": "深圳华强", "price": 29.34, "change_pct": 10.01, "reason": "公司是华为海思全系列产品代理商", "plates": ["华为昇腾"], "limit_up_days": 1, "turnover_ratio": 14.62, "first_limit_up": 1796608506, "break_limit_up_times": 4}, {"code": "300050", "name": "世纪鼎利", "price": 5.83, "change_pct": 19.96, "reason": "1、公司已取得华为海思芯片ICD授权，并应用到5G网络路测仪表产品业务中；\n2、公司依托通信测试优势，正推进卫星互联网与星地融合测试解决方案研发及产品落地", "plates": ["华为昇腾"], "limit_up_days": 1, "turnover_ratio": 10.06, "first_limit_up": 1796609238, "break_limit_up_times": 1}, {"code": "000521", "name": "长虹美菱", "price": 5.52, "change_pct": 9.96, "reason": "1、公司此前与国盾量子一起研发量子工业网关，将量子技术赋能智能制造；\n2、公司完成了综合白电的产业布局，覆盖了冰箱柜、洗衣机、空调、厨卫、小家电等全产品线；\n3、旗下全资子公司四川虹美智能科技有限公司获得华为鸿蒙生态模组技术认证证书，并开始提供鸿蒙OS模组", "plates": ["后量子密码"], "limit_up_days": 2, "turnover_ratio": 12.96, "first_limit_up": 1796607039, "break_limit_up_times": 2}, {"code": "002195", "name": "岩山科技", "price": 5.7, "change_pct": 10.04, "reason": "公司拥有国内唯一的50亿参数脑电大模型，深度绑定华山医院为主的iBRAIN联盟，获取了极其稀缺颅内脑电数据；子公司LumiMind近日发布首款脑电睡眠仪", "plates": ["脑科学/脑机接口"], "limit_up_days": 1, "turnover_ratio": 2.05, "first_limit_up": 1796607153, "break_limit_up_times": 0}, {"code": "600235", "name": "民丰特纸", "price": 5.67, "change_pct": 10.1, "reason": "国内卷烟纸的首创者；公司与国内大部分中烟公司保持长期稳定的合作关系，在行业内居于领先地位，产品被应用于包括中华、芙蓉王和七匹狼在内的国内大部分知名卷烟品牌", "plates": ["烟草"], "limit_up_days": 1, "turnover_ratio": 9.7, "first_limit_up": 1796608500, "break_limit_up_times": 5}, {"code": "603118", "name": "共进股份", "price": 15.53, "change_pct": 9.99, "reason": "1、公司深耕以太网交换机领域多年，产品覆盖园区、SMB 场景及 100G/400G/800G 等规格数据中心交换机，同时布局工业与白盒交换机赛道，作为 Arista Networks 核心代工厂间接供应英伟达、微软等头部客户；\n2、参股孙公司山东华云光电技术有限公司致力于光模块等产品的研发、生产及销售", "plates": ["光通信"], "limit_up_days": 1, "turnover_ratio": 5.28, "first_limit_up": 1796607088, "break_limit_up_times": 1}, {"code": "603080", "name": "新疆火炬", "price": 21.71, "change_pct": 9.98, "reason": "喀什天然气优质供应商，拥有喀什市、疏勒县和疏附县的燃气特许经营权，拥有18座加气站", "plates": ["其他"], "limit_up_days": 1, "turnover_ratio": 4.36, "first_limit_up": 1796607969, "break_limit_up_times": 0}, {"code": "601579", "name": "会稽山", "price": 22.02, "change_pct": 9.99, "reason": "国内龙头黄酒供应商；公司在生产黄酒的同时，也利用黄酒生产过程产生的醪糟作为原料，通过蒸馏生产糟烧白酒，并一直有销售糟烧白酒等副产品的传统", "plates": ["大消费"], "limit_up_days": 1, "turnover_ratio": 3.95, "first_limit_up": 1796608500, "break_limit_up_times": 0}, {"code": "603919", "name": "金徽酒", "price": 18.92, "change_pct": 10.0, "reason": "公司为甘肃浓香型白酒龙头", "plates": ["大消费"], "limit_up_days": 2, "turnover_ratio": 6.9, "first_limit_up": 1796620322, "break_limit_up_times": 2}, {"code": "002868", "name": "绿康生化", "price": 18.14, "change_pct": 10.01, "reason": "1、公司的动保产品采用微生物发酵的生产方式，部分产品在合成生物学思维指导下，采用了分子生物学等技术改造手段；\n2、公司地处福建，专注动物保健品领域，核心产品为兽药原料药、制剂、益生菌以及绿色微生物功能添加剂等", "plates": ["其他"], "limit_up_days": 1, "turnover_ratio": 4.69, "first_limit_up": 1796607555, "break_limit_up_times": 1}, {"code": "603232", "name": "格尔软件", "price": 21.31, "change_pct": 10.02, "reason": "1、公司已加入上海鲲鹏生态联盟，投资的上海泓格后量子科技有限公司致力于抗量子密码领域技术研究、标准制定、产品研发，在政务、金融、军队等领域开展试点、和应用推广工作；\n2、公司“格尔AI大模型应用安全护栏系统”成为首个通过中国信通院大模型安全围栏能力评估的系统，并前瞻性地为AI智能体构建“数字身份与信任体系”", "plates": ["后量子密码", "网络安全"], "limit_up_days": 4, "turnover_ratio": 2.3, "first_limit_up": 1796606700, "break_limit_up_times": 0}, {"code": "002161", "name": "远 望 谷", "price": 5.06, "change_pct": 10.0, "reason": "1、公司拟收购光泰通信100%股权，拓展光通信自动化设备领域；\n2、公司自主研发的RFID芯片已广泛应用于铁路、烟草、电力、图书等业务领域，且公司提供自芯片、标签、读写器到软件开发等全套产品和服务", "plates": ["光通信"], "limit_up_days": 1, "turnover_ratio": 2.72, "first_limit_up": 1796607150, "break_limit_up_times": 0}, {"code": "002900", "name": "哈三联", "price": 11.76, "change_pct": 10.01, "reason": "1、公司旗下礼德生物作为创新药研发平台，聚焦抗肿瘤领域和免疫制剂研发 ，公司拥有包括创新药等在内的 40 余项在研项目，持续加大研发投入；\n2、公司美妆系列聚焦日常多护肤场景，打造精细化面膜矩阵；“哈三联”II 类医疗器械敷料系列搭载重组胶原蛋白与透明质酸钠两大核心成分，深耕问题性肌肤赛道", "plates": ["医药"], "limit_up_days": 1, "turnover_ratio": 21.86, "first_limit_up": 1796623365, "break_limit_up_times": 2}, {"code": "002076", "name": "星光股份", "price": 2.34, "change_pct": 9.86, "reason": "1、广东星光神州量子信息技术有限公司涉及信息安全相关业务；\n2、公司或全资子公司此前拟出资3,060万元人民币与广东中建普联共同设立“星光普联（广东）大数据有限公司”，将积极开展数据管理、数字化服务、信息软件开发等业务，并收购中建普联旗下的“造价通”业务相关资产；\n3、公司半导体LED封装为核心优势业务，依托十万级无尘车间研发生产多类型LED半导体光源，为海内外客户提供产品与解决方案", "plates": ["网络安全", "后量子密码"], "limit_up_days": 1, "turnover_ratio": 18.1, "first_limit_up": 1796607480, "break_limit_up_times": 0}, {"code": "000890", "name": "法尔胜", "price": 5.39, "change_pct": 10.0, "reason": "1、参股的普天法尔胜光通信有限公司主要产品为光纤预制棒、光纤、光缆，上述产品可以应用于在运营商基础网络通信及广播电视通信领域；\n2、公司成功推出了性能优良的熊猫型保偏光纤，产品成功应用于神州七号和天宫一号等国家重大特大型号任务中；\n3、公司深度参与特种电缆及电力基础设施建设，在“算电协同”及智能电网升级背景下，其电力传输与配套特种金属材料是储能电站及数据中心电力传输等底层刚需环节", "plates": ["光通信"], "limit_up_days": 1, "turnover_ratio": 2.91, "first_limit_up": 1796608353, "break_limit_up_times": 0}, {"code": "603273", "name": "天元智能", "price": 13.21, "change_pct": 9.99, "reason": "1、公司拟收购科哲阀门41%股权，标的专注电子级高纯不锈钢阀门研产销，产品含气瓶阀、管道阀、波纹管阀等，产品用于半导体、显示面板的电子特气输送系统与特气柜，客户涵盖昊华科技、华特气体、中船特气、广钢气体等；\n2、公司控股公司聚通领先主要业务涉及机器人集成应用、自动组网设备等", "plates": ["资产重组"], "limit_up_days": 1, "turnover_ratio": 0.86, "first_limit_up": 1796607026, "break_limit_up_times": 0}, {"code": "002372", "name": "伟星新材", "price": 8.65, "change_pct": 10.05, "reason": "公司主要从事各类中高档新型塑料管道的制造与销售", "plates": ["房地产"], "limit_up_days": 1, "turnover_ratio": 2.2, "first_limit_up": 1796622042, "break_limit_up_times": 1}, {"code": "301311", "name": "昆船智能", "price": 20.2, "change_pct": 20.02, "reason": "大股东为中国船舶集团，公司主要从事智能物流、智能产线方面及相关产品设计，具有《烟草专卖生产企业许可证》，拥有烟草设备产品，主要包括切丝机、加料机、烘丝机、加香机、打叶机、烤片机等", "plates": ["烟草"], "limit_up_days": 1, "turnover_ratio": 9.25, "first_limit_up": 1796608161, "break_limit_up_times": 0}, {"code": "000786", "name": "北新建材", "price": 16.24, "change_pct": 10.03, "reason": "中国建材集团旗下，主营石膏板的生产和销售；公司与嘉宝莉重组，涂料业务迎重大突破", "plates": ["房地产"], "limit_up_days": 1, "turnover_ratio": 3.24, "first_limit_up": 1796623839, "break_limit_up_times": 2}, {"code": "002990", "name": "盛视科技", "price": 36.66, "change_pct": 9.99, "reason": "1、公司聚焦口岸、政务领域昇腾应用，开发智能查验、政务服务解决方，完成智能查验设备与昇腾边缘算力平台适配，应用于机场、港口、政务大厅；\n2、全资子公司签署《算力产业合作协议》，围绕算电协同、AIDC智能算力中心运营等四大维度开展合作，整体合作业务体量折算合计约60亿元；\n3、公司参股的苏州亿铸智能科技有限公司是一家将新型存储器ReRAM及存算一体创新计算架构相结合，面向数据中心、云计算等场景的大算力AI芯片公司；\n4、人工智能智慧口岸应用领域领先企业之一，已建立了机器人产品线，包括室内/外巡检机器人、协作", "plates": ["华为昇腾"], "limit_up_days": 1, "turnover_ratio": 10.07, "first_limit_up": 1796608875, "break_limit_up_times": 2}, {"code": "002173", "name": "创新医疗", "price": 17.25, "change_pct": 10.01, "reason": "公司此前出资设立的“杭州博灵医疗科技有限公司”，该公司运用脑机接口技术帮助偏瘫患者恢复对残疾肢体自主控制的技术研究工作取得了一定的进展", "plates": ["脑科学/脑机接口"], "limit_up_days": 1, "turnover_ratio": 20.8, "first_limit_up": 1796607930, "break_limit_up_times": 7}, {"code": "001255", "name": "博菲电气", "price": 28.06, "change_pct": 10.0, "reason": "公司绝缘材料已配套航天军工等高端装备、半导体封装等领域，还可以应用于核电发电机组上", "plates": ["其他"], "limit_up_days": 3, "turnover_ratio": 14.03, "first_limit_up": 1796607228, "break_limit_up_times": 3}, {"code": "605338", "name": "巴比食品", "price": 22.79, "change_pct": 9.99, "reason": "公司为国内中式面点速冻食品龙头", "plates": ["大消费"], "limit_up_days": 1, "turnover_ratio": 4.61, "first_limit_up": 1796622296, "break_limit_up_times": 3}, {"code": "300741", "name": "华宝股份", "price": 19.55, "change_pct": 20.01, "reason": "公司为国内香精龙头，旗下拥有“喜登”等品牌，下游客户包括调味品、烟草中烟等", "plates": ["烟草"], "limit_up_days": 1, "turnover_ratio": 2.74, "first_limit_up": 1796607189, "break_limit_up_times": 0}, {"code": "002268", "name": "电科网安", "price": 18.6, "change_pct": 9.99, "reason": "1、公司持续开展量子保密通信技术的研发工作，着力于后量子密码前沿技术研究、标准制定以及产品落地，在抗量子攻击密码算法设计和商用密码算法加速实现等方面进行突破；\n2、公司围绕卫星、终端、天地链路、地面设施等安全需求，打造数据密码机、星端安全组件等产品并实现应用，支撑国家卫星互联网建设", "plates": ["网络安全", "后量子密码"], "limit_up_days": 3, "turnover_ratio": 19.27, "first_limit_up": 1796607297, "break_limit_up_times": 4}, {"code": "300946", "name": "恒而达", "price": 38.87, "change_pct": 20.01, "reason": "公司拟以850万欧元收购德国SMS公司，通过本次收购公司可提升公司工业母机整体技术水平，加快公司滚珠丝杠副及行星滚柱丝杠副等滚动功能部件产品的研发及产业化推进速度", "plates": ["机器人"], "limit_up_days": 1, "turnover_ratio": 9.11, "first_limit_up": 1796611710, "break_limit_up_times": 0}, {"code": "603737", "name": "三棵树", "price": 23.19, "change_pct": 10.01, "reason": "公司为是国内实验检测设备最为齐全的涂料厂家之一，主营业务为建筑涂料（墙面涂料）、木器涂料及保温一体化板、防水材料、地坪材料、基辅材等", "plates": ["房地产"], "limit_up_days": 1, "turnover_ratio": 1.26, "first_limit_up": 1796623839, "break_limit_up_times": 0}, {"code": "001306", "name": "夏厦精密", "price": 57.34, "change_pct": 9.99, "reason": "公司主要产品减速机及其配件，应用领域为机器人，主要用于机器人的关键传动部件", "plates": ["机器人"], "limit_up_days": 1, "turnover_ratio": 2.68, "first_limit_up": 1796612232, "break_limit_up_times": 1}, {"code": "000536", "name": "华映科技", "price": 4.37, "change_pct": 10.08, "reason": "公司地处福州，主要从事LCD显示面板、液晶模组的研产销，为华为AI眼镜核心屏幕供应商，柔性OLED技术适配多形态终端", "plates": ["智能眼镜/MR头显"], "limit_up_days": 4, "turnover_ratio": 11.75, "first_limit_up": 1796606700, "break_limit_up_times": 3}, {"code": "600983", "name": "惠而浦", "price": 9.14, "change_pct": 9.99, "reason": "洗衣和厨房解决方案供应商，产品涵盖洗衣机、冰箱、洗碗机、干衣机以及厨房电器、生活电器等", "plates": ["大消费"], "limit_up_days": 1, "turnover_ratio": 1.82, "first_limit_up": 1796613004, "break_limit_up_times": 6}, {"code": "002855", "name": "捷荣技术", "price": 13.11, "change_pct": 9.98, "reason": "公司精密结构件产品经客户ODM厂家间接供应华为品牌终端，应用于华为手机等产品", "plates": ["华为昇腾"], "limit_up_days": 2, "turnover_ratio": 2.53, "first_limit_up": 1796607000, "break_limit_up_times": 0}, {"code": "600280", "name": "中央商场", "price": 3.18, "change_pct": 10.03, "reason": "公司主营百货零售业以及部分房地产开发业务，控股子公司破产清算指定管理人", "plates": ["大消费"], "limit_up_days": 1, "turnover_ratio": 12.99, "first_limit_up": 1796609735, "break_limit_up_times": 0}];
const RISK_STOCKS = {"688130": "[立案调查] 晶华微：晶华微关于立案调查进展暨风险提示公告", "688613": "[立案调查] 奥精医疗：奥精医疗：关于立案调查进展暨风险提示公告", "920964": "[立案调查] [临时公告]润农节水:关于公司董事、常务副总经理被立案调查和留置的公告", "524990": "[立案调查] 26宏桂02：申万宏源证券有限公司关于广西宏桂资本运营集团有限公司高级管理人员被", "524505": "[立案调查] 25宏桂01：申万宏源证券有限公司关于广西宏桂资本运营集团有限公司高级管理人员被", "524784": "[立案调查] 26宏桂01：申万宏源证券有限公司关于广西宏桂资本运营集团有限公司高级管理人员被", "524583": "[立案调查] 25宏桂02：申万宏源证券有限公司关于广西宏桂资本运营集团有限公司高级管理人员被", "300347": "[立案调查] 泰格医药：关于公司实际控制人被中国证券监督管理委员会立案调查的进展公告", "688121": "[立案调查] *ST卓然：关于公司立案调查进展暨退市风险提示公告", "002731": "[立案调查] *ST萃华：关于立案调查进展暨未在规定期限内披露定期报告暨股票可能被终止上市的第", "603922": "[立案调查] ST金鸿顺：金鸿顺关于立案调查进展暨风险提示公告", "603199": "[立案调查] 九华旅游：九华旅游关于副总经理被立案审查调查并留置的公告", "301139": "[立案调查] 元道通信：关于立案调查进展暨风险提示的公告", "688496": "[立案调查] 清越科技：清越科技关于立案调查进展暨风险提示公告", "603008": "[立案调查] 喜临门：喜临门健康睡眠科技股份公司关于立案调查进展暨风险提示公告", "524341": "[立案调查] 25蓉环KV2：东方金诚国际信用评估有限公司关于成都环境投资集团有限公司副董事长", "524488": "[立案调查] 25蓉环YK1：东方金诚国际信用评估有限公司关于成都环境投资集团有限公司副董事长", "920305": "[立案调查] [临时公告]*ST云创:关于公司股票可能被终止上市暨立案调查进展的第六次风险提示", "000638": "[立案调查] *ST万方：关于立案调查进展暨风险提示公告", "524256": "[立案调查] 25蓉环G1：关于成都环境投资集团有限公司副董事长、董事会秘书接受立案调查与留置", "524697": "[立案调查] 26蓉环V1：关于成都环境投资集团有限公司副董事长、董事会秘书接受立案调查与留置", "920370": "[立案调查] [临时公告]新安洁:关于董事长被立案调查和留置的公告", "603169": "[立案调查] 兰石重装：兰石重装关于公司副总经理被留置并立案调查的公告", "300391": "[立案调查] *ST长药：关于立案调查进展暨风险提示公告", "300344": "[立案调查] ST立方：关于立案调查事项进展暨风险提示的公告", "600581": "[立案调查] 八一钢铁：八一钢铁关于中国证券监督管理委员会对控股股东立案调查的公告", "603388": "[立案调查] *ST元成：元成环境股份有限公司关于立案调查进展暨风险提示公告", "300379": "[立案调查] *ST东通：关于立案调查进展暨风险提示公告", "688692": "[立案调查] 达梦数据：关于公司董事兼高级副总经理被立案调查的公告", "000851": "[立案调查] *ST高鸿：关于立案调查进展暨风险提示公告", "300900": "[立案调查] 广联航空：中证鹏元关于关注广联航空工业股份有限公司控股股东、实际控制人、董事长被", "300276": "[立案调查] 三丰智能：关于公司董事被立案调查的公告", "600200": "[立案调查] *ST苏吴：江苏吴中医药发展股份有限公司关于立案调查进展暨风险提示公告", "920023": "[行政处罚事先告知书] [临时公告]*ST田野:关于公司及相关当事人收到中国证券监督管理委员会广西监管局", "148759": "[行政处罚事先告知书] 24天材K3：中信证券股份有限公司关于天山材料股份有限公司及相关当事人收到《行政", "000877": "[行政处罚事先告知书] 天山股份：中信证券股份有限公司关于天山材料股份有限公司及相关当事人收到《行政处罚", "148712": "[行政处罚事先告知书] 24天山K1：中信证券股份有限公司关于天山材料股份有限公司及相关当事人收到《行政", "600476": "[行政处罚事先告知书] *ST湘邮：湖南湘邮科技股份有限公司关于收到中国证券监督管理委员会湖南监管局《行", "002963": "[行政处罚事先告知书] 豪尔赛：关于收到《行政处罚事先告知书》的公告", "300663": "[行政处罚事先告知书] 科蓝软件：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "000820": "[行政处罚事先告知书] 神雾节能：关于收到《行政处罚事先告知书》的公告", "688225": "[行政处罚事先告知书] 亚信集团：关于公司财务总监因非本公司事项收到行政处罚事先告知书暨辞去职务的公告", "300670": "[行政处罚事先告知书] 大烨智能：关于收到《行政处罚事先告知书》的公告", "300500": "[行政处罚事先告知书] 启迪设计：关于收到中国证券监督管理委员会江苏监管局《行政处罚事先告知书》的公告", "301030": "[行政处罚事先告知书] *ST仕净：关于收到《行政处罚事先告知书》的公告", "688033": "[行政处罚事先告知书] *ST天宜：关于公司收到中国证券监督管理委员会北京监管局《行政处罚事先告知书》的", "000892": "[行政处罚事先告知书] 欢瑞世纪：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "920249": "[行政处罚事先告知书] [临时公告]利尔达:关于公司及相关当事人收到中国证券监督管理委员会浙江监管局行政", "000593": "[行政处罚事先告知书] 德龙汇能：关于公司董事长因非本公司事项收到《行政处罚事先告知书》的公告", "002855": "[行政处罚事先告知书] 捷荣技术：关于收到《行政处罚事先告知书》的补充公告", "300169": "[行政处罚事先告知书] 天晟新材：关于收到《行政处罚事先告知书》的公告", "603599": "[行政处罚事先告知书] 广信股份：关于控股股东收到行政处罚事先告知书的公告", "002535": "[行政处罚事先告知书] 林州重机：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "002717": "[行政处罚事先告知书] *ST岭南：关于收到万安县住房和城乡建设局《行政处罚事先告知书》的公告", "600095": "[行政处罚事先告知书] 湘财股份：湘财股份关于子公司收到中国证券监督管理委员会湖南监管局行政处罚事先告知", "002670": "[行政处罚事先告知书] 国盛证券：关于公司及相关当事人收到《行政处罚事先告知书》及《行政监管措施事先告知", "000909": "[行政处罚事先告知书] *ST数源：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "002424": "[行政处罚事先告知书] ST百灵：关于实际控制人收到《行政处罚事先告知书》的公告", "603828": "[行政处罚事先告知书] *ST利达：柯利达关于收到中国证券监督管理委员会江苏监管局《行政处罚事先告知书》", "603363": "[行政处罚事先告知书] 傲农生物：福建傲农生物科技集团股份有限公司关于公司及相关当事人收到中国证券监督管", "301117": "[行政处罚事先告知书] 佳缘科技：关于收到《行政处罚事先告知书》的公告", "600080": "[行政处罚事先告知书] ST金花：金花企业（集团）股份有限公司关于公司董事长收到中国证券监督管理委员会陕", "600299": "[行政处罚事先告知书] 安迪苏：安迪苏关于公司副总经理因非本公司事项收到行政处罚事先告知书的公告", "002779": "[行政处罚事先告知书] 中坚科技：关于收到中国证券监督管理委员会浙江监管局行政处罚事先告知书的公告", "300152": "[行政处罚事先告知书] *ST动力：关于公司及相关人员收到河北监管局行政处罚事先告知书的公告", "603773": "[行政处罚事先告知书] 沃格光电：江西沃格光电集团股份有限公司关于控股股东、实际控制人及持股5%以上股东", "002536": "[行政处罚事先告知书] 飞龙股份：关于独立董事因非本公司事项收到《行政处罚事先告知书》的公告", "002108": "[行政处罚事先告知书] 沧州明珠：沧州明珠关于独立董事因非本公司事项收到《行政处罚事先告知书》的公告", "600530": "[行政处罚事先告知书] 交大昂立：关于收到《行政处罚事先告知书》的公告", "600439": "[行政处罚事先告知书] 瑞贝卡：关于收到《行政处罚事先告知书》的公告", "603300": "[行政处罚事先告知书] 海南华铁：浙江海控南科华铁数智科技股份有限公司关于收到《行政处罚事先告知书》的公", "300278": "[行政处罚事先告知书] 华昌达：关于公司董事长因非本公司事项收到《行政处罚事先告知书》的公告", "603717": "[行政处罚事先告知书] 天域生物：关于实际控制人收到中国证券监督管理委员会行政处罚事先告知书的公告", "002528": "[行政处罚事先告知书] *ST英飞：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "000911": "[行政处罚事先告知书] *ST广糖：广西农投糖业集团股份有限公司关于公司及相关当事人收到《行政处罚事先告", "600735": "[行政处罚事先告知书] ST新华锦：新华锦关于收到《行政处罚事先告知书》的公告", "300716": "[行政处罚事先告知书] *ST泉为：关于收到《行政处罚事先告知书》的公告", "002759": "[行政处罚事先告知书] 天际股份：关于收到《行政处罚事先告知书》的公告", "002342": "[行政处罚事先告知书] 巨力索具：关于收到中国证券监督管理委员会河北监管局《行政处罚事先告知书》的公告", "600525": "[行政处罚事先告知书] ST长园：关于收到《行政处罚事先告知书》的公告", "300087": "[行政处罚事先告知书] 荃银高科：关于收到《行政处罚事先告知书》的公告", "688793": "[行政处罚事先告知书] 倍轻松：关于实际控制人收到《行政处罚事先告知书》的公告", "002217": "[行政处罚事先告知书] 合力泰：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "300096": "[行政处罚事先告知书] ST易联众：关于收到《行政处罚事先告知书》的公告", "688189": "[行政处罚事先告知书] 南新制药：关于收到《行政处罚事先告知书》的公告", "300831": "[行政处罚事先告知书] 派瑞股份：关于收到《行政处罚事先告知书》的公告", "000716": "[行政处罚事先告知书] 黑芝麻：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "603733": "[行政处罚事先告知书] 仙鹤股份：仙鹤股份有限公司关于实际控制人之一收到行政处罚事先告知书的公告", "605199": "[行政处罚事先告知书] ST葫芦娃：葫芦娃关于收到中国证券监督管理委员会海南监管局《行政处罚事先告知书》", "600850": "[行政处罚事先告知书] 电科数字：中电科数字技术股份有限公司关于收到中国证券监督管理委员会上海监管局《行", "300163": "[行政处罚事先告知书] 先锋新材：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "002193": "[行政处罚事先告知书] 如意集团：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "601718": "[行政处罚事先告知书] 际华集团：际华集团关于收到中国证券监督管理委员会行政处罚事先告知书的公告", "000567": "[行政处罚事先告知书] 海德股份：关于公司及相关人员收到《行政处罚事先告知书》的公告", "600157": "[行政处罚事先告知书] 永泰能源：永泰能源集团股份有限公司关于公司实际控制人因非本公司事项收到中国证券监", "300201": "[行政处罚事先告知书] 海伦哲：关于第一大股东之控股股东及其实际控制人因非本公司事项收到《行政处罚事先告", "601212": "[行政处罚事先告知书] 白银有色：白银有色集团股份有限公司关于公司董事长因非本公司事项收到《行政处罚事先", "688270": "[行政处罚事先告知书] 臻镭科技：浙江臻镭科技股份有限公司关于收到《行政处罚事先告知书》的公告", "603377": "[行政处罚事先告知书] ST东时：关于实际控制人收到北京证监局《行政处罚事先告知书》的公告", "300205": "[行政处罚事先告知书] *ST天喻：关于收到中国证券监督管理委员会湖北监管局《行政处罚事先告知书》的公告", "600082": "[行政处罚事先告知书] 海泰发展：天津海泰科技发展股份有限公司关于收到中国证券监督管理委员会天津监管局《", "600599": "[行政处罚事先告知书] *ST熊猫：*ST熊猫关于收到中国证监会湖南监管局《行政处罚事先告知书》的公告", "600759": "[行政处罚事先告知书] 洲际油气：洲际油气股份有限公司关于公司股东收到行政处罚事先告知书的公告", "002598": "[行政处罚事先告知书] 山东章鼓：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "300081": "[行政处罚事先告知书] 恒信东方：关于收到中国证券监督管理委员会北京监管局《行政处罚事先告知书》的公告", "002159": "[行政处罚事先告知书] 三特索道：关于公司及相关责任人收到《行政处罚事先告知书》的公告", "002538": "[行政处罚事先告知书] 司尔特：关于公司及相关当事人收到中国证监会安徽监管局《行政处罚及市场禁入事先告知", "600481": "[行政处罚事先告知书] 双良节能：双良节能系统股份有限公司关于公司及控股股东收到行政处罚事先告知书的公告", "688209": "[行政处罚事先告知书] 英集芯：英集芯关于收到《行政处罚事先告知书》的公告", "300209": "[行政处罚事先告知书] 行云科技：关于股东收到《行政处罚事先告知书》的公告", "603789": "[行政处罚事先告知书] *ST星农：*ST星农关于收到《行政处罚事先告知书》的公告", "300796": "[行政处罚事先告知书] 贝斯美：关于实际控制人收到《行政处罚事先告知书》的公告", "601162": "[行政处罚事先告知书] 天风证券：天风证券股份有限公司关于收到中国证券监督管理委员会福建监管局《行政处罚", "300111": "[行政处罚事先告知书] 向日葵：关于收到《行政处罚事先告知书》的公告", "688575": "[行政处罚事先告知书] 亚辉龙：关于收到行政处罚事先告知书的公告", "603398": "[行政处罚事先告知书] *ST沐邦：江西沐邦高科股份有限公司关于公司及相关当事人收到《行政处罚事先告知书", "600753": "[行政处罚事先告知书] *ST海钦：海钦股份关于收到《行政处罚事先告知书》的公告", "002512": "[行政处罚事先告知书] 达华智能：关于收到中国证券监督管理委员会福建监管局《行政处罚事先告知书》的公告", "688005": "[行政处罚事先告知书] 容百科技：关于收到《行政处罚事先告知书》的公告", "603421": "[行政处罚事先告知书] 鼎信通讯：鼎信通讯关于公司董事兼副总经理收到行政处罚事先告知书的公告"};