const UPDATE_TIME = "2026-12-07 05:52";
const THS_HOT = [
  {
    "name": "华为昇腾",
    "rise": -2.65,
    "rate": 0,
    "tag": "3家涨停",
    "hotTag": "10天8次上榜",
    "rankChg": 0,
    "etfName": "软件ETF",
    "code": "886058"
  },
  {
    "name": "脑机接口",
    "rise": -0.72,
    "rate": 0,
    "tag": "4家涨停",
    "hotTag": "",
    "rankChg": 0,
    "etfName": "",
    "code": "886047"
  },
  {
    "name": "量子科技",
    "rise": -2.66,
    "rate": 0,
    "tag": "6家涨停",
    "hotTag": "7天6次上榜",
    "rankChg": 0,
    "etfName": "云计算ETF",
    "code": "885730"
  },
  {
    "name": "人形机器人",
    "rise": -2.88,
    "rate": 0,
    "tag": "5家涨停",
    "hotTag": "连续37天上榜",
    "rankChg": 0,
    "etfName": "机器人ETF",
    "code": "886069"
  },
  {
    "name": "白酒概念",
    "rise": 1.63,
    "rate": 0,
    "tag": "2家涨停",
    "hotTag": "5天4次上榜",
    "rankChg": 0,
    "etfName": "消费ETF",
    "code": "885525"
  },
  {
    "name": "共封装光学(CPO)",
    "rise": -4.55,
    "rate": 0,
    "tag": "2家涨停",
    "hotTag": "连续345天上榜",
    "rankChg": 0,
    "etfName": "创业板人工智能ETF",
    "code": "886033"
  },
  {
    "name": "网络安全",
    "rise": -1.74,
    "rate": 0,
    "tag": "7家涨停",
    "hotTag": "7天6次上榜",
    "rankChg": 0,
    "etfName": "云计算ETF",
    "code": "885459"
  },
  {
    "name": "算力租赁",
    "rise": -2.54,
    "rate": 0,
    "tag": "3家涨停",
    "hotTag": "连续23天上榜",
    "rankChg": 0,
    "etfName": "创业板算力ETF",
    "code": "886050"
  },
  {
    "name": "创新药",
    "rise": -0.49,
    "rate": 0,
    "tag": "",
    "hotTag": "连续175天上榜",
    "rankChg": 0,
    "etfName": "科创创新药ETF",
    "code": "886015"
  },
  {
    "name": "烟草",
    "rise": 0.9,
    "rate": 0,
    "tag": "4家涨停",
    "hotTag": "首次上榜",
    "rankChg": 0,
    "etfName": "",
    "code": "885851"
  },
  {
    "name": "华为概念",
    "rise": -2.53,
    "rate": 0,
    "tag": "11家涨停",
    "hotTag": "10天8次上榜",
    "rankChg": 0,
    "etfName": "通信ETF",
    "code": "885806"
  },
  {
    "name": "光刻机",
    "rise": -6.56,
    "rate": 0,
    "tag": "",
    "hotTag": "10天9次上榜",
    "rankChg": 1,
    "etfName": "科创半导体设备ETF",
    "code": "886054"
  },
  {
    "name": "猪肉",
    "rise": 0.04,
    "rate": 0,
    "tag": "",
    "hotTag": "10天9次上榜",
    "rankChg": -1,
    "etfName": "畜牧养殖ETF",
    "code": "885573"
  },
  {
    "name": "东数西算(算力)",
    "rise": -2.48,
    "rate": 0,
    "tag": "5家涨停",
    "hotTag": "连续15天上榜",
    "rankChg": 0,
    "etfName": "创业板算力ETF",
    "code": "885957"
  },
  {
    "name": "存储芯片",
    "rise": -3.65,
    "rate": 0,
    "tag": "1家涨停",
    "hotTag": "连续298天上榜",
    "rankChg": 0,
    "etfName": "芯片ETF",
    "code": "886042"
  },
  {
    "name": "机器人概念",
    "rise": -2.49,
    "rate": 0,
    "tag": "11家涨停",
    "hotTag": "连续36天上榜",
    "rankChg": 0,
    "etfName": "机器人ETF",
    "code": "885517"
  },
  {
    "name": "商业航天",
    "rise": -3.46,
    "rate": 0,
    "tag": "1家涨停",
    "hotTag": "连续274天上榜",
    "rankChg": 0,
    "etfName": "卫星ETF",
    "code": "886078"
  },
  {
    "name": "PCB概念",
    "rise": -4.22,
    "rate": 0,
    "tag": "1家涨停",
    "hotTag": "连续168天上榜",
    "rankChg": 0,
    "etfName": "消费电子ETF",
    "code": "885959"
  },
  {
    "name": "数字货币",
    "rise": -0.81,
    "rate": 0,
    "tag": "3家涨停",
    "hotTag": "5天3次上榜",
    "rankChg": 0,
    "etfName": "金融科技ETF",
    "code": "885866"
  },
  {
    "name": "黄金概念",
    "rise": 0.05,
    "rate": 0,
    "tag": "",
    "hotTag": "10天8次上榜",
    "rankChg": 0,
    "etfName": "黄金股ETF",
    "code": "885530"
  }
];
const THS_EVENTS = [
  {
    "title": "机构：2027年部分白酒企业业绩有望恢复增长",
    "desc": "",
    "heat": 333714,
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
    "heat": 98355,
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
    "heat": 76011,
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
    "title": "我国发布重复使用火箭标准体系",
    "desc": "",
    "heat": 44386,
    "direction": "商业航天",
    "themes": [
      "商业航天"
    ],
    "stocks": [
      {
        "name": "电科网安",
        "code": "002268",
        "chg": 9.994086
      }
    ]
  },
  {
    "title": "特斯拉FSD将向中国车主陆续推送",
    "desc": "",
    "heat": 36093,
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
    "title": "刚刚，全线拉升！两大消息引爆！比特币、黄金、白银上涨",
    "desc": "",
    "heat": 17966,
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
        "chg": 7.119741
      }
    ]
  },
  {
    "title": "旅游“十五五”规划明确量化目标",
    "desc": "",
    "heat": 12710,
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
  },
  {
    "title": "“算力金属”爆发，铟价格大涨350%",
    "desc": "",
    "heat": 4116,
    "direction": "磷化铟",
    "themes": [
      "磷化铟",
      "金属铟"
    ],
    "stocks": [
      {
        "name": "株冶集团",
        "code": "600961",
        "chg": 6.979778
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
    "hot_rank_chg": 0,
    "stock_cnt": 5796,
    "price": "8.85",
    "change": "2.91",
    "market_id": "17",
    "circulate_market_value": "40842384000.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "超高清视频",
        "change_pct": -2.64
      },
      {
        "name": "国产软件",
        "change_pct": -2.38
      },
      {
        "name": "锂电池",
        "change_pct": -2.36
      },
      {
        "name": "强势人气股",
        "change_pct": -2.54
      },
      {
        "name": "人工智能",
        "change_pct": -2.09
      },
      {
        "name": "云计算数据中心",
        "change_pct": -2.91
      },
      {
        "name": "养老产业",
        "change_pct": -0.31
      },
      {
        "name": "大飞机",
        "change_pct": -3.48
      },
      {
        "name": "军民融合",
        "change_pct": -3.28
      },
      {
        "name": "物联网",
        "change_pct": -2.3
      },
      {
        "name": "大数据",
        "change_pct": -2.29
      },
      {
        "name": "智慧城市",
        "change_pct": -2.41
      },
      {
        "name": "军工",
        "change_pct": -3.27
      },
      {
        "name": "新能源汽车",
        "change_pct": -2.25
      },
      {
        "name": "机器人",
        "change_pct": -2.66
      },
      {
        "name": "黑色家电",
        "change_pct": -0.39
      },
      {
        "name": "家电",
        "change_pct": -0.7
      },
      {
        "name": "储能",
        "change_pct": -1.97
      },
      {
        "name": "智能制造",
        "change_pct": -2.63
      },
      {
        "name": "工业互联网",
        "change_pct": -2.18
      },
      {
        "name": "数字经济",
        "change_pct": -1.85
      },
      {
        "name": "百度概念股",
        "change_pct": -1.26
      },
      {
        "name": "NFT",
        "change_pct": -1.81
      },
      {
        "name": "跨境支付",
        "change_pct": -1.14
      },
      {
        "name": "华为海思",
        "change_pct": -2.16
      },
      {
        "name": "云游戏",
        "change_pct": -1.67
      },
      {
        "name": "网红/MCN",
        "change_pct": -0.84
      },
      {
        "name": "华为产业链",
        "change_pct": -2.61
      },
      {
        "name": "毫米波雷达",
        "change_pct": -3.72
      },
      {
        "name": "服务器",
        "change_pct": -2.32
      },
      {
        "name": "AI大模型/智能体",
        "change_pct": -1.74
      },
      {
        "name": "星闪概念",
        "change_pct": -2.35
      },
      {
        "name": "低空经济",
        "change_pct": -3.18
      }
    ]
  },
  {
    "code": "002086",
    "name": "东方海洋",
    "hot_rank": 4,
    "hot_rank_chg": 4,
    "stock_cnt": 5796,
    "price": "4.98",
    "change": "1.43",
    "market_id": "33",
    "circulate_market_value": "7873236900.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "精准医疗",
        "change_pct": -0.9
      },
      {
        "name": "体外诊断",
        "change_pct": -0.71
      },
      {
        "name": "医疗器械",
        "change_pct": -1.13
      },
      {
        "name": "强势人气股",
        "change_pct": -2.54
      },
      {
        "name": "基因测序",
        "change_pct": -1.04
      },
      {
        "name": "预制菜",
        "change_pct": 0.28
      },
      {
        "name": "水产养殖",
        "change_pct": -1.75
      },
      {
        "name": "新冠病毒防治",
        "change_pct": -0.87
      },
      {
        "name": "海洋经济",
        "change_pct": -2.28
      }
    ]
  },
  {
    "code": "000536",
    "name": "华映科技",
    "hot_rank": 7,
    "hot_rank_chg": 0,
    "stock_cnt": 5796,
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
        "change_pct": -3.51
      },
      {
        "name": "强势人气股",
        "change_pct": -2.54
      },
      {
        "name": "福建自贸/海西概念",
        "change_pct": -0.26
      },
      {
        "name": "OLED",
        "change_pct": -3.26
      },
      {
        "name": "3D玻璃",
        "change_pct": -2.18
      },
      {
        "name": "液晶面板/LCD",
        "change_pct": -3.69
      },
      {
        "name": "国企改革",
        "change_pct": -0.98
      },
      {
        "name": "华为产业链",
        "change_pct": -2.61
      },
      {
        "name": "自贸区",
        "change_pct": -0.3
      }
    ]
  },
  {
    "code": "000555",
    "name": "神州信息",
    "hot_rank": 9,
    "hot_rank_chg": 2,
    "stock_cnt": 5796,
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
        "change_pct": -2.38
      },
      {
        "name": "量子通信",
        "change_pct": -1.47
      },
      {
        "name": "金融科技",
        "change_pct": -1.72
      },
      {
        "name": "人工智能",
        "change_pct": -2.09
      },
      {
        "name": "网络安全",
        "change_pct": -1.75
      },
      {
        "name": "云计算数据中心",
        "change_pct": -2.91
      },
      {
        "name": "物联网",
        "change_pct": -2.3
      },
      {
        "name": "大数据",
        "change_pct": -2.29
      },
      {
        "name": "智慧城市",
        "change_pct": -2.41
      },
      {
        "name": "乡村振兴",
        "change_pct": -0.63
      },
      {
        "name": "独角兽",
        "change_pct": 0.85
      },
      {
        "name": "数字经济",
        "change_pct": -1.85
      },
      {
        "name": "阿里巴巴概念股",
        "change_pct": -1.89
      },
      {
        "name": "腾讯概念股",
        "change_pct": -1.68
      },
      {
        "name": "信创",
        "change_pct": -2.14
      },
      {
        "name": "华为昇腾",
        "change_pct": -2.93
      },
      {
        "name": "跨境支付",
        "change_pct": -1.14
      },
      {
        "name": "数据要素",
        "change_pct": -2.34
      },
      {
        "name": "数字乡村",
        "change_pct": -1.63
      },
      {
        "name": "数字人民币",
        "change_pct": -1.07
      },
      {
        "name": "智慧政务",
        "change_pct": -1.58
      },
      {
        "name": "华为鸿蒙",
        "change_pct": -1.21
      },
      {
        "name": "华为云·鲲鹏",
        "change_pct": -1.79
      },
      {
        "name": "AI营销",
        "change_pct": -3.15
      },
      {
        "name": "华为产业链",
        "change_pct": -2.61
      },
      {
        "name": "AI大模型/智能体",
        "change_pct": -1.74
      },
      {
        "name": "财税改革",
        "change_pct": -1.0
      },
      {
        "name": "区块链",
        "change_pct": -1.52
      }
    ]
  },
  {
    "code": "002065",
    "name": "东华软件",
    "hot_rank": 11,
    "hot_rank_chg": 17,
    "stock_cnt": 5796,
    "price": "7.77",
    "change": "5.71",
    "market_id": "33",
    "circulate_market_value": "22888395000.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "车联网/车路云",
        "change_pct": -1.98
      },
      {
        "name": "数字孪生",
        "change_pct": -2.05
      },
      {
        "name": "国产软件",
        "change_pct": -2.38
      },
      {
        "name": "健康中国",
        "change_pct": 0.93
      },
      {
        "name": "无人驾驶",
        "change_pct": -2.9
      },
      {
        "name": "金融科技",
        "change_pct": -1.72
      },
      {
        "name": "人工智能",
        "change_pct": -2.09
      },
      {
        "name": "互联网医疗",
        "change_pct": -0.39
      },
      {
        "name": "VR&AR",
        "change_pct": -3.32
      },
      {
        "name": "网络安全",
        "change_pct": -1.75
      },
      {
        "name": "云计算数据中心",
        "change_pct": -2.91
      },
      {
        "name": "养老产业",
        "change_pct": -0.31
      },
      {
        "name": "水利",
        "change_pct": -1.65
      },
      {
        "name": "物联网",
        "change_pct": -2.3
      },
      {
        "name": "大数据",
        "change_pct": -2.29
      },
      {
        "name": "教育",
        "change_pct": 0.34
      },
      {
        "name": "智慧城市",
        "change_pct": -2.41
      },
      {
        "name": "雄安新区",
        "change_pct": -1.59
      },
      {
        "name": "智能制造",
        "change_pct": -2.63
      },
      {
        "name": "乡村振兴",
        "change_pct": -0.63
      },
      {
        "name": "工业互联网",
        "change_pct": -2.18
      },
      {
        "name": "数字经济",
        "change_pct": -1.85
      },
      {
        "name": "腾讯概念股",
        "change_pct": -1.68
      },
      {
        "name": "虚拟电厂",
        "change_pct": -1.71
      },
      {
        "name": "信创",
        "change_pct": -2.14
      },
      {
        "name": "华为昇腾",
        "change_pct": -2.93
      },
      {
        "name": "元宇宙",
        "change_pct": -2.18
      },
      {
        "name": "东数西算/算力",
        "change_pct": -2.29
      },
      {
        "name": "跨境支付",
        "change_pct": -1.14
      },
      {
        "name": "DRGs概念",
        "change_pct": -1.95
      },
      {
        "name": "数据要素",
        "change_pct": -2.34
      },
      {
        "name": "数字乡村",
        "change_pct": -1.63
      },
      {
        "name": "教育信息化",
        "change_pct": -0.92
      },
      {
        "name": "在线教育",
        "change_pct": -0.48
      },
      {
        "name": "智慧政务",
        "change_pct": -1.58
      },
      {
        "name": "医疗信息化",
        "change_pct": -1.81
      },
      {
        "name": "华为鸿蒙",
        "change_pct": -1.21
      },
      {
        "name": "华为云·鲲鹏",
        "change_pct": -1.79
      },
      {
        "name": "卫星互联网",
        "change_pct": -3.62
      },
      {
        "name": "华为产业链",
        "change_pct": -2.61
      },
      {
        "name": "超节点",
        "change_pct": -1.76
      },
      {
        "name": "算力租赁",
        "change_pct": -2.58
      },
      {
        "name": "服务器",
        "change_pct": -2.32
      },
      {
        "name": "AI大模型/智能体",
        "change_pct": -1.74
      },
      {
        "name": "智谱AI",
        "change_pct": -2.79
      },
      {
        "name": "DeepSeek概念股",
        "change_pct": -2.41
      },
      {
        "name": "AI医疗",
        "change_pct": -0.61
      },
      {
        "name": "区块链",
        "change_pct": -1.52
      }
    ]
  },
  {
    "code": "000530",
    "name": "冰山冷热",
    "hot_rank": 15,
    "hot_rank_chg": 19,
    "stock_cnt": 5796,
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
        "change_pct": -1.47
      },
      {
        "name": "边缘计算",
        "change_pct": -2.91
      },
      {
        "name": "股权转让",
        "change_pct": -1.84
      },
      {
        "name": "核电",
        "change_pct": -2.04
      },
      {
        "name": "海工装备",
        "change_pct": -1.39
      },
      {
        "name": "强势人气股",
        "change_pct": -2.54
      },
      {
        "name": "云计算数据中心",
        "change_pct": -2.91
      },
      {
        "name": "冷链",
        "change_pct": -1.38
      },
      {
        "name": "地热",
        "change_pct": -1.64
      },
      {
        "name": "储能",
        "change_pct": -1.97
      },
      {
        "name": "碳中和",
        "change_pct": -0.86
      },
      {
        "name": "独角兽",
        "change_pct": 0.85
      },
      {
        "name": "冰雪产业",
        "change_pct": -0.12
      },
      {
        "name": "汽车热管理",
        "change_pct": -2.25
      },
      {
        "name": "热泵",
        "change_pct": -1.82
      },
      {
        "name": "液冷服务器",
        "change_pct": -2.93
      },
      {
        "name": "蜜雪冰城概念股",
        "change_pct": -1.61
      },
      {
        "name": "海洋经济",
        "change_pct": -2.28
      }
    ]
  },
  {
    "code": "002226",
    "name": "江南化工",
    "hot_rank": 16,
    "hot_rank_chg": -2,
    "stock_cnt": 5796,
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
        "change_pct": -1.25
      },
      {
        "name": "一带一路",
        "change_pct": -1.05
      },
      {
        "name": "人工智能",
        "change_pct": -2.09
      },
      {
        "name": "军工集团",
        "change_pct": -3.35
      },
      {
        "name": "民爆",
        "change_pct": -6.16
      },
      {
        "name": "风电",
        "change_pct": -1.65
      },
      {
        "name": "汽车零部件",
        "change_pct": -2.48
      },
      {
        "name": "军工",
        "change_pct": -3.27
      },
      {
        "name": "独角兽",
        "change_pct": 0.85
      },
      {
        "name": "国企改革",
        "change_pct": -0.98
      },
      {
        "name": "中国特化集团概念",
        "change_pct": -7.46
      },
      {
        "name": "雅江电站概念股",
        "change_pct": -1.45
      }
    ]
  },
  {
    "code": "002298",
    "name": "中电鑫龙",
    "hot_rank": 19,
    "hot_rank_chg": 1,
    "stock_cnt": 5796,
    "price": "9.00",
    "change": "3.57",
    "market_id": "33",
    "circulate_market_value": "5987925100.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "泛在电力物联网",
        "change_pct": -2.19
      },
      {
        "name": "国产软件",
        "change_pct": -2.38
      },
      {
        "name": "锂电池",
        "change_pct": -2.36
      },
      {
        "name": "强势人气股",
        "change_pct": -2.54
      },
      {
        "name": "人工智能",
        "change_pct": -2.09
      },
      {
        "name": "充电桩",
        "change_pct": -2.2
      },
      {
        "name": "云计算数据中心",
        "change_pct": -2.91
      },
      {
        "name": "军民融合",
        "change_pct": -3.28
      },
      {
        "name": "磁悬浮",
        "change_pct": -1.92
      },
      {
        "name": "人脸识别",
        "change_pct": -2.26
      },
      {
        "name": "水利",
        "change_pct": -1.65
      },
      {
        "name": "物联网",
        "change_pct": -2.3
      },
      {
        "name": "大数据",
        "change_pct": -2.29
      },
      {
        "name": "智慧城市",
        "change_pct": -2.41
      },
      {
        "name": "军工",
        "change_pct": -3.27
      },
      {
        "name": "PPP",
        "change_pct": -0.9
      },
      {
        "name": "新能源汽车",
        "change_pct": -2.25
      },
      {
        "name": "储能",
        "change_pct": -1.97
      },
      {
        "name": "智慧安防",
        "change_pct": -2.58
      },
      {
        "name": "无人机",
        "change_pct": -3.57
      },
      {
        "name": "虚拟电厂",
        "change_pct": -1.71
      },
      {
        "name": "信创",
        "change_pct": -2.14
      },
      {
        "name": "元宇宙",
        "change_pct": -2.18
      },
      {
        "name": "东数西算/算力",
        "change_pct": -2.29
      },
      {
        "name": "新型城镇化",
        "change_pct": -1.65
      },
      {
        "name": "AIGC概念",
        "change_pct": -2.12
      },
      {
        "name": "数字乡村",
        "change_pct": -1.63
      },
      {
        "name": "华为海思",
        "change_pct": -2.16
      },
      {
        "name": "闪存",
        "change_pct": -4.3
      },
      {
        "name": "UWB超宽带",
        "change_pct": -3.32
      },
      {
        "name": "智慧政务",
        "change_pct": -1.58
      },
      {
        "name": "特高压",
        "change_pct": -1.79
      },
      {
        "name": "华为云·鲲鹏",
        "change_pct": -1.79
      },
      {
        "name": "华为产业链",
        "change_pct": -2.61
      },
      {
        "name": "时空大数据",
        "change_pct": -3.62
      },
      {
        "name": "服务器",
        "change_pct": -2.32
      },
      {
        "name": "智能电网",
        "change_pct": -2.23
      },
      {
        "name": "磁电存储",
        "change_pct": -1.1
      },
      {
        "name": "军工信息化",
        "change_pct": -3.83
      },
      {
        "name": "光纤概念",
        "change_pct": -4.29
      },
      {
        "name": "雅江电站概念股",
        "change_pct": -1.45
      }
    ]
  },
  {
    "code": "002197",
    "name": "证通电子",
    "hot_rank": 20,
    "hot_rank_chg": -4,
    "stock_cnt": 5796,
    "price": "10.53",
    "change": "4.05",
    "market_id": "33",
    "circulate_market_value": "5623020100.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "国产软件",
        "change_pct": -2.38
      },
      {
        "name": "深圳本地股",
        "change_pct": -1.3
      },
      {
        "name": "ST摘帽",
        "change_pct": -1.65
      },
      {
        "name": "金融科技",
        "change_pct": -1.72
      },
      {
        "name": "强势人气股",
        "change_pct": -2.54
      },
      {
        "name": "网络安全",
        "change_pct": -1.75
      },
      {
        "name": "充电桩",
        "change_pct": -2.2
      },
      {
        "name": "云计算数据中心",
        "change_pct": -2.91
      },
      {
        "name": "移动支付",
        "change_pct": -1.07
      },
      {
        "name": "教育",
        "change_pct": 0.34
      },
      {
        "name": "智慧城市",
        "change_pct": -2.41
      },
      {
        "name": "粤港澳大湾区",
        "change_pct": -0.28
      },
      {
        "name": "LED",
        "change_pct": -2.9
      },
      {
        "name": "新能源汽车",
        "change_pct": -2.25
      },
      {
        "name": "机器人",
        "change_pct": -2.66
      },
      {
        "name": "数字经济",
        "change_pct": -1.85
      },
      {
        "name": "国产芯片",
        "change_pct": -3.13
      },
      {
        "name": "阿里巴巴概念股",
        "change_pct": -1.89
      },
      {
        "name": "腾讯概念股",
        "change_pct": -1.68
      },
      {
        "name": "信创",
        "change_pct": -2.14
      },
      {
        "name": "NFT",
        "change_pct": -1.81
      },
      {
        "name": "东数西算/算力",
        "change_pct": -2.29
      },
      {
        "name": "数字乡村",
        "change_pct": -1.63
      },
      {
        "name": "教育信息化",
        "change_pct": -0.92
      },
      {
        "name": "数字人民币",
        "change_pct": -1.07
      },
      {
        "name": "智慧政务",
        "change_pct": -1.58
      },
      {
        "name": "医疗信息化",
        "change_pct": -1.81
      },
      {
        "name": "华为鸿蒙",
        "change_pct": -1.21
      },
      {
        "name": "华为云·鲲鹏",
        "change_pct": -1.79
      },
      {
        "name": "智慧灯杆",
        "change_pct": -2.31
      },
      {
        "name": "华为产业链",
        "change_pct": -2.61
      },
      {
        "name": "算力租赁",
        "change_pct": -2.58
      }
    ]
  },
  {
    "code": "000521",
    "name": "长虹美菱",
    "hot_rank": 21,
    "hot_rank_chg": -4,
    "stock_cnt": 5796,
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
        "change_pct": -0.49
      },
      {
        "name": "医疗器械",
        "change_pct": -1.13
      },
      {
        "name": "一带一路",
        "change_pct": -1.05
      },
      {
        "name": "人工智能",
        "change_pct": -2.09
      },
      {
        "name": "冷链",
        "change_pct": -1.38
      },
      {
        "name": "小家电",
        "change_pct": 0.11
      },
      {
        "name": "白色家电",
        "change_pct": -0.89
      },
      {
        "name": "家电",
        "change_pct": -0.7
      },
      {
        "name": "破净股",
        "change_pct": -0.32
      },
      {
        "name": "智能制造",
        "change_pct": -2.63
      },
      {
        "name": "工业互联网",
        "change_pct": -2.18
      },
      {
        "name": "独角兽",
        "change_pct": 0.85
      },
      {
        "name": "热泵",
        "change_pct": -1.82
      },
      {
        "name": "垃圾分类",
        "change_pct": -1.0
      },
      {
        "name": "新冠病毒防治",
        "change_pct": -0.87
      },
      {
        "name": "C2M",
        "change_pct": -0.39
      },
      {
        "name": "生物安全",
        "change_pct": -0.53
      },
      {
        "name": "出海龙头",
        "change_pct": 0.96
      }
    ]
  },
  {
    "code": "600722",
    "name": "金牛化工",
    "hot_rank": 22,
    "hot_rank_chg": 32,
    "stock_cnt": 5796,
    "price": "12.99",
    "change": "-9.16",
    "market_id": "17",
    "circulate_market_value": "8837352600.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "甲醇",
        "change_pct": -1.56
      },
      {
        "name": "强势人气股",
        "change_pct": -2.54
      },
      {
        "name": "风电",
        "change_pct": -1.65
      },
      {
        "name": "雄安新区",
        "change_pct": -1.59
      },
      {
        "name": "煤化工",
        "change_pct": -1.04
      }
    ]
  },
  {
    "code": "002131",
    "name": "利欧股份",
    "hot_rank": 23,
    "hot_rank_chg": -5,
    "stock_cnt": 5796,
    "price": "4.24",
    "change": "-7.62",
    "market_id": "33",
    "circulate_market_value": "24824339000.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "人工智能",
        "change_pct": -2.09
      },
      {
        "name": "云计算数据中心",
        "change_pct": -2.91
      },
      {
        "name": "水利",
        "change_pct": -1.65
      },
      {
        "name": "直播/短视频",
        "change_pct": -2.55
      },
      {
        "name": "大数据",
        "change_pct": -2.29
      },
      {
        "name": "园林",
        "change_pct": -2.57
      },
      {
        "name": "独角兽",
        "change_pct": 0.85
      },
      {
        "name": "小米概念股",
        "change_pct": -3.07
      },
      {
        "name": "数字经济",
        "change_pct": -1.85
      },
      {
        "name": "腾讯概念股",
        "change_pct": -1.68
      },
      {
        "name": "传媒",
        "change_pct": -1.45
      },
      {
        "name": "理想汽车概念股",
        "change_pct": -2.46
      },
      {
        "name": "第三代半导体",
        "change_pct": -3.29
      },
      {
        "name": "快手概念股",
        "change_pct": -2.31
      },
      {
        "name": "IGBT",
        "change_pct": -2.75
      },
      {
        "name": "虚拟数字人",
        "change_pct": -2.42
      },
      {
        "name": "AIGC概念",
        "change_pct": -2.12
      },
      {
        "name": "字节跳动概念股",
        "change_pct": -2.22
      },
      {
        "name": "氮化镓",
        "change_pct": -3.23
      },
      {
        "name": "AI营销",
        "change_pct": -3.15
      },
      {
        "name": "华为产业链",
        "change_pct": -2.61
      },
      {
        "name": "回购",
        "change_pct": -2.53
      },
      {
        "name": "AI大模型/智能体",
        "change_pct": -1.74
      },
      {
        "name": "多模态",
        "change_pct": -2.31
      },
      {
        "name": "AI视频",
        "change_pct": -2.56
      },
      {
        "name": "液冷服务器",
        "change_pct": -2.93
      },
      {
        "name": "小红书概念股",
        "change_pct": -2.63
      },
      {
        "name": "区块链",
        "change_pct": -1.52
      }
    ]
  },
  {
    "code": "002685",
    "name": "华东重机",
    "hot_rank": 25,
    "hot_rank_chg": 1,
    "stock_cnt": 5796,
    "price": "7.93",
    "change": "3.26",
    "market_id": "33",
    "circulate_market_value": "7980107400.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "一带一路",
        "change_pct": -1.05
      },
      {
        "name": "强势人气股",
        "change_pct": -2.54
      },
      {
        "name": "工业自动化",
        "change_pct": -3.02
      },
      {
        "name": "机械",
        "change_pct": -0.76
      },
      {
        "name": "智能制造",
        "change_pct": -2.63
      },
      {
        "name": "国产芯片",
        "change_pct": -3.13
      },
      {
        "name": "信创",
        "change_pct": -2.14
      },
      {
        "name": "传感器",
        "change_pct": -2.97
      },
      {
        "name": "AI算力芯片",
        "change_pct": -3.24
      }
    ]
  },
  {
    "code": "600198",
    "name": "大唐电信",
    "hot_rank": 26,
    "hot_rank_chg": -13,
    "stock_cnt": 5796,
    "price": "8.23",
    "change": "2.75",
    "market_id": "17",
    "circulate_market_value": "10715046900.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "车联网/车路云",
        "change_pct": -1.98
      },
      {
        "name": "半导体",
        "change_pct": -3.83
      },
      {
        "name": "央企改革",
        "change_pct": -1.25
      },
      {
        "name": "5G",
        "change_pct": -3.87
      },
      {
        "name": "强势人气股",
        "change_pct": -2.54
      },
      {
        "name": "网络安全",
        "change_pct": -1.75
      },
      {
        "name": "移动支付",
        "change_pct": -1.07
      },
      {
        "name": "人脸识别",
        "change_pct": -2.26
      },
      {
        "name": "物联网",
        "change_pct": -2.3
      },
      {
        "name": "指纹识别",
        "change_pct": -3.48
      },
      {
        "name": "智慧城市",
        "change_pct": -2.41
      },
      {
        "name": "国产芯片",
        "change_pct": -3.13
      },
      {
        "name": "汽车芯片",
        "change_pct": -3.13
      },
      {
        "name": "国企改革",
        "change_pct": -0.98
      },
      {
        "name": "卫星互联网",
        "change_pct": -3.43
      },
      {
        "name": "IPv6",
        "change_pct": -0.73
      },
      {
        "name": "后量子密码",
        "change_pct": 0.94
      }
    ]
  },
  {
    "code": "002042",
    "name": "华孚时尚",
    "hot_rank": 28,
    "hot_rank_chg": 1,
    "stock_cnt": 5796,
    "price": "4.20",
    "change": "-2.09",
    "market_id": "33",
    "circulate_market_value": "7159868500.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "股权转让",
        "change_pct": -1.7
      },
      {
        "name": "农业种植",
        "change_pct": -0.29
      },
      {
        "name": "云计算数据中心",
        "change_pct": -2.7
      },
      {
        "name": "纺织服装",
        "change_pct": -0.26
      },
      {
        "name": "棉花",
        "change_pct": 0.37
      },
      {
        "name": "粤港澳大湾区",
        "change_pct": -0.22
      },
      {
        "name": "大农业",
        "change_pct": -0.6
      },
      {
        "name": "东数西算/算力",
        "change_pct": -2.11
      },
      {
        "name": "供销社",
        "change_pct": -0.56
      },
      {
        "name": "职业教育",
        "change_pct": 0.15
      },
      {
        "name": "C2M",
        "change_pct": -0.34
      }
    ]
  },
  {
    "code": "000711",
    "name": "京蓝科技",
    "hot_rank": 29,
    "hot_rank_chg": 55,
    "stock_cnt": 5796,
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
        "change_pct": -1.7
      },
      {
        "name": "ST摘帽",
        "change_pct": -1.53
      },
      {
        "name": "物联网",
        "change_pct": -2.13
      },
      {
        "name": "大数据",
        "change_pct": -2.09
      },
      {
        "name": "固废处理",
        "change_pct": -1.17
      },
      {
        "name": "智慧城市",
        "change_pct": -2.25
      },
      {
        "name": "有色 · 锌",
        "change_pct": 0.41
      },
      {
        "name": "有色金属",
        "change_pct": -1.54
      },
      {
        "name": "PPP",
        "change_pct": -0.9
      },
      {
        "name": "环保",
        "change_pct": -1.72
      },
      {
        "name": "土壤修复",
        "change_pct": -1.4
      },
      {
        "name": "磷化铟",
        "change_pct": -0.71
      }
    ]
  },
  {
    "code": "600120",
    "name": "浙江东方",
    "hot_rank": 31,
    "hot_rank_chg": -4,
    "stock_cnt": 5796,
    "price": "4.81",
    "change": "4.57",
    "market_id": "17",
    "circulate_market_value": "16427985000.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "债转股 · AMC",
        "change_pct": -0.47
      },
      {
        "name": "期货概念",
        "change_pct": -0.4
      },
      {
        "name": "量子通信",
        "change_pct": -1.18
      },
      {
        "name": "浙江国企改革",
        "change_pct": -0.62
      },
      {
        "name": "信托",
        "change_pct": 0.44
      },
      {
        "name": "破净股",
        "change_pct": -0.27
      },
      {
        "name": "独角兽",
        "change_pct": 0.85
      },
      {
        "name": "大金融",
        "change_pct": -0.4
      },
      {
        "name": "国企改革",
        "change_pct": -0.93
      },
      {
        "name": "供应链金融",
        "change_pct": -0.63
      },
      {
        "name": "DeepSeek概念股",
        "change_pct": -2.17
      }
    ]
  },
  {
    "code": "002195",
    "name": "岩山科技",
    "hot_rank": 34,
    "hot_rank_chg": 124,
    "stock_cnt": 5796,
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
        "change_pct": -2.13
      },
      {
        "name": "无人驾驶",
        "change_pct": -2.74
      },
      {
        "name": "人工智能",
        "change_pct": -1.93
      },
      {
        "name": "网络安全",
        "change_pct": -1.48
      },
      {
        "name": "大数据",
        "change_pct": -2.09
      },
      {
        "name": "脑科学/脑机接口",
        "change_pct": -0.89
      },
      {
        "name": "百度概念股",
        "change_pct": -1.12
      },
      {
        "name": "阿里巴巴概念股",
        "change_pct": -1.74
      },
      {
        "name": "腾讯概念股",
        "change_pct": -1.52
      },
      {
        "name": "字节跳动概念股",
        "change_pct": -2.1
      },
      {
        "name": "华为鸿蒙",
        "change_pct": -1.04
      },
      {
        "name": "自动刹车",
        "change_pct": -3.1
      },
      {
        "name": "AI PC",
        "change_pct": -3.19
      },
      {
        "name": "华为产业链",
        "change_pct": -2.45
      },
      {
        "name": "AI大模型/智能体",
        "change_pct": -1.57
      },
      {
        "name": "短剧/互动影游",
        "change_pct": -2.05
      },
      {
        "name": "AI医疗",
        "change_pct": -0.5
      },
      {
        "name": "区块链",
        "change_pct": -1.34
      }
    ]
  },
  {
    "code": "002578",
    "name": "闽发铝业",
    "hot_rank": 36,
    "hot_rank_chg": 151,
    "stock_cnt": 5796,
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
        "change_pct": -1.14
      },
      {
        "name": "一带一路",
        "change_pct": -0.98
      },
      {
        "name": "强势人气股",
        "change_pct": -2.41
      },
      {
        "name": "福建自贸/海西概念",
        "change_pct": -0.17
      },
      {
        "name": "光伏",
        "change_pct": -1.97
      },
      {
        "name": "有色金属",
        "change_pct": -1.54
      },
      {
        "name": "新能源汽车",
        "change_pct": -2.11
      },
      {
        "name": "新能源车零部件",
        "change_pct": -2.33
      },
      {
        "name": "自贸区",
        "change_pct": -0.27
      },
      {
        "name": "液冷服务器",
        "change_pct": -2.76
      }
    ]
  },
  {
    "code": "000525",
    "name": "红太阳",
    "hot_rank": 38,
    "hot_rank_chg": 22,
    "stock_cnt": 5796,
    "price": "5.44",
    "change": "3.82",
    "market_id": "33",
    "circulate_market_value": "6047974400.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "强势人气股",
        "change_pct": -2.41
      },
      {
        "name": "草铵膦",
        "change_pct": 0.36
      },
      {
        "name": "农药",
        "change_pct": -0.98
      },
      {
        "name": "长寿药NMN",
        "change_pct": 1.98
      },
      {
        "name": "大农业",
        "change_pct": -0.6
      },
      {
        "name": "虫害防治",
        "change_pct": -0.63
      }
    ]
  },
  {
    "code": "600127",
    "name": "金健米业",
    "hot_rank": 41,
    "hot_rank_chg": 1,
    "stock_cnt": 5796,
    "price": "8.72",
    "change": "-7.92",
    "market_id": "17",
    "circulate_market_value": "5596349700.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "乳业（奶粉）",
        "change_pct": 1.93
      },
      {
        "name": "农业种植",
        "change_pct": -0.29
      },
      {
        "name": "湖南国企改革",
        "change_pct": -1.4
      },
      {
        "name": "乡村振兴",
        "change_pct": -0.57
      },
      {
        "name": "休闲食品",
        "change_pct": 0.67
      },
      {
        "name": "食品",
        "change_pct": 0.56
      },
      {
        "name": "食品安全",
        "change_pct": -1.83
      },
      {
        "name": "社区团购",
        "change_pct": 0.57
      },
      {
        "name": "大农业",
        "change_pct": -0.6
      },
      {
        "name": "预制菜",
        "change_pct": 0.25
      },
      {
        "name": "人造肉",
        "change_pct": -0.08
      },
      {
        "name": "国企改革",
        "change_pct": -0.93
      }
    ]
  },
  {
    "code": "002148",
    "name": "北纬科技",
    "hot_rank": 43,
    "hot_rank_chg": 27,
    "stock_cnt": 5796,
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
        "change_pct": -1.8
      },
      {
        "name": "手游",
        "change_pct": -1.85
      },
      {
        "name": "强势人气股",
        "change_pct": -2.41
      },
      {
        "name": "游戏",
        "change_pct": -2.01
      },
      {
        "name": "物联网",
        "change_pct": -2.13
      },
      {
        "name": "机器人",
        "change_pct": -2.53
      },
      {
        "name": "无人机",
        "change_pct": -3.43
      },
      {
        "name": "国产芯片",
        "change_pct": -2.94
      },
      {
        "name": "5G消息/RCS",
        "change_pct": -3.11
      },
      {
        "name": "低空经济",
        "change_pct": -3.07
      },
      {
        "name": "无人物流车",
        "change_pct": -2.87
      }
    ]
  },
  {
    "code": "000409",
    "name": "云鼎科技",
    "hot_rank": 45,
    "hot_rank_chg": 4,
    "stock_cnt": 5796,
    "price": "10.71",
    "change": "2.29",
    "market_id": "33",
    "circulate_market_value": "6330762400.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "国产软件",
        "change_pct": -2.13
      },
      {
        "name": "5G",
        "change_pct": -3.69
      },
      {
        "name": "强势人气股",
        "change_pct": -2.41
      },
      {
        "name": "人工智能",
        "change_pct": -1.93
      },
      {
        "name": "云计算数据中心",
        "change_pct": -2.7
      },
      {
        "name": "北斗导航",
        "change_pct": -3.44
      },
      {
        "name": "军民融合",
        "change_pct": -3.12
      },
      {
        "name": "山东国企改革",
        "change_pct": -0.91
      },
      {
        "name": "军工",
        "change_pct": -3.14
      },
      {
        "name": "智能制造",
        "change_pct": -2.49
      },
      {
        "name": "工业互联网",
        "change_pct": -2.03
      },
      {
        "name": "数字经济",
        "change_pct": -1.67
      },
      {
        "name": "腾讯概念股",
        "change_pct": -1.52
      },
      {
        "name": "华为昇腾",
        "change_pct": -2.7
      },
      {
        "name": "东数西算/算力",
        "change_pct": -2.11
      },
      {
        "name": "数据要素",
        "change_pct": -2.14
      },
      {
        "name": "国企改革",
        "change_pct": -0.93
      },
      {
        "name": "华为鸿蒙",
        "change_pct": -1.04
      },
      {
        "name": "华为产业链",
        "change_pct": -2.45
      },
      {
        "name": "煤矿安全",
        "change_pct": -1.56
      },
      {
        "name": "时空大数据",
        "change_pct": -3.43
      },
      {
        "name": "AI大模型/智能体",
        "change_pct": -1.57
      },
      {
        "name": "智能电网",
        "change_pct": -2.06
      },
      {
        "name": "多模态",
        "change_pct": -2.18
      }
    ]
  },
  {
    "code": "603030",
    "name": "全筑股份",
    "hot_rank": 47,
    "hot_rank_chg": 4,
    "stock_cnt": 5796,
    "price": "2.87",
    "change": "-8.31",
    "market_id": "17",
    "circulate_market_value": "3779599200.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "跨境电商",
        "change_pct": -0.69
      },
      {
        "name": "长三角一体化",
        "change_pct": -0.55
      },
      {
        "name": "强势人气股",
        "change_pct": -2.41
      },
      {
        "name": "装修装饰",
        "change_pct": -0.41
      },
      {
        "name": "装配式建筑",
        "change_pct": -0.62
      },
      {
        "name": "建筑节能",
        "change_pct": -2.33
      },
      {
        "name": "新型城镇化",
        "change_pct": -1.59
      },
      {
        "name": "光刻机（胶）",
        "change_pct": -5.47
      },
      {
        "name": "旧改",
        "change_pct": -1.03
      }
    ]
  },
  {
    "code": "300324",
    "name": "旋极信息",
    "hot_rank": 48,
    "hot_rank_chg": -12,
    "stock_cnt": 5796,
    "price": "6.25",
    "change": "-1.88",
    "market_id": "33",
    "circulate_market_value": "10687395900.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "泛在电力物联网",
        "change_pct": -2.0
      },
      {
        "name": "数字孪生",
        "change_pct": -1.91
      },
      {
        "name": "半导体",
        "change_pct": -3.65
      },
      {
        "name": "国产软件",
        "change_pct": -2.13
      },
      {
        "name": "人工智能",
        "change_pct": -1.93
      },
      {
        "name": "网络安全",
        "change_pct": -1.48
      },
      {
        "name": "云计算数据中心",
        "change_pct": -2.7
      },
      {
        "name": "大飞机",
        "change_pct": -3.37
      },
      {
        "name": "北斗导航",
        "change_pct": -3.44
      },
      {
        "name": "军民融合",
        "change_pct": -3.12
      },
      {
        "name": "京津冀",
        "change_pct": -1.03
      },
      {
        "name": "物联网",
        "change_pct": -2.13
      },
      {
        "name": "大数据",
        "change_pct": -2.09
      },
      {
        "name": "智慧城市",
        "change_pct": -2.25
      },
      {
        "name": "电子发票",
        "change_pct": -1.28
      },
      {
        "name": "军工",
        "change_pct": -3.14
      },
      {
        "name": "无人机",
        "change_pct": -3.43
      },
      {
        "name": "智能制造",
        "change_pct": -2.49
      },
      {
        "name": "工业互联网",
        "change_pct": -2.03
      },
      {
        "name": "独角兽",
        "change_pct": 0.85
      },
      {
        "name": "数字经济",
        "change_pct": -1.67
      },
      {
        "name": "国产芯片",
        "change_pct": -2.94
      },
      {
        "name": "腾讯概念股",
        "change_pct": -1.52
      },
      {
        "name": "信创",
        "change_pct": -1.89
      },
      {
        "name": "BIPV概念",
        "change_pct": -0.84
      },
      {
        "name": "航天",
        "change_pct": -3.63
      },
      {
        "name": "数字人民币",
        "change_pct": -0.84
      },
      {
        "name": "智慧政务",
        "change_pct": -1.37
      },
      {
        "name": "医疗信息化",
        "change_pct": -1.63
      },
      {
        "name": "云游戏",
        "change_pct": -1.57
      },
      {
        "name": "华为产业链",
        "change_pct": -2.45
      },
      {
        "name": "物理AI",
        "change_pct": -3.22
      },
      {
        "name": "时空大数据",
        "change_pct": -3.43
      },
      {
        "name": "AI算力芯片",
        "change_pct": -3.05
      },
      {
        "name": "军工信息化",
        "change_pct": -3.64
      },
      {
        "name": "财税改革",
        "change_pct": -0.79
      },
      {
        "name": "区块链",
        "change_pct": -1.34
      }
    ]
  },
  {
    "code": "002724",
    "name": "海洋王",
    "hot_rank": 50,
    "hot_rank_chg": 58,
    "stock_cnt": 5796,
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
        "change_pct": -2.56
      },
      {
        "name": "军民融合",
        "change_pct": -3.12
      },
      {
        "name": "物联网",
        "change_pct": -2.13
      },
      {
        "name": "LED",
        "change_pct": -2.75
      },
      {
        "name": "军工",
        "change_pct": -3.14
      },
      {
        "name": "智慧灯杆",
        "change_pct": -2.09
      },
      {
        "name": "海洋经济",
        "change_pct": -2.15
      }
    ]
  },
  {
    "code": "600103",
    "name": "青山纸业",
    "hot_rank": 54,
    "hot_rank_chg": 87,
    "stock_cnt": 5796,
    "price": "3.21",
    "change": "-1.23",
    "market_id": "17",
    "circulate_market_value": "7101576200.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "造纸",
        "change_pct": 0.15
      },
      {
        "name": "强势人气股",
        "change_pct": -2.41
      },
      {
        "name": "云计算数据中心",
        "change_pct": -2.7
      },
      {
        "name": "光通信",
        "change_pct": -4.63
      },
      {
        "name": "林业",
        "change_pct": -0.89
      },
      {
        "name": "军民融合",
        "change_pct": -3.12
      },
      {
        "name": "军工",
        "change_pct": -3.14
      },
      {
        "name": "人造肉",
        "change_pct": -0.08
      }
    ]
  },
  {
    "code": "000417",
    "name": "合百集团",
    "hot_rank": 55,
    "hot_rank_chg": 14,
    "stock_cnt": 5796,
    "price": "6.62",
    "change": "7.12",
    "market_id": "33",
    "circulate_market_value": "5157161700.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "跨境电商",
        "change_pct": -0.69
      },
      {
        "name": "新零售",
        "change_pct": 1.06
      },
      {
        "name": "人工智能",
        "change_pct": -1.93
      },
      {
        "name": "安徽国企改革",
        "change_pct": -0.45
      },
      {
        "name": "充电桩",
        "change_pct": -2.05
      },
      {
        "name": "直播/短视频",
        "change_pct": -2.4
      },
      {
        "name": "冷链",
        "change_pct": -1.29
      },
      {
        "name": "新能源汽车",
        "change_pct": -2.11
      },
      {
        "name": "国企改革",
        "change_pct": -0.93
      },
      {
        "name": "地摊经济",
        "change_pct": 0.41
      },
      {
        "name": "首发经济",
        "change_pct": 0.75
      }
    ]
  },
  {
    "code": "002104",
    "name": "恒宝股份",
    "hot_rank": 60,
    "hot_rank_chg": -17,
    "stock_cnt": 5796,
    "price": "10.61",
    "change": "3.71",
    "market_id": "33",
    "circulate_market_value": "6446865700.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "车联网/车路云",
        "change_pct": -1.8
      },
      {
        "name": "一带一路",
        "change_pct": -0.98
      },
      {
        "name": "金融科技",
        "change_pct": -1.51
      },
      {
        "name": "移动支付",
        "change_pct": -0.85
      },
      {
        "name": "物联网",
        "change_pct": -2.13
      },
      {
        "name": "数字经济",
        "change_pct": -1.67
      },
      {
        "name": "电子身份证",
        "change_pct": -0.9
      },
      {
        "name": "ETC",
        "change_pct": -1.55
      },
      {
        "name": "数字人民币",
        "change_pct": -0.84
      },
      {
        "name": "智慧政务",
        "change_pct": -1.37
      },
      {
        "name": "eSIM",
        "change_pct": -2.14
      },
      {
        "name": "华为产业链",
        "change_pct": -2.45
      },
      {
        "name": "区块链",
        "change_pct": -1.34
      },
      {
        "name": "RWA",
        "change_pct": -0.95
      }
    ]
  },
  {
    "code": "002212",
    "name": "天融信",
    "hot_rank": 62,
    "hot_rank_chg": 69,
    "stock_cnt": 5796,
    "price": "6.52",
    "change": "2.35",
    "market_id": "33",
    "circulate_market_value": "7607856700.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "车联网/车路云",
        "change_pct": -1.8
      },
      {
        "name": "国产软件",
        "change_pct": -2.13
      },
      {
        "name": "一带一路",
        "change_pct": -0.98
      },
      {
        "name": "量子通信",
        "change_pct": -1.18
      },
      {
        "name": "人工智能",
        "change_pct": -1.93
      },
      {
        "name": "网络安全",
        "change_pct": -1.48
      },
      {
        "name": "云计算数据中心",
        "change_pct": -2.7
      },
      {
        "name": "物联网",
        "change_pct": -2.13
      },
      {
        "name": "大数据",
        "change_pct": -2.09
      },
      {
        "name": "破净股",
        "change_pct": -0.27
      },
      {
        "name": "数字经济",
        "change_pct": -1.67
      },
      {
        "name": "国产芯片",
        "change_pct": -2.94
      },
      {
        "name": "阿里巴巴概念股",
        "change_pct": -1.74
      },
      {
        "name": "腾讯概念股",
        "change_pct": -1.52
      },
      {
        "name": "信创",
        "change_pct": -1.89
      },
      {
        "name": "华为昇腾",
        "change_pct": -2.7
      },
      {
        "name": "跨境支付",
        "change_pct": -0.9
      },
      {
        "name": "web3.0",
        "change_pct": -2.49
      },
      {
        "name": "数字人民币",
        "change_pct": -0.84
      },
      {
        "name": "智慧政务",
        "change_pct": -1.37
      },
      {
        "name": "华为鸿蒙",
        "change_pct": -1.04
      },
      {
        "name": "华为云·鲲鹏",
        "change_pct": -1.56
      },
      {
        "name": "卫星互联网",
        "change_pct": -3.43
      },
      {
        "name": "智慧灯杆",
        "change_pct": -2.09
      },
      {
        "name": "华为产业链",
        "change_pct": -2.45
      },
      {
        "name": "后量子密码",
        "change_pct": 0.94
      },
      {
        "name": "AI大模型/智能体",
        "change_pct": -1.57
      },
      {
        "name": "智能电网",
        "change_pct": -2.06
      },
      {
        "name": "低空经济",
        "change_pct": -3.07
      },
      {
        "name": "量子计算",
        "change_pct": -3.4
      },
      {
        "name": "财税改革",
        "change_pct": -0.79
      },
      {
        "name": "DeepSeek概念股",
        "change_pct": -2.17
      }
    ]
  },
  {
    "code": "600715",
    "name": "文投控股",
    "hot_rank": 64,
    "hot_rank_chg": 9,
    "stock_cnt": 5796,
    "price": "2.07",
    "change": "-7.17",
    "market_id": "17",
    "circulate_market_value": "5925110500.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "手游",
        "change_pct": -1.85
      },
      {
        "name": "强势人气股",
        "change_pct": -2.41
      },
      {
        "name": "游戏",
        "change_pct": -2.01
      },
      {
        "name": "影视",
        "change_pct": -3.05
      },
      {
        "name": "低价股",
        "change_pct": -0.9
      },
      {
        "name": "国企改革",
        "change_pct": -0.93
      },
      {
        "name": "短剧/互动影游",
        "change_pct": -2.05
      },
      {
        "name": "AI视频",
        "change_pct": -2.43
      }
    ]
  },
  {
    "code": "600186",
    "name": "莲花控股",
    "hot_rank": 65,
    "hot_rank_chg": 30,
    "stock_cnt": 5796,
    "price": "9.49",
    "change": "-7.14",
    "market_id": "17",
    "circulate_market_value": "16978922000.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "调味品",
        "change_pct": 0.89
      },
      {
        "name": "纯碱",
        "change_pct": -0.97
      },
      {
        "name": "食品",
        "change_pct": 0.56
      },
      {
        "name": "土壤修复",
        "change_pct": -1.4
      },
      {
        "name": "东数西算/算力",
        "change_pct": -2.11
      },
      {
        "name": "OpenClaw概念",
        "change_pct": -2.03
      },
      {
        "name": "算力租赁",
        "change_pct": -2.38
      },
      {
        "name": "DeepSeek概念股",
        "change_pct": -2.17
      }
    ]
  },
  {
    "code": "002165",
    "name": "红宝丽",
    "hot_rank": 79,
    "hot_rank_chg": 92,
    "stock_cnt": 5796,
    "price": "6.25",
    "change": "-7.00",
    "market_id": "33",
    "circulate_market_value": "4541256100.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "冷链",
        "change_pct": -1.29
      },
      {
        "name": "装配式建筑",
        "change_pct": -0.62
      },
      {
        "name": "风电",
        "change_pct": -1.55
      },
      {
        "name": "环氧丙烷",
        "change_pct": -1.99
      },
      {
        "name": "乡村振兴",
        "change_pct": -0.57
      },
      {
        "name": "建筑节能",
        "change_pct": -2.33
      },
      {
        "name": "旧改",
        "change_pct": -1.03
      }
    ]
  },
  {
    "code": "600467",
    "name": "好当家",
    "hot_rank": 80,
    "hot_rank_chg": 29,
    "stock_cnt": 5796,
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
        "change_pct": 0.1
      },
      {
        "name": "强势人气股",
        "change_pct": -2.41
      },
      {
        "name": "冷链",
        "change_pct": -1.29
      },
      {
        "name": "医药",
        "change_pct": -0.51
      },
      {
        "name": "食品",
        "change_pct": 0.56
      },
      {
        "name": "食品安全",
        "change_pct": -1.83
      },
      {
        "name": "预制菜",
        "change_pct": 0.25
      },
      {
        "name": "水产养殖",
        "change_pct": -1.62
      },
      {
        "name": "海洋经济",
        "change_pct": -2.15
      }
    ]
  },
  {
    "code": "601398",
    "name": "工商银行",
    "hot_rank": 82,
    "hot_rank_chg": 9,
    "stock_cnt": 5796,
    "price": "9.03",
    "change": "-1.42",
    "market_id": "17",
    "circulate_market_value": "2434598300000.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "社保重仓",
        "change_pct": 0.18
      },
      {
        "name": "高股息",
        "change_pct": 0.81
      },
      {
        "name": "银行",
        "change_pct": -0.61
      },
      {
        "name": "白马股",
        "change_pct": 0.42
      },
      {
        "name": "破净股",
        "change_pct": -0.27
      },
      {
        "name": "大金融",
        "change_pct": -0.4
      }
    ]
  },
  {
    "code": "600261",
    "name": "阳光照明",
    "hot_rank": 86,
    "hot_rank_chg": 76,
    "stock_cnt": 5796,
    "price": "3.52",
    "change": "-9.97",
    "market_id": "17",
    "circulate_market_value": "4699386400.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "氢能源/燃料电池",
        "change_pct": -2.17
      },
      {
        "name": "物联网",
        "change_pct": -2.13
      },
      {
        "name": "LED",
        "change_pct": -2.75
      },
      {
        "name": "卫星互联网",
        "change_pct": -3.43
      }
    ]
  },
  {
    "code": "600667",
    "name": "太极实业",
    "hot_rank": 87,
    "hot_rank_chg": 175,
    "stock_cnt": 5796,
    "price": "11.82",
    "change": "-4.29",
    "market_id": "17",
    "circulate_market_value": "24722029000.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "长三角一体化",
        "change_pct": -0.55
      },
      {
        "name": "半导体",
        "change_pct": -3.65
      },
      {
        "name": "光伏",
        "change_pct": -1.97
      },
      {
        "name": "风电",
        "change_pct": -1.55
      },
      {
        "name": "江苏国企改革",
        "change_pct": -0.83
      },
      {
        "name": "国产芯片",
        "change_pct": -2.94
      },
      {
        "name": "BIPV概念",
        "change_pct": -0.84
      },
      {
        "name": "内存",
        "change_pct": -3.88
      },
      {
        "name": "国企改革",
        "change_pct": -0.93
      },
      {
        "name": "闪存",
        "change_pct": -4.06
      },
      {
        "name": "中芯国际概念股",
        "change_pct": -3.34
      }
    ]
  },
  {
    "code": "300366",
    "name": "创意信息",
    "hot_rank": 91,
    "hot_rank_chg": -72,
    "stock_cnt": 5796,
    "price": "7.33",
    "change": "-11.47",
    "market_id": "33",
    "circulate_market_value": "3702913800.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "泛在电力物联网",
        "change_pct": -2.0
      },
      {
        "name": "国产软件",
        "change_pct": -2.13
      },
      {
        "name": "股权转让",
        "change_pct": -1.7
      },
      {
        "name": "5G",
        "change_pct": -3.69
      },
      {
        "name": "ST摘帽",
        "change_pct": -1.53
      },
      {
        "name": "网络安全",
        "change_pct": -1.48
      },
      {
        "name": "云计算数据中心",
        "change_pct": -2.7
      },
      {
        "name": "军民融合",
        "change_pct": -3.12
      },
      {
        "name": "物联网",
        "change_pct": -2.13
      },
      {
        "name": "大数据",
        "change_pct": -2.09
      },
      {
        "name": "智慧城市",
        "change_pct": -2.25
      },
      {
        "name": "复牌股",
        "change_pct": -7.59
      },
      {
        "name": "军工",
        "change_pct": -3.14
      },
      {
        "name": "智能制造",
        "change_pct": -2.49
      },
      {
        "name": "工业互联网",
        "change_pct": -2.03
      },
      {
        "name": "数字经济",
        "change_pct": -1.67
      },
      {
        "name": "国产操作系统",
        "change_pct": -1.66
      },
      {
        "name": "阿里巴巴概念股",
        "change_pct": -1.74
      },
      {
        "name": "毫米波通信",
        "change_pct": -3.8
      },
      {
        "name": "全息概念",
        "change_pct": -2.61
      },
      {
        "name": "信创",
        "change_pct": -1.89
      },
      {
        "name": "华为昇腾",
        "change_pct": -2.7
      },
      {
        "name": "数据要素",
        "change_pct": -2.14
      },
      {
        "name": "数字乡村",
        "change_pct": -1.5
      },
      {
        "name": "华为云·鲲鹏",
        "change_pct": -1.56
      },
      {
        "name": "卫星互联网",
        "change_pct": -3.43
      },
      {
        "name": "华为产业链",
        "change_pct": -2.45
      },
      {
        "name": "AI大模型/智能体",
        "change_pct": -1.57
      },
      {
        "name": "智能电网",
        "change_pct": -2.06
      },
      {
        "name": "智谱AI",
        "change_pct": -2.61
      },
      {
        "name": "区块链",
        "change_pct": -1.34
      }
    ]
  },
  {
    "code": "002081",
    "name": "金螳螂",
    "hot_rank": 92,
    "hot_rank_chg": 14,
    "stock_cnt": 5796,
    "price": "4.35",
    "change": "-3.12",
    "market_id": "33",
    "circulate_market_value": "11512069500.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "强势人气股",
        "change_pct": -2.41
      },
      {
        "name": "装修装饰",
        "change_pct": -0.41
      },
      {
        "name": "装配式建筑",
        "change_pct": -0.62
      },
      {
        "name": "破净股",
        "change_pct": -0.27
      },
      {
        "name": "航天",
        "change_pct": -3.63
      },
      {
        "name": "旧改",
        "change_pct": -1.03
      }
    ]
  },
  {
    "code": "002093",
    "name": "国脉科技",
    "hot_rank": 99,
    "hot_rank_chg": 215,
    "stock_cnt": 5796,
    "price": "7.82",
    "change": "4.69",
    "market_id": "33",
    "circulate_market_value": "7868575000.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "车联网/车路云",
        "change_pct": -1.8
      },
      {
        "name": "精准医疗",
        "change_pct": -0.79
      },
      {
        "name": "5G",
        "change_pct": -3.69
      },
      {
        "name": "云计算数据中心",
        "change_pct": -2.7
      },
      {
        "name": "养老产业",
        "change_pct": -0.22
      },
      {
        "name": "福建自贸/海西概念",
        "change_pct": -0.17
      },
      {
        "name": "物联网",
        "change_pct": -2.13
      },
      {
        "name": "教育",
        "change_pct": 0.5
      },
      {
        "name": "脑科学/脑机接口",
        "change_pct": -0.89
      },
      {
        "name": "数字经济",
        "change_pct": -1.67
      },
      {
        "name": "职业教育",
        "change_pct": 0.15
      },
      {
        "name": "智慧政务",
        "change_pct": -1.37
      },
      {
        "name": "6G",
        "change_pct": -3.86
      },
      {
        "name": "华为鸿蒙",
        "change_pct": -1.04
      },
      {
        "name": "IPv6",
        "change_pct": -0.73
      },
      {
        "name": "华为产业链",
        "change_pct": -2.45
      },
      {
        "name": "自贸区",
        "change_pct": -0.27
      },
      {
        "name": "AI大模型/智能体",
        "change_pct": -1.57
      },
      {
        "name": "区块链",
        "change_pct": -1.34
      }
    ]
  }
];
const RECOMMENDED = [];
const ALL_STOCKS = [{"code": "600839", "name": "四川长虹", "hot_rank": 1, "hot_rank_chg": 0, "stock_cnt": 5796, "price": "8.85", "change": "2.91", "market_id": "17", "circulate_market_value": "40842384000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "超高清视频", "change_pct": -2.64}, {"name": "国产软件", "change_pct": -2.38}, {"name": "锂电池", "change_pct": -2.36}, {"name": "强势人气股", "change_pct": -2.54}, {"name": "人工智能", "change_pct": -2.09}, {"name": "云计算数据中心", "change_pct": -2.91}, {"name": "养老产业", "change_pct": -0.31}, {"name": "大飞机", "change_pct": -3.48}, {"name": "军民融合", "change_pct": -3.28}, {"name": "物联网", "change_pct": -2.3}, {"name": "大数据", "change_pct": -2.29}, {"name": "智慧城市", "change_pct": -2.41}, {"name": "军工", "change_pct": -3.27}, {"name": "新能源汽车", "change_pct": -2.25}, {"name": "机器人", "change_pct": -2.66}, {"name": "黑色家电", "change_pct": -0.39}, {"name": "家电", "change_pct": -0.7}, {"name": "储能", "change_pct": -1.97}, {"name": "智能制造", "change_pct": -2.63}, {"name": "工业互联网", "change_pct": -2.18}, {"name": "数字经济", "change_pct": -1.85}, {"name": "百度概念股", "change_pct": -1.26}, {"name": "NFT", "change_pct": -1.81}, {"name": "跨境支付", "change_pct": -1.14}, {"name": "华为海思", "change_pct": -2.16}, {"name": "云游戏", "change_pct": -1.67}, {"name": "网红/MCN", "change_pct": -0.84}, {"name": "华为产业链", "change_pct": -2.61}, {"name": "毫米波雷达", "change_pct": -3.72}, {"name": "服务器", "change_pct": -2.32}, {"name": "AI大模型/智能体", "change_pct": -1.74}, {"name": "星闪概念", "change_pct": -2.35}, {"name": "低空经济", "change_pct": -3.18}]}, {"code": "600410", "name": "华胜天成", "hot_rank": 2, "hot_rank_chg": 0, "stock_cnt": 5796, "price": "26.99", "change": "-1.96", "market_id": "17", "circulate_market_value": "29561497000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "000158", "name": "常山北明", "hot_rank": 3, "hot_rank_chg": 0, "stock_cnt": 5796, "price": "23.09", "change": "-4.55", "market_id": "33", "circulate_market_value": "36727962000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002086", "name": "东方海洋", "hot_rank": 4, "hot_rank_chg": 4, "stock_cnt": 5796, "price": "4.98", "change": "1.43", "market_id": "33", "circulate_market_value": "7873236900.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "精准医疗", "change_pct": -0.9}, {"name": "体外诊断", "change_pct": -0.71}, {"name": "医疗器械", "change_pct": -1.13}, {"name": "强势人气股", "change_pct": -2.54}, {"name": "基因测序", "change_pct": -1.04}, {"name": "预制菜", "change_pct": 0.28}, {"name": "水产养殖", "change_pct": -1.75}, {"name": "新冠病毒防治", "change_pct": -0.87}, {"name": "海洋经济", "change_pct": -2.28}]}, {"code": "000066", "name": "中国长城", "hot_rank": 5, "hot_rank_chg": -1, "stock_cnt": 5796, "price": "14.57", "change": "2.75", "market_id": "33", "circulate_market_value": "46964588000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002242", "name": "九阳股份", "hot_rank": 6, "hot_rank_chg": 3, "stock_cnt": 5796, "price": "36.33", "change": "2.05", "market_id": "33", "circulate_market_value": "27674945000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "000536", "name": "华映科技", "hot_rank": 7, "hot_rank_chg": 0, "stock_cnt": 5796, "price": "4.37", "change": "10.08", "market_id": "33", "circulate_market_value": "12075237900.00", "change_type": "1", "change_section": "4", "change_days": "4", "change_reason": "显示面板", "xgb_concepts": [{"name": "手机产业链", "change_pct": -3.51}, {"name": "强势人气股", "change_pct": -2.54}, {"name": "福建自贸/海西概念", "change_pct": -0.26}, {"name": "OLED", "change_pct": -3.26}, {"name": "3D玻璃", "change_pct": -2.18}, {"name": "液晶面板/LCD", "change_pct": -3.69}, {"name": "国企改革", "change_pct": -0.98}, {"name": "华为产业链", "change_pct": -2.61}, {"name": "自贸区", "change_pct": -0.3}]}, {"code": "002261", "name": "拓维信息", "hot_rank": 8, "hot_rank_chg": -3, "stock_cnt": 5796, "price": "31.69", "change": "-2.07", "market_id": "33", "circulate_market_value": "36320083000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "000555", "name": "神州信息", "hot_rank": 9, "hot_rank_chg": 2, "stock_cnt": 5796, "price": "12.98", "change": "10.00", "market_id": "33", "circulate_market_value": "12654421200.00", "change_type": "1", "change_section": "7", "change_days": "4", "change_reason": "量子科技", "xgb_concepts": [{"name": "国产软件", "change_pct": -2.38}, {"name": "量子通信", "change_pct": -1.47}, {"name": "金融科技", "change_pct": -1.72}, {"name": "人工智能", "change_pct": -2.09}, {"name": "网络安全", "change_pct": -1.75}, {"name": "云计算数据中心", "change_pct": -2.91}, {"name": "物联网", "change_pct": -2.3}, {"name": "大数据", "change_pct": -2.29}, {"name": "智慧城市", "change_pct": -2.41}, {"name": "乡村振兴", "change_pct": -0.63}, {"name": "独角兽", "change_pct": 0.85}, {"name": "数字经济", "change_pct": -1.85}, {"name": "阿里巴巴概念股", "change_pct": -1.89}, {"name": "腾讯概念股", "change_pct": -1.68}, {"name": "信创", "change_pct": -2.14}, {"name": "华为昇腾", "change_pct": -2.93}, {"name": "跨境支付", "change_pct": -1.14}, {"name": "数据要素", "change_pct": -2.34}, {"name": "数字乡村", "change_pct": -1.63}, {"name": "数字人民币", "change_pct": -1.07}, {"name": "智慧政务", "change_pct": -1.58}, {"name": "华为鸿蒙", "change_pct": -1.21}, {"name": "华为云·鲲鹏", "change_pct": -1.79}, {"name": "AI营销", "change_pct": -3.15}, {"name": "华为产业链", "change_pct": -2.61}, {"name": "AI大模型/智能体", "change_pct": -1.74}, {"name": "财税改革", "change_pct": -1.0}, {"name": "区块链", "change_pct": -1.52}]}, {"code": "002579", "name": "中京电子", "hot_rank": 10, "hot_rank_chg": 22, "stock_cnt": 5796, "price": "16.31", "change": "-9.99", "market_id": "33", "circulate_market_value": "9515878000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002065", "name": "东华软件", "hot_rank": 11, "hot_rank_chg": 17, "stock_cnt": 5796, "price": "7.77", "change": "5.71", "market_id": "33", "circulate_market_value": "22888395000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "车联网/车路云", "change_pct": -1.98}, {"name": "数字孪生", "change_pct": -2.05}, {"name": "国产软件", "change_pct": -2.38}, {"name": "健康中国", "change_pct": 0.93}, {"name": "无人驾驶", "change_pct": -2.9}, {"name": "金融科技", "change_pct": -1.72}, {"name": "人工智能", "change_pct": -2.09}, {"name": "互联网医疗", "change_pct": -0.39}, {"name": "VR&AR", "change_pct": -3.32}, {"name": "网络安全", "change_pct": -1.75}, {"name": "云计算数据中心", "change_pct": -2.91}, {"name": "养老产业", "change_pct": -0.31}, {"name": "水利", "change_pct": -1.65}, {"name": "物联网", "change_pct": -2.3}, {"name": "大数据", "change_pct": -2.29}, {"name": "教育", "change_pct": 0.34}, {"name": "智慧城市", "change_pct": -2.41}, {"name": "雄安新区", "change_pct": -1.59}, {"name": "智能制造", "change_pct": -2.63}, {"name": "乡村振兴", "change_pct": -0.63}, {"name": "工业互联网", "change_pct": -2.18}, {"name": "数字经济", "change_pct": -1.85}, {"name": "腾讯概念股", "change_pct": -1.68}, {"name": "虚拟电厂", "change_pct": -1.71}, {"name": "信创", "change_pct": -2.14}, {"name": "华为昇腾", "change_pct": -2.93}, {"name": "元宇宙", "change_pct": -2.18}, {"name": "东数西算/算力", "change_pct": -2.29}, {"name": "跨境支付", "change_pct": -1.14}, {"name": "DRGs概念", "change_pct": -1.95}, {"name": "数据要素", "change_pct": -2.34}, {"name": "数字乡村", "change_pct": -1.63}, {"name": "教育信息化", "change_pct": -0.92}, {"name": "在线教育", "change_pct": -0.48}, {"name": "智慧政务", "change_pct": -1.58}, {"name": "医疗信息化", "change_pct": -1.81}, {"name": "华为鸿蒙", "change_pct": -1.21}, {"name": "华为云·鲲鹏", "change_pct": -1.79}, {"name": "卫星互联网", "change_pct": -3.62}, {"name": "华为产业链", "change_pct": -2.61}, {"name": "超节点", "change_pct": -1.76}, {"name": "算力租赁", "change_pct": -2.58}, {"name": "服务器", "change_pct": -2.32}, {"name": "AI大模型/智能体", "change_pct": -1.74}, {"name": "智谱AI", "change_pct": -2.79}, {"name": "DeepSeek概念股", "change_pct": -2.41}, {"name": "AI医疗", "change_pct": -0.61}, {"name": "区块链", "change_pct": -1.52}]}, {"code": "603232", "name": "格尔软件", "hot_rank": 12, "hot_rank_chg": -6, "stock_cnt": 5796, "price": "21.31", "change": "10.02", "market_id": "17", "circulate_market_value": "4929002900.00", "change_type": "1", "change_section": "6", "change_days": "5", "change_reason": "抗量子密码"}, {"code": "000034", "name": "神州数码", "hot_rank": 13, "hot_rank_chg": -1, "stock_cnt": 5796, "price": "28.52", "change": "-0.66", "market_id": "33", "circulate_market_value": "24217696000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002642", "name": "荣联科技", "hot_rank": 14, "hot_rank_chg": -4, "stock_cnt": 5796, "price": "13.03", "change": "-5.37", "market_id": "33", "circulate_market_value": "8620391500.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "000530", "name": "冰山冷热", "hot_rank": 15, "hot_rank_chg": 19, "stock_cnt": 5796, "price": "11.62", "change": "-9.99", "market_id": "33", "circulate_market_value": "6973356300.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "体育产业", "change_pct": -1.47}, {"name": "边缘计算", "change_pct": -2.91}, {"name": "股权转让", "change_pct": -1.84}, {"name": "核电", "change_pct": -2.04}, {"name": "海工装备", "change_pct": -1.39}, {"name": "强势人气股", "change_pct": -2.54}, {"name": "云计算数据中心", "change_pct": -2.91}, {"name": "冷链", "change_pct": -1.38}, {"name": "地热", "change_pct": -1.64}, {"name": "储能", "change_pct": -1.97}, {"name": "碳中和", "change_pct": -0.86}, {"name": "独角兽", "change_pct": 0.85}, {"name": "冰雪产业", "change_pct": -0.12}, {"name": "汽车热管理", "change_pct": -2.25}, {"name": "热泵", "change_pct": -1.82}, {"name": "液冷服务器", "change_pct": -2.93}, {"name": "蜜雪冰城概念股", "change_pct": -1.61}, {"name": "海洋经济", "change_pct": -2.28}]}, {"code": "002226", "name": "江南化工", "hot_rank": 16, "hot_rank_chg": -2, "stock_cnt": 5796, "price": "6.71", "change": "-10.05", "market_id": "33", "circulate_market_value": "17774241000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "央企改革", "change_pct": -1.25}, {"name": "一带一路", "change_pct": -1.05}, {"name": "人工智能", "change_pct": -2.09}, {"name": "军工集团", "change_pct": -3.35}, {"name": "民爆", "change_pct": -6.16}, {"name": "风电", "change_pct": -1.65}, {"name": "汽车零部件", "change_pct": -2.48}, {"name": "军工", "change_pct": -3.27}, {"name": "独角兽", "change_pct": 0.85}, {"name": "国企改革", "change_pct": -0.98}, {"name": "中国特化集团概念", "change_pct": -7.46}, {"name": "雅江电站概念股", "change_pct": -1.45}]}, {"code": "002268", "name": "电科网安", "hot_rank": 17, "hot_rank_chg": -2, "stock_cnt": 5796, "price": "18.60", "change": "9.99", "market_id": "33", "circulate_market_value": "15719033000.00", "change_type": "1", "change_section": "6", "change_days": "4", "change_reason": "后量子密码"}, {"code": "000062", "name": "深圳华强", "hot_rank": 18, "hot_rank_chg": 6, "stock_cnt": 5796, "price": "28.81", "change": "7.99", "market_id": "33", "circulate_market_value": "30089142000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002298", "name": "中电鑫龙", "hot_rank": 19, "hot_rank_chg": 1, "stock_cnt": 5796, "price": "9.00", "change": "3.57", "market_id": "33", "circulate_market_value": "5987925100.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "泛在电力物联网", "change_pct": -2.19}, {"name": "国产软件", "change_pct": -2.38}, {"name": "锂电池", "change_pct": -2.36}, {"name": "强势人气股", "change_pct": -2.54}, {"name": "人工智能", "change_pct": -2.09}, {"name": "充电桩", "change_pct": -2.2}, {"name": "云计算数据中心", "change_pct": -2.91}, {"name": "军民融合", "change_pct": -3.28}, {"name": "磁悬浮", "change_pct": -1.92}, {"name": "人脸识别", "change_pct": -2.26}, {"name": "水利", "change_pct": -1.65}, {"name": "物联网", "change_pct": -2.3}, {"name": "大数据", "change_pct": -2.29}, {"name": "智慧城市", "change_pct": -2.41}, {"name": "军工", "change_pct": -3.27}, {"name": "PPP", "change_pct": -0.9}, {"name": "新能源汽车", "change_pct": -2.25}, {"name": "储能", "change_pct": -1.97}, {"name": "智慧安防", "change_pct": -2.58}, {"name": "无人机", "change_pct": -3.57}, {"name": "虚拟电厂", "change_pct": -1.71}, {"name": "信创", "change_pct": -2.14}, {"name": "元宇宙", "change_pct": -2.18}, {"name": "东数西算/算力", "change_pct": -2.29}, {"name": "新型城镇化", "change_pct": -1.65}, {"name": "AIGC概念", "change_pct": -2.12}, {"name": "数字乡村", "change_pct": -1.63}, {"name": "华为海思", "change_pct": -2.16}, {"name": "闪存", "change_pct": -4.3}, {"name": "UWB超宽带", "change_pct": -3.32}, {"name": "智慧政务", "change_pct": -1.58}, {"name": "特高压", "change_pct": -1.79}, {"name": "华为云·鲲鹏", "change_pct": -1.79}, {"name": "华为产业链", "change_pct": -2.61}, {"name": "时空大数据", "change_pct": -3.62}, {"name": "服务器", "change_pct": -2.32}, {"name": "智能电网", "change_pct": -2.23}, {"name": "磁电存储", "change_pct": -1.1}, {"name": "军工信息化", "change_pct": -3.83}, {"name": "光纤概念", "change_pct": -4.29}, {"name": "雅江电站概念股", "change_pct": -1.45}]}, {"code": "002197", "name": "证通电子", "hot_rank": 20, "hot_rank_chg": -4, "stock_cnt": 5796, "price": "10.53", "change": "4.05", "market_id": "33", "circulate_market_value": "5623020100.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "国产软件", "change_pct": -2.38}, {"name": "深圳本地股", "change_pct": -1.3}, {"name": "ST摘帽", "change_pct": -1.65}, {"name": "金融科技", "change_pct": -1.72}, {"name": "强势人气股", "change_pct": -2.54}, {"name": "网络安全", "change_pct": -1.75}, {"name": "充电桩", "change_pct": -2.2}, {"name": "云计算数据中心", "change_pct": -2.91}, {"name": "移动支付", "change_pct": -1.07}, {"name": "教育", "change_pct": 0.34}, {"name": "智慧城市", "change_pct": -2.41}, {"name": "粤港澳大湾区", "change_pct": -0.28}, {"name": "LED", "change_pct": -2.9}, {"name": "新能源汽车", "change_pct": -2.25}, {"name": "机器人", "change_pct": -2.66}, {"name": "数字经济", "change_pct": -1.85}, {"name": "国产芯片", "change_pct": -3.13}, {"name": "阿里巴巴概念股", "change_pct": -1.89}, {"name": "腾讯概念股", "change_pct": -1.68}, {"name": "信创", "change_pct": -2.14}, {"name": "NFT", "change_pct": -1.81}, {"name": "东数西算/算力", "change_pct": -2.29}, {"name": "数字乡村", "change_pct": -1.63}, {"name": "教育信息化", "change_pct": -0.92}, {"name": "数字人民币", "change_pct": -1.07}, {"name": "智慧政务", "change_pct": -1.58}, {"name": "医疗信息化", "change_pct": -1.81}, {"name": "华为鸿蒙", "change_pct": -1.21}, {"name": "华为云·鲲鹏", "change_pct": -1.79}, {"name": "智慧灯杆", "change_pct": -2.31}, {"name": "华为产业链", "change_pct": -2.61}, {"name": "算力租赁", "change_pct": -2.58}]}, {"code": "000521", "name": "长虹美菱", "hot_rank": 21, "hot_rank_chg": -4, "stock_cnt": 5796, "price": "5.52", "change": "9.96", "market_id": "33", "circulate_market_value": "4831594500.00", "change_type": "1", "change_section": "2", "change_days": "2", "change_reason": "量子科技", "xgb_concepts": [{"name": "密集调研", "change_pct": -0.49}, {"name": "医疗器械", "change_pct": -1.13}, {"name": "一带一路", "change_pct": -1.05}, {"name": "人工智能", "change_pct": -2.09}, {"name": "冷链", "change_pct": -1.38}, {"name": "小家电", "change_pct": 0.11}, {"name": "白色家电", "change_pct": -0.89}, {"name": "家电", "change_pct": -0.7}, {"name": "破净股", "change_pct": -0.32}, {"name": "智能制造", "change_pct": -2.63}, {"name": "工业互联网", "change_pct": -2.18}, {"name": "独角兽", "change_pct": 0.85}, {"name": "热泵", "change_pct": -1.82}, {"name": "垃圾分类", "change_pct": -1.0}, {"name": "新冠病毒防治", "change_pct": -0.87}, {"name": "C2M", "change_pct": -0.39}, {"name": "生物安全", "change_pct": -0.53}, {"name": "出海龙头", "change_pct": 0.96}]}, {"code": "600722", "name": "金牛化工", "hot_rank": 22, "hot_rank_chg": 32, "stock_cnt": 5796, "price": "12.99", "change": "-9.16", "market_id": "17", "circulate_market_value": "8837352600.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "甲醇", "change_pct": -1.56}, {"name": "强势人气股", "change_pct": -2.54}, {"name": "风电", "change_pct": -1.65}, {"name": "雄安新区", "change_pct": -1.59}, {"name": "煤化工", "change_pct": -1.04}]}, {"code": "002131", "name": "利欧股份", "hot_rank": 23, "hot_rank_chg": -5, "stock_cnt": 5796, "price": "4.24", "change": "-7.62", "market_id": "33", "circulate_market_value": "24824339000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "人工智能", "change_pct": -2.09}, {"name": "云计算数据中心", "change_pct": -2.91}, {"name": "水利", "change_pct": -1.65}, {"name": "直播/短视频", "change_pct": -2.55}, {"name": "大数据", "change_pct": -2.29}, {"name": "园林", "change_pct": -2.57}, {"name": "独角兽", "change_pct": 0.85}, {"name": "小米概念股", "change_pct": -3.07}, {"name": "数字经济", "change_pct": -1.85}, {"name": "腾讯概念股", "change_pct": -1.68}, {"name": "传媒", "change_pct": -1.45}, {"name": "理想汽车概念股", "change_pct": -2.46}, {"name": "第三代半导体", "change_pct": -3.29}, {"name": "快手概念股", "change_pct": -2.31}, {"name": "IGBT", "change_pct": -2.75}, {"name": "虚拟数字人", "change_pct": -2.42}, {"name": "AIGC概念", "change_pct": -2.12}, {"name": "字节跳动概念股", "change_pct": -2.22}, {"name": "氮化镓", "change_pct": -3.23}, {"name": "AI营销", "change_pct": -3.15}, {"name": "华为产业链", "change_pct": -2.61}, {"name": "回购", "change_pct": -2.53}, {"name": "AI大模型/智能体", "change_pct": -1.74}, {"name": "多模态", "change_pct": -2.31}, {"name": "AI视频", "change_pct": -2.56}, {"name": "液冷服务器", "change_pct": -2.93}, {"name": "小红书概念股", "change_pct": -2.63}, {"name": "区块链", "change_pct": -1.52}]}, {"code": "002384", "name": "东山精密", "hot_rank": 24, "hot_rank_chg": 23, "stock_cnt": 5796, "price": "73.04", "change": "-9.36", "market_id": "33", "circulate_market_value": "101256939000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002685", "name": "华东重机", "hot_rank": 25, "hot_rank_chg": 1, "stock_cnt": 5796, "price": "7.93", "change": "3.26", "market_id": "33", "circulate_market_value": "7980107400.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "一带一路", "change_pct": -1.05}, {"name": "强势人气股", "change_pct": -2.54}, {"name": "工业自动化", "change_pct": -3.02}, {"name": "机械", "change_pct": -0.76}, {"name": "智能制造", "change_pct": -2.63}, {"name": "国产芯片", "change_pct": -3.13}, {"name": "信创", "change_pct": -2.14}, {"name": "传感器", "change_pct": -2.97}, {"name": "AI算力芯片", "change_pct": -3.24}]}, {"code": "600198", "name": "大唐电信", "hot_rank": 26, "hot_rank_chg": -13, "stock_cnt": 5796, "price": "8.23", "change": "2.75", "market_id": "17", "circulate_market_value": "10715046900.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "车联网/车路云", "change_pct": -1.98}, {"name": "半导体", "change_pct": -3.83}, {"name": "央企改革", "change_pct": -1.25}, {"name": "5G", "change_pct": -3.87}, {"name": "强势人气股", "change_pct": -2.54}, {"name": "网络安全", "change_pct": -1.75}, {"name": "移动支付", "change_pct": -1.07}, {"name": "人脸识别", "change_pct": -2.26}, {"name": "物联网", "change_pct": -2.3}, {"name": "指纹识别", "change_pct": -3.48}, {"name": "智慧城市", "change_pct": -2.41}, {"name": "国产芯片", "change_pct": -3.13}, {"name": "汽车芯片", "change_pct": -3.13}, {"name": "国企改革", "change_pct": -0.98}, {"name": "卫星互联网", "change_pct": -3.43}, {"name": "IPv6", "change_pct": -0.73}, {"name": "后量子密码", "change_pct": 0.94}]}, {"code": "002428", "name": "云南锗业", "hot_rank": 27, "hot_rank_chg": 25, "stock_cnt": 5796, "price": "71.42", "change": "1.80", "market_id": "33", "circulate_market_value": "46637796000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002042", "name": "华孚时尚", "hot_rank": 28, "hot_rank_chg": 1, "stock_cnt": 5796, "price": "4.20", "change": "-2.09", "market_id": "33", "circulate_market_value": "7159868500.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "股权转让", "change_pct": -1.7}, {"name": "农业种植", "change_pct": -0.29}, {"name": "云计算数据中心", "change_pct": -2.7}, {"name": "纺织服装", "change_pct": -0.26}, {"name": "棉花", "change_pct": 0.37}, {"name": "粤港澳大湾区", "change_pct": -0.22}, {"name": "大农业", "change_pct": -0.6}, {"name": "东数西算/算力", "change_pct": -2.11}, {"name": "供销社", "change_pct": -0.56}, {"name": "职业教育", "change_pct": 0.15}, {"name": "C2M", "change_pct": -0.34}]}, {"code": "000711", "name": "京蓝科技", "hot_rank": 29, "hot_rank_chg": 55, "stock_cnt": 5796, "price": "4.48", "change": "10.07", "market_id": "33", "circulate_market_value": "10559426600.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "铟靶新材", "xgb_concepts": [{"name": "股权转让", "change_pct": -1.7}, {"name": "ST摘帽", "change_pct": -1.53}, {"name": "物联网", "change_pct": -2.13}, {"name": "大数据", "change_pct": -2.09}, {"name": "固废处理", "change_pct": -1.17}, {"name": "智慧城市", "change_pct": -2.25}, {"name": "有色 · 锌", "change_pct": 0.41}, {"name": "有色金属", "change_pct": -1.54}, {"name": "PPP", "change_pct": -0.9}, {"name": "环保", "change_pct": -1.72}, {"name": "土壤修复", "change_pct": -1.4}, {"name": "磷化铟", "change_pct": -0.71}]}, {"code": "002281", "name": "光迅科技", "hot_rank": 30, "hot_rank_chg": 16, "stock_cnt": 5796, "price": "105.05", "change": "-6.21", "market_id": "33", "circulate_market_value": "82572425000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600120", "name": "浙江东方", "hot_rank": 31, "hot_rank_chg": -4, "stock_cnt": 5796, "price": "4.81", "change": "4.57", "market_id": "17", "circulate_market_value": "16427985000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "债转股 · AMC", "change_pct": -0.47}, {"name": "期货概念", "change_pct": -0.4}, {"name": "量子通信", "change_pct": -1.18}, {"name": "浙江国企改革", "change_pct": -0.62}, {"name": "信托", "change_pct": 0.44}, {"name": "破净股", "change_pct": -0.27}, {"name": "独角兽", "change_pct": 0.85}, {"name": "大金融", "change_pct": -0.4}, {"name": "国企改革", "change_pct": -0.93}, {"name": "供应链金融", "change_pct": -0.63}, {"name": "DeepSeek概念股", "change_pct": -2.17}]}, {"code": "300502", "name": "新易盛", "hot_rank": 32, "hot_rank_chg": 12, "stock_cnt": 5796, "price": "178.35", "change": "-9.22", "market_id": "33", "circulate_market_value": "223830170000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "300308", "name": "中际旭创", "hot_rank": 33, "hot_rank_chg": -8, "stock_cnt": 5796, "price": "407.55", "change": "-7.35", "market_id": "33", "circulate_market_value": "450194480000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002195", "name": "岩山科技", "hot_rank": 34, "hot_rank_chg": 124, "stock_cnt": 5796, "price": "5.70", "change": "10.04", "market_id": "33", "circulate_market_value": "32010251000.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "脑机接口", "xgb_concepts": [{"name": "国产软件", "change_pct": -2.13}, {"name": "无人驾驶", "change_pct": -2.74}, {"name": "人工智能", "change_pct": -1.93}, {"name": "网络安全", "change_pct": -1.48}, {"name": "大数据", "change_pct": -2.09}, {"name": "脑科学/脑机接口", "change_pct": -0.89}, {"name": "百度概念股", "change_pct": -1.12}, {"name": "阿里巴巴概念股", "change_pct": -1.74}, {"name": "腾讯概念股", "change_pct": -1.52}, {"name": "字节跳动概念股", "change_pct": -2.1}, {"name": "华为鸿蒙", "change_pct": -1.04}, {"name": "自动刹车", "change_pct": -3.1}, {"name": "AI PC", "change_pct": -3.19}, {"name": "华为产业链", "change_pct": -2.45}, {"name": "AI大模型/智能体", "change_pct": -1.57}, {"name": "短剧/互动影游", "change_pct": -2.05}, {"name": "AI医疗", "change_pct": -0.5}, {"name": "区块链", "change_pct": -1.34}]}, {"code": "688795", "name": "摩尔线程", "hot_rank": 35, "hot_rank_chg": 10, "stock_cnt": 5796, "price": "282.11", "change": "3.50", "market_id": "17", "circulate_market_value": "68244202000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002578", "name": "闽发铝业", "hot_rank": 36, "hot_rank_chg": 151, "stock_cnt": 5796, "price": "4.54", "change": "9.93", "market_id": "33", "circulate_market_value": "3909678000.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "液冷铝材", "xgb_concepts": [{"name": "有色 · 铝", "change_pct": -1.14}, {"name": "一带一路", "change_pct": -0.98}, {"name": "强势人气股", "change_pct": -2.41}, {"name": "福建自贸/海西概念", "change_pct": -0.17}, {"name": "光伏", "change_pct": -1.97}, {"name": "有色金属", "change_pct": -1.54}, {"name": "新能源汽车", "change_pct": -2.11}, {"name": "新能源车零部件", "change_pct": -2.33}, {"name": "自贸区", "change_pct": -0.27}, {"name": "液冷服务器", "change_pct": -2.76}]}, {"code": "603118", "name": "共进股份", "hot_rank": 37, "hot_rank_chg": 269, "stock_cnt": 5796, "price": "15.53", "change": "9.99", "market_id": "17", "circulate_market_value": "12226402600.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "算力"}, {"code": "000525", "name": "红太阳", "hot_rank": 38, "hot_rank_chg": 22, "stock_cnt": 5796, "price": "5.44", "change": "3.82", "market_id": "33", "circulate_market_value": "6047974400.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "强势人气股", "change_pct": -2.41}, {"name": "草铵膦", "change_pct": 0.36}, {"name": "农药", "change_pct": -0.98}, {"name": "长寿药NMN", "change_pct": 1.98}, {"name": "大农业", "change_pct": -0.6}, {"name": "虫害防治", "change_pct": -0.63}]}, {"code": "002246", "name": "北化股份", "hot_rank": 39, "hot_rank_chg": 26, "stock_cnt": 5796, "price": "22.13", "change": "-10.00", "market_id": "33", "circulate_market_value": "12150140000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "603038", "name": "华立股份", "hot_rank": 40, "hot_rank_chg": -19, "stock_cnt": 5796, "price": "14.37", "change": "10.03", "market_id": "17", "circulate_market_value": "3860890000.00", "change_type": "1", "change_section": "2", "change_days": "2", "change_reason": "量子科技"}, {"code": "600127", "name": "金健米业", "hot_rank": 41, "hot_rank_chg": 1, "stock_cnt": 5796, "price": "8.72", "change": "-7.92", "market_id": "17", "circulate_market_value": "5596349700.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "乳业（奶粉）", "change_pct": 1.93}, {"name": "农业种植", "change_pct": -0.29}, {"name": "湖南国企改革", "change_pct": -1.4}, {"name": "乡村振兴", "change_pct": -0.57}, {"name": "休闲食品", "change_pct": 0.67}, {"name": "食品", "change_pct": 0.56}, {"name": "食品安全", "change_pct": -1.83}, {"name": "社区团购", "change_pct": 0.57}, {"name": "大农业", "change_pct": -0.6}, {"name": "预制菜", "change_pct": 0.25}, {"name": "人造肉", "change_pct": -0.08}, {"name": "国企改革", "change_pct": -0.93}]}, {"code": "003040", "name": "楚天龙", "hot_rank": 42, "hot_rank_chg": -2, "stock_cnt": 5796, "price": "15.27", "change": "6.41", "market_id": "33", "circulate_market_value": "6976103400.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002148", "name": "北纬科技", "hot_rank": 43, "hot_rank_chg": 27, "stock_cnt": 5796, "price": "8.09", "change": "-10.01", "market_id": "33", "circulate_market_value": "3648805300.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "车联网/车路云", "change_pct": -1.8}, {"name": "手游", "change_pct": -1.85}, {"name": "强势人气股", "change_pct": -2.41}, {"name": "游戏", "change_pct": -2.01}, {"name": "物联网", "change_pct": -2.13}, {"name": "机器人", "change_pct": -2.53}, {"name": "无人机", "change_pct": -3.43}, {"name": "国产芯片", "change_pct": -2.94}, {"name": "5G消息/RCS", "change_pct": -3.11}, {"name": "低空经济", "change_pct": -3.07}, {"name": "无人物流车", "change_pct": -2.87}]}, {"code": "600206", "name": "有研新材", "hot_rank": 44, "hot_rank_chg": 33, "stock_cnt": 5796, "price": "41.48", "change": "-0.81", "market_id": "17", "circulate_market_value": "35115032000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "000409", "name": "云鼎科技", "hot_rank": 45, "hot_rank_chg": 4, "stock_cnt": 5796, "price": "10.71", "change": "2.29", "market_id": "33", "circulate_market_value": "6330762400.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "国产软件", "change_pct": -2.13}, {"name": "5G", "change_pct": -3.69}, {"name": "强势人气股", "change_pct": -2.41}, {"name": "人工智能", "change_pct": -1.93}, {"name": "云计算数据中心", "change_pct": -2.7}, {"name": "北斗导航", "change_pct": -3.44}, {"name": "军民融合", "change_pct": -3.12}, {"name": "山东国企改革", "change_pct": -0.91}, {"name": "军工", "change_pct": -3.14}, {"name": "智能制造", "change_pct": -2.49}, {"name": "工业互联网", "change_pct": -2.03}, {"name": "数字经济", "change_pct": -1.67}, {"name": "腾讯概念股", "change_pct": -1.52}, {"name": "华为昇腾", "change_pct": -2.7}, {"name": "东数西算/算力", "change_pct": -2.11}, {"name": "数据要素", "change_pct": -2.14}, {"name": "国企改革", "change_pct": -0.93}, {"name": "华为鸿蒙", "change_pct": -1.04}, {"name": "华为产业链", "change_pct": -2.45}, {"name": "煤矿安全", "change_pct": -1.56}, {"name": "时空大数据", "change_pct": -3.43}, {"name": "AI大模型/智能体", "change_pct": -1.57}, {"name": "智能电网", "change_pct": -2.06}, {"name": "多模态", "change_pct": -2.18}]}, {"code": "002407", "name": "多氟多", "hot_rank": 46, "hot_rank_chg": 61, "stock_cnt": 5796, "price": "19.49", "change": "-8.80", "market_id": "33", "circulate_market_value": "21067098000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "603030", "name": "全筑股份", "hot_rank": 47, "hot_rank_chg": 4, "stock_cnt": 5796, "price": "2.87", "change": "-8.31", "market_id": "17", "circulate_market_value": "3779599200.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "跨境电商", "change_pct": -0.69}, {"name": "长三角一体化", "change_pct": -0.55}, {"name": "强势人气股", "change_pct": -2.41}, {"name": "装修装饰", "change_pct": -0.41}, {"name": "装配式建筑", "change_pct": -0.62}, {"name": "建筑节能", "change_pct": -2.33}, {"name": "新型城镇化", "change_pct": -1.59}, {"name": "光刻机（胶）", "change_pct": -5.47}, {"name": "旧改", "change_pct": -1.03}]}, {"code": "300324", "name": "旋极信息", "hot_rank": 48, "hot_rank_chg": -12, "stock_cnt": 5796, "price": "6.25", "change": "-1.88", "market_id": "33", "circulate_market_value": "10687395900.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "泛在电力物联网", "change_pct": -2.0}, {"name": "数字孪生", "change_pct": -1.91}, {"name": "半导体", "change_pct": -3.65}, {"name": "国产软件", "change_pct": -2.13}, {"name": "人工智能", "change_pct": -1.93}, {"name": "网络安全", "change_pct": -1.48}, {"name": "云计算数据中心", "change_pct": -2.7}, {"name": "大飞机", "change_pct": -3.37}, {"name": "北斗导航", "change_pct": -3.44}, {"name": "军民融合", "change_pct": -3.12}, {"name": "京津冀", "change_pct": -1.03}, {"name": "物联网", "change_pct": -2.13}, {"name": "大数据", "change_pct": -2.09}, {"name": "智慧城市", "change_pct": -2.25}, {"name": "电子发票", "change_pct": -1.28}, {"name": "军工", "change_pct": -3.14}, {"name": "无人机", "change_pct": -3.43}, {"name": "智能制造", "change_pct": -2.49}, {"name": "工业互联网", "change_pct": -2.03}, {"name": "独角兽", "change_pct": 0.85}, {"name": "数字经济", "change_pct": -1.67}, {"name": "国产芯片", "change_pct": -2.94}, {"name": "腾讯概念股", "change_pct": -1.52}, {"name": "信创", "change_pct": -1.89}, {"name": "BIPV概念", "change_pct": -0.84}, {"name": "航天", "change_pct": -3.63}, {"name": "数字人民币", "change_pct": -0.84}, {"name": "智慧政务", "change_pct": -1.37}, {"name": "医疗信息化", "change_pct": -1.63}, {"name": "云游戏", "change_pct": -1.57}, {"name": "华为产业链", "change_pct": -2.45}, {"name": "物理AI", "change_pct": -3.22}, {"name": "时空大数据", "change_pct": -3.43}, {"name": "AI算力芯片", "change_pct": -3.05}, {"name": "军工信息化", "change_pct": -3.64}, {"name": "财税改革", "change_pct": -0.79}, {"name": "区块链", "change_pct": -1.34}]}, {"code": "300339", "name": "润和软件", "hot_rank": 49, "hot_rank_chg": -16, "stock_cnt": 5796, "price": "40.15", "change": "-5.33", "market_id": "33", "circulate_market_value": "31216343000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002724", "name": "海洋王", "hot_rank": 50, "hot_rank_chg": 58, "stock_cnt": 5796, "price": "9.26", "change": "-10.01", "market_id": "33", "circulate_market_value": "5251643600.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "石墨烯", "change_pct": -2.56}, {"name": "军民融合", "change_pct": -3.12}, {"name": "物联网", "change_pct": -2.13}, {"name": "LED", "change_pct": -2.75}, {"name": "军工", "change_pct": -3.14}, {"name": "智慧灯杆", "change_pct": -2.09}, {"name": "海洋经济", "change_pct": -2.15}]}, {"code": "688825", "name": "长鑫科技", "hot_rank": 52, "hot_rank_chg": -14, "stock_cnt": 5796, "price": "38.44", "change": "-2.19", "market_id": "17", "circulate_market_value": "173096820000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600895", "name": "张江高科", "hot_rank": 53, "hot_rank_chg": -30, "stock_cnt": 5796, "price": "28.28", "change": "-9.99", "market_id": "17", "circulate_market_value": "43796940000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600103", "name": "青山纸业", "hot_rank": 54, "hot_rank_chg": 87, "stock_cnt": 5796, "price": "3.21", "change": "-1.23", "market_id": "17", "circulate_market_value": "7101576200.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "造纸", "change_pct": 0.15}, {"name": "强势人气股", "change_pct": -2.41}, {"name": "云计算数据中心", "change_pct": -2.7}, {"name": "光通信", "change_pct": -4.63}, {"name": "林业", "change_pct": -0.89}, {"name": "军民融合", "change_pct": -3.12}, {"name": "军工", "change_pct": -3.14}, {"name": "人造肉", "change_pct": -0.08}]}, {"code": "000417", "name": "合百集团", "hot_rank": 55, "hot_rank_chg": 14, "stock_cnt": 5796, "price": "6.62", "change": "7.12", "market_id": "33", "circulate_market_value": "5157161700.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "跨境电商", "change_pct": -0.69}, {"name": "新零售", "change_pct": 1.06}, {"name": "人工智能", "change_pct": -1.93}, {"name": "安徽国企改革", "change_pct": -0.45}, {"name": "充电桩", "change_pct": -2.05}, {"name": "直播/短视频", "change_pct": -2.4}, {"name": "冷链", "change_pct": -1.29}, {"name": "新能源汽车", "change_pct": -2.11}, {"name": "国企改革", "change_pct": -0.93}, {"name": "地摊经济", "change_pct": 0.41}, {"name": "首发经济", "change_pct": 0.75}]}, {"code": "300394", "name": "天孚通信", "hot_rank": 56, "hot_rank_chg": 34, "stock_cnt": 5796, "price": "130.32", "change": "-6.95", "market_id": "33", "circulate_market_value": "141980220000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600584", "name": "长电科技", "hot_rank": 57, "hot_rank_chg": 14, "stock_cnt": 5796, "price": "56.48", "change": "-3.45", "market_id": "17", "circulate_market_value": "101066135000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "000678", "name": "襄阳轴承", "hot_rank": 58, "hot_rank_chg": 17, "stock_cnt": 5796, "price": "15.76", "change": "-5.51", "market_id": "33", "circulate_market_value": "7248078000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "300570", "name": "太辰光", "hot_rank": 59, "hot_rank_chg": 91, "stock_cnt": 5796, "price": "133.24", "change": "-0.81", "market_id": "33", "circulate_market_value": "25432170000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002104", "name": "恒宝股份", "hot_rank": 60, "hot_rank_chg": -17, "stock_cnt": 5796, "price": "10.61", "change": "3.71", "market_id": "33", "circulate_market_value": "6446865700.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "车联网/车路云", "change_pct": -1.8}, {"name": "一带一路", "change_pct": -0.98}, {"name": "金融科技", "change_pct": -1.51}, {"name": "移动支付", "change_pct": -0.85}, {"name": "物联网", "change_pct": -2.13}, {"name": "数字经济", "change_pct": -1.67}, {"name": "电子身份证", "change_pct": -0.9}, {"name": "ETC", "change_pct": -1.55}, {"name": "数字人民币", "change_pct": -0.84}, {"name": "智慧政务", "change_pct": -1.37}, {"name": "eSIM", "change_pct": -2.14}, {"name": "华为产业链", "change_pct": -2.45}, {"name": "区块链", "change_pct": -1.34}, {"name": "RWA", "change_pct": -0.95}]}, {"code": "002771", "name": "真视通", "hot_rank": 61, "hot_rank_chg": -4, "stock_cnt": 5796, "price": "15.83", "change": "2.53", "market_id": "33", "circulate_market_value": "2858777000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002212", "name": "天融信", "hot_rank": 62, "hot_rank_chg": 69, "stock_cnt": 5796, "price": "6.52", "change": "2.35", "market_id": "33", "circulate_market_value": "7607856700.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "车联网/车路云", "change_pct": -1.8}, {"name": "国产软件", "change_pct": -2.13}, {"name": "一带一路", "change_pct": -0.98}, {"name": "量子通信", "change_pct": -1.18}, {"name": "人工智能", "change_pct": -1.93}, {"name": "网络安全", "change_pct": -1.48}, {"name": "云计算数据中心", "change_pct": -2.7}, {"name": "物联网", "change_pct": -2.13}, {"name": "大数据", "change_pct": -2.09}, {"name": "破净股", "change_pct": -0.27}, {"name": "数字经济", "change_pct": -1.67}, {"name": "国产芯片", "change_pct": -2.94}, {"name": "阿里巴巴概念股", "change_pct": -1.74}, {"name": "腾讯概念股", "change_pct": -1.52}, {"name": "信创", "change_pct": -1.89}, {"name": "华为昇腾", "change_pct": -2.7}, {"name": "跨境支付", "change_pct": -0.9}, {"name": "web3.0", "change_pct": -2.49}, {"name": "数字人民币", "change_pct": -0.84}, {"name": "智慧政务", "change_pct": -1.37}, {"name": "华为鸿蒙", "change_pct": -1.04}, {"name": "华为云·鲲鹏", "change_pct": -1.56}, {"name": "卫星互联网", "change_pct": -3.43}, {"name": "智慧灯杆", "change_pct": -2.09}, {"name": "华为产业链", "change_pct": -2.45}, {"name": "后量子密码", "change_pct": 0.94}, {"name": "AI大模型/智能体", "change_pct": -1.57}, {"name": "智能电网", "change_pct": -2.06}, {"name": "低空经济", "change_pct": -3.07}, {"name": "量子计算", "change_pct": -3.4}, {"name": "财税改革", "change_pct": -0.79}, {"name": "DeepSeek概念股", "change_pct": -2.17}]}, {"code": "600171", "name": "上海贝岭", "hot_rank": 63, "hot_rank_chg": -32, "stock_cnt": 5796, "price": "21.83", "change": "0.93", "market_id": "17", "circulate_market_value": "15475796000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600715", "name": "文投控股", "hot_rank": 64, "hot_rank_chg": 9, "stock_cnt": 5796, "price": "2.07", "change": "-7.17", "market_id": "17", "circulate_market_value": "5925110500.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "手游", "change_pct": -1.85}, {"name": "强势人气股", "change_pct": -2.41}, {"name": "游戏", "change_pct": -2.01}, {"name": "影视", "change_pct": -3.05}, {"name": "低价股", "change_pct": -0.9}, {"name": "国企改革", "change_pct": -0.93}, {"name": "短剧/互动影游", "change_pct": -2.05}, {"name": "AI视频", "change_pct": -2.43}]}, {"code": "600186", "name": "莲花控股", "hot_rank": 65, "hot_rank_chg": 30, "stock_cnt": 5796, "price": "9.49", "change": "-7.14", "market_id": "17", "circulate_market_value": "16978922000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "调味品", "change_pct": 0.89}, {"name": "纯碱", "change_pct": -0.97}, {"name": "食品", "change_pct": 0.56}, {"name": "土壤修复", "change_pct": -1.4}, {"name": "东数西算/算力", "change_pct": -2.11}, {"name": "OpenClaw概念", "change_pct": -2.03}, {"name": "算力租赁", "change_pct": -2.38}, {"name": "DeepSeek概念股", "change_pct": -2.17}]}, {"code": "603986", "name": "兆易创新", "hot_rank": 66, "hot_rank_chg": 34, "stock_cnt": 5796, "price": "217.50", "change": "-6.21", "market_id": "17", "circulate_market_value": "145881240000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600487", "name": "亨通光电", "hot_rank": 67, "hot_rank_chg": 52, "stock_cnt": 5796, "price": "37.50", "change": "-6.23", "market_id": "17", "circulate_market_value": "92011735000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "603960", "name": "克来机电", "hot_rank": 68, "hot_rank_chg": 46, "stock_cnt": 5796, "price": "16.52", "change": "-9.97", "market_id": "17", "circulate_market_value": "4331509300.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "688836", "name": "宇树科技", "hot_rank": 69, "hot_rank_chg": 19, "stock_cnt": 5796, "price": "701.00", "change": "-1.13", "market_id": "17", "circulate_market_value": "21091492000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "000995", "name": "皇台酒业", "hot_rank": 70, "hot_rank_chg": 4, "stock_cnt": 5796, "price": "18.00", "change": "6.26", "market_id": "33", "circulate_market_value": "3193344000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600641", "name": "先导基电", "hot_rank": 71, "hot_rank_chg": 31, "stock_cnt": 5796, "price": "30.82", "change": "-7.03", "market_id": "17", "circulate_market_value": "28682014000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600371", "name": "万向德农", "hot_rank": 72, "hot_rank_chg": -31, "stock_cnt": 5796, "price": "13.79", "change": "3.61", "market_id": "17", "circulate_market_value": "4034650600.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002703", "name": "浙江世宝", "hot_rank": 73, "hot_rank_chg": 128, "stock_cnt": 5796, "price": "14.29", "change": "-10.01", "market_id": "33", "circulate_market_value": "8374627000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "000823", "name": "超声电子", "hot_rank": 75, "hot_rank_chg": 51, "stock_cnt": 5796, "price": "19.16", "change": "-4.53", "market_id": "33", "circulate_market_value": "11398900300.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "601899", "name": "紫金矿业", "hot_rank": 76, "hot_rank_chg": 2, "stock_cnt": 5796, "price": "24.14", "change": "0.37", "market_id": "17", "circulate_market_value": "497327290000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "000938", "name": "紫光股份", "hot_rank": 77, "hot_rank_chg": 39, "stock_cnt": 5796, "price": "25.42", "change": "-0.59", "market_id": "33", "circulate_market_value": "72731648000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002708", "name": "光洋股份", "hot_rank": 78, "hot_rank_chg": 21, "stock_cnt": 5796, "price": "26.70", "change": "-1.29", "market_id": "33", "circulate_market_value": "14362906000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002165", "name": "红宝丽", "hot_rank": 79, "hot_rank_chg": 92, "stock_cnt": 5796, "price": "6.25", "change": "-7.00", "market_id": "33", "circulate_market_value": "4541256100.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "冷链", "change_pct": -1.29}, {"name": "装配式建筑", "change_pct": -0.62}, {"name": "风电", "change_pct": -1.55}, {"name": "环氧丙烷", "change_pct": -1.99}, {"name": "乡村振兴", "change_pct": -0.57}, {"name": "建筑节能", "change_pct": -2.33}, {"name": "旧改", "change_pct": -1.03}]}, {"code": "600467", "name": "好当家", "hot_rank": 80, "hot_rank_chg": 29, "stock_cnt": 5796, "price": "2.98", "change": "-9.97", "market_id": "17", "circulate_market_value": "4353763000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "中药", "change_pct": 0.1}, {"name": "强势人气股", "change_pct": -2.41}, {"name": "冷链", "change_pct": -1.29}, {"name": "医药", "change_pct": -0.51}, {"name": "食品", "change_pct": 0.56}, {"name": "食品安全", "change_pct": -1.83}, {"name": "预制菜", "change_pct": 0.25}, {"name": "水产养殖", "change_pct": -1.62}, {"name": "海洋经济", "change_pct": -2.15}]}, {"code": "600619", "name": "海立股份", "hot_rank": 81, "hot_rank_chg": -20, "stock_cnt": 5796, "price": "15.05", "change": "-9.99", "market_id": "17", "circulate_market_value": "11877080700.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "601398", "name": "工商银行", "hot_rank": 82, "hot_rank_chg": 9, "stock_cnt": 5796, "price": "9.03", "change": "-1.42", "market_id": "17", "circulate_market_value": "2434598300000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "社保重仓", "change_pct": 0.18}, {"name": "高股息", "change_pct": 0.81}, {"name": "银行", "change_pct": -0.61}, {"name": "白马股", "change_pct": 0.42}, {"name": "破净股", "change_pct": -0.27}, {"name": "大金融", "change_pct": -0.4}]}, {"code": "301313", "name": "凡拓数创", "hot_rank": 83, "hot_rank_chg": 34, "stock_cnt": 5796, "price": "80.18", "change": "0.33", "market_id": "33", "circulate_market_value": "6308082500.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "300077", "name": "国民技术", "hot_rank": 84, "hot_rank_chg": 48, "stock_cnt": 5796, "price": "18.10", "change": "3.36", "market_id": "33", "circulate_market_value": "10354039100.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "603324", "name": "盛剑科技", "hot_rank": 85, "hot_rank_chg": 44, "stock_cnt": 5796, "price": "28.50", "change": "-10.01", "market_id": "17", "circulate_market_value": "4157535000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600261", "name": "阳光照明", "hot_rank": 86, "hot_rank_chg": 76, "stock_cnt": 5796, "price": "3.52", "change": "-9.97", "market_id": "17", "circulate_market_value": "4699386400.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "氢能源/燃料电池", "change_pct": -2.17}, {"name": "物联网", "change_pct": -2.13}, {"name": "LED", "change_pct": -2.75}, {"name": "卫星互联网", "change_pct": -3.43}]}, {"code": "600667", "name": "太极实业", "hot_rank": 87, "hot_rank_chg": 175, "stock_cnt": 5796, "price": "11.82", "change": "-4.29", "market_id": "17", "circulate_market_value": "24722029000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "长三角一体化", "change_pct": -0.55}, {"name": "半导体", "change_pct": -3.65}, {"name": "光伏", "change_pct": -1.97}, {"name": "风电", "change_pct": -1.55}, {"name": "江苏国企改革", "change_pct": -0.83}, {"name": "国产芯片", "change_pct": -2.94}, {"name": "BIPV概念", "change_pct": -0.84}, {"name": "内存", "change_pct": -3.88}, {"name": "国企改革", "change_pct": -0.93}, {"name": "闪存", "change_pct": -4.06}, {"name": "中芯国际概念股", "change_pct": -3.34}]}, {"code": "601138", "name": "工业富联", "hot_rank": 88, "hot_rank_chg": 46, "stock_cnt": 5796, "price": "37.71", "change": "-8.67", "market_id": "17", "circulate_market_value": "748320720000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002173", "name": "创新医疗", "hot_rank": 89, "hot_rank_chg": 103, "stock_cnt": 5796, "price": "17.25", "change": "10.01", "market_id": "33", "circulate_market_value": "7259921800.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": ""}, {"code": "603893", "name": "瑞芯微", "hot_rank": 90, "hot_rank_chg": 13, "stock_cnt": 5796, "price": "221.09", "change": "-1.65", "market_id": "17", "circulate_market_value": "93598175000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "300366", "name": "创意信息", "hot_rank": 91, "hot_rank_chg": -72, "stock_cnt": 5796, "price": "7.33", "change": "-11.47", "market_id": "33", "circulate_market_value": "3702913800.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "泛在电力物联网", "change_pct": -2.0}, {"name": "国产软件", "change_pct": -2.13}, {"name": "股权转让", "change_pct": -1.7}, {"name": "5G", "change_pct": -3.69}, {"name": "ST摘帽", "change_pct": -1.53}, {"name": "网络安全", "change_pct": -1.48}, {"name": "云计算数据中心", "change_pct": -2.7}, {"name": "军民融合", "change_pct": -3.12}, {"name": "物联网", "change_pct": -2.13}, {"name": "大数据", "change_pct": -2.09}, {"name": "智慧城市", "change_pct": -2.25}, {"name": "复牌股", "change_pct": -7.59}, {"name": "军工", "change_pct": -3.14}, {"name": "智能制造", "change_pct": -2.49}, {"name": "工业互联网", "change_pct": -2.03}, {"name": "数字经济", "change_pct": -1.67}, {"name": "国产操作系统", "change_pct": -1.66}, {"name": "阿里巴巴概念股", "change_pct": -1.74}, {"name": "毫米波通信", "change_pct": -3.8}, {"name": "全息概念", "change_pct": -2.61}, {"name": "信创", "change_pct": -1.89}, {"name": "华为昇腾", "change_pct": -2.7}, {"name": "数据要素", "change_pct": -2.14}, {"name": "数字乡村", "change_pct": -1.5}, {"name": "华为云·鲲鹏", "change_pct": -1.56}, {"name": "卫星互联网", "change_pct": -3.43}, {"name": "华为产业链", "change_pct": -2.45}, {"name": "AI大模型/智能体", "change_pct": -1.57}, {"name": "智能电网", "change_pct": -2.06}, {"name": "智谱AI", "change_pct": -2.61}, {"name": "区块链", "change_pct": -1.34}]}, {"code": "002081", "name": "金螳螂", "hot_rank": 92, "hot_rank_chg": 14, "stock_cnt": 5796, "price": "4.35", "change": "-3.12", "market_id": "33", "circulate_market_value": "11512069500.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "强势人气股", "change_pct": -2.41}, {"name": "装修装饰", "change_pct": -0.41}, {"name": "装配式建筑", "change_pct": -0.62}, {"name": "破净股", "change_pct": -0.27}, {"name": "航天", "change_pct": -3.63}, {"name": "旧改", "change_pct": -1.03}]}, {"code": "300750", "name": "宁德时代", "hot_rank": 93, "hot_rank_chg": -31, "stock_cnt": 5796, "price": "203.85", "change": "-0.57", "market_id": "33", "circulate_market_value": "868569400000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "003029", "name": "吉大正元", "hot_rank": 94, "hot_rank_chg": -55, "stock_cnt": 5796, "price": "23.20", "change": "6.03", "market_id": "33", "circulate_market_value": "4073526500.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002436", "name": "兴森科技", "hot_rank": 95, "hot_rank_chg": 3, "stock_cnt": 5796, "price": "29.77", "change": "-7.49", "market_id": "33", "circulate_market_value": "45188733000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "300139", "name": "晓程科技", "hot_rank": 96, "hot_rank_chg": 244, "stock_cnt": 5796, "price": "36.99", "change": "4.43", "market_id": "33", "circulate_market_value": "8643054700.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002959", "name": "小熊电器", "hot_rank": 97, "hot_rank_chg": -30, "stock_cnt": 5796, "price": "41.27", "change": "7.33", "market_id": "33", "circulate_market_value": "5769314500.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "000636", "name": "风华高科", "hot_rank": 98, "hot_rank_chg": 93, "stock_cnt": 5796, "price": "30.40", "change": "-4.22", "market_id": "33", "circulate_market_value": "34883695000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002093", "name": "国脉科技", "hot_rank": 99, "hot_rank_chg": 215, "stock_cnt": 5796, "price": "7.82", "change": "4.69", "market_id": "33", "circulate_market_value": "7868575000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "车联网/车路云", "change_pct": -1.8}, {"name": "精准医疗", "change_pct": -0.79}, {"name": "5G", "change_pct": -3.69}, {"name": "云计算数据中心", "change_pct": -2.7}, {"name": "养老产业", "change_pct": -0.22}, {"name": "福建自贸/海西概念", "change_pct": -0.17}, {"name": "物联网", "change_pct": -2.13}, {"name": "教育", "change_pct": 0.5}, {"name": "脑科学/脑机接口", "change_pct": -0.89}, {"name": "数字经济", "change_pct": -1.67}, {"name": "职业教育", "change_pct": 0.15}, {"name": "智慧政务", "change_pct": -1.37}, {"name": "6G", "change_pct": -3.86}, {"name": "华为鸿蒙", "change_pct": -1.04}, {"name": "IPv6", "change_pct": -0.73}, {"name": "华为产业链", "change_pct": -2.45}, {"name": "自贸区", "change_pct": -0.27}, {"name": "AI大模型/智能体", "change_pct": -1.57}, {"name": "区块链", "change_pct": -1.34}]}, {"code": "603083", "name": "剑桥科技", "hot_rank": 100, "hot_rank_chg": 28, "stock_cnt": 5796, "price": "97.09", "change": "-9.06", "market_id": "17", "circulate_market_value": "26756875000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}];
const LIMIT_UP_POOL = [];
const RISK_STOCKS = {"688130": "[立案调查] 晶华微：晶华微关于立案调查进展暨风险提示公告", "688613": "[立案调查] 奥精医疗：奥精医疗：关于立案调查进展暨风险提示公告", "920964": "[立案调查] [临时公告]润农节水:关于公司董事、常务副总经理被立案调查和留置的公告", "524990": "[立案调查] 26宏桂02：申万宏源证券有限公司关于广西宏桂资本运营集团有限公司高级管理人员被", "524505": "[立案调查] 25宏桂01：申万宏源证券有限公司关于广西宏桂资本运营集团有限公司高级管理人员被", "524784": "[立案调查] 26宏桂01：申万宏源证券有限公司关于广西宏桂资本运营集团有限公司高级管理人员被", "524583": "[立案调查] 25宏桂02：申万宏源证券有限公司关于广西宏桂资本运营集团有限公司高级管理人员被", "300347": "[立案调查] 泰格医药：关于公司实际控制人被中国证券监督管理委员会立案调查的进展公告", "688121": "[立案调查] *ST卓然：关于公司立案调查进展暨退市风险提示公告", "002731": "[立案调查] *ST萃华：关于立案调查进展暨未在规定期限内披露定期报告暨股票可能被终止上市的第", "603922": "[立案调查] ST金鸿顺：金鸿顺关于立案调查进展暨风险提示公告", "603199": "[立案调查] 九华旅游：九华旅游关于副总经理被立案审查调查并留置的公告", "301139": "[立案调查] 元道通信：关于立案调查进展暨风险提示的公告", "688496": "[立案调查] 清越科技：清越科技关于立案调查进展暨风险提示公告", "603008": "[立案调查] 喜临门：喜临门健康睡眠科技股份公司关于立案调查进展暨风险提示公告", "524341": "[立案调查] 25蓉环KV2：东方金诚国际信用评估有限公司关于成都环境投资集团有限公司副董事长", "524488": "[立案调查] 25蓉环YK1：东方金诚国际信用评估有限公司关于成都环境投资集团有限公司副董事长", "920305": "[立案调查] [临时公告]*ST云创:关于公司股票可能被终止上市暨立案调查进展的第六次风险提示", "000638": "[立案调查] *ST万方：关于立案调查进展暨风险提示公告", "524256": "[立案调查] 25蓉环G1：关于成都环境投资集团有限公司副董事长、董事会秘书接受立案调查与留置", "524697": "[立案调查] 26蓉环V1：关于成都环境投资集团有限公司副董事长、董事会秘书接受立案调查与留置", "920370": "[立案调查] [临时公告]新安洁:关于董事长被立案调查和留置的公告", "603169": "[立案调查] 兰石重装：兰石重装关于公司副总经理被留置并立案调查的公告", "300391": "[立案调查] *ST长药：关于立案调查进展暨风险提示公告", "300344": "[立案调查] ST立方：关于立案调查事项进展暨风险提示的公告", "600581": "[立案调查] 八一钢铁：八一钢铁关于中国证券监督管理委员会对控股股东立案调查的公告", "603388": "[立案调查] *ST元成：元成环境股份有限公司关于立案调查进展暨风险提示公告", "300379": "[立案调查] *ST东通：关于立案调查进展暨风险提示公告", "688692": "[立案调查] 达梦数据：关于公司董事兼高级副总经理被立案调查的公告", "000851": "[立案调查] *ST高鸿：关于立案调查进展暨风险提示公告", "300900": "[立案调查] 广联航空：中证鹏元关于关注广联航空工业股份有限公司控股股东、实际控制人、董事长被", "300276": "[立案调查] 三丰智能：关于公司董事被立案调查的公告", "600200": "[立案调查] *ST苏吴：江苏吴中医药发展股份有限公司关于立案调查进展暨风险提示公告", "920023": "[行政处罚事先告知书] [临时公告]*ST田野:关于公司及相关当事人收到中国证券监督管理委员会广西监管局", "148759": "[行政处罚事先告知书] 24天材K3：中信证券股份有限公司关于天山材料股份有限公司及相关当事人收到《行政", "000877": "[行政处罚事先告知书] 天山股份：中信证券股份有限公司关于天山材料股份有限公司及相关当事人收到《行政处罚", "148712": "[行政处罚事先告知书] 24天山K1：中信证券股份有限公司关于天山材料股份有限公司及相关当事人收到《行政", "600476": "[行政处罚事先告知书] *ST湘邮：湖南湘邮科技股份有限公司关于收到中国证券监督管理委员会湖南监管局《行", "002963": "[行政处罚事先告知书] 豪尔赛：关于收到《行政处罚事先告知书》的公告", "300663": "[行政处罚事先告知书] 科蓝软件：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "000820": "[行政处罚事先告知书] 神雾节能：关于收到《行政处罚事先告知书》的公告", "688225": "[行政处罚事先告知书] 亚信集团：关于公司财务总监因非本公司事项收到行政处罚事先告知书暨辞去职务的公告", "300670": "[行政处罚事先告知书] 大烨智能：关于收到《行政处罚事先告知书》的公告", "300500": "[行政处罚事先告知书] 启迪设计：关于收到中国证券监督管理委员会江苏监管局《行政处罚事先告知书》的公告", "301030": "[行政处罚事先告知书] *ST仕净：关于收到《行政处罚事先告知书》的公告", "688033": "[行政处罚事先告知书] *ST天宜：关于公司收到中国证券监督管理委员会北京监管局《行政处罚事先告知书》的", "000892": "[行政处罚事先告知书] 欢瑞世纪：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "920249": "[行政处罚事先告知书] [临时公告]利尔达:关于公司及相关当事人收到中国证券监督管理委员会浙江监管局行政", "000593": "[行政处罚事先告知书] 德龙汇能：关于公司董事长因非本公司事项收到《行政处罚事先告知书》的公告", "002855": "[行政处罚事先告知书] 捷荣技术：关于收到《行政处罚事先告知书》的补充公告", "300169": "[行政处罚事先告知书] 天晟新材：关于收到《行政处罚事先告知书》的公告", "603599": "[行政处罚事先告知书] 广信股份：关于控股股东收到行政处罚事先告知书的公告", "002535": "[行政处罚事先告知书] 林州重机：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "002717": "[行政处罚事先告知书] *ST岭南：关于收到万安县住房和城乡建设局《行政处罚事先告知书》的公告", "600095": "[行政处罚事先告知书] 湘财股份：湘财股份关于子公司收到中国证券监督管理委员会湖南监管局行政处罚事先告知", "002670": "[行政处罚事先告知书] 国盛证券：关于公司及相关当事人收到《行政处罚事先告知书》及《行政监管措施事先告知", "000909": "[行政处罚事先告知书] *ST数源：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "002424": "[行政处罚事先告知书] ST百灵：关于实际控制人收到《行政处罚事先告知书》的公告", "603828": "[行政处罚事先告知书] *ST利达：柯利达关于收到中国证券监督管理委员会江苏监管局《行政处罚事先告知书》", "603363": "[行政处罚事先告知书] 傲农生物：福建傲农生物科技集团股份有限公司关于公司及相关当事人收到中国证券监督管", "301117": "[行政处罚事先告知书] 佳缘科技：关于收到《行政处罚事先告知书》的公告", "600080": "[行政处罚事先告知书] ST金花：金花企业（集团）股份有限公司关于公司董事长收到中国证券监督管理委员会陕", "600299": "[行政处罚事先告知书] 安迪苏：安迪苏关于公司副总经理因非本公司事项收到行政处罚事先告知书的公告", "002779": "[行政处罚事先告知书] 中坚科技：关于收到中国证券监督管理委员会浙江监管局行政处罚事先告知书的公告", "300152": "[行政处罚事先告知书] *ST动力：关于公司及相关人员收到河北监管局行政处罚事先告知书的公告", "603773": "[行政处罚事先告知书] 沃格光电：江西沃格光电集团股份有限公司关于控股股东、实际控制人及持股5%以上股东", "002536": "[行政处罚事先告知书] 飞龙股份：关于独立董事因非本公司事项收到《行政处罚事先告知书》的公告", "002108": "[行政处罚事先告知书] 沧州明珠：沧州明珠关于独立董事因非本公司事项收到《行政处罚事先告知书》的公告", "600530": "[行政处罚事先告知书] 交大昂立：关于收到《行政处罚事先告知书》的公告", "600439": "[行政处罚事先告知书] 瑞贝卡：关于收到《行政处罚事先告知书》的公告", "603300": "[行政处罚事先告知书] 海南华铁：浙江海控南科华铁数智科技股份有限公司关于收到《行政处罚事先告知书》的公", "300278": "[行政处罚事先告知书] 华昌达：关于公司董事长因非本公司事项收到《行政处罚事先告知书》的公告", "603717": "[行政处罚事先告知书] 天域生物：关于实际控制人收到中国证券监督管理委员会行政处罚事先告知书的公告", "002528": "[行政处罚事先告知书] *ST英飞：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "000911": "[行政处罚事先告知书] *ST广糖：广西农投糖业集团股份有限公司关于公司及相关当事人收到《行政处罚事先告", "600735": "[行政处罚事先告知书] ST新华锦：新华锦关于收到《行政处罚事先告知书》的公告", "300716": "[行政处罚事先告知书] *ST泉为：关于收到《行政处罚事先告知书》的公告", "002759": "[行政处罚事先告知书] 天际股份：关于收到《行政处罚事先告知书》的公告", "002342": "[行政处罚事先告知书] 巨力索具：关于收到中国证券监督管理委员会河北监管局《行政处罚事先告知书》的公告", "600525": "[行政处罚事先告知书] ST长园：关于收到《行政处罚事先告知书》的公告", "300087": "[行政处罚事先告知书] 荃银高科：关于收到《行政处罚事先告知书》的公告", "688793": "[行政处罚事先告知书] 倍轻松：关于实际控制人收到《行政处罚事先告知书》的公告", "002217": "[行政处罚事先告知书] 合力泰：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "300096": "[行政处罚事先告知书] ST易联众：关于收到《行政处罚事先告知书》的公告", "688189": "[行政处罚事先告知书] 南新制药：关于收到《行政处罚事先告知书》的公告", "300831": "[行政处罚事先告知书] 派瑞股份：关于收到《行政处罚事先告知书》的公告", "000716": "[行政处罚事先告知书] 黑芝麻：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "603733": "[行政处罚事先告知书] 仙鹤股份：仙鹤股份有限公司关于实际控制人之一收到行政处罚事先告知书的公告", "605199": "[行政处罚事先告知书] ST葫芦娃：葫芦娃关于收到中国证券监督管理委员会海南监管局《行政处罚事先告知书》", "600850": "[行政处罚事先告知书] 电科数字：中电科数字技术股份有限公司关于收到中国证券监督管理委员会上海监管局《行", "300163": "[行政处罚事先告知书] 先锋新材：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "002193": "[行政处罚事先告知书] 如意集团：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "601718": "[行政处罚事先告知书] 际华集团：际华集团关于收到中国证券监督管理委员会行政处罚事先告知书的公告", "000567": "[行政处罚事先告知书] 海德股份：关于公司及相关人员收到《行政处罚事先告知书》的公告", "600157": "[行政处罚事先告知书] 永泰能源：永泰能源集团股份有限公司关于公司实际控制人因非本公司事项收到中国证券监", "300201": "[行政处罚事先告知书] 海伦哲：关于第一大股东之控股股东及其实际控制人因非本公司事项收到《行政处罚事先告", "601212": "[行政处罚事先告知书] 白银有色：白银有色集团股份有限公司关于公司董事长因非本公司事项收到《行政处罚事先", "688270": "[行政处罚事先告知书] 臻镭科技：浙江臻镭科技股份有限公司关于收到《行政处罚事先告知书》的公告", "603377": "[行政处罚事先告知书] ST东时：关于实际控制人收到北京证监局《行政处罚事先告知书》的公告", "300205": "[行政处罚事先告知书] *ST天喻：关于收到中国证券监督管理委员会湖北监管局《行政处罚事先告知书》的公告", "600082": "[行政处罚事先告知书] 海泰发展：天津海泰科技发展股份有限公司关于收到中国证券监督管理委员会天津监管局《", "600599": "[行政处罚事先告知书] *ST熊猫：*ST熊猫关于收到中国证监会湖南监管局《行政处罚事先告知书》的公告", "600759": "[行政处罚事先告知书] 洲际油气：洲际油气股份有限公司关于公司股东收到行政处罚事先告知书的公告", "002598": "[行政处罚事先告知书] 山东章鼓：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "300081": "[行政处罚事先告知书] 恒信东方：关于收到中国证券监督管理委员会北京监管局《行政处罚事先告知书》的公告", "002159": "[行政处罚事先告知书] 三特索道：关于公司及相关责任人收到《行政处罚事先告知书》的公告", "002538": "[行政处罚事先告知书] 司尔特：关于公司及相关当事人收到中国证监会安徽监管局《行政处罚及市场禁入事先告知", "600481": "[行政处罚事先告知书] 双良节能：双良节能系统股份有限公司关于公司及控股股东收到行政处罚事先告知书的公告", "688209": "[行政处罚事先告知书] 英集芯：英集芯关于收到《行政处罚事先告知书》的公告", "300209": "[行政处罚事先告知书] 行云科技：关于股东收到《行政处罚事先告知书》的公告", "603789": "[行政处罚事先告知书] *ST星农：*ST星农关于收到《行政处罚事先告知书》的公告", "300796": "[行政处罚事先告知书] 贝斯美：关于实际控制人收到《行政处罚事先告知书》的公告", "601162": "[行政处罚事先告知书] 天风证券：天风证券股份有限公司关于收到中国证券监督管理委员会福建监管局《行政处罚", "300111": "[行政处罚事先告知书] 向日葵：关于收到《行政处罚事先告知书》的公告", "688575": "[行政处罚事先告知书] 亚辉龙：关于收到行政处罚事先告知书的公告", "603398": "[行政处罚事先告知书] *ST沐邦：江西沐邦高科股份有限公司关于公司及相关当事人收到《行政处罚事先告知书", "600753": "[行政处罚事先告知书] *ST海钦：海钦股份关于收到《行政处罚事先告知书》的公告", "002512": "[行政处罚事先告知书] 达华智能：关于收到中国证券监督管理委员会福建监管局《行政处罚事先告知书》的公告", "688005": "[行政处罚事先告知书] 容百科技：关于收到《行政处罚事先告知书》的公告", "603421": "[行政处罚事先告知书] 鼎信通讯：鼎信通讯关于公司董事兼副总经理收到行政处罚事先告知书的公告"};