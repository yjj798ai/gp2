const UPDATE_TIME = "2026-12-09 18:40";
const THS_HOT = [
  {
    "name": "量子科技",
    "rise": 1.54,
    "rate": 0,
    "tag": "12家涨停",
    "hotTag": "10天9次上榜",
    "rankChg": 0,
    "etfName": "云计算ETF",
    "code": "885730"
  },
  {
    "name": "人形机器人",
    "rise": -0.39,
    "rate": 0,
    "tag": "9家涨停",
    "hotTag": "连续40天上榜",
    "rankChg": 1,
    "etfName": "机器人ETF",
    "code": "886069"
  },
  {
    "name": "华为昇腾",
    "rise": -1.4,
    "rate": 0,
    "tag": "1家涨停",
    "hotTag": "连续11天上榜",
    "rankChg": -1,
    "etfName": "软件ETF",
    "code": "886058"
  },
  {
    "name": "网络安全",
    "rise": 0.52,
    "rate": 0,
    "tag": "12家涨停",
    "hotTag": "10天9次上榜",
    "rankChg": 0,
    "etfName": "大数据ETF",
    "code": "885459"
  },
  {
    "name": "光刻机",
    "rise": 1.23,
    "rate": 0,
    "tag": "2家涨停",
    "hotTag": "10天10次上榜",
    "rankChg": 0,
    "etfName": "半导体设备ETF",
    "code": "886054"
  },
  {
    "name": "机器人概念",
    "rise": -0.69,
    "rate": 0,
    "tag": "19家涨停",
    "hotTag": "连续39天上榜",
    "rankChg": 0,
    "etfName": "机器人ETF",
    "code": "885517"
  },
  {
    "name": "电子身份证",
    "rise": 1.57,
    "rate": 0,
    "tag": "2家涨停",
    "hotTag": "5天3次上榜",
    "rankChg": 0,
    "etfName": "金融科技ETF",
    "code": "885975"
  },
  {
    "name": "数字货币",
    "rise": 0.91,
    "rate": 0,
    "tag": "6家涨停",
    "hotTag": "10天8次上榜",
    "rankChg": 0,
    "etfName": "金融科技ETF",
    "code": "885866"
  },
  {
    "name": "芯片概念",
    "rise": -0.65,
    "rate": 0,
    "tag": "15家涨停",
    "hotTag": "连续58天上榜",
    "rankChg": 0,
    "etfName": "集成电路ETF",
    "code": "885756"
  },
  {
    "name": "华为概念",
    "rise": -1.08,
    "rate": 0,
    "tag": "15家涨停",
    "hotTag": "连续11天上榜",
    "rankChg": 0,
    "etfName": "通信ETF",
    "code": "885806"
  },
  {
    "name": "元宇宙",
    "rise": -1.52,
    "rate": 0,
    "tag": "3家涨停",
    "hotTag": "",
    "rankChg": 0,
    "etfName": "游戏ETF",
    "code": "885934"
  },
  {
    "name": "存储芯片",
    "rise": -0.5,
    "rate": 0,
    "tag": "3家涨停",
    "hotTag": "连续301天上榜",
    "rankChg": 0,
    "etfName": "芯片ETF",
    "code": "886042"
  },
  {
    "name": "白酒概念",
    "rise": -1.65,
    "rate": 0,
    "tag": "2家涨停",
    "hotTag": "7天6次上榜",
    "rankChg": 0,
    "etfName": "消费50ETF",
    "code": "885525"
  },
  {
    "name": "共封装光学(CPO)",
    "rise": -1.34,
    "rate": 0,
    "tag": "4家涨停",
    "hotTag": "连续348天上榜",
    "rankChg": 0,
    "etfName": "科创创业人工智能ETF",
    "code": "886033"
  },
  {
    "name": "商业航天",
    "rise": -1.05,
    "rate": 0,
    "tag": "4家涨停",
    "hotTag": "连续277天上榜",
    "rankChg": 0,
    "etfName": "卫星ETF",
    "code": "886078"
  },
  {
    "name": "人工智能",
    "rise": -0.99,
    "rate": 0,
    "tag": "17家涨停",
    "hotTag": "连续55天上榜",
    "rankChg": 1,
    "etfName": "科创创业人工智能ETF",
    "code": "885728"
  },
  {
    "name": "东数西算(算力)",
    "rise": -1.13,
    "rate": 0,
    "tag": "7家涨停",
    "hotTag": "连续18天上榜",
    "rankChg": -1,
    "etfName": "创业板算力ETF",
    "code": "885957"
  },
  {
    "name": "算力租赁",
    "rise": -1.77,
    "rate": 0,
    "tag": "2家涨停",
    "hotTag": "连续26天上榜",
    "rankChg": 0,
    "etfName": "创业板算力ETF",
    "code": "886050"
  },
  {
    "name": "黄金概念",
    "rise": -1.54,
    "rate": 0,
    "tag": "1家涨停",
    "hotTag": "10天8次上榜",
    "rankChg": 1,
    "etfName": "黄金股ETF",
    "code": "885530"
  },
  {
    "name": "虚拟数字人",
    "rise": -1.35,
    "rate": 0,
    "tag": "3家涨停",
    "hotTag": "首次上榜",
    "rankChg": 1,
    "etfName": "科创创业人工智能ETF",
    "code": "885950"
  }
];
const THS_EVENTS = [
  {
    "title": "Anthropic下“密码禁令”！网络安全板块大涨",
    "desc": "",
    "heat": 254761,
    "direction": "网络安全",
    "themes": [
      "网络安全",
      "量子科技"
    ],
    "stocks": [
      {
        "name": "飞天诚信",
        "code": "300386",
        "chg": 19.966015
      }
    ]
  },
  {
    "title": "马斯克酝酿芯片制造新突破 大摩：Terafab或引入粒子加速器 探索下一代EUV光刻技术",
    "desc": "",
    "heat": 189432,
    "direction": "光刻机",
    "themes": [
      "光刻机"
    ],
    "stocks": [
      {
        "name": "茂莱光学",
        "code": "688502",
        "chg": 11.347883
      }
    ]
  },
  {
    "title": "第四季度食品饮料强势领涨 机构研判筑底信号已现",
    "desc": "",
    "heat": 71626,
    "direction": "食品饮料",
    "themes": [
      "食品加工制造",
      "饮料制造",
      "预制菜",
      "食品安全"
    ],
    "stocks": [
      {
        "name": "好当家",
        "code": "600467",
        "chg": 10.060976
      }
    ]
  },
  {
    "title": "占全球六成！我国变压器产能全球第一",
    "desc": "",
    "heat": 38761,
    "direction": "变压器",
    "themes": [
      "变压器",
      "固态变压器(SST)"
    ],
    "stocks": [
      {
        "name": "安靠智电",
        "code": "300617",
        "chg": 3.38716
      }
    ]
  },
  {
    "title": "2026昇腾开源软件大会将于12月12日在北京召开",
    "desc": "",
    "heat": 13901,
    "direction": "华为昇腾",
    "themes": [
      "华为昇腾"
    ],
    "stocks": [
      {
        "name": "ST信安",
        "code": "688201",
        "chg": 12.403101
      }
    ]
  },
  {
    "title": "工信部推进新一代通信网建设 深化跨行业基础设施共建共享",
    "desc": "",
    "heat": 3305,
    "direction": "新一代通信网",
    "themes": [
      "6G概念",
      "太赫兹"
    ],
    "stocks": [
      {
        "name": "电科思仪",
        "code": "301689",
        "chg": 8.901152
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
    "hot_rank": 2,
    "hot_rank_chg": 3,
    "stock_cnt": 5864,
    "price": "8.44",
    "change": "-10.02",
    "market_id": "17",
    "circulate_market_value": "38950251000.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "超高清视频",
        "change_pct": -1.58
      },
      {
        "name": "国产软件",
        "change_pct": -0.36
      },
      {
        "name": "锂电池",
        "change_pct": -1.07
      },
      {
        "name": "强势人气股",
        "change_pct": -1.55
      },
      {
        "name": "人工智能",
        "change_pct": -0.99
      },
      {
        "name": "云计算数据中心",
        "change_pct": -0.78
      },
      {
        "name": "养老产业",
        "change_pct": -1.7
      },
      {
        "name": "大飞机",
        "change_pct": -1.58
      },
      {
        "name": "军民融合",
        "change_pct": -1.19
      },
      {
        "name": "物联网",
        "change_pct": -0.54
      },
      {
        "name": "大数据",
        "change_pct": -0.66
      },
      {
        "name": "智慧城市",
        "change_pct": -0.88
      },
      {
        "name": "军工",
        "change_pct": -1.19
      },
      {
        "name": "新能源汽车",
        "change_pct": -0.67
      },
      {
        "name": "机器人",
        "change_pct": -0.39
      },
      {
        "name": "黑色家电",
        "change_pct": -2.39
      },
      {
        "name": "家电",
        "change_pct": -1.3
      },
      {
        "name": "储能",
        "change_pct": -0.73
      },
      {
        "name": "智能制造",
        "change_pct": -0.54
      },
      {
        "name": "工业互联网",
        "change_pct": -0.61
      },
      {
        "name": "数字经济",
        "change_pct": -0.5
      },
      {
        "name": "百度概念股",
        "change_pct": -0.99
      },
      {
        "name": "NFT",
        "change_pct": -1.67
      },
      {
        "name": "跨境支付",
        "change_pct": 1.09
      },
      {
        "name": "华为海思",
        "change_pct": -1.54
      },
      {
        "name": "云游戏",
        "change_pct": -1.47
      },
      {
        "name": "网红/MCN",
        "change_pct": -2.12
      },
      {
        "name": "华为产业链",
        "change_pct": -1.02
      },
      {
        "name": "毫米波雷达",
        "change_pct": -1.81
      },
      {
        "name": "服务器",
        "change_pct": -1.43
      },
      {
        "name": "AI大模型/智能体",
        "change_pct": -0.85
      },
      {
        "name": "星闪概念",
        "change_pct": -0.98
      },
      {
        "name": "低空经济",
        "change_pct": -0.93
      }
    ]
  },
  {
    "code": "002086",
    "name": "东方海洋",
    "hot_rank": 5,
    "hot_rank_chg": -2,
    "stock_cnt": 5864,
    "price": "6.19",
    "change": "5.99",
    "market_id": "33",
    "circulate_market_value": "9786212200.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "精准医疗",
        "change_pct": -1.1
      },
      {
        "name": "体外诊断",
        "change_pct": -1.39
      },
      {
        "name": "医疗器械",
        "change_pct": -1.31
      },
      {
        "name": "强势人气股",
        "change_pct": -1.55
      },
      {
        "name": "基因测序",
        "change_pct": -1.27
      },
      {
        "name": "预制菜",
        "change_pct": -1.76
      },
      {
        "name": "水产养殖",
        "change_pct": -2.35
      },
      {
        "name": "新冠病毒防治",
        "change_pct": -1.42
      },
      {
        "name": "海洋经济",
        "change_pct": -0.6
      }
    ]
  },
  {
    "code": "002456",
    "name": "欧菲光",
    "hot_rank": 8,
    "hot_rank_chg": 6,
    "stock_cnt": 5864,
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
        "change_pct": -0.89
      },
      {
        "name": "折叠屏",
        "change_pct": -0.83
      },
      {
        "name": "手机产业链",
        "change_pct": -1.23
      },
      {
        "name": "超高清视频",
        "change_pct": -1.58
      },
      {
        "name": "深圳本地股",
        "change_pct": -1.68
      },
      {
        "name": "无人驾驶",
        "change_pct": -0.78
      },
      {
        "name": "VR&AR",
        "change_pct": -1.41
      },
      {
        "name": "光通信",
        "change_pct": -1.26
      },
      {
        "name": "3D感应",
        "change_pct": -0.41
      },
      {
        "name": "人脸识别",
        "change_pct": -0.58
      },
      {
        "name": "3D玻璃",
        "change_pct": -1.55
      },
      {
        "name": "指纹识别",
        "change_pct": 0.01
      },
      {
        "name": "汽车零部件",
        "change_pct": -0.13
      },
      {
        "name": "虹膜识别",
        "change_pct": -0.13
      },
      {
        "name": "机器人",
        "change_pct": -0.39
      },
      {
        "name": "机器视觉",
        "change_pct": -0.64
      },
      {
        "name": "无人机",
        "change_pct": -1.33
      },
      {
        "name": "智能制造",
        "change_pct": -0.54
      },
      {
        "name": "小米概念股",
        "change_pct": -1.08
      },
      {
        "name": "激光雷达",
        "change_pct": -0.57
      },
      {
        "name": "元宇宙",
        "change_pct": -1.53
      },
      {
        "name": "电子后视镜",
        "change_pct": -0.92
      },
      {
        "name": "传感器",
        "change_pct": -0.71
      },
      {
        "name": "华为产业链",
        "change_pct": -1.02
      },
      {
        "name": "毫米波雷达",
        "change_pct": -1.81
      },
      {
        "name": "智能眼镜/MR头显",
        "change_pct": -1.36
      },
      {
        "name": "人形机器人",
        "change_pct": 0.07
      },
      {
        "name": "星闪概念",
        "change_pct": -0.98
      },
      {
        "name": "智能座舱",
        "change_pct": -0.87
      },
      {
        "name": "玻璃基板封装",
        "change_pct": -1.17
      }
    ]
  },
  {
    "code": "000521",
    "name": "长虹美菱",
    "hot_rank": 10,
    "hot_rank_chg": 1,
    "stock_cnt": 5864,
    "price": "6.68",
    "change": "10.05",
    "market_id": "33",
    "circulate_market_value": "5846929600.00",
    "change_type": "1",
    "change_section": "4",
    "change_days": "4",
    "change_reason": "量子科技",
    "xgb_concepts": [
      {
        "name": "医疗器械",
        "change_pct": -1.31
      },
      {
        "name": "一带一路",
        "change_pct": -0.87
      },
      {
        "name": "强势人气股",
        "change_pct": -1.55
      },
      {
        "name": "人工智能",
        "change_pct": -0.99
      },
      {
        "name": "冷链",
        "change_pct": -1.0
      },
      {
        "name": "小家电",
        "change_pct": -1.68
      },
      {
        "name": "白色家电",
        "change_pct": -0.19
      },
      {
        "name": "家电",
        "change_pct": -1.3
      },
      {
        "name": "智能制造",
        "change_pct": -0.54
      },
      {
        "name": "工业互联网",
        "change_pct": -0.61
      },
      {
        "name": "独角兽",
        "change_pct": 0.85
      },
      {
        "name": "热泵",
        "change_pct": -0.79
      },
      {
        "name": "垃圾分类",
        "change_pct": -1.21
      },
      {
        "name": "新冠病毒防治",
        "change_pct": -1.42
      },
      {
        "name": "C2M",
        "change_pct": -1.22
      },
      {
        "name": "生物安全",
        "change_pct": -0.48
      },
      {
        "name": "出海龙头",
        "change_pct": -0.56
      }
    ]
  },
  {
    "code": "600198",
    "name": "大唐电信",
    "hot_rank": 11,
    "hot_rank_chg": 14,
    "stock_cnt": 5864,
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
        "change_pct": -0.35
      },
      {
        "name": "半导体",
        "change_pct": -0.4
      },
      {
        "name": "央企改革",
        "change_pct": -0.71
      },
      {
        "name": "5G",
        "change_pct": -1.22
      },
      {
        "name": "强势人气股",
        "change_pct": -1.55
      },
      {
        "name": "网络安全",
        "change_pct": 1.03
      },
      {
        "name": "移动支付",
        "change_pct": 0.69
      },
      {
        "name": "人脸识别",
        "change_pct": -0.58
      },
      {
        "name": "物联网",
        "change_pct": -0.54
      },
      {
        "name": "指纹识别",
        "change_pct": 0.01
      },
      {
        "name": "智慧城市",
        "change_pct": -0.88
      },
      {
        "name": "国产芯片",
        "change_pct": -0.52
      },
      {
        "name": "汽车芯片",
        "change_pct": -1.2
      },
      {
        "name": "国企改革",
        "change_pct": -0.96
      },
      {
        "name": "卫星互联网",
        "change_pct": -0.68
      },
      {
        "name": "IPv6",
        "change_pct": 0.45
      },
      {
        "name": "后量子密码",
        "change_pct": 5.88
      }
    ]
  },
  {
    "code": "002786",
    "name": "银宝山新",
    "hot_rank": 13,
    "hot_rank_chg": 134,
    "stock_cnt": 5864,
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
        "change_pct": -1.33
      },
      {
        "name": "半导体",
        "change_pct": -0.4
      },
      {
        "name": "央企改革",
        "change_pct": -0.71
      },
      {
        "name": "股权转让",
        "change_pct": -1.31
      },
      {
        "name": "5G",
        "change_pct": -1.22
      },
      {
        "name": "VR&AR",
        "change_pct": -1.41
      },
      {
        "name": "大飞机",
        "change_pct": -1.58
      },
      {
        "name": "新能源汽车",
        "change_pct": -0.67
      },
      {
        "name": "机器人",
        "change_pct": -0.39
      },
      {
        "name": "智能制造",
        "change_pct": -0.54
      },
      {
        "name": "3D打印",
        "change_pct": -0.85
      },
      {
        "name": "新能源车零部件",
        "change_pct": -0.08
      },
      {
        "name": "国企改革",
        "change_pct": -0.96
      },
      {
        "name": "新冠病毒防治",
        "change_pct": -1.42
      },
      {
        "name": "华为产业链",
        "change_pct": -1.02
      },
      {
        "name": "智能座舱",
        "change_pct": -0.87
      }
    ]
  },
  {
    "code": "002131",
    "name": "利欧股份",
    "hot_rank": 14,
    "hot_rank_chg": -7,
    "stock_cnt": 5864,
    "price": "4.70",
    "change": "1.29",
    "market_id": "33",
    "circulate_market_value": "27517546000.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "人工智能",
        "change_pct": -0.99
      },
      {
        "name": "云计算数据中心",
        "change_pct": -0.78
      },
      {
        "name": "水利",
        "change_pct": -1.14
      },
      {
        "name": "直播/短视频",
        "change_pct": -1.97
      },
      {
        "name": "大数据",
        "change_pct": -0.66
      },
      {
        "name": "园林",
        "change_pct": -1.46
      },
      {
        "name": "独角兽",
        "change_pct": 0.85
      },
      {
        "name": "小米概念股",
        "change_pct": -1.08
      },
      {
        "name": "数字经济",
        "change_pct": -0.5
      },
      {
        "name": "腾讯概念股",
        "change_pct": -0.98
      },
      {
        "name": "传媒",
        "change_pct": -1.67
      },
      {
        "name": "理想汽车概念股",
        "change_pct": -0.08
      },
      {
        "name": "第三代半导体",
        "change_pct": -0.64
      },
      {
        "name": "快手概念股",
        "change_pct": -1.92
      },
      {
        "name": "IGBT",
        "change_pct": -0.47
      },
      {
        "name": "虚拟数字人",
        "change_pct": -1.15
      },
      {
        "name": "AIGC概念",
        "change_pct": -1.3
      },
      {
        "name": "字节跳动概念股",
        "change_pct": -1.5
      },
      {
        "name": "氮化镓",
        "change_pct": -0.89
      },
      {
        "name": "AI营销",
        "change_pct": -2.14
      },
      {
        "name": "华为产业链",
        "change_pct": -1.02
      },
      {
        "name": "回购",
        "change_pct": -0.96
      },
      {
        "name": "AI大模型/智能体",
        "change_pct": -0.85
      },
      {
        "name": "多模态",
        "change_pct": -0.99
      },
      {
        "name": "AI视频",
        "change_pct": -1.48
      },
      {
        "name": "液冷服务器",
        "change_pct": -0.65
      },
      {
        "name": "小红书概念股",
        "change_pct": -1.89
      },
      {
        "name": "区块链",
        "change_pct": -0.28
      }
    ]
  },
  {
    "code": "000721",
    "name": "西安饮食",
    "hot_rank": 15,
    "hot_rank_chg": 13,
    "stock_cnt": 5864,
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
        "change_pct": -1.55
      },
      {
        "name": "旅游",
        "change_pct": 1.11
      },
      {
        "name": "教育",
        "change_pct": -1.35
      },
      {
        "name": "独角兽",
        "change_pct": 0.85
      },
      {
        "name": "预制菜",
        "change_pct": -1.76
      },
      {
        "name": "字节跳动概念股",
        "change_pct": -1.5
      },
      {
        "name": "国企改革",
        "change_pct": -0.96
      },
      {
        "name": "职业教育",
        "change_pct": -0.84
      },
      {
        "name": "餐饮",
        "change_pct": 1.07
      },
      {
        "name": "地摊经济",
        "change_pct": -2.26
      },
      {
        "name": "陕西国企改革",
        "change_pct": -0.26
      }
    ]
  },
  {
    "code": "600467",
    "name": "好当家",
    "hot_rank": 18,
    "hot_rank_chg": 13,
    "stock_cnt": 5864,
    "price": "3.61",
    "change": "10.06",
    "market_id": "17",
    "circulate_market_value": "5274189400.00",
    "change_type": "1",
    "change_section": "2",
    "change_days": "2",
    "change_reason": "海参全产业链",
    "xgb_concepts": [
      {
        "name": "中药",
        "change_pct": -1.83
      },
      {
        "name": "强势人气股",
        "change_pct": -1.55
      },
      {
        "name": "冷链",
        "change_pct": -1.0
      },
      {
        "name": "医药",
        "change_pct": -1.68
      },
      {
        "name": "食品",
        "change_pct": -2.2
      },
      {
        "name": "食品安全",
        "change_pct": -0.34
      },
      {
        "name": "预制菜",
        "change_pct": -1.76
      },
      {
        "name": "水产养殖",
        "change_pct": -2.35
      },
      {
        "name": "海洋经济",
        "change_pct": -0.6
      }
    ]
  },
  {
    "code": "000536",
    "name": "华映科技",
    "hot_rank": 19,
    "hot_rank_chg": -1,
    "stock_cnt": 5864,
    "price": "4.04",
    "change": "-10.02",
    "market_id": "33",
    "circulate_market_value": "11163377800.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "手机产业链",
        "change_pct": -1.23
      },
      {
        "name": "强势人气股",
        "change_pct": -1.55
      },
      {
        "name": "福建自贸/海西概念",
        "change_pct": -0.06
      },
      {
        "name": "OLED",
        "change_pct": -1.16
      },
      {
        "name": "3D玻璃",
        "change_pct": -1.55
      },
      {
        "name": "液晶面板/LCD",
        "change_pct": -1.29
      },
      {
        "name": "国企改革",
        "change_pct": -0.96
      },
      {
        "name": "华为产业链",
        "change_pct": -1.02
      },
      {
        "name": "自贸区",
        "change_pct": -0.9
      }
    ]
  },
  {
    "code": "002642",
    "name": "荣联科技",
    "hot_rank": 20,
    "hot_rank_chg": -10,
    "stock_cnt": 5864,
    "price": "12.74",
    "change": "3.58",
    "market_id": "33",
    "circulate_market_value": "8428533200.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "车联网/车路云",
        "change_pct": -0.35
      },
      {
        "name": "边缘计算",
        "change_pct": -1.33
      },
      {
        "name": "泛在电力物联网",
        "change_pct": -0.24
      },
      {
        "name": "数字孪生",
        "change_pct": -1.04
      },
      {
        "name": "精准医疗",
        "change_pct": -1.1
      },
      {
        "name": "国产软件",
        "change_pct": -0.36
      },
      {
        "name": "金融科技",
        "change_pct": 0.15
      },
      {
        "name": "强势人气股",
        "change_pct": -1.55
      },
      {
        "name": "人工智能",
        "change_pct": -0.99
      },
      {
        "name": "网络安全",
        "change_pct": 1.03
      },
      {
        "name": "云计算数据中心",
        "change_pct": -0.78
      },
      {
        "name": "基因测序",
        "change_pct": -1.27
      },
      {
        "name": "物联网",
        "change_pct": -0.54
      },
      {
        "name": "山东国企改革",
        "change_pct": -1.36
      },
      {
        "name": "大数据",
        "change_pct": -0.66
      },
      {
        "name": "智慧城市",
        "change_pct": -0.88
      },
      {
        "name": "智慧物流",
        "change_pct": -0.82
      },
      {
        "name": "智能制造",
        "change_pct": -0.54
      },
      {
        "name": "工业互联网",
        "change_pct": -0.61
      },
      {
        "name": "独角兽",
        "change_pct": 0.85
      },
      {
        "name": "数字经济",
        "change_pct": -0.5
      },
      {
        "name": "腾讯概念股",
        "change_pct": -0.98
      },
      {
        "name": "信创",
        "change_pct": 0.11
      },
      {
        "name": "国资云",
        "change_pct": 0.22
      },
      {
        "name": "东数西算/算力",
        "change_pct": -1.21
      },
      {
        "name": "数字乡村",
        "change_pct": -1.32
      },
      {
        "name": "国企改革",
        "change_pct": -0.96
      },
      {
        "name": "智慧政务",
        "change_pct": -0.42
      },
      {
        "name": "新冠病毒防治",
        "change_pct": -1.42
      },
      {
        "name": "远程办公",
        "change_pct": -1.19
      },
      {
        "name": "华为产业链",
        "change_pct": -1.02
      },
      {
        "name": "算力租赁",
        "change_pct": -1.65
      },
      {
        "name": "AI大模型/智能体",
        "change_pct": -0.85
      },
      {
        "name": "星闪概念",
        "change_pct": -0.98
      }
    ]
  },
  {
    "code": "000592",
    "name": "平潭发展",
    "hot_rank": 22,
    "hot_rank_chg": 7,
    "stock_cnt": 5864,
    "price": "6.59",
    "change": "10.02",
    "market_id": "33",
    "circulate_market_value": "12620459200.00",
    "change_type": "1",
    "change_section": 1,
    "change_days": 1,
    "change_reason": "海峡两岸",
    "xgb_concepts": [
      {
        "name": "福建自贸/海西概念",
        "change_pct": -0.06
      },
      {
        "name": "林业",
        "change_pct": -0.57
      },
      {
        "name": "碳中和",
        "change_pct": -0.97
      },
      {
        "name": "自贸区",
        "change_pct": -0.9
      }
    ]
  },
  {
    "code": "002685",
    "name": "华东重机",
    "hot_rank": 23,
    "hot_rank_chg": -1,
    "stock_cnt": 5864,
    "price": "8.50",
    "change": "0.59",
    "market_id": "33",
    "circulate_market_value": "8564509200.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "一带一路",
        "change_pct": -0.87
      },
      {
        "name": "强势人气股",
        "change_pct": -1.55
      },
      {
        "name": "工业自动化",
        "change_pct": -0.58
      },
      {
        "name": "机械",
        "change_pct": -0.48
      },
      {
        "name": "智能制造",
        "change_pct": -0.54
      },
      {
        "name": "国产芯片",
        "change_pct": -0.52
      },
      {
        "name": "信创",
        "change_pct": 0.11
      },
      {
        "name": "传感器",
        "change_pct": -0.71
      },
      {
        "name": "AI算力芯片",
        "change_pct": -0.2
      }
    ]
  },
  {
    "code": "002724",
    "name": "海洋王",
    "hot_rank": 25,
    "hot_rank_chg": 18,
    "stock_cnt": 5864,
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
        "change_pct": -1.72
      },
      {
        "name": "军民融合",
        "change_pct": -1.19
      },
      {
        "name": "物联网",
        "change_pct": -0.54
      },
      {
        "name": "LED",
        "change_pct": -1.23
      },
      {
        "name": "军工",
        "change_pct": -1.19
      },
      {
        "name": "智慧灯杆",
        "change_pct": 0.01
      },
      {
        "name": "海洋经济",
        "change_pct": -0.6
      }
    ]
  },
  {
    "code": "002197",
    "name": "证通电子",
    "hot_rank": 26,
    "hot_rank_chg": -14,
    "stock_cnt": 5864,
    "price": "11.00",
    "change": "-3.17",
    "market_id": "33",
    "circulate_market_value": "5874000100.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "国产软件",
        "change_pct": -0.36
      },
      {
        "name": "深圳本地股",
        "change_pct": -1.68
      },
      {
        "name": "ST摘帽",
        "change_pct": -1.95
      },
      {
        "name": "金融科技",
        "change_pct": 0.15
      },
      {
        "name": "强势人气股",
        "change_pct": -1.55
      },
      {
        "name": "网络安全",
        "change_pct": 1.03
      },
      {
        "name": "充电桩",
        "change_pct": -0.71
      },
      {
        "name": "云计算数据中心",
        "change_pct": -0.78
      },
      {
        "name": "移动支付",
        "change_pct": 0.69
      },
      {
        "name": "教育",
        "change_pct": -1.35
      },
      {
        "name": "智慧城市",
        "change_pct": -0.88
      },
      {
        "name": "粤港澳大湾区",
        "change_pct": -1.82
      },
      {
        "name": "LED",
        "change_pct": -1.23
      },
      {
        "name": "新能源汽车",
        "change_pct": -0.67
      },
      {
        "name": "机器人",
        "change_pct": -0.39
      },
      {
        "name": "数字经济",
        "change_pct": -0.5
      },
      {
        "name": "国产芯片",
        "change_pct": -0.52
      },
      {
        "name": "阿里巴巴概念股",
        "change_pct": -1.26
      },
      {
        "name": "腾讯概念股",
        "change_pct": -0.98
      },
      {
        "name": "信创",
        "change_pct": 0.11
      },
      {
        "name": "NFT",
        "change_pct": -1.67
      },
      {
        "name": "东数西算/算力",
        "change_pct": -1.21
      },
      {
        "name": "数字乡村",
        "change_pct": -1.32
      },
      {
        "name": "教育信息化",
        "change_pct": -1.25
      },
      {
        "name": "数字人民币",
        "change_pct": 0.97
      },
      {
        "name": "智慧政务",
        "change_pct": -0.42
      },
      {
        "name": "医疗信息化",
        "change_pct": -1.16
      },
      {
        "name": "华为鸿蒙",
        "change_pct": -0.7
      },
      {
        "name": "华为云·鲲鹏",
        "change_pct": -0.7
      },
      {
        "name": "智慧灯杆",
        "change_pct": 0.01
      },
      {
        "name": "华为产业链",
        "change_pct": -1.02
      },
      {
        "name": "算力租赁",
        "change_pct": -1.65
      }
    ]
  },
  {
    "code": "002467",
    "name": "二六三",
    "hot_rank": 28,
    "hot_rank_chg": 60,
    "stock_cnt": 5864,
    "price": "5.07",
    "change": "9.98",
    "market_id": "33",
    "circulate_market_value": "6934724600.00",
    "change_type": "1",
    "change_section": "2",
    "change_days": "2",
    "change_reason": "海缆",
    "xgb_concepts": [
      {
        "name": "一带一路",
        "change_pct": -0.87
      },
      {
        "name": "人工智能",
        "change_pct": -0.99
      },
      {
        "name": "云计算数据中心",
        "change_pct": -0.78
      },
      {
        "name": "直播/短视频",
        "change_pct": -1.97
      },
      {
        "name": "物联网",
        "change_pct": -0.54
      },
      {
        "name": "教育",
        "change_pct": -1.35
      },
      {
        "name": "小米概念股",
        "change_pct": -1.08
      },
      {
        "name": "数字经济",
        "change_pct": -0.5
      },
      {
        "name": "腾讯概念股",
        "change_pct": -0.98
      },
      {
        "name": "信创",
        "change_pct": 0.11
      },
      {
        "name": "元宇宙",
        "change_pct": -1.53
      },
      {
        "name": "虚拟数字人",
        "change_pct": -1.15
      },
      {
        "name": "东数西算/算力",
        "change_pct": -1.21
      },
      {
        "name": "web3.0",
        "change_pct": -0.89
      },
      {
        "name": "AIGC概念",
        "change_pct": -1.3
      },
      {
        "name": "教育信息化",
        "change_pct": -1.25
      },
      {
        "name": "在线教育",
        "change_pct": -1.63
      },
      {
        "name": "智慧政务",
        "change_pct": -0.42
      },
      {
        "name": "华为鸿蒙",
        "change_pct": -0.7
      },
      {
        "name": "网红/MCN",
        "change_pct": -2.12
      },
      {
        "name": "远程办公",
        "change_pct": -1.19
      },
      {
        "name": "5G消息/RCS",
        "change_pct": -1.63
      },
      {
        "name": "词元概念/Token",
        "change_pct": -1.15
      },
      {
        "name": "算力租赁",
        "change_pct": -1.65
      },
      {
        "name": "AI大模型/智能体",
        "change_pct": -0.85
      },
      {
        "name": "智谱AI",
        "change_pct": -1.55
      },
      {
        "name": "区块链",
        "change_pct": -0.28
      }
    ]
  },
  {
    "code": "000888",
    "name": "峨眉山A",
    "hot_rank": 29,
    "hot_rank_chg": 32,
    "stock_cnt": 5864,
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
        "change_pct": 1.11
      },
      {
        "name": "大数据",
        "change_pct": -0.66
      },
      {
        "name": "冰雪产业",
        "change_pct": -1.07
      },
      {
        "name": "全息概念",
        "change_pct": -1.32
      },
      {
        "name": "NFT",
        "change_pct": -1.67
      },
      {
        "name": "智慧政务",
        "change_pct": -0.42
      },
      {
        "name": "大消费",
        "change_pct": -1.24
      },
      {
        "name": "低空经济",
        "change_pct": -0.93
      }
    ]
  },
  {
    "code": "600654",
    "name": "中安科",
    "hot_rank": 30,
    "hot_rank_chg": 138,
    "stock_cnt": 5864,
    "price": "2.95",
    "change": "10.07",
    "market_id": "17",
    "circulate_market_value": "6836423900.00",
    "change_type": "1",
    "change_section": 1,
    "change_days": 1,
    "change_reason": "算力",
    "xgb_concepts": [
      {
        "name": "国产软件",
        "change_pct": -0.36
      },
      {
        "name": "人工智能",
        "change_pct": -0.99
      },
      {
        "name": "云计算数据中心",
        "change_pct": -0.78
      },
      {
        "name": "智慧城市",
        "change_pct": -0.88
      },
      {
        "name": "智慧安防",
        "change_pct": -0.75
      },
      {
        "name": "东数西算/算力",
        "change_pct": -1.21
      },
      {
        "name": "低价股",
        "change_pct": -1.78
      },
      {
        "name": "消防",
        "change_pct": -0.45
      },
      {
        "name": "医疗信息化",
        "change_pct": -1.16
      },
      {
        "name": "华为鸿蒙",
        "change_pct": -0.7
      },
      {
        "name": "传感器",
        "change_pct": -0.71
      },
      {
        "name": "华为产业链",
        "change_pct": -1.02
      }
    ]
  },
  {
    "code": "002076",
    "name": "星光股份",
    "hot_rank": 32,
    "hot_rank_chg": 38,
    "stock_cnt": 5864,
    "price": "2.46",
    "change": "9.82",
    "market_id": "33",
    "circulate_market_value": "2565027800.00",
    "change_type": "1",
    "change_section": "7",
    "change_days": "4",
    "change_reason": "量子科技",
    "xgb_concepts": [
      {
        "name": "锂电池",
        "change_pct": -1.07
      },
      {
        "name": "ST摘帽",
        "change_pct": -1.95
      },
      {
        "name": "量子通信",
        "change_pct": 1.88
      },
      {
        "name": "强势人气股",
        "change_pct": -1.55
      },
      {
        "name": "云计算数据中心",
        "change_pct": -0.78
      },
      {
        "name": "汽车零部件",
        "change_pct": -0.13
      },
      {
        "name": "LED",
        "change_pct": -1.23
      },
      {
        "name": "新能源汽车",
        "change_pct": -0.67
      },
      {
        "name": "宁德时代概念股",
        "change_pct": -0.88
      },
      {
        "name": "低价股",
        "change_pct": -1.78
      },
      {
        "name": "新冠病毒防治",
        "change_pct": -1.42
      },
      {
        "name": "驱蚊概念",
        "change_pct": -1.75
      }
    ]
  },
  {
    "code": "000530",
    "name": "冰山冷热",
    "hot_rank": 34,
    "hot_rank_chg": -4,
    "stock_cnt": 5864,
    "price": "10.65",
    "change": "-8.27",
    "market_id": "33",
    "circulate_market_value": "6391243100.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "体育产业",
        "change_pct": -1.75
      },
      {
        "name": "边缘计算",
        "change_pct": -1.33
      },
      {
        "name": "股权转让",
        "change_pct": -1.31
      },
      {
        "name": "核电",
        "change_pct": -0.83
      },
      {
        "name": "海工装备",
        "change_pct": -0.13
      },
      {
        "name": "强势人气股",
        "change_pct": -1.55
      },
      {
        "name": "云计算数据中心",
        "change_pct": -0.78
      },
      {
        "name": "冷链",
        "change_pct": -1.0
      },
      {
        "name": "地热",
        "change_pct": -0.86
      },
      {
        "name": "储能",
        "change_pct": -0.73
      },
      {
        "name": "碳中和",
        "change_pct": -0.97
      },
      {
        "name": "独角兽",
        "change_pct": 0.85
      },
      {
        "name": "冰雪产业",
        "change_pct": -1.07
      },
      {
        "name": "汽车热管理",
        "change_pct": -0.32
      },
      {
        "name": "热泵",
        "change_pct": -0.79
      },
      {
        "name": "液冷服务器",
        "change_pct": -0.65
      },
      {
        "name": "蜜雪冰城概念股",
        "change_pct": -2.35
      },
      {
        "name": "海洋经济",
        "change_pct": -0.6
      }
    ]
  },
  {
    "code": "600120",
    "name": "浙江东方",
    "hot_rank": 36,
    "hot_rank_chg": 45,
    "stock_cnt": 5864,
    "price": "4.83",
    "change": "10.02",
    "market_id": "17",
    "circulate_market_value": "16496293000.00",
    "change_type": "1",
    "change_section": 1,
    "change_days": 1,
    "change_reason": "量子科技",
    "xgb_concepts": [
      {
        "name": "债转股 · AMC",
        "change_pct": -1.33
      },
      {
        "name": "期货概念",
        "change_pct": -0.79
      },
      {
        "name": "量子通信",
        "change_pct": 1.88
      },
      {
        "name": "浙江国企改革",
        "change_pct": -1.04
      },
      {
        "name": "信托",
        "change_pct": 0.54
      },
      {
        "name": "破净股",
        "change_pct": -1.24
      },
      {
        "name": "独角兽",
        "change_pct": 0.85
      },
      {
        "name": "大金融",
        "change_pct": -0.18
      },
      {
        "name": "国企改革",
        "change_pct": -0.96
      },
      {
        "name": "供应链金融",
        "change_pct": 0.21
      },
      {
        "name": "DeepSeek概念股",
        "change_pct": -0.77
      }
    ]
  },
  {
    "code": "000525",
    "name": "红太阳",
    "hot_rank": 37,
    "hot_rank_chg": -16,
    "stock_cnt": 5864,
    "price": "5.64",
    "change": "-0.53",
    "market_id": "33",
    "circulate_market_value": "6270326400.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "强势人气股",
        "change_pct": -1.55
      },
      {
        "name": "草铵膦",
        "change_pct": -1.0
      },
      {
        "name": "农药",
        "change_pct": -1.31
      },
      {
        "name": "长寿药NMN",
        "change_pct": -2.37
      },
      {
        "name": "大农业",
        "change_pct": -1.51
      },
      {
        "name": "虫害防治",
        "change_pct": -1.55
      }
    ]
  },
  {
    "code": "002195",
    "name": "岩山科技",
    "hot_rank": 39,
    "hot_rank_chg": -6,
    "stock_cnt": 5864,
    "price": "6.01",
    "change": "4.34",
    "market_id": "33",
    "circulate_market_value": "33751159000.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "国产软件",
        "change_pct": -0.36
      },
      {
        "name": "无人驾驶",
        "change_pct": -0.78
      },
      {
        "name": "人工智能",
        "change_pct": -0.99
      },
      {
        "name": "网络安全",
        "change_pct": 1.03
      },
      {
        "name": "大数据",
        "change_pct": -0.66
      },
      {
        "name": "脑科学/脑机接口",
        "change_pct": -1.06
      },
      {
        "name": "百度概念股",
        "change_pct": -0.99
      },
      {
        "name": "阿里巴巴概念股",
        "change_pct": -1.26
      },
      {
        "name": "腾讯概念股",
        "change_pct": -0.98
      },
      {
        "name": "字节跳动概念股",
        "change_pct": -1.5
      },
      {
        "name": "华为鸿蒙",
        "change_pct": -0.7
      },
      {
        "name": "自动刹车",
        "change_pct": -0.03
      },
      {
        "name": "AI PC",
        "change_pct": -1.3
      },
      {
        "name": "华为产业链",
        "change_pct": -1.02
      },
      {
        "name": "AI大模型/智能体",
        "change_pct": -0.85
      },
      {
        "name": "短剧/互动影游",
        "change_pct": -1.66
      },
      {
        "name": "AI医疗",
        "change_pct": -0.95
      },
      {
        "name": "区块链",
        "change_pct": -0.28
      }
    ]
  },
  {
    "code": "002148",
    "name": "北纬科技",
    "hot_rank": 40,
    "hot_rank_chg": 2,
    "stock_cnt": 5864,
    "price": "8.06",
    "change": "-6.06",
    "market_id": "33",
    "circulate_market_value": "3635274500.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "车联网/车路云",
        "change_pct": -0.35
      },
      {
        "name": "手游",
        "change_pct": -1.92
      },
      {
        "name": "强势人气股",
        "change_pct": -1.55
      },
      {
        "name": "游戏",
        "change_pct": -1.99
      },
      {
        "name": "物联网",
        "change_pct": -0.54
      },
      {
        "name": "机器人",
        "change_pct": -0.39
      },
      {
        "name": "无人机",
        "change_pct": -1.33
      },
      {
        "name": "国产芯片",
        "change_pct": -0.52
      },
      {
        "name": "5G消息/RCS",
        "change_pct": -1.63
      },
      {
        "name": "低空经济",
        "change_pct": -0.93
      },
      {
        "name": "无人物流车",
        "change_pct": -0.83
      }
    ]
  },
  {
    "code": "600173",
    "name": "卧龙新能",
    "hot_rank": 46,
    "hot_rank_chg": 174,
    "stock_cnt": 5864,
    "price": "5.35",
    "change": "10.08",
    "market_id": "17",
    "circulate_market_value": "3747226900.00",
    "change_type": "1",
    "change_section": "2",
    "change_days": "2",
    "change_reason": "风光储氢",
    "xgb_concepts": [
      {
        "name": "稀土磁材",
        "change_pct": -1.05
      },
      {
        "name": "手游",
        "change_pct": -1.92
      },
      {
        "name": "房地产",
        "change_pct": -1.92
      },
      {
        "name": "游戏",
        "change_pct": -1.99
      },
      {
        "name": "环杭州湾大湾区",
        "change_pct": -1.19
      },
      {
        "name": "IP经济/谷子经济",
        "change_pct": -1.94
      }
    ]
  },
  {
    "code": "600255",
    "name": "鑫科材料",
    "hot_rank": 49,
    "hot_rank_chg": 42,
    "stock_cnt": 5864,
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
        "change_pct": -1.2
      },
      {
        "name": "有色金属",
        "change_pct": -1.35
      },
      {
        "name": "国企改革",
        "change_pct": -0.96
      },
      {
        "name": "铜缆高速连接器",
        "change_pct": -1.12
      }
    ]
  },
  {
    "code": "603316",
    "name": "诚邦股份",
    "hot_rank": 51,
    "hot_rank_chg": 126,
    "stock_cnt": 5864,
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
        "change_pct": -0.4
      },
      {
        "name": "云计算数据中心",
        "change_pct": -0.78
      },
      {
        "name": "水利",
        "change_pct": -1.14
      },
      {
        "name": "园林",
        "change_pct": -1.46
      },
      {
        "name": "地下管廊",
        "change_pct": -0.75
      },
      {
        "name": "PPP",
        "change_pct": -0.9
      },
      {
        "name": "新型城镇化",
        "change_pct": -1.35
      },
      {
        "name": "内存",
        "change_pct": -0.43
      },
      {
        "name": "闪存",
        "change_pct": 0.17
      }
    ]
  },
  {
    "code": "000428",
    "name": "华天酒店",
    "hot_rank": 54,
    "hot_rank_chg": 154,
    "stock_cnt": 5864,
    "price": "3.75",
    "change": "9.97",
    "market_id": "33",
    "circulate_market_value": "3820972500.00",
    "change_type": "1",
    "change_section": 1,
    "change_days": 1,
    "change_reason": "酒店服务",
    "xgb_concepts": [
      {
        "name": "湖南国企改革",
        "change_pct": -1.62
      },
      {
        "name": "旅游",
        "change_pct": 1.11
      },
      {
        "name": "物业管理",
        "change_pct": -2.39
      },
      {
        "name": "预制菜",
        "change_pct": -1.76
      },
      {
        "name": "国企改革",
        "change_pct": -0.96
      },
      {
        "name": "职业教育",
        "change_pct": -0.84
      },
      {
        "name": "餐饮",
        "change_pct": 1.07
      }
    ]
  },
  {
    "code": "603357",
    "name": "设计总院",
    "hot_rank": 55,
    "hot_rank_chg": 498,
    "stock_cnt": 5864,
    "price": "5.36",
    "change": "10.06",
    "market_id": "17",
    "circulate_market_value": "3004511800.00",
    "change_type": "1",
    "change_section": 1,
    "change_days": 1,
    "change_reason": "量子通讯数据传输研究",
    "xgb_concepts": [
      {
        "name": "长三角一体化",
        "change_pct": -0.66
      },
      {
        "name": "车联网/车路云",
        "change_pct": -0.35
      },
      {
        "name": "通用航空",
        "change_pct": -1.45
      },
      {
        "name": "一带一路",
        "change_pct": -0.87
      },
      {
        "name": "量子通信",
        "change_pct": 1.88
      },
      {
        "name": "安徽国企改革",
        "change_pct": -0.68
      },
      {
        "name": "水利",
        "change_pct": -1.14
      },
      {
        "name": "智慧城市",
        "change_pct": -0.88
      },
      {
        "name": "地下管廊",
        "change_pct": -0.75
      },
      {
        "name": "破净股",
        "change_pct": -1.24
      },
      {
        "name": "无人机",
        "change_pct": -1.33
      },
      {
        "name": "大基建",
        "change_pct": -1.02
      },
      {
        "name": "新型城镇化",
        "change_pct": -1.35
      },
      {
        "name": "国企改革",
        "change_pct": -0.96
      },
      {
        "name": "旧改",
        "change_pct": -1.83
      },
      {
        "name": "智慧灯杆",
        "change_pct": 0.01
      },
      {
        "name": "AI大模型/智能体",
        "change_pct": -0.85
      },
      {
        "name": "低空经济",
        "change_pct": -0.93
      }
    ]
  },
  {
    "code": "002339",
    "name": "积成电子",
    "hot_rank": 58,
    "hot_rank_chg": 184,
    "stock_cnt": 5864,
    "price": "6.46",
    "change": "10.05",
    "market_id": "33",
    "circulate_market_value": "3093006700.00",
    "change_type": "1",
    "change_section": 1,
    "change_days": 1,
    "change_reason": "中标青岛港",
    "xgb_concepts": [
      {
        "name": "泛在电力物联网",
        "change_pct": -0.24
      },
      {
        "name": "仪器仪表",
        "change_pct": -0.51
      },
      {
        "name": "人工智能",
        "change_pct": -0.99
      },
      {
        "name": "网络安全",
        "change_pct": 1.03
      },
      {
        "name": "充电桩",
        "change_pct": -0.71
      },
      {
        "name": "物联网",
        "change_pct": -0.54
      },
      {
        "name": "水务",
        "change_pct": -0.87
      },
      {
        "name": "智慧城市",
        "change_pct": -0.88
      },
      {
        "name": "光伏",
        "change_pct": -1.29
      },
      {
        "name": "风电",
        "change_pct": -0.57
      },
      {
        "name": "新能源汽车",
        "change_pct": -0.67
      },
      {
        "name": "机器人",
        "change_pct": -0.39
      },
      {
        "name": "储能",
        "change_pct": -0.73
      },
      {
        "name": "数字经济",
        "change_pct": -0.5
      },
      {
        "name": "换电概念",
        "change_pct": -0.77
      },
      {
        "name": "虚拟电厂",
        "change_pct": -0.31
      },
      {
        "name": "新型城镇化",
        "change_pct": -1.35
      },
      {
        "name": "特高压",
        "change_pct": -0.01
      },
      {
        "name": "华为云·鲲鹏",
        "change_pct": -0.7
      },
      {
        "name": "华为产业链",
        "change_pct": -1.02
      },
      {
        "name": "智能电网",
        "change_pct": -0.35
      }
    ]
  },
  {
    "code": "002226",
    "name": "江南化工",
    "hot_rank": 59,
    "hot_rank_chg": -13,
    "stock_cnt": 5864,
    "price": "6.28",
    "change": "1.62",
    "market_id": "33",
    "circulate_market_value": "16635206000.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "央企改革",
        "change_pct": -0.71
      },
      {
        "name": "一带一路",
        "change_pct": -0.87
      },
      {
        "name": "人工智能",
        "change_pct": -0.99
      },
      {
        "name": "军工集团",
        "change_pct": -0.92
      },
      {
        "name": "民爆",
        "change_pct": -1.89
      },
      {
        "name": "风电",
        "change_pct": -0.57
      },
      {
        "name": "汽车零部件",
        "change_pct": -0.13
      },
      {
        "name": "军工",
        "change_pct": -1.19
      },
      {
        "name": "独角兽",
        "change_pct": 0.85
      },
      {
        "name": "国企改革",
        "change_pct": -0.96
      },
      {
        "name": "中国特化集团概念",
        "change_pct": -1.6
      },
      {
        "name": "雅江电站概念股",
        "change_pct": -0.72
      }
    ]
  },
  {
    "code": "603122",
    "name": "合富中国",
    "hot_rank": 61,
    "hot_rank_chg": 102,
    "stock_cnt": 5864,
    "price": "10.53",
    "change": "10.03",
    "market_id": "17",
    "circulate_market_value": "4191494200.00",
    "change_type": "1",
    "change_section": 1,
    "change_days": 1,
    "change_reason": "两岸医疗",
    "xgb_concepts": [
      {
        "name": "体外诊断",
        "change_pct": -1.39
      },
      {
        "name": "医疗器械",
        "change_pct": -1.31
      },
      {
        "name": "人工智能",
        "change_pct": -0.99
      },
      {
        "name": "医药商业",
        "change_pct": -1.12
      },
      {
        "name": "福建自贸/海西概念",
        "change_pct": -0.06
      },
      {
        "name": "医药",
        "change_pct": -1.68
      },
      {
        "name": "猴痘概念",
        "change_pct": -1.12
      },
      {
        "name": "自贸区",
        "change_pct": -0.9
      },
      {
        "name": "医疗耗材供应链SPD",
        "change_pct": -0.69
      },
      {
        "name": "AI医疗",
        "change_pct": -0.95
      }
    ]
  },
  {
    "code": "600280",
    "name": "中央商场",
    "hot_rank": 62,
    "hot_rank_chg": -17,
    "stock_cnt": 5864,
    "price": "3.43",
    "change": "-2.00",
    "market_id": "17",
    "circulate_market_value": "3870188300.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "新零售",
        "change_pct": -2.9
      },
      {
        "name": "强势人气股",
        "change_pct": -1.55
      }
    ]
  },
  {
    "code": "603360",
    "name": "百傲化学",
    "hot_rank": 63,
    "hot_rank_chg": 139,
    "stock_cnt": 5864,
    "price": "11.35",
    "change": "9.98",
    "market_id": "17",
    "circulate_market_value": "8015638500.00",
    "change_type": "1",
    "change_section": "2",
    "change_days": "2",
    "change_reason": "光刻机",
    "xgb_concepts": [
      {
        "name": "半导体",
        "change_pct": -0.4
      },
      {
        "name": "农药",
        "change_pct": -1.31
      },
      {
        "name": "大农业",
        "change_pct": -1.51
      },
      {
        "name": "光刻机（胶）",
        "change_pct": 0.17
      }
    ]
  },
  {
    "code": "603030",
    "name": "全筑股份",
    "hot_rank": 66,
    "hot_rank_chg": -16,
    "stock_cnt": 5864,
    "price": "2.59",
    "change": "0.78",
    "market_id": "17",
    "circulate_market_value": "3410857800.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "跨境电商",
        "change_pct": -1.67
      },
      {
        "name": "长三角一体化",
        "change_pct": -0.66
      },
      {
        "name": "强势人气股",
        "change_pct": -1.55
      },
      {
        "name": "装修装饰",
        "change_pct": -1.84
      },
      {
        "name": "装配式建筑",
        "change_pct": -1.57
      },
      {
        "name": "建筑节能",
        "change_pct": -1.81
      },
      {
        "name": "新型城镇化",
        "change_pct": -1.35
      },
      {
        "name": "低价股",
        "change_pct": -1.78
      },
      {
        "name": "光刻机（胶）",
        "change_pct": 0.17
      },
      {
        "name": "旧改",
        "change_pct": -1.83
      }
    ]
  },
  {
    "code": "600749",
    "name": "西藏旅游",
    "hot_rank": 68,
    "hot_rank_chg": 213,
    "stock_cnt": 5864,
    "price": "11.74",
    "change": "10.03",
    "market_id": "17",
    "circulate_market_value": "2664575200.00",
    "change_type": "1",
    "change_section": 1,
    "change_days": 1,
    "change_reason": "冬游西藏",
    "xgb_concepts": [
      {
        "name": "西藏概念",
        "change_pct": -1.38
      },
      {
        "name": "旅游",
        "change_pct": 1.11
      },
      {
        "name": "雅江电站概念股",
        "change_pct": -0.72
      }
    ]
  },
  {
    "code": "002104",
    "name": "恒宝股份",
    "hot_rank": 69,
    "hot_rank_chg": -11,
    "stock_cnt": 5864,
    "price": "10.17",
    "change": "2.83",
    "market_id": "33",
    "circulate_market_value": "6179512100.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "车联网/车路云",
        "change_pct": -0.35
      },
      {
        "name": "一带一路",
        "change_pct": -0.87
      },
      {
        "name": "金融科技",
        "change_pct": 0.15
      },
      {
        "name": "移动支付",
        "change_pct": 0.69
      },
      {
        "name": "物联网",
        "change_pct": -0.54
      },
      {
        "name": "数字经济",
        "change_pct": -0.5
      },
      {
        "name": "电子身份证",
        "change_pct": 1.41
      },
      {
        "name": "ETC",
        "change_pct": -0.46
      },
      {
        "name": "数字人民币",
        "change_pct": 0.97
      },
      {
        "name": "智慧政务",
        "change_pct": -0.42
      },
      {
        "name": "eSIM",
        "change_pct": 0.0
      },
      {
        "name": "华为产业链",
        "change_pct": -1.02
      },
      {
        "name": "区块链",
        "change_pct": -0.28
      },
      {
        "name": "RWA",
        "change_pct": -0.42
      }
    ]
  },
  {
    "code": "000978",
    "name": "桂林旅游",
    "hot_rank": 72,
    "hot_rank_chg": 298,
    "stock_cnt": 5864,
    "price": "6.17",
    "change": "3.87",
    "market_id": "33",
    "circulate_market_value": "2888310000.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "旅游",
        "change_pct": 1.11
      },
      {
        "name": "腾讯概念股",
        "change_pct": -0.98
      },
      {
        "name": "广西概念",
        "change_pct": -1.72
      },
      {
        "name": "短剧/互动影游",
        "change_pct": -1.66
      },
      {
        "name": "低空经济",
        "change_pct": -0.93
      }
    ]
  },
  {
    "code": "300215",
    "name": "电科院",
    "hot_rank": 79,
    "hot_rank_chg": 39,
    "stock_cnt": 5864,
    "price": "6.00",
    "change": "20.00",
    "market_id": "33",
    "circulate_market_value": "4494565100.00",
    "change_type": "1",
    "change_section": 1,
    "change_days": 1,
    "change_reason": "特高压检测",
    "xgb_concepts": [
      {
        "name": "泛在电力物联网",
        "change_pct": -0.24
      },
      {
        "name": "军民融合",
        "change_pct": -1.19
      },
      {
        "name": "军工",
        "change_pct": -1.19
      },
      {
        "name": "土壤修复",
        "change_pct": -0.61
      },
      {
        "name": "特高压",
        "change_pct": -0.01
      },
      {
        "name": "智能电网",
        "change_pct": -0.35
      }
    ]
  },
  {
    "code": "002065",
    "name": "东华软件",
    "hot_rank": 82,
    "hot_rank_chg": -30,
    "stock_cnt": 5864,
    "price": "6.82",
    "change": "-5.15",
    "market_id": "33",
    "circulate_market_value": "20089943000.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "车联网/车路云",
        "change_pct": -0.35
      },
      {
        "name": "数字孪生",
        "change_pct": -1.04
      },
      {
        "name": "国产软件",
        "change_pct": -0.36
      },
      {
        "name": "健康中国",
        "change_pct": -0.94
      },
      {
        "name": "无人驾驶",
        "change_pct": -0.78
      },
      {
        "name": "金融科技",
        "change_pct": 0.15
      },
      {
        "name": "人工智能",
        "change_pct": -0.99
      },
      {
        "name": "互联网医疗",
        "change_pct": -0.98
      },
      {
        "name": "VR&AR",
        "change_pct": -1.41
      },
      {
        "name": "网络安全",
        "change_pct": 1.03
      },
      {
        "name": "云计算数据中心",
        "change_pct": -0.78
      },
      {
        "name": "养老产业",
        "change_pct": -1.7
      },
      {
        "name": "水利",
        "change_pct": -1.14
      },
      {
        "name": "物联网",
        "change_pct": -0.54
      },
      {
        "name": "大数据",
        "change_pct": -0.66
      },
      {
        "name": "教育",
        "change_pct": -1.35
      },
      {
        "name": "智慧城市",
        "change_pct": -0.88
      },
      {
        "name": "雄安新区",
        "change_pct": -1.51
      },
      {
        "name": "智能制造",
        "change_pct": -0.54
      },
      {
        "name": "乡村振兴",
        "change_pct": -1.34
      },
      {
        "name": "工业互联网",
        "change_pct": -0.61
      },
      {
        "name": "数字经济",
        "change_pct": -0.5
      },
      {
        "name": "腾讯概念股",
        "change_pct": -0.98
      },
      {
        "name": "虚拟电厂",
        "change_pct": -0.31
      },
      {
        "name": "信创",
        "change_pct": 0.11
      },
      {
        "name": "华为昇腾",
        "change_pct": -1.59
      },
      {
        "name": "元宇宙",
        "change_pct": -1.53
      },
      {
        "name": "东数西算/算力",
        "change_pct": -1.21
      },
      {
        "name": "跨境支付",
        "change_pct": 1.09
      },
      {
        "name": "DRGs概念",
        "change_pct": -0.84
      },
      {
        "name": "数据要素",
        "change_pct": -0.48
      },
      {
        "name": "数字乡村",
        "change_pct": -1.32
      },
      {
        "name": "教育信息化",
        "change_pct": -1.25
      },
      {
        "name": "在线教育",
        "change_pct": -1.63
      },
      {
        "name": "智慧政务",
        "change_pct": -0.42
      },
      {
        "name": "医疗信息化",
        "change_pct": -1.16
      },
      {
        "name": "华为鸿蒙",
        "change_pct": -0.7
      },
      {
        "name": "华为云·鲲鹏",
        "change_pct": -0.7
      },
      {
        "name": "卫星互联网",
        "change_pct": -0.68
      },
      {
        "name": "华为产业链",
        "change_pct": -1.02
      },
      {
        "name": "超节点",
        "change_pct": -1.14
      },
      {
        "name": "算力租赁",
        "change_pct": -1.65
      },
      {
        "name": "服务器",
        "change_pct": -1.43
      },
      {
        "name": "AI大模型/智能体",
        "change_pct": -0.85
      },
      {
        "name": "智谱AI",
        "change_pct": -1.55
      },
      {
        "name": "DeepSeek概念股",
        "change_pct": -0.77
      },
      {
        "name": "AI医疗",
        "change_pct": -0.95
      },
      {
        "name": "区块链",
        "change_pct": -0.28
      }
    ]
  },
  {
    "code": "000547",
    "name": "航天发展",
    "hot_rank": 85,
    "hot_rank_chg": -10,
    "stock_cnt": 5864,
    "price": "11.41",
    "change": "0.71",
    "market_id": "33",
    "circulate_market_value": "18131871000.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "央企改革",
        "change_pct": -0.71
      },
      {
        "name": "5G",
        "change_pct": -1.22
      },
      {
        "name": "VR&AR",
        "change_pct": -1.41
      },
      {
        "name": "网络安全",
        "change_pct": 1.03
      },
      {
        "name": "军工集团",
        "change_pct": -0.92
      },
      {
        "name": "福建自贸/海西概念",
        "change_pct": -0.06
      },
      {
        "name": "大数据",
        "change_pct": -0.66
      },
      {
        "name": "军工",
        "change_pct": -1.19
      },
      {
        "name": "无人机",
        "change_pct": -1.33
      },
      {
        "name": "信创",
        "change_pct": 0.11
      },
      {
        "name": "航天",
        "change_pct": -1.27
      },
      {
        "name": "国企改革",
        "change_pct": -0.96
      },
      {
        "name": "智慧政务",
        "change_pct": -0.42
      },
      {
        "name": "卫星互联网",
        "change_pct": -0.68
      },
      {
        "name": "华为产业链",
        "change_pct": -1.02
      },
      {
        "name": "自贸区",
        "change_pct": -0.9
      },
      {
        "name": "低空经济",
        "change_pct": -0.93
      },
      {
        "name": "军工信息化",
        "change_pct": -1.03
      }
    ]
  },
  {
    "code": "002331",
    "name": "皖通科技",
    "hot_rank": 87,
    "hot_rank_chg": -8,
    "stock_cnt": 5864,
    "price": "8.06",
    "change": "4.27",
    "market_id": "33",
    "circulate_market_value": "3252843500.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "车联网/车路云",
        "change_pct": -0.35
      },
      {
        "name": "国产软件",
        "change_pct": -0.36
      },
      {
        "name": "智慧城市",
        "change_pct": -0.88
      },
      {
        "name": "智慧物流",
        "change_pct": -0.82
      },
      {
        "name": "智慧安防",
        "change_pct": -0.75
      },
      {
        "name": "智能制造",
        "change_pct": -0.54
      },
      {
        "name": "数字经济",
        "change_pct": -0.5
      },
      {
        "name": "数据要素",
        "change_pct": -0.48
      },
      {
        "name": "ETC",
        "change_pct": -0.46
      },
      {
        "name": "华为鸿蒙",
        "change_pct": -0.7
      },
      {
        "name": "华为产业链",
        "change_pct": -1.02
      },
      {
        "name": "军工信息化",
        "change_pct": -1.03
      },
      {
        "name": "区块链",
        "change_pct": -0.28
      }
    ]
  },
  {
    "code": "600722",
    "name": "金牛化工",
    "hot_rank": 89,
    "hot_rank_chg": -7,
    "stock_cnt": 5864,
    "price": "12.46",
    "change": "-6.74",
    "market_id": "17",
    "circulate_market_value": "8476783200.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "甲醇",
        "change_pct": -1.2
      },
      {
        "name": "强势人气股",
        "change_pct": -1.55
      },
      {
        "name": "风电",
        "change_pct": -0.57
      },
      {
        "name": "雄安新区",
        "change_pct": -1.51
      },
      {
        "name": "煤化工",
        "change_pct": -1.13
      }
    ]
  },
  {
    "code": "600127",
    "name": "金健米业",
    "hot_rank": 90,
    "hot_rank_chg": 4,
    "stock_cnt": 5864,
    "price": "8.56",
    "change": "-6.04",
    "market_id": "17",
    "circulate_market_value": "5493664300.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "乳业（奶粉）",
        "change_pct": -3.41
      },
      {
        "name": "农业种植",
        "change_pct": -2.37
      },
      {
        "name": "湖南国企改革",
        "change_pct": -1.62
      },
      {
        "name": "乡村振兴",
        "change_pct": -1.34
      },
      {
        "name": "休闲食品",
        "change_pct": -2.74
      },
      {
        "name": "食品",
        "change_pct": -2.2
      },
      {
        "name": "食品安全",
        "change_pct": -0.34
      },
      {
        "name": "社区团购",
        "change_pct": -2.66
      },
      {
        "name": "大农业",
        "change_pct": -1.51
      },
      {
        "name": "预制菜",
        "change_pct": -1.76
      },
      {
        "name": "人造肉",
        "change_pct": -2.36
      },
      {
        "name": "国企改革",
        "change_pct": -0.96
      }
    ]
  },
  {
    "code": "600664",
    "name": "哈药股份",
    "hot_rank": 91,
    "hot_rank_chg": 4,
    "stock_cnt": 5864,
    "price": "4.84",
    "change": "-5.84",
    "market_id": "17",
    "circulate_market_value": "12189587800.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "跨境电商",
        "change_pct": -1.67
      },
      {
        "name": "工业大麻",
        "change_pct": -2.16
      },
      {
        "name": "中药",
        "change_pct": -1.83
      },
      {
        "name": "保健品",
        "change_pct": -1.85
      },
      {
        "name": "民营医院",
        "change_pct": -1.82
      },
      {
        "name": "医药",
        "change_pct": -1.68
      },
      {
        "name": "化学原料药",
        "change_pct": -1.77
      },
      {
        "name": "流感",
        "change_pct": -1.69
      },
      {
        "name": "振兴东北",
        "change_pct": -1.59
      },
      {
        "name": "食品",
        "change_pct": -2.2
      },
      {
        "name": "肝炎概念",
        "change_pct": -1.73
      }
    ]
  },
  {
    "code": "600825",
    "name": "新华传媒",
    "hot_rank": 93,
    "hot_rank_chg": 90,
    "stock_cnt": 5864,
    "price": "9.35",
    "change": "-5.75",
    "market_id": "17",
    "circulate_market_value": "9769701400.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "资产重组",
        "change_pct": -1.06
      },
      {
        "name": "上海国企改革",
        "change_pct": -1.22
      },
      {
        "name": "独角兽",
        "change_pct": 0.85
      },
      {
        "name": "传媒",
        "change_pct": -1.67
      },
      {
        "name": "国企改革",
        "change_pct": -0.96
      }
    ]
  },
  {
    "code": "600930",
    "name": "华电新能",
    "hot_rank": 100,
    "hot_rank_chg": 76,
    "stock_cnt": 5864,
    "price": "4.17",
    "change": "3.99",
    "market_id": "17",
    "circulate_market_value": "44799125000.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "央企改革",
        "change_pct": -0.71
      },
      {
        "name": "电力体制改革",
        "change_pct": -0.74
      },
      {
        "name": "光伏",
        "change_pct": -1.29
      },
      {
        "name": "风电",
        "change_pct": -0.57
      },
      {
        "name": "国企改革",
        "change_pct": -0.96
      },
      {
        "name": "算电协同",
        "change_pct": -0.69
      }
    ]
  }
];
const RECOMMENDED = [];
const ALL_STOCKS = [{"code": "000158", "name": "常山北明", "hot_rank": 1, "hot_rank_chg": 0, "stock_cnt": 5864, "price": "25.25", "change": "1.00", "market_id": "33", "circulate_market_value": "40163752000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600839", "name": "四川长虹", "hot_rank": 2, "hot_rank_chg": 3, "stock_cnt": 5864, "price": "8.44", "change": "-10.02", "market_id": "17", "circulate_market_value": "38950251000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "超高清视频", "change_pct": -1.58}, {"name": "国产软件", "change_pct": -0.36}, {"name": "锂电池", "change_pct": -1.07}, {"name": "强势人气股", "change_pct": -1.55}, {"name": "人工智能", "change_pct": -0.99}, {"name": "云计算数据中心", "change_pct": -0.78}, {"name": "养老产业", "change_pct": -1.7}, {"name": "大飞机", "change_pct": -1.58}, {"name": "军民融合", "change_pct": -1.19}, {"name": "物联网", "change_pct": -0.54}, {"name": "大数据", "change_pct": -0.66}, {"name": "智慧城市", "change_pct": -0.88}, {"name": "军工", "change_pct": -1.19}, {"name": "新能源汽车", "change_pct": -0.67}, {"name": "机器人", "change_pct": -0.39}, {"name": "黑色家电", "change_pct": -2.39}, {"name": "家电", "change_pct": -1.3}, {"name": "储能", "change_pct": -0.73}, {"name": "智能制造", "change_pct": -0.54}, {"name": "工业互联网", "change_pct": -0.61}, {"name": "数字经济", "change_pct": -0.5}, {"name": "百度概念股", "change_pct": -0.99}, {"name": "NFT", "change_pct": -1.67}, {"name": "跨境支付", "change_pct": 1.09}, {"name": "华为海思", "change_pct": -1.54}, {"name": "云游戏", "change_pct": -1.47}, {"name": "网红/MCN", "change_pct": -2.12}, {"name": "华为产业链", "change_pct": -1.02}, {"name": "毫米波雷达", "change_pct": -1.81}, {"name": "服务器", "change_pct": -1.43}, {"name": "AI大模型/智能体", "change_pct": -0.85}, {"name": "星闪概念", "change_pct": -0.98}, {"name": "低空经济", "change_pct": -0.93}]}, {"code": "000066", "name": "中国长城", "hot_rank": 3, "hot_rank_chg": 6, "stock_cnt": 5864, "price": "14.61", "change": "10.02", "market_id": "33", "circulate_market_value": "47125868000.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "国产CPU"}, {"code": "002268", "name": "电科网安", "hot_rank": 4, "hot_rank_chg": 4, "stock_cnt": 5864, "price": "22.51", "change": "10.02", "market_id": "33", "circulate_market_value": "19023411000.00", "change_type": "1", "change_section": "8", "change_days": "6", "change_reason": "抗量子密码"}, {"code": "002086", "name": "东方海洋", "hot_rank": 5, "hot_rank_chg": -2, "stock_cnt": 5864, "price": "6.19", "change": "5.99", "market_id": "33", "circulate_market_value": "9786212200.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "精准医疗", "change_pct": -1.1}, {"name": "体外诊断", "change_pct": -1.39}, {"name": "医疗器械", "change_pct": -1.31}, {"name": "强势人气股", "change_pct": -1.55}, {"name": "基因测序", "change_pct": -1.27}, {"name": "预制菜", "change_pct": -1.76}, {"name": "水产养殖", "change_pct": -2.35}, {"name": "新冠病毒防治", "change_pct": -1.42}, {"name": "海洋经济", "change_pct": -0.6}]}, {"code": "002242", "name": "九阳股份", "hot_rank": 6, "hot_rank_chg": -2, "stock_cnt": 5864, "price": "34.06", "change": "-8.69", "market_id": "33", "circulate_market_value": "25945737000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600410", "name": "华胜天成", "hot_rank": 7, "hot_rank_chg": -5, "stock_cnt": 5864, "price": "28.51", "change": "-4.23", "market_id": "17", "circulate_market_value": "31261063000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002456", "name": "欧菲光", "hot_rank": 8, "hot_rank_chg": 6, "stock_cnt": 5864, "price": "6.36", "change": "10.04", "market_id": "33", "circulate_market_value": "21096150000.00", "change_type": "1", "change_section": "2", "change_days": "2", "change_reason": "机器视觉", "xgb_concepts": [{"name": "定增破发", "change_pct": -0.89}, {"name": "折叠屏", "change_pct": -0.83}, {"name": "手机产业链", "change_pct": -1.23}, {"name": "超高清视频", "change_pct": -1.58}, {"name": "深圳本地股", "change_pct": -1.68}, {"name": "无人驾驶", "change_pct": -0.78}, {"name": "VR&AR", "change_pct": -1.41}, {"name": "光通信", "change_pct": -1.26}, {"name": "3D感应", "change_pct": -0.41}, {"name": "人脸识别", "change_pct": -0.58}, {"name": "3D玻璃", "change_pct": -1.55}, {"name": "指纹识别", "change_pct": 0.01}, {"name": "汽车零部件", "change_pct": -0.13}, {"name": "虹膜识别", "change_pct": -0.13}, {"name": "机器人", "change_pct": -0.39}, {"name": "机器视觉", "change_pct": -0.64}, {"name": "无人机", "change_pct": -1.33}, {"name": "智能制造", "change_pct": -0.54}, {"name": "小米概念股", "change_pct": -1.08}, {"name": "激光雷达", "change_pct": -0.57}, {"name": "元宇宙", "change_pct": -1.53}, {"name": "电子后视镜", "change_pct": -0.92}, {"name": "传感器", "change_pct": -0.71}, {"name": "华为产业链", "change_pct": -1.02}, {"name": "毫米波雷达", "change_pct": -1.81}, {"name": "智能眼镜/MR头显", "change_pct": -1.36}, {"name": "人形机器人", "change_pct": 0.07}, {"name": "星闪概念", "change_pct": -0.98}, {"name": "智能座舱", "change_pct": -0.87}, {"name": "玻璃基板封装", "change_pct": -1.17}]}, {"code": "000555", "name": "神州信息", "hot_rank": 9, "hot_rank_chg": 4, "stock_cnt": 5864, "price": "14.76", "change": "9.98", "market_id": "33", "circulate_market_value": "14389773000.00", "change_type": "1", "change_section": "9", "change_days": "5", "change_reason": "量子科技"}, {"code": "000521", "name": "长虹美菱", "hot_rank": 10, "hot_rank_chg": 1, "stock_cnt": 5864, "price": "6.68", "change": "10.05", "market_id": "33", "circulate_market_value": "5846929600.00", "change_type": "1", "change_section": "4", "change_days": "4", "change_reason": "量子科技", "xgb_concepts": [{"name": "医疗器械", "change_pct": -1.31}, {"name": "一带一路", "change_pct": -0.87}, {"name": "强势人气股", "change_pct": -1.55}, {"name": "人工智能", "change_pct": -0.99}, {"name": "冷链", "change_pct": -1.0}, {"name": "小家电", "change_pct": -1.68}, {"name": "白色家电", "change_pct": -0.19}, {"name": "家电", "change_pct": -1.3}, {"name": "智能制造", "change_pct": -0.54}, {"name": "工业互联网", "change_pct": -0.61}, {"name": "独角兽", "change_pct": 0.85}, {"name": "热泵", "change_pct": -0.79}, {"name": "垃圾分类", "change_pct": -1.21}, {"name": "新冠病毒防治", "change_pct": -1.42}, {"name": "C2M", "change_pct": -1.22}, {"name": "生物安全", "change_pct": -0.48}, {"name": "出海龙头", "change_pct": -0.56}]}, {"code": "600198", "name": "大唐电信", "hot_rank": 11, "hot_rank_chg": 14, "stock_cnt": 5864, "price": "8.26", "change": "9.99", "market_id": "17", "circulate_market_value": "10754105400.00", "change_type": "1", "change_section": "6", "change_days": "4", "change_reason": "量子科技", "xgb_concepts": [{"name": "车联网/车路云", "change_pct": -0.35}, {"name": "半导体", "change_pct": -0.4}, {"name": "央企改革", "change_pct": -0.71}, {"name": "5G", "change_pct": -1.22}, {"name": "强势人气股", "change_pct": -1.55}, {"name": "网络安全", "change_pct": 1.03}, {"name": "移动支付", "change_pct": 0.69}, {"name": "人脸识别", "change_pct": -0.58}, {"name": "物联网", "change_pct": -0.54}, {"name": "指纹识别", "change_pct": 0.01}, {"name": "智慧城市", "change_pct": -0.88}, {"name": "国产芯片", "change_pct": -0.52}, {"name": "汽车芯片", "change_pct": -1.2}, {"name": "国企改革", "change_pct": -0.96}, {"name": "卫星互联网", "change_pct": -0.68}, {"name": "IPv6", "change_pct": 0.45}, {"name": "后量子密码", "change_pct": 5.88}]}, {"code": "002261", "name": "拓维信息", "hot_rank": 12, "hot_rank_chg": -6, "stock_cnt": 5864, "price": "33.80", "change": "-4.95", "market_id": "33", "circulate_market_value": "38738365000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002786", "name": "银宝山新", "hot_rank": 13, "hot_rank_chg": 134, "stock_cnt": 5864, "price": "7.04", "change": "10.00", "market_id": "33", "circulate_market_value": "3462703200.00", "change_type": "1", "change_section": "2", "change_days": "2", "change_reason": "半导体装备", "xgb_concepts": [{"name": "债转股 · AMC", "change_pct": -1.33}, {"name": "半导体", "change_pct": -0.4}, {"name": "央企改革", "change_pct": -0.71}, {"name": "股权转让", "change_pct": -1.31}, {"name": "5G", "change_pct": -1.22}, {"name": "VR&AR", "change_pct": -1.41}, {"name": "大飞机", "change_pct": -1.58}, {"name": "新能源汽车", "change_pct": -0.67}, {"name": "机器人", "change_pct": -0.39}, {"name": "智能制造", "change_pct": -0.54}, {"name": "3D打印", "change_pct": -0.85}, {"name": "新能源车零部件", "change_pct": -0.08}, {"name": "国企改革", "change_pct": -0.96}, {"name": "新冠病毒防治", "change_pct": -1.42}, {"name": "华为产业链", "change_pct": -1.02}, {"name": "智能座舱", "change_pct": -0.87}]}, {"code": "002131", "name": "利欧股份", "hot_rank": 14, "hot_rank_chg": -7, "stock_cnt": 5864, "price": "4.70", "change": "1.29", "market_id": "33", "circulate_market_value": "27517546000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "人工智能", "change_pct": -0.99}, {"name": "云计算数据中心", "change_pct": -0.78}, {"name": "水利", "change_pct": -1.14}, {"name": "直播/短视频", "change_pct": -1.97}, {"name": "大数据", "change_pct": -0.66}, {"name": "园林", "change_pct": -1.46}, {"name": "独角兽", "change_pct": 0.85}, {"name": "小米概念股", "change_pct": -1.08}, {"name": "数字经济", "change_pct": -0.5}, {"name": "腾讯概念股", "change_pct": -0.98}, {"name": "传媒", "change_pct": -1.67}, {"name": "理想汽车概念股", "change_pct": -0.08}, {"name": "第三代半导体", "change_pct": -0.64}, {"name": "快手概念股", "change_pct": -1.92}, {"name": "IGBT", "change_pct": -0.47}, {"name": "虚拟数字人", "change_pct": -1.15}, {"name": "AIGC概念", "change_pct": -1.3}, {"name": "字节跳动概念股", "change_pct": -1.5}, {"name": "氮化镓", "change_pct": -0.89}, {"name": "AI营销", "change_pct": -2.14}, {"name": "华为产业链", "change_pct": -1.02}, {"name": "回购", "change_pct": -0.96}, {"name": "AI大模型/智能体", "change_pct": -0.85}, {"name": "多模态", "change_pct": -0.99}, {"name": "AI视频", "change_pct": -1.48}, {"name": "液冷服务器", "change_pct": -0.65}, {"name": "小红书概念股", "change_pct": -1.89}, {"name": "区块链", "change_pct": -0.28}]}, {"code": "000721", "name": "西安饮食", "hot_rank": 15, "hot_rank_chg": 13, "stock_cnt": 5864, "price": "7.55", "change": "10.06", "market_id": "33", "circulate_market_value": "3868320300.00", "change_type": "1", "change_section": "6", "change_days": "4", "change_reason": "餐饮", "xgb_concepts": [{"name": "强势人气股", "change_pct": -1.55}, {"name": "旅游", "change_pct": 1.11}, {"name": "教育", "change_pct": -1.35}, {"name": "独角兽", "change_pct": 0.85}, {"name": "预制菜", "change_pct": -1.76}, {"name": "字节跳动概念股", "change_pct": -1.5}, {"name": "国企改革", "change_pct": -0.96}, {"name": "职业教育", "change_pct": -0.84}, {"name": "餐饮", "change_pct": 1.07}, {"name": "地摊经济", "change_pct": -2.26}, {"name": "陕西国企改革", "change_pct": -0.26}]}, {"code": "003029", "name": "吉大正元", "hot_rank": 16, "hot_rank_chg": 10, "stock_cnt": 5864, "price": "25.54", "change": "9.99", "market_id": "33", "circulate_market_value": "4484390800.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "抗量子密码"}, {"code": "002164", "name": "宁波东力", "hot_rank": 17, "hot_rank_chg": 19, "stock_cnt": 5864, "price": "27.59", "change": "10.01", "market_id": "33", "circulate_market_value": "13236996200.00", "change_type": "1", "change_section": "13", "change_days": "7", "change_reason": "精密减速器"}, {"code": "600467", "name": "好当家", "hot_rank": 18, "hot_rank_chg": 13, "stock_cnt": 5864, "price": "3.61", "change": "10.06", "market_id": "17", "circulate_market_value": "5274189400.00", "change_type": "1", "change_section": "2", "change_days": "2", "change_reason": "海参全产业链", "xgb_concepts": [{"name": "中药", "change_pct": -1.83}, {"name": "强势人气股", "change_pct": -1.55}, {"name": "冷链", "change_pct": -1.0}, {"name": "医药", "change_pct": -1.68}, {"name": "食品", "change_pct": -2.2}, {"name": "食品安全", "change_pct": -0.34}, {"name": "预制菜", "change_pct": -1.76}, {"name": "水产养殖", "change_pct": -2.35}, {"name": "海洋经济", "change_pct": -0.6}]}, {"code": "000536", "name": "华映科技", "hot_rank": 19, "hot_rank_chg": -1, "stock_cnt": 5864, "price": "4.04", "change": "-10.02", "market_id": "33", "circulate_market_value": "11163377800.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "手机产业链", "change_pct": -1.23}, {"name": "强势人气股", "change_pct": -1.55}, {"name": "福建自贸/海西概念", "change_pct": -0.06}, {"name": "OLED", "change_pct": -1.16}, {"name": "3D玻璃", "change_pct": -1.55}, {"name": "液晶面板/LCD", "change_pct": -1.29}, {"name": "国企改革", "change_pct": -0.96}, {"name": "华为产业链", "change_pct": -1.02}, {"name": "自贸区", "change_pct": -0.9}]}, {"code": "002642", "name": "荣联科技", "hot_rank": 20, "hot_rank_chg": -10, "stock_cnt": 5864, "price": "12.74", "change": "3.58", "market_id": "33", "circulate_market_value": "8428533200.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "车联网/车路云", "change_pct": -0.35}, {"name": "边缘计算", "change_pct": -1.33}, {"name": "泛在电力物联网", "change_pct": -0.24}, {"name": "数字孪生", "change_pct": -1.04}, {"name": "精准医疗", "change_pct": -1.1}, {"name": "国产软件", "change_pct": -0.36}, {"name": "金融科技", "change_pct": 0.15}, {"name": "强势人气股", "change_pct": -1.55}, {"name": "人工智能", "change_pct": -0.99}, {"name": "网络安全", "change_pct": 1.03}, {"name": "云计算数据中心", "change_pct": -0.78}, {"name": "基因测序", "change_pct": -1.27}, {"name": "物联网", "change_pct": -0.54}, {"name": "山东国企改革", "change_pct": -1.36}, {"name": "大数据", "change_pct": -0.66}, {"name": "智慧城市", "change_pct": -0.88}, {"name": "智慧物流", "change_pct": -0.82}, {"name": "智能制造", "change_pct": -0.54}, {"name": "工业互联网", "change_pct": -0.61}, {"name": "独角兽", "change_pct": 0.85}, {"name": "数字经济", "change_pct": -0.5}, {"name": "腾讯概念股", "change_pct": -0.98}, {"name": "信创", "change_pct": 0.11}, {"name": "国资云", "change_pct": 0.22}, {"name": "东数西算/算力", "change_pct": -1.21}, {"name": "数字乡村", "change_pct": -1.32}, {"name": "国企改革", "change_pct": -0.96}, {"name": "智慧政务", "change_pct": -0.42}, {"name": "新冠病毒防治", "change_pct": -1.42}, {"name": "远程办公", "change_pct": -1.19}, {"name": "华为产业链", "change_pct": -1.02}, {"name": "算力租赁", "change_pct": -1.65}, {"name": "AI大模型/智能体", "change_pct": -0.85}, {"name": "星闪概念", "change_pct": -0.98}]}, {"code": "002017", "name": "东信和平", "hot_rank": 21, "hot_rank_chg": 44, "stock_cnt": 5864, "price": "14.36", "change": "10.04", "market_id": "33", "circulate_market_value": "8331275500.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "数字人民币"}, {"code": "000592", "name": "平潭发展", "hot_rank": 22, "hot_rank_chg": 7, "stock_cnt": 5864, "price": "6.59", "change": "10.02", "market_id": "33", "circulate_market_value": "12620459200.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "海峡两岸", "xgb_concepts": [{"name": "福建自贸/海西概念", "change_pct": -0.06}, {"name": "林业", "change_pct": -0.57}, {"name": "碳中和", "change_pct": -0.97}, {"name": "自贸区", "change_pct": -0.9}]}, {"code": "002685", "name": "华东重机", "hot_rank": 23, "hot_rank_chg": -1, "stock_cnt": 5864, "price": "8.50", "change": "0.59", "market_id": "33", "circulate_market_value": "8564509200.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "一带一路", "change_pct": -0.87}, {"name": "强势人气股", "change_pct": -1.55}, {"name": "工业自动化", "change_pct": -0.58}, {"name": "机械", "change_pct": -0.48}, {"name": "智能制造", "change_pct": -0.54}, {"name": "国产芯片", "change_pct": -0.52}, {"name": "信创", "change_pct": 0.11}, {"name": "传感器", "change_pct": -0.71}, {"name": "AI算力芯片", "change_pct": -0.2}]}, {"code": "601579", "name": "会稽山", "hot_rank": 24, "hot_rank_chg": 0, "stock_cnt": 5864, "price": "26.64", "change": "9.99", "market_id": "17", "circulate_market_value": "12772905200.00", "change_type": "1", "change_section": "3", "change_days": "3", "change_reason": "中高档黄酒"}, {"code": "002724", "name": "海洋王", "hot_rank": 25, "hot_rank_chg": 18, "stock_cnt": 5864, "price": "10.44", "change": "10.01", "market_id": "33", "circulate_market_value": "5920859600.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "专业照明", "xgb_concepts": [{"name": "石墨烯", "change_pct": -1.72}, {"name": "军民融合", "change_pct": -1.19}, {"name": "物联网", "change_pct": -0.54}, {"name": "LED", "change_pct": -1.23}, {"name": "军工", "change_pct": -1.19}, {"name": "智慧灯杆", "change_pct": 0.01}, {"name": "海洋经济", "change_pct": -0.6}]}, {"code": "002197", "name": "证通电子", "hot_rank": 26, "hot_rank_chg": -14, "stock_cnt": 5864, "price": "11.00", "change": "-3.17", "market_id": "33", "circulate_market_value": "5874000100.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "国产软件", "change_pct": -0.36}, {"name": "深圳本地股", "change_pct": -1.68}, {"name": "ST摘帽", "change_pct": -1.95}, {"name": "金融科技", "change_pct": 0.15}, {"name": "强势人气股", "change_pct": -1.55}, {"name": "网络安全", "change_pct": 1.03}, {"name": "充电桩", "change_pct": -0.71}, {"name": "云计算数据中心", "change_pct": -0.78}, {"name": "移动支付", "change_pct": 0.69}, {"name": "教育", "change_pct": -1.35}, {"name": "智慧城市", "change_pct": -0.88}, {"name": "粤港澳大湾区", "change_pct": -1.82}, {"name": "LED", "change_pct": -1.23}, {"name": "新能源汽车", "change_pct": -0.67}, {"name": "机器人", "change_pct": -0.39}, {"name": "数字经济", "change_pct": -0.5}, {"name": "国产芯片", "change_pct": -0.52}, {"name": "阿里巴巴概念股", "change_pct": -1.26}, {"name": "腾讯概念股", "change_pct": -0.98}, {"name": "信创", "change_pct": 0.11}, {"name": "NFT", "change_pct": -1.67}, {"name": "东数西算/算力", "change_pct": -1.21}, {"name": "数字乡村", "change_pct": -1.32}, {"name": "教育信息化", "change_pct": -1.25}, {"name": "数字人民币", "change_pct": 0.97}, {"name": "智慧政务", "change_pct": -0.42}, {"name": "医疗信息化", "change_pct": -1.16}, {"name": "华为鸿蒙", "change_pct": -0.7}, {"name": "华为云·鲲鹏", "change_pct": -0.7}, {"name": "智慧灯杆", "change_pct": 0.01}, {"name": "华为产业链", "change_pct": -1.02}, {"name": "算力租赁", "change_pct": -1.65}]}, {"code": "603232", "name": "格尔软件", "hot_rank": 27, "hot_rank_chg": -8, "stock_cnt": 5864, "price": "23.10", "change": "5.67", "market_id": "17", "circulate_market_value": "5343029900.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002467", "name": "二六三", "hot_rank": 28, "hot_rank_chg": 60, "stock_cnt": 5864, "price": "5.07", "change": "9.98", "market_id": "33", "circulate_market_value": "6934724600.00", "change_type": "1", "change_section": "2", "change_days": "2", "change_reason": "海缆", "xgb_concepts": [{"name": "一带一路", "change_pct": -0.87}, {"name": "人工智能", "change_pct": -0.99}, {"name": "云计算数据中心", "change_pct": -0.78}, {"name": "直播/短视频", "change_pct": -1.97}, {"name": "物联网", "change_pct": -0.54}, {"name": "教育", "change_pct": -1.35}, {"name": "小米概念股", "change_pct": -1.08}, {"name": "数字经济", "change_pct": -0.5}, {"name": "腾讯概念股", "change_pct": -0.98}, {"name": "信创", "change_pct": 0.11}, {"name": "元宇宙", "change_pct": -1.53}, {"name": "虚拟数字人", "change_pct": -1.15}, {"name": "东数西算/算力", "change_pct": -1.21}, {"name": "web3.0", "change_pct": -0.89}, {"name": "AIGC概念", "change_pct": -1.3}, {"name": "教育信息化", "change_pct": -1.25}, {"name": "在线教育", "change_pct": -1.63}, {"name": "智慧政务", "change_pct": -0.42}, {"name": "华为鸿蒙", "change_pct": -0.7}, {"name": "网红/MCN", "change_pct": -2.12}, {"name": "远程办公", "change_pct": -1.19}, {"name": "5G消息/RCS", "change_pct": -1.63}, {"name": "词元概念/Token", "change_pct": -1.15}, {"name": "算力租赁", "change_pct": -1.65}, {"name": "AI大模型/智能体", "change_pct": -0.85}, {"name": "智谱AI", "change_pct": -1.55}, {"name": "区块链", "change_pct": -0.28}]}, {"code": "000888", "name": "峨眉山A", "hot_rank": 29, "hot_rank_chg": 32, "stock_cnt": 5864, "price": "11.92", "change": "9.96", "market_id": "33", "circulate_market_value": "6280804200.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "文旅产业", "xgb_concepts": [{"name": "旅游", "change_pct": 1.11}, {"name": "大数据", "change_pct": -0.66}, {"name": "冰雪产业", "change_pct": -1.07}, {"name": "全息概念", "change_pct": -1.32}, {"name": "NFT", "change_pct": -1.67}, {"name": "智慧政务", "change_pct": -0.42}, {"name": "大消费", "change_pct": -1.24}, {"name": "低空经济", "change_pct": -0.93}]}, {"code": "600654", "name": "中安科", "hot_rank": 30, "hot_rank_chg": 138, "stock_cnt": 5864, "price": "2.95", "change": "10.07", "market_id": "17", "circulate_market_value": "6836423900.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "算力", "xgb_concepts": [{"name": "国产软件", "change_pct": -0.36}, {"name": "人工智能", "change_pct": -0.99}, {"name": "云计算数据中心", "change_pct": -0.78}, {"name": "智慧城市", "change_pct": -0.88}, {"name": "智慧安防", "change_pct": -0.75}, {"name": "东数西算/算力", "change_pct": -1.21}, {"name": "低价股", "change_pct": -1.78}, {"name": "消防", "change_pct": -0.45}, {"name": "医疗信息化", "change_pct": -1.16}, {"name": "华为鸿蒙", "change_pct": -0.7}, {"name": "传感器", "change_pct": -0.71}, {"name": "华为产业链", "change_pct": -1.02}]}, {"code": "002579", "name": "中京电子", "hot_rank": 31, "hot_rank_chg": 3, "stock_cnt": 5864, "price": "15.29", "change": "-4.85", "market_id": "33", "circulate_market_value": "8920770900.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002076", "name": "星光股份", "hot_rank": 32, "hot_rank_chg": 38, "stock_cnt": 5864, "price": "2.46", "change": "9.82", "market_id": "33", "circulate_market_value": "2565027800.00", "change_type": "1", "change_section": "7", "change_days": "4", "change_reason": "量子科技", "xgb_concepts": [{"name": "锂电池", "change_pct": -1.07}, {"name": "ST摘帽", "change_pct": -1.95}, {"name": "量子通信", "change_pct": 1.88}, {"name": "强势人气股", "change_pct": -1.55}, {"name": "云计算数据中心", "change_pct": -0.78}, {"name": "汽车零部件", "change_pct": -0.13}, {"name": "LED", "change_pct": -1.23}, {"name": "新能源汽车", "change_pct": -0.67}, {"name": "宁德时代概念股", "change_pct": -0.88}, {"name": "低价股", "change_pct": -1.78}, {"name": "新冠病毒防治", "change_pct": -1.42}, {"name": "驱蚊概念", "change_pct": -1.75}]}, {"code": "000678", "name": "襄阳轴承", "hot_rank": 33, "hot_rank_chg": -6, "stock_cnt": 5864, "price": "18.35", "change": "5.04", "market_id": "33", "circulate_market_value": "8433876500.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "000530", "name": "冰山冷热", "hot_rank": 34, "hot_rank_chg": -4, "stock_cnt": 5864, "price": "10.65", "change": "-8.27", "market_id": "33", "circulate_market_value": "6391243100.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "体育产业", "change_pct": -1.75}, {"name": "边缘计算", "change_pct": -1.33}, {"name": "股权转让", "change_pct": -1.31}, {"name": "核电", "change_pct": -0.83}, {"name": "海工装备", "change_pct": -0.13}, {"name": "强势人气股", "change_pct": -1.55}, {"name": "云计算数据中心", "change_pct": -0.78}, {"name": "冷链", "change_pct": -1.0}, {"name": "地热", "change_pct": -0.86}, {"name": "储能", "change_pct": -0.73}, {"name": "碳中和", "change_pct": -0.97}, {"name": "独角兽", "change_pct": 0.85}, {"name": "冰雪产业", "change_pct": -1.07}, {"name": "汽车热管理", "change_pct": -0.32}, {"name": "热泵", "change_pct": -0.79}, {"name": "液冷服务器", "change_pct": -0.65}, {"name": "蜜雪冰城概念股", "change_pct": -2.35}, {"name": "海洋经济", "change_pct": -0.6}]}, {"code": "000062", "name": "深圳华强", "hot_rank": 35, "hot_rank_chg": -18, "stock_cnt": 5864, "price": "25.65", "change": "-10.00", "market_id": "33", "circulate_market_value": "26798142000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600120", "name": "浙江东方", "hot_rank": 36, "hot_rank_chg": 45, "stock_cnt": 5864, "price": "4.83", "change": "10.02", "market_id": "17", "circulate_market_value": "16496293000.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "量子科技", "xgb_concepts": [{"name": "债转股 · AMC", "change_pct": -1.33}, {"name": "期货概念", "change_pct": -0.79}, {"name": "量子通信", "change_pct": 1.88}, {"name": "浙江国企改革", "change_pct": -1.04}, {"name": "信托", "change_pct": 0.54}, {"name": "破净股", "change_pct": -1.24}, {"name": "独角兽", "change_pct": 0.85}, {"name": "大金融", "change_pct": -0.18}, {"name": "国企改革", "change_pct": -0.96}, {"name": "供应链金融", "change_pct": 0.21}, {"name": "DeepSeek概念股", "change_pct": -0.77}]}, {"code": "000525", "name": "红太阳", "hot_rank": 37, "hot_rank_chg": -16, "stock_cnt": 5864, "price": "5.64", "change": "-0.53", "market_id": "33", "circulate_market_value": "6270326400.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "强势人气股", "change_pct": -1.55}, {"name": "草铵膦", "change_pct": -1.0}, {"name": "农药", "change_pct": -1.31}, {"name": "长寿药NMN", "change_pct": -2.37}, {"name": "大农业", "change_pct": -1.51}, {"name": "虫害防治", "change_pct": -1.55}]}, {"code": "002889", "name": "东方嘉盛", "hot_rank": 38, "hot_rank_chg": 25, "stock_cnt": 5864, "price": "15.87", "change": "9.98", "market_id": "33", "circulate_market_value": "3987885900.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "光刻机保税维修"}, {"code": "002195", "name": "岩山科技", "hot_rank": 39, "hot_rank_chg": -6, "stock_cnt": 5864, "price": "6.01", "change": "4.34", "market_id": "33", "circulate_market_value": "33751159000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "国产软件", "change_pct": -0.36}, {"name": "无人驾驶", "change_pct": -0.78}, {"name": "人工智能", "change_pct": -0.99}, {"name": "网络安全", "change_pct": 1.03}, {"name": "大数据", "change_pct": -0.66}, {"name": "脑科学/脑机接口", "change_pct": -1.06}, {"name": "百度概念股", "change_pct": -0.99}, {"name": "阿里巴巴概念股", "change_pct": -1.26}, {"name": "腾讯概念股", "change_pct": -0.98}, {"name": "字节跳动概念股", "change_pct": -1.5}, {"name": "华为鸿蒙", "change_pct": -0.7}, {"name": "自动刹车", "change_pct": -0.03}, {"name": "AI PC", "change_pct": -1.3}, {"name": "华为产业链", "change_pct": -1.02}, {"name": "AI大模型/智能体", "change_pct": -0.85}, {"name": "短剧/互动影游", "change_pct": -1.66}, {"name": "AI医疗", "change_pct": -0.95}, {"name": "区块链", "change_pct": -0.28}]}, {"code": "002148", "name": "北纬科技", "hot_rank": 40, "hot_rank_chg": 2, "stock_cnt": 5864, "price": "8.06", "change": "-6.06", "market_id": "33", "circulate_market_value": "3635274500.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "车联网/车路云", "change_pct": -0.35}, {"name": "手游", "change_pct": -1.92}, {"name": "强势人气股", "change_pct": -1.55}, {"name": "游戏", "change_pct": -1.99}, {"name": "物联网", "change_pct": -0.54}, {"name": "机器人", "change_pct": -0.39}, {"name": "无人机", "change_pct": -1.33}, {"name": "国产芯片", "change_pct": -0.52}, {"name": "5G消息/RCS", "change_pct": -1.63}, {"name": "低空经济", "change_pct": -0.93}, {"name": "无人物流车", "change_pct": -0.83}]}, {"code": "603040", "name": "新坐标", "hot_rank": 41, "hot_rank_chg": 120, "stock_cnt": 5864, "price": "48.18", "change": "10.00", "market_id": "17", "circulate_market_value": "9507984400.00", "change_type": "1", "change_section": "13", "change_days": "7", "change_reason": "机器人丝杠"}, {"code": "300386", "name": "飞天诚信", "hot_rank": 43, "hot_rank_chg": 25, "stock_cnt": 5864, "price": "14.12", "change": "19.97", "market_id": "33", "circulate_market_value": "3631772100.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "密码算法升级"}, {"code": "603038", "name": "华立股份", "hot_rank": 44, "hot_rank_chg": 3, "stock_cnt": 5864, "price": "15.23", "change": "-3.67", "market_id": "17", "circulate_market_value": "4091952300.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002657", "name": "中科金财", "hot_rank": 45, "hot_rank_chg": 146, "stock_cnt": 5864, "price": "15.40", "change": "10.00", "market_id": "33", "circulate_market_value": "5176362600.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "算力租赁"}, {"code": "600173", "name": "卧龙新能", "hot_rank": 46, "hot_rank_chg": 174, "stock_cnt": 5864, "price": "5.35", "change": "10.08", "market_id": "17", "circulate_market_value": "3747226900.00", "change_type": "1", "change_section": "2", "change_days": "2", "change_reason": "风光储氢", "xgb_concepts": [{"name": "稀土磁材", "change_pct": -1.05}, {"name": "手游", "change_pct": -1.92}, {"name": "房地产", "change_pct": -1.92}, {"name": "游戏", "change_pct": -1.99}, {"name": "环杭州湾大湾区", "change_pct": -1.19}, {"name": "IP经济/谷子经济", "change_pct": -1.94}]}, {"code": "002338", "name": "奥普光电", "hot_rank": 47, "hot_rank_chg": 90, "stock_cnt": 5864, "price": "44.85", "change": "10.01", "market_id": "33", "circulate_market_value": "10764000000.00", "change_type": "1", "change_section": "2", "change_days": "2", "change_reason": "高端装备智能制造园区"}, {"code": "002384", "name": "东山精密", "hot_rank": 48, "hot_rank_chg": -25, "stock_cnt": 5864, "price": "73.33", "change": "-2.20", "market_id": "33", "circulate_market_value": "101658972000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600255", "name": "鑫科材料", "hot_rank": 49, "hot_rank_chg": 42, "stock_cnt": 5864, "price": "3.12", "change": "9.86", "market_id": "17", "circulate_market_value": "5635178500.00", "change_type": "1", "change_section": "2", "change_days": "2", "change_reason": "高速铜连接", "xgb_concepts": [{"name": "有色 · 铜", "change_pct": -1.2}, {"name": "有色金属", "change_pct": -1.35}, {"name": "国企改革", "change_pct": -0.96}, {"name": "铜缆高速连接器", "change_pct": -1.12}]}, {"code": "003040", "name": "楚天龙", "hot_rank": 50, "hot_rank_chg": -11, "stock_cnt": 5864, "price": "14.11", "change": "0.21", "market_id": "33", "circulate_market_value": "6446157100.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "603316", "name": "诚邦股份", "hot_rank": 51, "hot_rank_chg": 126, "stock_cnt": 5864, "price": "11.33", "change": "10.00", "market_id": "17", "circulate_market_value": "2994111100.00", "change_type": "1", "change_section": "2", "change_days": "2", "change_reason": "半导体存储", "xgb_concepts": [{"name": "半导体", "change_pct": -0.4}, {"name": "云计算数据中心", "change_pct": -0.78}, {"name": "水利", "change_pct": -1.14}, {"name": "园林", "change_pct": -1.46}, {"name": "地下管廊", "change_pct": -0.75}, {"name": "PPP", "change_pct": -0.9}, {"name": "新型城镇化", "change_pct": -1.35}, {"name": "内存", "change_pct": -0.43}, {"name": "闪存", "change_pct": 0.17}]}, {"code": "300750", "name": "宁德时代", "hot_rank": 52, "hot_rank_chg": -17, "stock_cnt": 5864, "price": "199.58", "change": "-0.83", "market_id": "33", "circulate_market_value": "850333960000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "603019", "name": "中科曙光", "hot_rank": 53, "hot_rank_chg": -12, "stock_cnt": 5864, "price": "86.15", "change": "4.24", "market_id": "17", "circulate_market_value": "125974587000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "000428", "name": "华天酒店", "hot_rank": 54, "hot_rank_chg": 154, "stock_cnt": 5864, "price": "3.75", "change": "9.97", "market_id": "33", "circulate_market_value": "3820972500.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "酒店服务", "xgb_concepts": [{"name": "湖南国企改革", "change_pct": -1.62}, {"name": "旅游", "change_pct": 1.11}, {"name": "物业管理", "change_pct": -2.39}, {"name": "预制菜", "change_pct": -1.76}, {"name": "国企改革", "change_pct": -0.96}, {"name": "职业教育", "change_pct": -0.84}, {"name": "餐饮", "change_pct": 1.07}]}, {"code": "603357", "name": "设计总院", "hot_rank": 55, "hot_rank_chg": 498, "stock_cnt": 5864, "price": "5.36", "change": "10.06", "market_id": "17", "circulate_market_value": "3004511800.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "量子通讯数据传输研究", "xgb_concepts": [{"name": "长三角一体化", "change_pct": -0.66}, {"name": "车联网/车路云", "change_pct": -0.35}, {"name": "通用航空", "change_pct": -1.45}, {"name": "一带一路", "change_pct": -0.87}, {"name": "量子通信", "change_pct": 1.88}, {"name": "安徽国企改革", "change_pct": -0.68}, {"name": "水利", "change_pct": -1.14}, {"name": "智慧城市", "change_pct": -0.88}, {"name": "地下管廊", "change_pct": -0.75}, {"name": "破净股", "change_pct": -1.24}, {"name": "无人机", "change_pct": -1.33}, {"name": "大基建", "change_pct": -1.02}, {"name": "新型城镇化", "change_pct": -1.35}, {"name": "国企改革", "change_pct": -0.96}, {"name": "旧改", "change_pct": -1.83}, {"name": "智慧灯杆", "change_pct": 0.01}, {"name": "AI大模型/智能体", "change_pct": -0.85}, {"name": "低空经济", "change_pct": -0.93}]}, {"code": "003005", "name": "竞业达", "hot_rank": 56, "hot_rank_chg": 126, "stock_cnt": 5864, "price": "13.98", "change": "9.99", "market_id": "33", "circulate_market_value": "1876041600.00", "change_type": "1", "change_section": "3", "change_days": "2", "change_reason": "AI教育"}, {"code": "688825", "name": "长鑫科技", "hot_rank": 57, "hot_rank_chg": -37, "stock_cnt": 5864, "price": "40.90", "change": "2.51", "market_id": "17", "circulate_market_value": "184174290000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002339", "name": "积成电子", "hot_rank": 58, "hot_rank_chg": 184, "stock_cnt": 5864, "price": "6.46", "change": "10.05", "market_id": "33", "circulate_market_value": "3093006700.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "中标青岛港", "xgb_concepts": [{"name": "泛在电力物联网", "change_pct": -0.24}, {"name": "仪器仪表", "change_pct": -0.51}, {"name": "人工智能", "change_pct": -0.99}, {"name": "网络安全", "change_pct": 1.03}, {"name": "充电桩", "change_pct": -0.71}, {"name": "物联网", "change_pct": -0.54}, {"name": "水务", "change_pct": -0.87}, {"name": "智慧城市", "change_pct": -0.88}, {"name": "光伏", "change_pct": -1.29}, {"name": "风电", "change_pct": -0.57}, {"name": "新能源汽车", "change_pct": -0.67}, {"name": "机器人", "change_pct": -0.39}, {"name": "储能", "change_pct": -0.73}, {"name": "数字经济", "change_pct": -0.5}, {"name": "换电概念", "change_pct": -0.77}, {"name": "虚拟电厂", "change_pct": -0.31}, {"name": "新型城镇化", "change_pct": -1.35}, {"name": "特高压", "change_pct": -0.01}, {"name": "华为云·鲲鹏", "change_pct": -0.7}, {"name": "华为产业链", "change_pct": -1.02}, {"name": "智能电网", "change_pct": -0.35}]}, {"code": "002226", "name": "江南化工", "hot_rank": 59, "hot_rank_chg": -13, "stock_cnt": 5864, "price": "6.28", "change": "1.62", "market_id": "33", "circulate_market_value": "16635206000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "央企改革", "change_pct": -0.71}, {"name": "一带一路", "change_pct": -0.87}, {"name": "人工智能", "change_pct": -0.99}, {"name": "军工集团", "change_pct": -0.92}, {"name": "民爆", "change_pct": -1.89}, {"name": "风电", "change_pct": -0.57}, {"name": "汽车零部件", "change_pct": -0.13}, {"name": "军工", "change_pct": -1.19}, {"name": "独角兽", "change_pct": 0.85}, {"name": "国企改革", "change_pct": -0.96}, {"name": "中国特化集团概念", "change_pct": -1.6}, {"name": "雅江电站概念股", "change_pct": -0.72}]}, {"code": "300308", "name": "中际旭创", "hot_rank": 60, "hot_rank_chg": -45, "stock_cnt": 5864, "price": "404.52", "change": "-2.99", "market_id": "33", "circulate_market_value": "446704940000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "603122", "name": "合富中国", "hot_rank": 61, "hot_rank_chg": 102, "stock_cnt": 5864, "price": "10.53", "change": "10.03", "market_id": "17", "circulate_market_value": "4191494200.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "两岸医疗", "xgb_concepts": [{"name": "体外诊断", "change_pct": -1.39}, {"name": "医疗器械", "change_pct": -1.31}, {"name": "人工智能", "change_pct": -0.99}, {"name": "医药商业", "change_pct": -1.12}, {"name": "福建自贸/海西概念", "change_pct": -0.06}, {"name": "医药", "change_pct": -1.68}, {"name": "猴痘概念", "change_pct": -1.12}, {"name": "自贸区", "change_pct": -0.9}, {"name": "医疗耗材供应链SPD", "change_pct": -0.69}, {"name": "AI医疗", "change_pct": -0.95}]}, {"code": "600280", "name": "中央商场", "hot_rank": 62, "hot_rank_chg": -17, "stock_cnt": 5864, "price": "3.43", "change": "-2.00", "market_id": "17", "circulate_market_value": "3870188300.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "新零售", "change_pct": -2.9}, {"name": "强势人气股", "change_pct": -1.55}]}, {"code": "603360", "name": "百傲化学", "hot_rank": 63, "hot_rank_chg": 139, "stock_cnt": 5864, "price": "11.35", "change": "9.98", "market_id": "17", "circulate_market_value": "8015638500.00", "change_type": "1", "change_section": "2", "change_days": "2", "change_reason": "光刻机", "xgb_concepts": [{"name": "半导体", "change_pct": -0.4}, {"name": "农药", "change_pct": -1.31}, {"name": "大农业", "change_pct": -1.51}, {"name": "光刻机（胶）", "change_pct": 0.17}]}, {"code": "000034", "name": "神州数码", "hot_rank": 64, "hot_rank_chg": -13, "stock_cnt": 5864, "price": "25.04", "change": "-7.09", "market_id": "33", "circulate_market_value": "21262662000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "001255", "name": "博菲电气", "hot_rank": 65, "hot_rank_chg": 97, "stock_cnt": 5864, "price": "30.69", "change": "10.00", "market_id": "33", "circulate_market_value": "2369691000.00", "change_type": "1", "change_section": "5", "change_days": "4", "change_reason": "绝缘材料"}, {"code": "603030", "name": "全筑股份", "hot_rank": 66, "hot_rank_chg": -16, "stock_cnt": 5864, "price": "2.59", "change": "0.78", "market_id": "17", "circulate_market_value": "3410857800.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "跨境电商", "change_pct": -1.67}, {"name": "长三角一体化", "change_pct": -0.66}, {"name": "强势人气股", "change_pct": -1.55}, {"name": "装修装饰", "change_pct": -1.84}, {"name": "装配式建筑", "change_pct": -1.57}, {"name": "建筑节能", "change_pct": -1.81}, {"name": "新型城镇化", "change_pct": -1.35}, {"name": "低价股", "change_pct": -1.78}, {"name": "光刻机（胶）", "change_pct": 0.17}, {"name": "旧改", "change_pct": -1.83}]}, {"code": "600895", "name": "张江高科", "hot_rank": 67, "hot_rank_chg": -35, "stock_cnt": 5864, "price": "30.02", "change": "7.21", "market_id": "17", "circulate_market_value": "46491660000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600749", "name": "西藏旅游", "hot_rank": 68, "hot_rank_chg": 213, "stock_cnt": 5864, "price": "11.74", "change": "10.03", "market_id": "17", "circulate_market_value": "2664575200.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "冬游西藏", "xgb_concepts": [{"name": "西藏概念", "change_pct": -1.38}, {"name": "旅游", "change_pct": 1.11}, {"name": "雅江电站概念股", "change_pct": -0.72}]}, {"code": "002104", "name": "恒宝股份", "hot_rank": 69, "hot_rank_chg": -11, "stock_cnt": 5864, "price": "10.17", "change": "2.83", "market_id": "33", "circulate_market_value": "6179512100.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "车联网/车路云", "change_pct": -0.35}, {"name": "一带一路", "change_pct": -0.87}, {"name": "金融科技", "change_pct": 0.15}, {"name": "移动支付", "change_pct": 0.69}, {"name": "物联网", "change_pct": -0.54}, {"name": "数字经济", "change_pct": -0.5}, {"name": "电子身份证", "change_pct": 1.41}, {"name": "ETC", "change_pct": -0.46}, {"name": "数字人民币", "change_pct": 0.97}, {"name": "智慧政务", "change_pct": -0.42}, {"name": "eSIM", "change_pct": 0.0}, {"name": "华为产业链", "change_pct": -1.02}, {"name": "区块链", "change_pct": -0.28}, {"name": "RWA", "change_pct": -0.42}]}, {"code": "301316", "name": "慧博云通", "hot_rank": 71, "hot_rank_chg": -27, "stock_cnt": 5864, "price": "58.90", "change": "12.00", "market_id": "33", "circulate_market_value": "23044471000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "000978", "name": "桂林旅游", "hot_rank": 72, "hot_rank_chg": 298, "stock_cnt": 5864, "price": "6.17", "change": "3.87", "market_id": "33", "circulate_market_value": "2888310000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "旅游", "change_pct": 1.11}, {"name": "腾讯概念股", "change_pct": -0.98}, {"name": "广西概念", "change_pct": -1.72}, {"name": "短剧/互动影游", "change_pct": -1.66}, {"name": "低空经济", "change_pct": -0.93}]}, {"code": "002771", "name": "真视通", "hot_rank": 73, "hot_rank_chg": 13, "stock_cnt": 5864, "price": "14.06", "change": "-9.87", "market_id": "33", "circulate_market_value": "2539128500.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600519", "name": "贵州茅台", "hot_rank": 74, "hot_rank_chg": -8, "stock_cnt": 5864, "price": "1523.00", "change": "1.40", "market_id": "17", "circulate_market_value": "1903874300000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "603025", "name": "大豪科技", "hot_rank": 76, "hot_rank_chg": 224, "stock_cnt": 5864, "price": "13.41", "change": "10.01", "market_id": "17", "circulate_market_value": "14874034000.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "网络安全"}, {"code": "300502", "name": "新易盛", "hot_rank": 77, "hot_rank_chg": -61, "stock_cnt": 5864, "price": "177.40", "change": "-4.22", "market_id": "33", "circulate_market_value": "222587990000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002708", "name": "光洋股份", "hot_rank": 78, "hot_rank_chg": -4, "stock_cnt": 5864, "price": "29.29", "change": "-1.08", "market_id": "33", "circulate_market_value": "15750263000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "300215", "name": "电科院", "hot_rank": 79, "hot_rank_chg": 39, "stock_cnt": 5864, "price": "6.00", "change": "20.00", "market_id": "33", "circulate_market_value": "4494565100.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "特高压检测", "xgb_concepts": [{"name": "泛在电力物联网", "change_pct": -0.24}, {"name": "军民融合", "change_pct": -1.19}, {"name": "军工", "change_pct": -1.19}, {"name": "土壤修复", "change_pct": -0.61}, {"name": "特高压", "change_pct": -0.01}, {"name": "智能电网", "change_pct": -0.35}]}, {"code": "603893", "name": "瑞芯微", "hot_rank": 80, "hot_rank_chg": -42, "stock_cnt": 5864, "price": "221.02", "change": "-9.07", "market_id": "17", "circulate_market_value": "93568541000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "688836", "name": "宇树科技", "hot_rank": 81, "hot_rank_chg": -33, "stock_cnt": 5864, "price": "716.33", "change": "-3.10", "market_id": "17", "circulate_market_value": "21552736000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002065", "name": "东华软件", "hot_rank": 82, "hot_rank_chg": -30, "stock_cnt": 5864, "price": "6.82", "change": "-5.15", "market_id": "33", "circulate_market_value": "20089943000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "车联网/车路云", "change_pct": -0.35}, {"name": "数字孪生", "change_pct": -1.04}, {"name": "国产软件", "change_pct": -0.36}, {"name": "健康中国", "change_pct": -0.94}, {"name": "无人驾驶", "change_pct": -0.78}, {"name": "金融科技", "change_pct": 0.15}, {"name": "人工智能", "change_pct": -0.99}, {"name": "互联网医疗", "change_pct": -0.98}, {"name": "VR&AR", "change_pct": -1.41}, {"name": "网络安全", "change_pct": 1.03}, {"name": "云计算数据中心", "change_pct": -0.78}, {"name": "养老产业", "change_pct": -1.7}, {"name": "水利", "change_pct": -1.14}, {"name": "物联网", "change_pct": -0.54}, {"name": "大数据", "change_pct": -0.66}, {"name": "教育", "change_pct": -1.35}, {"name": "智慧城市", "change_pct": -0.88}, {"name": "雄安新区", "change_pct": -1.51}, {"name": "智能制造", "change_pct": -0.54}, {"name": "乡村振兴", "change_pct": -1.34}, {"name": "工业互联网", "change_pct": -0.61}, {"name": "数字经济", "change_pct": -0.5}, {"name": "腾讯概念股", "change_pct": -0.98}, {"name": "虚拟电厂", "change_pct": -0.31}, {"name": "信创", "change_pct": 0.11}, {"name": "华为昇腾", "change_pct": -1.59}, {"name": "元宇宙", "change_pct": -1.53}, {"name": "东数西算/算力", "change_pct": -1.21}, {"name": "跨境支付", "change_pct": 1.09}, {"name": "DRGs概念", "change_pct": -0.84}, {"name": "数据要素", "change_pct": -0.48}, {"name": "数字乡村", "change_pct": -1.32}, {"name": "教育信息化", "change_pct": -1.25}, {"name": "在线教育", "change_pct": -1.63}, {"name": "智慧政务", "change_pct": -0.42}, {"name": "医疗信息化", "change_pct": -1.16}, {"name": "华为鸿蒙", "change_pct": -0.7}, {"name": "华为云·鲲鹏", "change_pct": -0.7}, {"name": "卫星互联网", "change_pct": -0.68}, {"name": "华为产业链", "change_pct": -1.02}, {"name": "超节点", "change_pct": -1.14}, {"name": "算力租赁", "change_pct": -1.65}, {"name": "服务器", "change_pct": -1.43}, {"name": "AI大模型/智能体", "change_pct": -0.85}, {"name": "智谱AI", "change_pct": -1.55}, {"name": "DeepSeek概念股", "change_pct": -0.77}, {"name": "AI医疗", "change_pct": -0.95}, {"name": "区块链", "change_pct": -0.28}]}, {"code": "603203", "name": "快克智能", "hot_rank": 83, "hot_rank_chg": 224, "stock_cnt": 5864, "price": "37.60", "change": "10.01", "market_id": "17", "circulate_market_value": "12266437800.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "光模块检测"}, {"code": "002272", "name": "川润股份", "hot_rank": 84, "hot_rank_chg": -28, "stock_cnt": 5864, "price": "14.40", "change": "0.49", "market_id": "33", "circulate_market_value": "6032603100.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "000547", "name": "航天发展", "hot_rank": 85, "hot_rank_chg": -10, "stock_cnt": 5864, "price": "11.41", "change": "0.71", "market_id": "33", "circulate_market_value": "18131871000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "央企改革", "change_pct": -0.71}, {"name": "5G", "change_pct": -1.22}, {"name": "VR&AR", "change_pct": -1.41}, {"name": "网络安全", "change_pct": 1.03}, {"name": "军工集团", "change_pct": -0.92}, {"name": "福建自贸/海西概念", "change_pct": -0.06}, {"name": "大数据", "change_pct": -0.66}, {"name": "军工", "change_pct": -1.19}, {"name": "无人机", "change_pct": -1.33}, {"name": "信创", "change_pct": 0.11}, {"name": "航天", "change_pct": -1.27}, {"name": "国企改革", "change_pct": -0.96}, {"name": "智慧政务", "change_pct": -0.42}, {"name": "卫星互联网", "change_pct": -0.68}, {"name": "华为产业链", "change_pct": -1.02}, {"name": "自贸区", "change_pct": -0.9}, {"name": "低空经济", "change_pct": -0.93}, {"name": "军工信息化", "change_pct": -1.03}]}, {"code": "603009", "name": "北特科技", "hot_rank": 86, "hot_rank_chg": 3, "stock_cnt": 5864, "price": "69.67", "change": "2.99", "market_id": "17", "circulate_market_value": "24132978000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002331", "name": "皖通科技", "hot_rank": 87, "hot_rank_chg": -8, "stock_cnt": 5864, "price": "8.06", "change": "4.27", "market_id": "33", "circulate_market_value": "3252843500.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "车联网/车路云", "change_pct": -0.35}, {"name": "国产软件", "change_pct": -0.36}, {"name": "智慧城市", "change_pct": -0.88}, {"name": "智慧物流", "change_pct": -0.82}, {"name": "智慧安防", "change_pct": -0.75}, {"name": "智能制造", "change_pct": -0.54}, {"name": "数字经济", "change_pct": -0.5}, {"name": "数据要素", "change_pct": -0.48}, {"name": "ETC", "change_pct": -0.46}, {"name": "华为鸿蒙", "change_pct": -0.7}, {"name": "华为产业链", "change_pct": -1.02}, {"name": "军工信息化", "change_pct": -1.03}, {"name": "区块链", "change_pct": -0.28}]}, {"code": "688041", "name": "海光信息", "hot_rank": 88, "hot_rank_chg": -39, "stock_cnt": 5864, "price": "216.17", "change": "5.72", "market_id": "17", "circulate_market_value": "502339730000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600722", "name": "金牛化工", "hot_rank": 89, "hot_rank_chg": -7, "stock_cnt": 5864, "price": "12.46", "change": "-6.74", "market_id": "17", "circulate_market_value": "8476783200.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "甲醇", "change_pct": -1.2}, {"name": "强势人气股", "change_pct": -1.55}, {"name": "风电", "change_pct": -0.57}, {"name": "雄安新区", "change_pct": -1.51}, {"name": "煤化工", "change_pct": -1.13}]}, {"code": "600127", "name": "金健米业", "hot_rank": 90, "hot_rank_chg": 4, "stock_cnt": 5864, "price": "8.56", "change": "-6.04", "market_id": "17", "circulate_market_value": "5493664300.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "乳业（奶粉）", "change_pct": -3.41}, {"name": "农业种植", "change_pct": -2.37}, {"name": "湖南国企改革", "change_pct": -1.62}, {"name": "乡村振兴", "change_pct": -1.34}, {"name": "休闲食品", "change_pct": -2.74}, {"name": "食品", "change_pct": -2.2}, {"name": "食品安全", "change_pct": -0.34}, {"name": "社区团购", "change_pct": -2.66}, {"name": "大农业", "change_pct": -1.51}, {"name": "预制菜", "change_pct": -1.76}, {"name": "人造肉", "change_pct": -2.36}, {"name": "国企改革", "change_pct": -0.96}]}, {"code": "600664", "name": "哈药股份", "hot_rank": 91, "hot_rank_chg": 4, "stock_cnt": 5864, "price": "4.84", "change": "-5.84", "market_id": "17", "circulate_market_value": "12189587800.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "跨境电商", "change_pct": -1.67}, {"name": "工业大麻", "change_pct": -2.16}, {"name": "中药", "change_pct": -1.83}, {"name": "保健品", "change_pct": -1.85}, {"name": "民营医院", "change_pct": -1.82}, {"name": "医药", "change_pct": -1.68}, {"name": "化学原料药", "change_pct": -1.77}, {"name": "流感", "change_pct": -1.69}, {"name": "振兴东北", "change_pct": -1.59}, {"name": "食品", "change_pct": -2.2}, {"name": "肝炎概念", "change_pct": -1.73}]}, {"code": "601138", "name": "工业富联", "hot_rank": 92, "hot_rank_chg": -23, "stock_cnt": 5864, "price": "37.28", "change": "-3.67", "market_id": "17", "circulate_market_value": "739787760000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600825", "name": "新华传媒", "hot_rank": 93, "hot_rank_chg": 90, "stock_cnt": 5864, "price": "9.35", "change": "-5.75", "market_id": "17", "circulate_market_value": "9769701400.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "资产重组", "change_pct": -1.06}, {"name": "上海国企改革", "change_pct": -1.22}, {"name": "独角兽", "change_pct": 0.85}, {"name": "传媒", "change_pct": -1.67}, {"name": "国企改革", "change_pct": -0.96}]}, {"code": "600036", "name": "招商银行", "hot_rank": 94, "hot_rank_chg": 84, "stock_cnt": 5864, "price": "42.56", "change": "0.69", "market_id": "17", "circulate_market_value": "877967870000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "000823", "name": "超声电子", "hot_rank": 95, "hot_rank_chg": -23, "stock_cnt": 5864, "price": "20.05", "change": "0.75", "market_id": "33", "circulate_market_value": "11928389900.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002281", "name": "光迅科技", "hot_rank": 96, "hot_rank_chg": -18, "stock_cnt": 5864, "price": "107.45", "change": "-0.88", "market_id": "33", "circulate_market_value": "84458897000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "603929", "name": "亚翔集成", "hot_rank": 97, "hot_rank_chg": 150, "stock_cnt": 5864, "price": "93.37", "change": "10.00", "market_id": "17", "circulate_market_value": "19921423000.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "半导体洁净室"}, {"code": "603466", "name": "风语筑", "hot_rank": 98, "hot_rank_chg": -11, "stock_cnt": 5864, "price": "15.83", "change": "-0.75", "market_id": "17", "circulate_market_value": "9416190000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "688256", "name": "寒武纪", "hot_rank": 99, "hot_rank_chg": -28, "stock_cnt": 5864, "price": "1033.99", "change": "3.03", "market_id": "17", "circulate_market_value": "650228760000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600930", "name": "华电新能", "hot_rank": 100, "hot_rank_chg": 76, "stock_cnt": 5864, "price": "4.17", "change": "3.99", "market_id": "17", "circulate_market_value": "44799125000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "央企改革", "change_pct": -0.71}, {"name": "电力体制改革", "change_pct": -0.74}, {"name": "光伏", "change_pct": -1.29}, {"name": "风电", "change_pct": -0.57}, {"name": "国企改革", "change_pct": -0.96}, {"name": "算电协同", "change_pct": -0.69}]}];
const LIMIT_UP_POOL = [{"code": "600198", "name": "大唐电信", "price": 8.26, "change_pct": 9.99, "reason": "1、公司以“自主可控、双模兼容”为目标研发抗量子芯片，采用双模融合架构支持传统与抗量子密码体制平滑过渡，安全芯片产品集成CPU、存储、密码算法及多种通信接口，安全MCU产品可应用于物联终端、工业网络等场景；\n2、公司已布局低轨卫星通信领域，产品包括卫星通信终端、相控阵天线，成功进入卫星通信市场；\n3、中国信息通信科技集团旗下，聚焦集成电路设计和特种通信领域；公司是国内最早从事安全芯片设计的企业之一，二代身份证芯片、社保卡芯片、金融支付芯片等产品已广泛应用，与金融、社保、政府等行业客户形成良好合作关系", "plates": ["后量子密码"], "limit_up_days": 1, "turnover_ratio": 7.52, "first_limit_up": 1796780056, "break_limit_up_times": 0}, {"code": "000826", "name": "*ST启环", "price": 0.65, "change_pct": 10.17, "reason": "公司专注于固废收集处置和水务生态综合治理；子公司启迪合加新能源已开发出各类环卫专用车220余款，其中新能源纯电动产品40余款，已开发出L4级纯电动无人驾驶环卫车辆", "plates": ["ST股"], "limit_up_days": 1, "turnover_ratio": 15.59, "first_limit_up": 1796785017, "break_limit_up_times": 1}, {"code": "603316", "name": "诚邦股份", "price": 11.33, "change_pct": 10.0, "reason": "公司正布局企业级SSD、高性能嵌入式存储器等相关产品开发", "plates": ["国产芯片"], "limit_up_days": 2, "turnover_ratio": 2.31, "first_limit_up": 1796779800, "break_limit_up_times": 0}, {"code": "603179", "name": "新泉股份", "price": 47.39, "change_pct": 10.0, "reason": "全资子公司常州新泉智能机器人完成注册，注册资本1亿元，主营智能机器人部件", "plates": ["机器人"], "limit_up_days": 1, "turnover_ratio": 5.25, "first_limit_up": 1796797180, "break_limit_up_times": 2}, {"code": "603025", "name": "大豪科技", "price": 13.41, "change_pct": 10.01, "reason": "1、公司通过控股子公司兴汉网际切入网络安全硬件赛道，构建了基于X86、ARM及国产飞腾、鲲鹏等全系列处理器的自主可控硬件平台，并深度融合AI智算与量子通信技术，推出了AI智算一体机及5G量子加密专线等产品，深度服务于云边端协同与国产化安全需求；\n2、国内缝制、针织设备电控领域龙头；公司创新开发智能绕线机器人、自动换底线机器人及自动夹布系统，用于刺绣工厂实现生产全流程无人化操作与精准品控;", "plates": ["后量子密码"], "limit_up_days": 1, "turnover_ratio": 2.02, "first_limit_up": 1796784601, "break_limit_up_times": 0}, {"code": "003005", "name": "竞业达", "price": 13.98, "change_pct": 9.99, "reason": "1、公司通过子公司元宇动力在河北怀来建设大型算力中心，提供算力调度、云服务及咨询运营；\n2、公司“星空教育大模型”通过国家网信办备案，累计完成文生文、文生图、文生视频等7项深度合成算法备案，形成教育垂类大模型+深度合成算法+应用落地的完整AI服务体系", "plates": ["云计算数据中心"], "limit_up_days": 1, "turnover_ratio": 13.71, "first_limit_up": 1796780391, "break_limit_up_times": 0}, {"code": "002467", "name": "二六三", "price": 5.07, "change_pct": 9.98, "reason": "1、公司将语音通话、即时消息、视频直播、邮件服务等通信产品与AI前沿技术融合，聚焦打造智联中心、智能客服、智能助理等系列智能化应用产品，并完成向AICC人工智能客户联络中心的智能化升级；\n2、公司是AI 词元跨境传输 + 算力出海 + 词元结算的核心基建商，凭借全牌照、全球节点与海缆资源，为词元出海提供合规通道与算力底座", "plates": ["AI大模型/智能体"], "limit_up_days": 2, "turnover_ratio": 13.8, "first_limit_up": 1796797056, "break_limit_up_times": 0}, {"code": "002657", "name": "中科金财", "price": 15.4, "change_pct": 10.0, "reason": "公司以人工智能解决方案、金融科技解决方案及数据中心解决方案为基础，搭建覆盖算力基础设施、AI算法、大模型、AI Agent的全栈布局，为金融机构提供数据中心及算力中心建设、改建、部署、调优、维保等综合算力服务", "plates": ["云计算数据中心"], "limit_up_days": 1, "turnover_ratio": 4.64, "first_limit_up": 1796780127, "break_limit_up_times": 1}, {"code": "000521", "name": "长虹美菱", "price": 6.68, "change_pct": 10.05, "reason": "1、公司此前与国盾量子一起研发量子工业网关，将量子技术赋能智能制造；\n2、公司完成了综合白电的产业布局，覆盖了冰箱柜、洗衣机、空调、厨卫、小家电等全产品线；\n3、旗下全资子公司四川虹美智能科技有限公司获得华为鸿蒙生态模组技术认证证书，并开始提供鸿蒙OS模组", "plates": ["后量子密码"], "limit_up_days": 4, "turnover_ratio": 35.15, "first_limit_up": 1796779500, "break_limit_up_times": 6}, {"code": "605366", "name": "宏柏新材", "price": 6.99, "change_pct": 10.08, "reason": "1、公司重点布局2万吨光纤级高纯四氯化硅和5000吨电子级正硅酸乙酯项目，以满足AI算力及半导体产业需求，具备高纯硅烷产品的生产工艺技术，能较快实现量产落地；\n2、国内功能性硅烷行业龙头企业；公司具备完整的“硅块-三氯氢硅-中间体-功能性硅烷-气相白炭黑”绿色循环产业链，相关产品和技术适用于液体硅胶", "plates": ["光通信"], "limit_up_days": 1, "turnover_ratio": 3.96, "first_limit_up": 1796794655, "break_limit_up_times": 0}, {"code": "002339", "name": "积成电子", "price": 6.46, "change_pct": 10.05, "reason": "1、国内为数不多的智能充换电一站式解决方案服务商；已推出基于平台化、模块化、组件化设计技术特色的新一代智能充换电设备、充换电站综合监控系统、充换电运营管理平台等系列产品；\n2、控股子公司卓识网安在网络安全方面的业务主要包括网络安全等级保护测评、工控系统风险评估、渗透测试、产品检测和商用密码评估等", "plates": ["智能电网"], "limit_up_days": 1, "turnover_ratio": 3.49, "first_limit_up": 1796780667, "break_limit_up_times": 0}, {"code": "300386", "name": "飞天诚信", "price": 14.12, "change_pct": 19.97, "reason": "1、可信身份认证核心厂商；公司构建了涵盖身份认证、智能支付终端及车规级安全芯片的“云、端、芯”全栈式防护体系，并前瞻布局后量子密码算法与国产化零信任安全解决方案，为金融、政务、车联网及关键基础设施提供自主可控的数字身份安全与数据合规保障；\n2、全球领先的智能卡操作系统及数字安全系统整体解决方案的提供商和服务商；公司为较早参与国内法定数字人民币相关产品与服务的科技企业，参与了中银通数字货币硬件钱包及配套服务年度供应商入围项目的投标工作", "plates": ["后量子密码"], "limit_up_days": 1, "turnover_ratio": 24.74, "first_limit_up": 1796795976, "break_limit_up_times": 0}, {"code": "002456", "name": "欧菲光", "price": 6.36, "change_pct": 10.03, "reason": "1、公司全资子公司欧菲微纳业务聚焦于光互联应用的光无源器件，经营范围覆盖光电子器件、多通道光纤阵列、光学玻璃、光通信及通信设备的光电子系统研发、制造与销售；\n2、公司为光学龙头，此前在Mate 60系列，欧菲光摄像头模组全部参与供应，并占绝大部分份额，包括后置摄像头、前置摄像头、还有指纹模组，单台价值在500-600元；\n3、公司是小米摄像头模组、3D sensing脸部ID和屏下指纹方案的主力供应商", "plates": ["光通信"], "limit_up_days": 2, "turnover_ratio": 10.9, "first_limit_up": 1796780535, "break_limit_up_times": 3}, {"code": "000428", "name": "华天酒店", "price": 3.75, "change_pct": 9.97, "reason": "湖南省旅游酒店支柱企业；公司旗下拥有“华天大酒店”、“华天假日酒店”、“华天精选酒店”品牌", "plates": ["旅游"], "limit_up_days": 1, "turnover_ratio": 7.82, "first_limit_up": 1796792580, "break_limit_up_times": 0}, {"code": "000592", "name": "平潭发展", "price": 6.59, "change_pct": 10.02, "reason": "A股唯一一家注册在平潭岛的上市公司，公司拥有90万亩林地，受益林业碳汇交易发展", "plates": ["福建自贸/海西概念"], "limit_up_days": 1, "turnover_ratio": 15.04, "first_limit_up": 1796783322, "break_limit_up_times": 1}, {"code": "600749", "name": "西藏旅游", "price": 11.74, "change_pct": 10.03, "reason": "公司雅鲁藏布大峡谷景区内运营有观光热气球等体验项目", "plates": ["旅游"], "limit_up_days": 1, "turnover_ratio": 9.57, "first_limit_up": 1796792611, "break_limit_up_times": 0}, {"code": "603357", "name": "设计总院", "price": 5.36, "change_pct": 10.06, "reason": "公司设有以民航规划设计研究院为主的团队服务于低空经济发展，民航规划设计研究院主要从事航空规划、工程设计、适航性检测与养护、信息工程、咨询与政策标准为核心的五大领域，具备承担民航运输机场、通用机场选址、可研、设计、施工咨询、竣工试运行（含校飞试飞组织）的全过程综合能力", "plates": ["飞行汽车/eVTOL"], "limit_up_days": 1, "turnover_ratio": 3.19, "first_limit_up": 1796796417, "break_limit_up_times": 0}, {"code": "688698", "name": "伟创电气", "price": 43.92, "change_pct": 20.0, "reason": "公司为人形机器人提供全套运动执行器方案，包括旋转关节模组、直线关节模组、空心杯电机、无框力矩电机及灵巧手动力解决方案", "plates": ["机器人"], "limit_up_days": 1, "turnover_ratio": 11.74, "first_limit_up": 1796782082, "break_limit_up_times": 2}, {"code": "600933", "name": "爱柯迪", "price": 14.76, "change_pct": 9.99, "reason": "公司机器人产品包括需表面处理的铝合金结构件及部分组装件", "plates": ["机器人"], "limit_up_days": 1, "turnover_ratio": 3.77, "first_limit_up": 1796797291, "break_limit_up_times": 0}, {"code": "000905", "name": "厦门港务", "price": 8.46, "change_pct": 10.01, "reason": "实控人厦门国资委，主营港口业务，厦门最大的港口码头运营商，公司的业务受益于海西自贸区的发展", "plates": ["福建自贸/海西概念"], "limit_up_days": 1, "turnover_ratio": 6.38, "first_limit_up": 1796786022, "break_limit_up_times": 1}, {"code": "600467", "name": "好当家", "price": 3.61, "change_pct": 10.06, "reason": "公司为海参养殖龙头，拥有国内面积最大、投资最多、产量最高的海参产业基地", "plates": ["大消费"], "limit_up_days": 2, "turnover_ratio": 33.68, "first_limit_up": 1796779812, "break_limit_up_times": 7}, {"code": "603122", "name": "合富中国", "price": 10.53, "change_pct": 10.03, "reason": "公司为唯一一家海峡两岸市场“双上市”的医疗企业，其母公司合富医疗控股在台湾上市，公司实际控制人为台湾企业家王琼芝，在两岸医疗流通领域有深度合作", "plates": ["医药"], "limit_up_days": 1, "turnover_ratio": 13.55, "first_limit_up": 1796793105, "break_limit_up_times": 1}, {"code": "601579", "name": "会稽山", "price": 26.64, "change_pct": 9.99, "reason": "国内龙头黄酒供应商；公司在生产黄酒的同时，也利用黄酒生产过程产生的醪糟作为原料，通过蒸馏生产糟烧白酒，并一直有销售糟烧白酒等副产品的传统", "plates": ["大消费"], "limit_up_days": 3, "turnover_ratio": 19.78, "first_limit_up": 1796799328, "break_limit_up_times": 2}, {"code": "002889", "name": "东方嘉盛", "price": 15.87, "change_pct": 9.98, "reason": "1、公司与国际头部芯片光刻机厂商合作，共同在深圳建设寄售维修保税仓库，为华南片区集成电路制造企业提供全天候快速响应的光刻机寄售维修服务；\n2、公司是国内领先的一体化供应链服务商；为客户提供包括原材料、零部件及产成品采购、订单及合同管理、进出口代理等在内的一体化供应链管理服务", "plates": ["光刻机（胶）"], "limit_up_days": 1, "turnover_ratio": 24.65, "first_limit_up": 1796781336, "break_limit_up_times": 2}, {"code": "301252", "name": "同星科技", "price": 52.63, "change_pct": 20.0, "reason": "1、公司布局人形机器人精密零部件及散热模组，精密零部件已实现批量稳定供货，散热模组已完成小批量交付；\n2、公司依托换热器领域长期技术积累布局液冷赛道，核心聚焦高效液冷换热设备的研发与生产，已有液冷散热产品成功应用于数据中心领域", "plates": ["机器人"], "limit_up_days": 1, "turnover_ratio": 10.94, "first_limit_up": 1796780994, "break_limit_up_times": 3}, {"code": "000888", "name": "峨眉山Ａ", "price": 11.92, "change_pct": 9.96, "reason": "公司称持有公司500股股票即免景区和索道门票，还可享免费温泉、滑雪，住酒店打折等", "plates": ["旅游"], "limit_up_days": 1, "turnover_ratio": 12.07, "first_limit_up": 1796783097, "break_limit_up_times": 0}, {"code": "603929", "name": "亚翔集成", "price": 93.37, "change_pct": 10.0, "reason": "公司主营洁净室工程", "plates": ["国产芯片"], "limit_up_days": 1, "turnover_ratio": 4.26, "first_limit_up": 1796786240, "break_limit_up_times": 0}, {"code": "003033", "name": "征和工业", "price": 83.08, "change_pct": 10.0, "reason": "1、公司研发的微型链系统项目，重点攻关机器人灵巧手传动技术；\n2、公司是张雪机车链传动系统的核心供应商，双方更在赛事级链系统产品上展开联合研发", "plates": ["机器人"], "limit_up_days": 1, "turnover_ratio": 4.78, "first_limit_up": 1796780478, "break_limit_up_times": 2}, {"code": "001212", "name": "中旗新材", "price": 26.29, "change_pct": 10.0, "reason": "控股股东广东星空科技装备有限公司聚焦2.5D/3D先进封装及AI芯片制造设备", "plates": ["国产芯片"], "limit_up_days": 1, "turnover_ratio": 3.12, "first_limit_up": 1796782182, "break_limit_up_times": 1}, {"code": "600654", "name": "中安科", "price": 2.95, "change_pct": 10.07, "reason": "公司及全资子公司灵算智云武汉投资有限公司已与宜兴兴阳产业投资有限公司签署协议共建宜兴市人工智能算力中心项目", "plates": ["云计算数据中心"], "limit_up_days": 1, "turnover_ratio": 2.13, "first_limit_up": 1796779873, "break_limit_up_times": 0}, {"code": "002786", "name": "银宝山新", "price": 7.04, "change_pct": 10.0, "reason": "1、公司聚焦半导体后道封装与测试环节，以高性能焊线机、固晶机、SMT印刷机为核心产品线，相关设备已完成交付并获得复购订单 ，澄清无“56亿半导体订单”情况；\n2、公司研究的模拟飞行脚舵组件优势明显，应用范围广，客户 C919 飞行模拟舱已正式下线并全国批量交货，标志公司在飞行领域高端整机装备制造交付业务实现 “零” 突破 ，且与莱特兄弟合作推进 C919 飞行模拟机量产", "plates": ["国产芯片"], "limit_up_days": 2, "turnover_ratio": 1.07, "first_limit_up": 1796779500, "break_limit_up_times": 0}, {"code": "603377", "name": "ST东时", "price": 3.03, "change_pct": 10.18, "reason": "公司处于预重整阶段", "plates": ["ST股"], "limit_up_days": 1, "turnover_ratio": 2.4, "first_limit_up": 1796793444, "break_limit_up_times": 3}, {"code": "603040", "name": "新坐标", "price": 48.18, "change_pct": 10.0, "reason": "公司为国内冷锻细分领域龙头，已完成多类行星滚柱丝杠开发，产品应用包括机器人线性执行关节，并配合客户进行定制化研发、迭代与送样", "plates": ["机器人"], "limit_up_days": 3, "turnover_ratio": 5.65, "first_limit_up": 1796781475, "break_limit_up_times": 3}, {"code": "002268", "name": "电科网安", "price": 22.51, "change_pct": 10.02, "reason": "1、公司持续开展量子保密通信技术的研发工作，着力于后量子密码前沿技术研究、标准制定以及产品落地，在抗量子攻击密码算法设计和商用密码算法加速实现等方面进行突破；\n2、公司围绕卫星、终端、天地链路、地面设施等安全需求，打造数据密码机、星端安全组件等产品并实现应用，支撑国家卫星互联网建设", "plates": ["后量子密码"], "limit_up_days": 5, "turnover_ratio": 21.82, "first_limit_up": 1796780088, "break_limit_up_times": 6}, {"code": "603955", "name": "灵动股份", "price": 32.33, "change_pct": 10.0, "reason": "1、公司宠物业务已覆盖零售及服务、智能硬件、互动体验等场景，形成“消费+服务+产品”的全业务链布局；\n2、子公司浙江深辰凯动科技的羽毛球机器人正从实验原型阶段迈向产业化", "plates": ["大消费"], "limit_up_days": 1, "turnover_ratio": 8.09, "first_limit_up": 1796794262, "break_limit_up_times": 0}, {"code": "000721", "name": "西安饮食", "price": 7.55, "change_pct": 10.06, "reason": "公司大股东为西安曲江新区国有资产管理委员会，拥有西安饭庄、德发长酒店、西安烤鸭店、大香港酒楼、西安永宁兴业酒店有限责任公司等20家分公司、17家子公司，目前已开业2家社区餐饮便民店", "plates": ["旅游"], "limit_up_days": 3, "turnover_ratio": 2.4, "first_limit_up": 1796779500, "break_limit_up_times": 0}, {"code": "003029", "name": "吉大正元", "price": 25.54, "change_pct": 9.99, "reason": "1、国内领先的网络安全企业，在AI安全和抗量子产品方面有技术储备；\n2、公司参与制定低空经济“星-机-地”协同安全解决方案，配载公司安全组件的试验卫星已于2026年4月成功发射；\n3、公司密切关注数字货币领域发展，积极参与数字货币系统安全建设，持续研究数字货币相关安全需求，参与了人民银行数字货币研究所以及几家试点银行的研究工作", "plates": ["后量子密码"], "limit_up_days": 1, "turnover_ratio": 28.08, "first_limit_up": 1796794188, "break_limit_up_times": 1}, {"code": "002338", "name": "奥普光电", "price": 44.85, "change_pct": 10.01, "reason": "1、公司实控人为长春光学精密机械与物理研究所，光栅尺是半导体设备的核心部件之一，可用于半导体加工领域多种设备；\n2、公司空间光学系统、高性能碳纤维复合材料制品等产品已应用于卫星，光电经纬仪、航空/航天相机等多次参与神舟、嫦娥等国家重大任务", "plates": ["国产芯片"], "limit_up_days": 2, "turnover_ratio": 3.75, "first_limit_up": 1796779803, "break_limit_up_times": 0}, {"code": "001255", "name": "博菲电气", "price": 30.69, "change_pct": 10.0, "reason": "公司绝缘材料已配套航天军工等高端装备、半导体封装等领域，还可以应用于核电发电机组上", "plates": ["核聚变"], "limit_up_days": 1, "turnover_ratio": 18.48, "first_limit_up": 1796779998, "break_limit_up_times": 0}, {"code": "603203", "name": "快克智能", "price": 37.6, "change_pct": 10.01, "reason": "1、公司高速高精固晶机已批量供货成都先进等头部功率半导体企业，芯片封装AOI与光模块AOI设备在800G及以上光模块头部客户小批量应用；\n2、在服务器液冷领域，公司可为液冷装置核心零部件提供精密组装自动化产线，已为飞龙股份交付多条散热水泵自动化生产线，该水泵用于英伟达服务器液冷系统", "plates": ["光通信"], "limit_up_days": 1, "turnover_ratio": 4.72, "first_limit_up": 1796780521, "break_limit_up_times": 1}, {"code": "603320", "name": "迪贝电气", "price": 15.62, "change_pct": 10.0, "reason": "国内领先的压缩机电机供应商，主要为冰箱，冰柜，制冷展示柜，商用空调等家用及商用制冷压缩机配套", "plates": ["其他"], "limit_up_days": 1, "turnover_ratio": 5.58, "first_limit_up": 1796780623, "break_limit_up_times": 15}, {"code": "603360", "name": "百傲化学", "price": 11.35, "change_pct": 9.98, "reason": "全资子公司芯傲华拟以7亿元增资苏州芯慧联半导体科技有限公司，后者主营业务为涂胶显影机、光刻机等黄光制程设备", "plates": ["国产芯片"], "limit_up_days": 2, "turnover_ratio": 5.97, "first_limit_up": 1796781981, "break_limit_up_times": 3}, {"code": "600255", "name": "鑫科材料", "price": 3.12, "change_pct": 9.86, "reason": "国内重要的铜合金新材料研发和制造基地；公司布局高速铜连接领域，产品涵盖800G-1.6T的ACC/AEC高速铜连接，并在研1.6T及3.2T高速铜连接项目，为AI与算力中心提供连接解决方案", "plates": ["云计算数据中心"], "limit_up_days": 2, "turnover_ratio": 14.93, "first_limit_up": 1796779820, "break_limit_up_times": 2}, {"code": "002164", "name": "宁波东力", "price": 27.59, "change_pct": 10.01, "reason": "公司重点布局谐波减速器与精密行星减速器，相关产品已实现批量试样及供货，配套业务进入产业化落地推进阶段", "plates": ["机器人"], "limit_up_days": 2, "turnover_ratio": 17.68, "first_limit_up": 1796780775, "break_limit_up_times": 20}, {"code": "603370", "name": "华新精科", "price": 24.98, "change_pct": 10.0, "reason": "公司铁芯产品已送样机器人关节电机，积极拓展机器人新兴应用领域", "plates": ["机器人"], "limit_up_days": 1, "turnover_ratio": 9.24, "first_limit_up": 1796782333, "break_limit_up_times": 0}, {"code": "600114", "name": "东睦股份", "price": 20.52, "change_pct": 10.03, "reason": "公司已布局轴向磁通电机，该类电机适用于人形机器人、四足机器狗等领域", "plates": ["机器人"], "limit_up_days": 1, "turnover_ratio": 4.72, "first_limit_up": 1796793270, "break_limit_up_times": 0}, {"code": "603418", "name": "友升股份", "price": 41.77, "change_pct": 10.01, "reason": "公司积极推动具身智能业务落地，以智能割草机器人为首发载体推进相关业务", "plates": ["机器人"], "limit_up_days": 1, "turnover_ratio": 6.98, "first_limit_up": 1796795059, "break_limit_up_times": 0}, {"code": "600120", "name": "浙江东方", "price": 4.83, "change_pct": 10.02, "reason": "量子通信龙头之一，全球首条量子通信商用干线—沪杭干线承建方；公司下属控股子公司浙江神州量子通信技术有限公司是集设计-施工-维护-运营为一体的专业公司，拥有的“沪杭量子商用干线”已融入国家量子通信骨干网", "plates": ["后量子密码"], "limit_up_days": 1, "turnover_ratio": 6.7, "first_limit_up": 1796794928, "break_limit_up_times": 1}, {"code": "002017", "name": "东信和平", "price": 14.36, "change_pct": 10.04, "reason": "1、数字身份安全产品解决方案提供商和服务商；公司主营智能卡与数字身份安全产品，重点研究后量子密码迁移技术，量子安全SIM卡已实现批量供货；\n2、公司适配北斗/天通的eSIM模组，支持终端直连卫星", "plates": ["后量子密码"], "limit_up_days": 1, "turnover_ratio": 9.74, "first_limit_up": 1796793810, "break_limit_up_times": 0}, {"code": "002724", "name": "海洋王", "price": 10.44, "change_pct": 10.01, "reason": "公司是深海特种照明设备供应商，旗下专设军品事业部，销售舰艇用各类专业照明设备，产品应用于 “神六”“神七” 等航天项目，技术延展至水下机器人及探测装备，适配全海深场景‌", "plates": ["机器人"], "limit_up_days": 1, "turnover_ratio": 17.95, "first_limit_up": 1796783619, "break_limit_up_times": 1}, {"code": "002076", "name": "星光股份", "price": 2.46, "change_pct": 9.82, "reason": "1、广东星光神州量子信息技术有限公司涉及信息安全相关业务；\n2、公司或全资子公司此前拟出资3,060万元人民币与广东中建普联共同设立“星光普联（广东）大数据有限公司”，将积极开展数据管理、数字化服务、信息软件开发等业务，并收购中建普联旗下的“造价通”业务相关资产；\n3、公司半导体LED封装为核心优势业务，依托十万级无尘车间研发生产多类型LED半导体光源，为海内外客户提供产品与解决方案", "plates": ["后量子密码"], "limit_up_days": 1, "turnover_ratio": 28.86, "first_limit_up": 1796780301, "break_limit_up_times": 5}, {"code": "600173", "name": "卧龙新能", "price": 5.35, "change_pct": 10.08, "reason": "公司持股44.9%的浙江龙能电力自主研发的光伏清扫机器人已于广西、安徽等地电站完成首批安装调试", "plates": ["机器人"], "limit_up_days": 2, "turnover_ratio": 6.71, "first_limit_up": 1796779843, "break_limit_up_times": 1}, {"code": "300215", "name": "电科院", "price": 6, "change_pct": 20.0, "reason": "我国唯一一家同时从事高低压电器检测业务的独立第三方检测机构；公司可从事发电设备、输变电设备、机电设备、电器元件等领域的认证、检测和校准服务", "plates": ["智能电网"], "limit_up_days": 1, "turnover_ratio": 9.52, "first_limit_up": 1796780520, "break_limit_up_times": 2}, {"code": "000066", "name": "中国长城", "price": 14.61, "change_pct": 10.02, "reason": "1、公司拥有核心科研量子项目与云计算与量子计算“双创”公共技术服务平台；\n2、公司与华为共建“鹏腾”生态，在产业标准、伙伴计划、技术协同、开源贡献、市场营销、人才培养等方面深度合作；\n3、公司飞腾芯片产品主要包括高性能服务器CPU、高效能桌面CPU等四大系列，为从端到云的各型设备提供核心算力支撑", "plates": ["后量子密码"], "limit_up_days": 1, "turnover_ratio": 11.92, "first_limit_up": 1796794635, "break_limit_up_times": 0}, {"code": "000555", "name": "神州信息", "price": 14.76, "change_pct": 9.99, "reason": "公司作为国家量子产业联盟首批会员单位，是量子保密通信干线的重要服务商之一，与国盾量子、国翔辰瑞共同出资成立神州国信量子科技，面向量子通信骨干网、城域网、行业专网等领域提供量子通信设备，并为政府、金融等行业客户提供量子通信解决方案及服务", "plates": ["后量子密码"], "limit_up_days": 1, "turnover_ratio": 20.15, "first_limit_up": 1796781495, "break_limit_up_times": 1}];
const RISK_STOCKS = {"688130": "[立案调查] 晶华微：晶华微关于立案调查进展暨风险提示公告", "688613": "[立案调查] 奥精医疗：奥精医疗：关于立案调查进展暨风险提示公告", "920964": "[立案调查] [临时公告]润农节水:关于公司董事、常务副总经理被立案调查和留置的公告", "524990": "[立案调查] 26宏桂02：申万宏源证券有限公司关于广西宏桂资本运营集团有限公司高级管理人员被", "524505": "[立案调查] 25宏桂01：申万宏源证券有限公司关于广西宏桂资本运营集团有限公司高级管理人员被", "524784": "[立案调查] 26宏桂01：申万宏源证券有限公司关于广西宏桂资本运营集团有限公司高级管理人员被", "524583": "[立案调查] 25宏桂02：申万宏源证券有限公司关于广西宏桂资本运营集团有限公司高级管理人员被", "300347": "[立案调查] 泰格医药：关于公司实际控制人被中国证券监督管理委员会立案调查的进展公告", "688121": "[立案调查] *ST卓然：关于公司立案调查进展暨退市风险提示公告", "002731": "[立案调查] *ST萃华：关于立案调查进展暨未在规定期限内披露定期报告暨股票可能被终止上市的第", "603922": "[立案调查] ST金鸿顺：金鸿顺关于立案调查进展暨风险提示公告", "603199": "[立案调查] 九华旅游：九华旅游关于副总经理被立案审查调查并留置的公告", "301139": "[立案调查] 元道通信：关于立案调查进展暨风险提示的公告", "688496": "[立案调查] 清越科技：清越科技关于立案调查进展暨风险提示公告", "603008": "[立案调查] 喜临门：喜临门健康睡眠科技股份公司关于立案调查进展暨风险提示公告", "524341": "[立案调查] 25蓉环KV2：东方金诚国际信用评估有限公司关于成都环境投资集团有限公司副董事长", "524488": "[立案调查] 25蓉环YK1：东方金诚国际信用评估有限公司关于成都环境投资集团有限公司副董事长", "920305": "[立案调查] [临时公告]*ST云创:关于公司股票可能被终止上市暨立案调查进展的第六次风险提示", "000638": "[立案调查] *ST万方：关于立案调查进展暨风险提示公告", "524256": "[立案调查] 25蓉环G1：关于成都环境投资集团有限公司副董事长、董事会秘书接受立案调查与留置", "524697": "[立案调查] 26蓉环V1：关于成都环境投资集团有限公司副董事长、董事会秘书接受立案调查与留置", "920370": "[立案调查] [临时公告]新安洁:关于董事长被立案调查和留置的公告", "603169": "[立案调查] 兰石重装：兰石重装关于公司副总经理被留置并立案调查的公告", "300391": "[立案调查] *ST长药：关于立案调查进展暨风险提示公告", "300344": "[立案调查] ST立方：关于立案调查事项进展暨风险提示的公告", "600581": "[立案调查] 八一钢铁：八一钢铁关于中国证券监督管理委员会对控股股东立案调查的公告", "603388": "[立案调查] *ST元成：元成环境股份有限公司关于立案调查进展暨风险提示公告", "300379": "[立案调查] *ST东通：关于立案调查进展暨风险提示公告", "688692": "[立案调查] 达梦数据：关于公司董事兼高级副总经理被立案调查的公告", "000851": "[立案调查] *ST高鸿：关于立案调查进展暨风险提示公告", "300900": "[立案调查] 广联航空：中证鹏元关于关注广联航空工业股份有限公司控股股东、实际控制人、董事长被", "300276": "[立案调查] 三丰智能：关于公司董事被立案调查的公告", "600200": "[立案调查] *ST苏吴：江苏吴中医药发展股份有限公司关于立案调查进展暨风险提示公告", "920023": "[行政处罚事先告知书] [临时公告]*ST田野:关于公司及相关当事人收到中国证券监督管理委员会广西监管局", "148759": "[行政处罚事先告知书] 24天材K3：中信证券股份有限公司关于天山材料股份有限公司及相关当事人收到《行政", "000877": "[行政处罚事先告知书] 天山股份：中信证券股份有限公司关于天山材料股份有限公司及相关当事人收到《行政处罚", "148712": "[行政处罚事先告知书] 24天山K1：中信证券股份有限公司关于天山材料股份有限公司及相关当事人收到《行政", "600476": "[行政处罚事先告知书] *ST湘邮：湖南湘邮科技股份有限公司关于收到中国证券监督管理委员会湖南监管局《行", "002963": "[行政处罚事先告知书] 豪尔赛：关于收到《行政处罚事先告知书》的公告", "300663": "[行政处罚事先告知书] 科蓝软件：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "000820": "[行政处罚事先告知书] 神雾节能：关于收到《行政处罚事先告知书》的公告", "688225": "[行政处罚事先告知书] 亚信集团：关于公司财务总监因非本公司事项收到行政处罚事先告知书暨辞去职务的公告", "300670": "[行政处罚事先告知书] 大烨智能：关于收到《行政处罚事先告知书》的公告", "300500": "[行政处罚事先告知书] 启迪设计：关于收到中国证券监督管理委员会江苏监管局《行政处罚事先告知书》的公告", "301030": "[行政处罚事先告知书] *ST仕净：关于收到《行政处罚事先告知书》的公告", "688033": "[行政处罚事先告知书] *ST天宜：关于公司收到中国证券监督管理委员会北京监管局《行政处罚事先告知书》的", "000892": "[行政处罚事先告知书] 欢瑞世纪：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "920249": "[行政处罚事先告知书] [临时公告]利尔达:关于公司及相关当事人收到中国证券监督管理委员会浙江监管局行政", "000593": "[行政处罚事先告知书] 德龙汇能：关于公司董事长因非本公司事项收到《行政处罚事先告知书》的公告", "002855": "[行政处罚事先告知书] 捷荣技术：关于收到《行政处罚事先告知书》的补充公告", "300169": "[行政处罚事先告知书] 天晟新材：关于收到《行政处罚事先告知书》的公告", "603599": "[行政处罚事先告知书] 广信股份：关于控股股东收到行政处罚事先告知书的公告", "002535": "[行政处罚事先告知书] 林州重机：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "002717": "[行政处罚事先告知书] *ST岭南：关于收到万安县住房和城乡建设局《行政处罚事先告知书》的公告", "600095": "[行政处罚事先告知书] 湘财股份：湘财股份关于子公司收到中国证券监督管理委员会湖南监管局行政处罚事先告知", "002670": "[行政处罚事先告知书] 国盛证券：关于公司及相关当事人收到《行政处罚事先告知书》及《行政监管措施事先告知", "000909": "[行政处罚事先告知书] *ST数源：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "002424": "[行政处罚事先告知书] ST百灵：关于实际控制人收到《行政处罚事先告知书》的公告", "603828": "[行政处罚事先告知书] *ST利达：柯利达关于收到中国证券监督管理委员会江苏监管局《行政处罚事先告知书》", "603363": "[行政处罚事先告知书] 傲农生物：福建傲农生物科技集团股份有限公司关于公司及相关当事人收到中国证券监督管", "301117": "[行政处罚事先告知书] 佳缘科技：关于收到《行政处罚事先告知书》的公告", "600080": "[行政处罚事先告知书] ST金花：金花企业（集团）股份有限公司关于公司董事长收到中国证券监督管理委员会陕", "600299": "[行政处罚事先告知书] 安迪苏：安迪苏关于公司副总经理因非本公司事项收到行政处罚事先告知书的公告", "002779": "[行政处罚事先告知书] 中坚科技：关于收到中国证券监督管理委员会浙江监管局行政处罚事先告知书的公告", "300152": "[行政处罚事先告知书] *ST动力：关于公司及相关人员收到河北监管局行政处罚事先告知书的公告", "603773": "[行政处罚事先告知书] 沃格光电：江西沃格光电集团股份有限公司关于控股股东、实际控制人及持股5%以上股东", "002536": "[行政处罚事先告知书] 飞龙股份：关于独立董事因非本公司事项收到《行政处罚事先告知书》的公告", "002108": "[行政处罚事先告知书] 沧州明珠：沧州明珠关于独立董事因非本公司事项收到《行政处罚事先告知书》的公告", "600530": "[行政处罚事先告知书] 交大昂立：关于收到《行政处罚事先告知书》的公告", "600439": "[行政处罚事先告知书] 瑞贝卡：关于收到《行政处罚事先告知书》的公告", "603300": "[行政处罚事先告知书] 海南华铁：浙江海控南科华铁数智科技股份有限公司关于收到《行政处罚事先告知书》的公", "300278": "[行政处罚事先告知书] 华昌达：关于公司董事长因非本公司事项收到《行政处罚事先告知书》的公告", "603717": "[行政处罚事先告知书] 天域生物：关于实际控制人收到中国证券监督管理委员会行政处罚事先告知书的公告", "002528": "[行政处罚事先告知书] *ST英飞：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "000911": "[行政处罚事先告知书] *ST广糖：广西农投糖业集团股份有限公司关于公司及相关当事人收到《行政处罚事先告", "600735": "[行政处罚事先告知书] ST新华锦：新华锦关于收到《行政处罚事先告知书》的公告", "300716": "[行政处罚事先告知书] *ST泉为：关于收到《行政处罚事先告知书》的公告", "002759": "[行政处罚事先告知书] 天际股份：关于收到《行政处罚事先告知书》的公告", "002342": "[行政处罚事先告知书] 巨力索具：关于收到中国证券监督管理委员会河北监管局《行政处罚事先告知书》的公告", "600525": "[行政处罚事先告知书] ST长园：关于收到《行政处罚事先告知书》的公告", "300087": "[行政处罚事先告知书] 荃银高科：关于收到《行政处罚事先告知书》的公告", "688793": "[行政处罚事先告知书] 倍轻松：关于实际控制人收到《行政处罚事先告知书》的公告", "002217": "[行政处罚事先告知书] 合力泰：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "300096": "[行政处罚事先告知书] ST易联众：关于收到《行政处罚事先告知书》的公告", "688189": "[行政处罚事先告知书] 南新制药：关于收到《行政处罚事先告知书》的公告", "300831": "[行政处罚事先告知书] 派瑞股份：关于收到《行政处罚事先告知书》的公告", "000716": "[行政处罚事先告知书] 黑芝麻：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "603733": "[行政处罚事先告知书] 仙鹤股份：仙鹤股份有限公司关于实际控制人之一收到行政处罚事先告知书的公告", "605199": "[行政处罚事先告知书] ST葫芦娃：葫芦娃关于收到中国证券监督管理委员会海南监管局《行政处罚事先告知书》", "600850": "[行政处罚事先告知书] 电科数字：中电科数字技术股份有限公司关于收到中国证券监督管理委员会上海监管局《行", "300163": "[行政处罚事先告知书] 先锋新材：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "002193": "[行政处罚事先告知书] 如意集团：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "601718": "[行政处罚事先告知书] 际华集团：际华集团关于收到中国证券监督管理委员会行政处罚事先告知书的公告", "000567": "[行政处罚事先告知书] 海德股份：关于公司及相关人员收到《行政处罚事先告知书》的公告", "600157": "[行政处罚事先告知书] 永泰能源：永泰能源集团股份有限公司关于公司实际控制人因非本公司事项收到中国证券监", "300201": "[行政处罚事先告知书] 海伦哲：关于第一大股东之控股股东及其实际控制人因非本公司事项收到《行政处罚事先告", "601212": "[行政处罚事先告知书] 白银有色：白银有色集团股份有限公司关于公司董事长因非本公司事项收到《行政处罚事先", "688270": "[行政处罚事先告知书] 臻镭科技：浙江臻镭科技股份有限公司关于收到《行政处罚事先告知书》的公告", "603377": "[行政处罚事先告知书] ST东时：关于实际控制人收到北京证监局《行政处罚事先告知书》的公告", "300205": "[行政处罚事先告知书] *ST天喻：关于收到中国证券监督管理委员会湖北监管局《行政处罚事先告知书》的公告", "600082": "[行政处罚事先告知书] 海泰发展：天津海泰科技发展股份有限公司关于收到中国证券监督管理委员会天津监管局《", "600599": "[行政处罚事先告知书] *ST熊猫：*ST熊猫关于收到中国证监会湖南监管局《行政处罚事先告知书》的公告", "600759": "[行政处罚事先告知书] 洲际油气：洲际油气股份有限公司关于公司股东收到行政处罚事先告知书的公告", "002598": "[行政处罚事先告知书] 山东章鼓：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "300081": "[行政处罚事先告知书] 恒信东方：关于收到中国证券监督管理委员会北京监管局《行政处罚事先告知书》的公告", "002159": "[行政处罚事先告知书] 三特索道：关于公司及相关责任人收到《行政处罚事先告知书》的公告", "002538": "[行政处罚事先告知书] 司尔特：关于公司及相关当事人收到中国证监会安徽监管局《行政处罚及市场禁入事先告知", "600481": "[行政处罚事先告知书] 双良节能：双良节能系统股份有限公司关于公司及控股股东收到行政处罚事先告知书的公告", "688209": "[行政处罚事先告知书] 英集芯：英集芯关于收到《行政处罚事先告知书》的公告", "300209": "[行政处罚事先告知书] 行云科技：关于股东收到《行政处罚事先告知书》的公告", "603789": "[行政处罚事先告知书] *ST星农：*ST星农关于收到《行政处罚事先告知书》的公告", "300796": "[行政处罚事先告知书] 贝斯美：关于实际控制人收到《行政处罚事先告知书》的公告", "601162": "[行政处罚事先告知书] 天风证券：天风证券股份有限公司关于收到中国证券监督管理委员会福建监管局《行政处罚", "300111": "[行政处罚事先告知书] 向日葵：关于收到《行政处罚事先告知书》的公告", "688575": "[行政处罚事先告知书] 亚辉龙：关于收到行政处罚事先告知书的公告", "603398": "[行政处罚事先告知书] *ST沐邦：江西沐邦高科股份有限公司关于公司及相关当事人收到《行政处罚事先告知书", "600753": "[行政处罚事先告知书] *ST海钦：海钦股份关于收到《行政处罚事先告知书》的公告", "002512": "[行政处罚事先告知书] 达华智能：关于收到中国证券监督管理委员会福建监管局《行政处罚事先告知书》的公告", "688005": "[行政处罚事先告知书] 容百科技：关于收到《行政处罚事先告知书》的公告", "603421": "[行政处罚事先告知书] 鼎信通讯：鼎信通讯关于公司董事兼副总经理收到行政处罚事先告知书的公告", "603778": "ST/风险警示股"};