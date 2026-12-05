const UPDATE_TIME = "2026-12-05 04:06";
const THS_HOT = [
  {
    "name": "量子科技",
    "rise": -0.87,
    "rate": 0,
    "tag": "12家涨停",
    "hotTag": "7天6次上榜",
    "rankChg": 0,
    "etfName": "云计算ETF",
    "code": "885730"
  },
  {
    "name": "华为昇腾",
    "rise": -2.91,
    "rate": 0,
    "tag": "3家涨停",
    "hotTag": "10天8次上榜",
    "rankChg": 0,
    "etfName": "软件ETF",
    "code": "886058"
  },
  {
    "name": "华为概念",
    "rise": -4.07,
    "rate": 0,
    "tag": "14家涨停",
    "hotTag": "10天8次上榜",
    "rankChg": 0,
    "etfName": "通信ETF",
    "code": "885806"
  },
  {
    "name": "网络安全",
    "rise": -2.56,
    "rate": 0,
    "tag": "9家涨停",
    "hotTag": "7天6次上榜",
    "rankChg": 0,
    "etfName": "大数据ETF",
    "code": "885459"
  },
  {
    "name": "人形机器人",
    "rise": -4.54,
    "rate": 0,
    "tag": "3家涨停",
    "hotTag": "连续36天上榜",
    "rankChg": 0,
    "etfName": "机器人ETF",
    "code": "886069"
  },
  {
    "name": "白酒概念",
    "rise": -0.84,
    "rate": 0,
    "tag": "1家涨停",
    "hotTag": "5天3次上榜",
    "rankChg": 1,
    "etfName": "消费50ETF",
    "code": "885525"
  },
  {
    "name": "创新药",
    "rise": -3.24,
    "rate": 0,
    "tag": "",
    "hotTag": "连续174天上榜",
    "rankChg": -1,
    "etfName": "科创创新药ETF",
    "code": "886015"
  },
  {
    "name": "光刻机",
    "rise": -3.5,
    "rate": 0,
    "tag": "2家涨停",
    "hotTag": "10天9次上榜",
    "rankChg": 0,
    "etfName": "半导体设备ETF",
    "code": "886054"
  },
  {
    "name": "华为鲲鹏",
    "rise": -2.5,
    "rate": 0,
    "tag": "8家涨停",
    "hotTag": "5天3次上榜",
    "rankChg": 0,
    "etfName": "云计算ETF",
    "code": "885980"
  },
  {
    "name": "黄金概念",
    "rise": -4.31,
    "rate": 0,
    "tag": "1家涨停",
    "hotTag": "10天8次上榜",
    "rankChg": 0,
    "etfName": "黄金股ETF",
    "code": "885530"
  },
  {
    "name": "算力租赁",
    "rise": -3.96,
    "rate": 0,
    "tag": "2家涨停",
    "hotTag": "连续22天上榜",
    "rankChg": 0,
    "etfName": "创业板算力ETF",
    "code": "886050"
  },
  {
    "name": "东数西算(算力)",
    "rise": -3.92,
    "rate": 0,
    "tag": "7家涨停",
    "hotTag": "连续14天上榜",
    "rankChg": 0,
    "etfName": "创业板算力ETF",
    "code": "885957"
  },
  {
    "name": "共封装光学(CPO)",
    "rise": -5.52,
    "rate": 0,
    "tag": "2家涨停",
    "hotTag": "连续344天上榜",
    "rankChg": 1,
    "etfName": "创业板人工智能ETF",
    "code": "886033"
  },
  {
    "name": "商业航天",
    "rise": -4.35,
    "rate": 0,
    "tag": "6家涨停",
    "hotTag": "连续273天上榜",
    "rankChg": -1,
    "etfName": "卫星ETF",
    "code": "886078"
  },
  {
    "name": "机器人概念",
    "rise": -4.19,
    "rate": 0,
    "tag": "6家涨停",
    "hotTag": "连续35天上榜",
    "rankChg": 0,
    "etfName": "机器人ETF",
    "code": "885517"
  },
  {
    "name": "人工智能",
    "rise": -3.77,
    "rate": 0,
    "tag": "17家涨停",
    "hotTag": "连续51天上榜",
    "rankChg": 0,
    "etfName": "科创创业人工智能ETF",
    "code": "885728"
  },
  {
    "name": "芯片概念",
    "rise": -4.48,
    "rate": 0,
    "tag": "12家涨停",
    "hotTag": "连续54天上榜",
    "rankChg": 0,
    "etfName": "芯片ETF",
    "code": "885756"
  },
  {
    "name": "超级品牌",
    "rise": -0.65,
    "rate": 0,
    "tag": "",
    "hotTag": "",
    "rankChg": 0,
    "etfName": "食品饮料ETF",
    "code": "885761"
  },
  {
    "name": "存储芯片",
    "rise": -4.42,
    "rate": 0,
    "tag": "2家涨停",
    "hotTag": "连续297天上榜",
    "rankChg": 0,
    "etfName": "芯片ETF",
    "code": "886042"
  },
  {
    "name": "PCB概念",
    "rise": -5.84,
    "rate": 0,
    "tag": "",
    "hotTag": "连续167天上榜",
    "rankChg": 0,
    "etfName": "消费电子ETF",
    "code": "885959"
  }
];
const THS_EVENTS = [
  {
    "title": "白酒板块集体反弹 贵州茅台收复1500元创近10个月新高",
    "desc": "",
    "heat": 326709,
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
        "chg": 9.974425
      }
    ]
  },
  {
    "title": "世界气象组织：有记录以来最强厄尔尼诺预计持续至2027年3月",
    "desc": "",
    "heat": 165577,
    "direction": "农业",
    "themes": [
      "农业种植",
      "生态农业",
      "乳业"
    ],
    "stocks": [
      {
        "name": "万向德农",
        "code": "600371",
        "chg": 10.0
      }
    ]
  },
  {
    "title": "量子计算威胁逼近传统加密，美股量子计算概念大涨，八家科技巨头联合呼吁加快向后量子密码学（PQC）过渡",
    "desc": "",
    "heat": 143943,
    "direction": "量子科技",
    "themes": [
      "量子科技"
    ],
    "stocks": [
      {
        "name": "成都华微",
        "code": "688709",
        "chg": 20.01902
      }
    ]
  },
  {
    "title": "港交所将讨论增设早间及晚间交易时段",
    "desc": "",
    "heat": 61326,
    "direction": "大金融",
    "themes": [
      "互联网金融",
      "银行",
      "证券",
      "保险"
    ],
    "stocks": [
      {
        "name": "汉鑫科技",
        "code": "920092",
        "chg": 11.446977
      }
    ]
  },
  {
    "title": "“感觉在抢演唱会票”，珠海航展媒体探营预约，太火爆：3点刚过，好不容易点进去，显示报满了",
    "desc": "",
    "heat": 60010,
    "direction": "军工装备",
    "themes": [
      "军工装备",
      "兵装重组概念",
      "军民融合",
      "军工电子",
      "军工信息化"
    ],
    "stocks": [
      {
        "name": "兴图新科",
        "code": "688081",
        "chg": 19.980971
      }
    ]
  },
  {
    "title": "全球首个介入式脑机接口智能产线在通落成",
    "desc": "",
    "heat": 57485,
    "direction": "脑机接口",
    "themes": [
      "脑机接口",
      "忆阻器神经动力学芯片"
    ],
    "stocks": [
      {
        "name": "成都华微",
        "code": "688709",
        "chg": 20.01902
      }
    ]
  },
  {
    "title": "荷兰批评美拟进一步限制阿斯麦对华出口",
    "desc": "",
    "heat": 48799,
    "direction": "光刻机",
    "themes": [
      "光刻机"
    ],
    "stocks": [
      {
        "name": "波长光电",
        "code": "301421",
        "chg": 11.619679
      }
    ]
  },
  {
    "title": "闪迪CEO：数据中心占NAND总需求50%，2027年预计达60%",
    "desc": "",
    "heat": 44481,
    "direction": "存储芯片",
    "themes": [
      "存储芯片",
      "半导体",
      "半导体设备"
    ],
    "stocks": [
      {
        "name": "成都华微",
        "code": "688709",
        "chg": 20.01902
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
    "stock_cnt": 5872,
    "price": "8.60",
    "change": "9.97",
    "market_id": "17",
    "circulate_market_value": "39688644000.00",
    "change_type": "1",
    "change_section": "6",
    "change_days": "4",
    "change_reason": "华为概念",
    "xgb_concepts": [
      {
        "name": "超高清视频",
        "change_pct": -3.73
      },
      {
        "name": "国产软件",
        "change_pct": -3.28
      },
      {
        "name": "锂电池",
        "change_pct": -5.26
      },
      {
        "name": "强势人气股",
        "change_pct": -3.46
      },
      {
        "name": "人工智能",
        "change_pct": -3.79
      },
      {
        "name": "云计算数据中心",
        "change_pct": -4.11
      },
      {
        "name": "养老产业",
        "change_pct": -3.35
      },
      {
        "name": "大飞机",
        "change_pct": -3.6
      },
      {
        "name": "军民融合",
        "change_pct": -4.18
      },
      {
        "name": "物联网",
        "change_pct": -3.41
      },
      {
        "name": "大数据",
        "change_pct": -2.94
      },
      {
        "name": "智慧城市",
        "change_pct": -3.67
      },
      {
        "name": "军工",
        "change_pct": -3.84
      },
      {
        "name": "新能源汽车",
        "change_pct": -4.52
      },
      {
        "name": "机器人",
        "change_pct": -4.31
      },
      {
        "name": "黑色家电",
        "change_pct": -2.48
      },
      {
        "name": "家电",
        "change_pct": -3.31
      },
      {
        "name": "储能",
        "change_pct": -4.07
      },
      {
        "name": "智能制造",
        "change_pct": -4.02
      },
      {
        "name": "工业互联网",
        "change_pct": -3.34
      },
      {
        "name": "数字经济",
        "change_pct": -3.11
      },
      {
        "name": "百度概念股",
        "change_pct": -3.5
      },
      {
        "name": "NFT",
        "change_pct": -3.88
      },
      {
        "name": "跨境支付",
        "change_pct": -0.66
      },
      {
        "name": "华为海思",
        "change_pct": -3.38
      },
      {
        "name": "云游戏",
        "change_pct": -4.44
      },
      {
        "name": "网红/MCN",
        "change_pct": -3.92
      },
      {
        "name": "华为产业链",
        "change_pct": -4.04
      },
      {
        "name": "毫米波雷达",
        "change_pct": -4.44
      },
      {
        "name": "服务器",
        "change_pct": -3.41
      },
      {
        "name": "AI大模型/智能体",
        "change_pct": -3.43
      },
      {
        "name": "星闪概念",
        "change_pct": -2.94
      },
      {
        "name": "低空经济",
        "change_pct": -3.92
      }
    ]
  },
  {
    "code": "002086",
    "name": "东方海洋",
    "hot_rank": 5,
    "hot_rank_chg": 2,
    "stock_cnt": 5872,
    "price": "4.91",
    "change": "10.09",
    "market_id": "33",
    "circulate_market_value": "7762568900.00",
    "change_type": "1",
    "change_section": "11",
    "change_days": "6",
    "change_reason": "海洋养殖",
    "xgb_concepts": [
      {
        "name": "精准医疗",
        "change_pct": -2.47
      },
      {
        "name": "体外诊断",
        "change_pct": -3.04
      },
      {
        "name": "医疗器械",
        "change_pct": -3.28
      },
      {
        "name": "强势人气股",
        "change_pct": -3.46
      },
      {
        "name": "基因测序",
        "change_pct": -3.3
      },
      {
        "name": "预制菜",
        "change_pct": -2.62
      },
      {
        "name": "水产养殖",
        "change_pct": -1.54
      },
      {
        "name": "新冠病毒防治",
        "change_pct": -3.59
      },
      {
        "name": "海洋经济",
        "change_pct": -3.95
      }
    ]
  },
  {
    "code": "000536",
    "name": "华映科技",
    "hot_rank": 8,
    "hot_rank_chg": 22,
    "stock_cnt": 5872,
    "price": "3.97",
    "change": "9.97",
    "market_id": "33",
    "circulate_market_value": "10969953000.00",
    "change_type": "1",
    "change_section": "3",
    "change_days": "3",
    "change_reason": "显示面板",
    "xgb_concepts": [
      {
        "name": "手机产业链",
        "change_pct": -4.77
      },
      {
        "name": "强势人气股",
        "change_pct": -3.46
      },
      {
        "name": "福建自贸/海西概念",
        "change_pct": -3.66
      },
      {
        "name": "OLED",
        "change_pct": -5.02
      },
      {
        "name": "3D玻璃",
        "change_pct": -4.15
      },
      {
        "name": "液晶面板/LCD",
        "change_pct": -4.98
      },
      {
        "name": "国企改革",
        "change_pct": -3.09
      },
      {
        "name": "华为产业链",
        "change_pct": -4.04
      },
      {
        "name": "自贸区",
        "change_pct": -2.71
      }
    ]
  },
  {
    "code": "002226",
    "name": "江南化工",
    "hot_rank": 10,
    "hot_rank_chg": 4,
    "stock_cnt": 5872,
    "price": "7.46",
    "change": "10.03",
    "market_id": "33",
    "circulate_market_value": "19760930000.00",
    "change_type": "1",
    "change_section": "2",
    "change_days": "2",
    "change_reason": "中国特种化工集团",
    "xgb_concepts": [
      {
        "name": "央企改革",
        "change_pct": -2.66
      },
      {
        "name": "一带一路",
        "change_pct": -3.44
      },
      {
        "name": "人工智能",
        "change_pct": -3.79
      },
      {
        "name": "军工集团",
        "change_pct": -2.52
      },
      {
        "name": "民爆",
        "change_pct": -6.97
      },
      {
        "name": "风电",
        "change_pct": -3.84
      },
      {
        "name": "汽车零部件",
        "change_pct": -4.14
      },
      {
        "name": "军工",
        "change_pct": -3.84
      },
      {
        "name": "独角兽",
        "change_pct": 0.85
      },
      {
        "name": "国企改革",
        "change_pct": -3.09
      },
      {
        "name": "中国特化集团概念",
        "change_pct": -5.78
      },
      {
        "name": "雅江电站概念股",
        "change_pct": -3.66
      }
    ]
  },
  {
    "code": "002131",
    "name": "利欧股份",
    "hot_rank": 12,
    "hot_rank_chg": -3,
    "stock_cnt": 5872,
    "price": "4.59",
    "change": "4.32",
    "market_id": "33",
    "circulate_market_value": "26873518000.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "人工智能",
        "change_pct": -3.79
      },
      {
        "name": "云计算数据中心",
        "change_pct": -4.11
      },
      {
        "name": "水利",
        "change_pct": -3.54
      },
      {
        "name": "直播/短视频",
        "change_pct": -4.24
      },
      {
        "name": "大数据",
        "change_pct": -2.94
      },
      {
        "name": "园林",
        "change_pct": -5.37
      },
      {
        "name": "独角兽",
        "change_pct": 0.85
      },
      {
        "name": "小米概念股",
        "change_pct": -4.61
      },
      {
        "name": "数字经济",
        "change_pct": -3.11
      },
      {
        "name": "腾讯概念股",
        "change_pct": -3.71
      },
      {
        "name": "传媒",
        "change_pct": -4.3
      },
      {
        "name": "理想汽车概念股",
        "change_pct": -4.28
      },
      {
        "name": "第三代半导体",
        "change_pct": -4.39
      },
      {
        "name": "快手概念股",
        "change_pct": -4.35
      },
      {
        "name": "IGBT",
        "change_pct": -2.31
      },
      {
        "name": "虚拟数字人",
        "change_pct": -4.41
      },
      {
        "name": "AIGC概念",
        "change_pct": -4.13
      },
      {
        "name": "字节跳动概念股",
        "change_pct": -4.58
      },
      {
        "name": "氮化镓",
        "change_pct": -4.26
      },
      {
        "name": "AI营销",
        "change_pct": -4.72
      },
      {
        "name": "华为产业链",
        "change_pct": -4.04
      },
      {
        "name": "回购",
        "change_pct": -4.7
      },
      {
        "name": "AI大模型/智能体",
        "change_pct": -3.43
      },
      {
        "name": "多模态",
        "change_pct": -3.78
      },
      {
        "name": "AI视频",
        "change_pct": -4.78
      },
      {
        "name": "液冷服务器",
        "change_pct": -4.97
      },
      {
        "name": "小红书概念股",
        "change_pct": -4.78
      },
      {
        "name": "区块链",
        "change_pct": -2.55
      }
    ]
  },
  {
    "code": "002685",
    "name": "华东重机",
    "hot_rank": 13,
    "hot_rank_chg": 26,
    "stock_cnt": 5872,
    "price": "7.67",
    "change": "2.13",
    "market_id": "33",
    "circulate_market_value": "7728210100.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "一带一路",
        "change_pct": -3.44
      },
      {
        "name": "强势人气股",
        "change_pct": -3.46
      },
      {
        "name": "工业自动化",
        "change_pct": -4.65
      },
      {
        "name": "机械",
        "change_pct": -3.16
      },
      {
        "name": "智能制造",
        "change_pct": -4.02
      },
      {
        "name": "国产芯片",
        "change_pct": -3.58
      },
      {
        "name": "信创",
        "change_pct": -2.57
      },
      {
        "name": "传感器",
        "change_pct": -4.39
      },
      {
        "name": "AI算力芯片",
        "change_pct": -1.53
      }
    ]
  },
  {
    "code": "002197",
    "name": "证通电子",
    "hot_rank": 16,
    "hot_rank_chg": 2,
    "stock_cnt": 5872,
    "price": "10.12",
    "change": "4.01",
    "market_id": "33",
    "circulate_market_value": "5404080100.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "国产软件",
        "change_pct": -3.28
      },
      {
        "name": "深圳本地股",
        "change_pct": -3.92
      },
      {
        "name": "ST摘帽",
        "change_pct": -4.77
      },
      {
        "name": "金融科技",
        "change_pct": -2.16
      },
      {
        "name": "强势人气股",
        "change_pct": -3.46
      },
      {
        "name": "网络安全",
        "change_pct": -2.0
      },
      {
        "name": "充电桩",
        "change_pct": -4.24
      },
      {
        "name": "云计算数据中心",
        "change_pct": -4.11
      },
      {
        "name": "移动支付",
        "change_pct": -1.47
      },
      {
        "name": "教育",
        "change_pct": -3.6
      },
      {
        "name": "智慧城市",
        "change_pct": -3.67
      },
      {
        "name": "粤港澳大湾区",
        "change_pct": -2.74
      },
      {
        "name": "LED",
        "change_pct": -4.48
      },
      {
        "name": "新能源汽车",
        "change_pct": -4.52
      },
      {
        "name": "机器人",
        "change_pct": -4.31
      },
      {
        "name": "数字经济",
        "change_pct": -3.11
      },
      {
        "name": "国产芯片",
        "change_pct": -3.58
      },
      {
        "name": "阿里巴巴概念股",
        "change_pct": -3.57
      },
      {
        "name": "腾讯概念股",
        "change_pct": -3.71
      },
      {
        "name": "信创",
        "change_pct": -2.57
      },
      {
        "name": "NFT",
        "change_pct": -3.88
      },
      {
        "name": "东数西算/算力",
        "change_pct": -3.78
      },
      {
        "name": "数字乡村",
        "change_pct": -3.09
      },
      {
        "name": "教育信息化",
        "change_pct": -2.66
      },
      {
        "name": "数字人民币",
        "change_pct": -1.63
      },
      {
        "name": "智慧政务",
        "change_pct": -2.95
      },
      {
        "name": "医疗信息化",
        "change_pct": -3.3
      },
      {
        "name": "华为鸿蒙",
        "change_pct": -2.98
      },
      {
        "name": "华为云·鲲鹏",
        "change_pct": -2.06
      },
      {
        "name": "智慧灯杆",
        "change_pct": -3.84
      },
      {
        "name": "华为产业链",
        "change_pct": -4.04
      },
      {
        "name": "算力租赁",
        "change_pct": -4.22
      }
    ]
  },
  {
    "code": "000555",
    "name": "神州信息",
    "hot_rank": 17,
    "hot_rank_chg": 20,
    "stock_cnt": 5872,
    "price": "11.80",
    "change": "9.97",
    "market_id": "33",
    "circulate_market_value": "11504019300.00",
    "change_type": "1",
    "change_section": "2",
    "change_days": "2",
    "change_reason": "量子科技",
    "xgb_concepts": [
      {
        "name": "国产软件",
        "change_pct": -3.28
      },
      {
        "name": "量子通信",
        "change_pct": -0.92
      },
      {
        "name": "金融科技",
        "change_pct": -2.16
      },
      {
        "name": "人工智能",
        "change_pct": -3.79
      },
      {
        "name": "网络安全",
        "change_pct": -2.0
      },
      {
        "name": "云计算数据中心",
        "change_pct": -4.11
      },
      {
        "name": "物联网",
        "change_pct": -3.41
      },
      {
        "name": "大数据",
        "change_pct": -2.94
      },
      {
        "name": "智慧城市",
        "change_pct": -3.67
      },
      {
        "name": "乡村振兴",
        "change_pct": -3.46
      },
      {
        "name": "独角兽",
        "change_pct": 0.85
      },
      {
        "name": "数字经济",
        "change_pct": -3.11
      },
      {
        "name": "阿里巴巴概念股",
        "change_pct": -3.57
      },
      {
        "name": "腾讯概念股",
        "change_pct": -3.71
      },
      {
        "name": "信创",
        "change_pct": -2.57
      },
      {
        "name": "华为昇腾",
        "change_pct": -3.06
      },
      {
        "name": "跨境支付",
        "change_pct": -0.66
      },
      {
        "name": "数据要素",
        "change_pct": -3.1
      },
      {
        "name": "数字乡村",
        "change_pct": -3.09
      },
      {
        "name": "数字人民币",
        "change_pct": -1.63
      },
      {
        "name": "智慧政务",
        "change_pct": -2.95
      },
      {
        "name": "华为鸿蒙",
        "change_pct": -2.98
      },
      {
        "name": "华为云·鲲鹏",
        "change_pct": -2.06
      },
      {
        "name": "AI营销",
        "change_pct": -4.72
      },
      {
        "name": "华为产业链",
        "change_pct": -4.04
      },
      {
        "name": "AI大模型/智能体",
        "change_pct": -3.43
      },
      {
        "name": "财税改革",
        "change_pct": -2.87
      },
      {
        "name": "区块链",
        "change_pct": -2.55
      }
    ]
  },
  {
    "code": "600198",
    "name": "大唐电信",
    "hot_rank": 18,
    "hot_rank_chg": 25,
    "stock_cnt": 5872,
    "price": "8.01",
    "change": "10.03",
    "market_id": "17",
    "circulate_market_value": "10428617900.00",
    "change_type": "1",
    "change_section": "3",
    "change_days": "3",
    "change_reason": "抗量子芯片",
    "xgb_concepts": [
      {
        "name": "车联网/车路云",
        "change_pct": -3.33
      },
      {
        "name": "半导体",
        "change_pct": -4.39
      },
      {
        "name": "央企改革",
        "change_pct": -2.66
      },
      {
        "name": "5G",
        "change_pct": -4.82
      },
      {
        "name": "强势人气股",
        "change_pct": -3.46
      },
      {
        "name": "网络安全",
        "change_pct": -2.0
      },
      {
        "name": "移动支付",
        "change_pct": -1.47
      },
      {
        "name": "人脸识别",
        "change_pct": -3.48
      },
      {
        "name": "物联网",
        "change_pct": -3.41
      },
      {
        "name": "指纹识别",
        "change_pct": -3.66
      },
      {
        "name": "智慧城市",
        "change_pct": -3.67
      },
      {
        "name": "国产芯片",
        "change_pct": -3.58
      },
      {
        "name": "汽车芯片",
        "change_pct": -3.69
      },
      {
        "name": "国企改革",
        "change_pct": -3.09
      },
      {
        "name": "卫星互联网",
        "change_pct": -4.01
      },
      {
        "name": "IPv6",
        "change_pct": -1.77
      },
      {
        "name": "后量子密码",
        "change_pct": 1.67
      }
    ]
  },
  {
    "code": "000530",
    "name": "冰山冷热",
    "hot_rank": 19,
    "hot_rank_chg": -2,
    "stock_cnt": 5872,
    "price": "12.91",
    "change": "-9.97",
    "market_id": "33",
    "circulate_market_value": "7747506900.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "体育产业",
        "change_pct": -4.6
      },
      {
        "name": "边缘计算",
        "change_pct": -3.59
      },
      {
        "name": "股权转让",
        "change_pct": -4.24
      },
      {
        "name": "核电",
        "change_pct": -3.49
      },
      {
        "name": "海工装备",
        "change_pct": -3.75
      },
      {
        "name": "强势人气股",
        "change_pct": -3.46
      },
      {
        "name": "云计算数据中心",
        "change_pct": -4.11
      },
      {
        "name": "冷链",
        "change_pct": -3.35
      },
      {
        "name": "地热",
        "change_pct": -4.88
      },
      {
        "name": "储能",
        "change_pct": -4.07
      },
      {
        "name": "碳中和",
        "change_pct": -3.33
      },
      {
        "name": "独角兽",
        "change_pct": 0.85
      },
      {
        "name": "冰雪产业",
        "change_pct": -4.72
      },
      {
        "name": "汽车热管理",
        "change_pct": -4.28
      },
      {
        "name": "热泵",
        "change_pct": -3.94
      },
      {
        "name": "液冷服务器",
        "change_pct": -4.97
      },
      {
        "name": "蜜雪冰城概念股",
        "change_pct": -4.58
      },
      {
        "name": "海洋经济",
        "change_pct": -3.95
      }
    ]
  },
  {
    "code": "002298",
    "name": "中电鑫龙",
    "hot_rank": 20,
    "hot_rank_chg": 103,
    "stock_cnt": 5872,
    "price": "8.69",
    "change": "10.00",
    "market_id": "33",
    "circulate_market_value": "5781674400.00",
    "change_type": "1",
    "change_section": "7",
    "change_days": "4",
    "change_reason": "算力基础设施",
    "xgb_concepts": [
      {
        "name": "泛在电力物联网",
        "change_pct": -3.2
      },
      {
        "name": "国产软件",
        "change_pct": -3.28
      },
      {
        "name": "锂电池",
        "change_pct": -5.26
      },
      {
        "name": "强势人气股",
        "change_pct": -3.46
      },
      {
        "name": "人工智能",
        "change_pct": -3.79
      },
      {
        "name": "充电桩",
        "change_pct": -4.24
      },
      {
        "name": "云计算数据中心",
        "change_pct": -4.11
      },
      {
        "name": "军民融合",
        "change_pct": -4.18
      },
      {
        "name": "磁悬浮",
        "change_pct": -2.99
      },
      {
        "name": "人脸识别",
        "change_pct": -3.48
      },
      {
        "name": "水利",
        "change_pct": -3.54
      },
      {
        "name": "物联网",
        "change_pct": -3.41
      },
      {
        "name": "大数据",
        "change_pct": -2.94
      },
      {
        "name": "智慧城市",
        "change_pct": -3.67
      },
      {
        "name": "军工",
        "change_pct": -3.84
      },
      {
        "name": "PPP",
        "change_pct": -0.9
      },
      {
        "name": "新能源汽车",
        "change_pct": -4.52
      },
      {
        "name": "储能",
        "change_pct": -4.07
      },
      {
        "name": "智慧安防",
        "change_pct": -3.38
      },
      {
        "name": "无人机",
        "change_pct": -3.85
      },
      {
        "name": "虚拟电厂",
        "change_pct": -3.7
      },
      {
        "name": "信创",
        "change_pct": -2.57
      },
      {
        "name": "元宇宙",
        "change_pct": -4.3
      },
      {
        "name": "东数西算/算力",
        "change_pct": -3.78
      },
      {
        "name": "新型城镇化",
        "change_pct": -4.26
      },
      {
        "name": "AIGC概念",
        "change_pct": -4.13
      },
      {
        "name": "数字乡村",
        "change_pct": -3.09
      },
      {
        "name": "华为海思",
        "change_pct": -3.38
      },
      {
        "name": "闪存",
        "change_pct": -3.16
      },
      {
        "name": "UWB超宽带",
        "change_pct": -4.72
      },
      {
        "name": "智慧政务",
        "change_pct": -2.95
      },
      {
        "name": "特高压",
        "change_pct": -3.65
      },
      {
        "name": "华为云·鲲鹏",
        "change_pct": -2.06
      },
      {
        "name": "华为产业链",
        "change_pct": -4.04
      },
      {
        "name": "时空大数据",
        "change_pct": -3.81
      },
      {
        "name": "服务器",
        "change_pct": -3.41
      },
      {
        "name": "智能电网",
        "change_pct": -3.7
      },
      {
        "name": "磁电存储",
        "change_pct": -1.16
      },
      {
        "name": "军工信息化",
        "change_pct": -2.89
      },
      {
        "name": "光纤概念",
        "change_pct": -5.93
      },
      {
        "name": "雅江电站概念股",
        "change_pct": -3.66
      }
    ]
  },
  {
    "code": "000521",
    "name": "长虹美菱",
    "hot_rank": 23,
    "hot_rank_chg": 158,
    "stock_cnt": 5872,
    "price": "5.02",
    "change": "10.09",
    "market_id": "33",
    "circulate_market_value": "4393950100.00",
    "change_type": "1",
    "change_section": 1,
    "change_days": 1,
    "change_reason": "量子科技",
    "xgb_concepts": [
      {
        "name": "密集调研",
        "change_pct": -2.75
      },
      {
        "name": "医疗器械",
        "change_pct": -3.28
      },
      {
        "name": "一带一路",
        "change_pct": -3.44
      },
      {
        "name": "人工智能",
        "change_pct": -3.79
      },
      {
        "name": "冷链",
        "change_pct": -3.35
      },
      {
        "name": "小家电",
        "change_pct": -2.92
      },
      {
        "name": "白色家电",
        "change_pct": -2.53
      },
      {
        "name": "家电",
        "change_pct": -3.31
      },
      {
        "name": "破净股",
        "change_pct": -2.77
      },
      {
        "name": "智能制造",
        "change_pct": -4.02
      },
      {
        "name": "工业互联网",
        "change_pct": -3.34
      },
      {
        "name": "独角兽",
        "change_pct": 0.85
      },
      {
        "name": "热泵",
        "change_pct": -3.94
      },
      {
        "name": "垃圾分类",
        "change_pct": -4.06
      },
      {
        "name": "新冠病毒防治",
        "change_pct": -3.59
      },
      {
        "name": "C2M",
        "change_pct": -3.16
      },
      {
        "name": "生物安全",
        "change_pct": -2.49
      },
      {
        "name": "出海龙头",
        "change_pct": -1.6
      }
    ]
  },
  {
    "code": "600156",
    "name": "华升股份",
    "hot_rank": 24,
    "hot_rank_chg": 94,
    "stock_cnt": 5872,
    "price": "8.91",
    "change": "10.00",
    "market_id": "17",
    "circulate_market_value": "3582806400.00",
    "change_type": "1",
    "change_section": 1,
    "change_days": 1,
    "change_reason": "算力租赁",
    "xgb_concepts": [
      {
        "name": "跨境电商",
        "change_pct": -3.49
      },
      {
        "name": "强势人气股",
        "change_pct": -3.46
      },
      {
        "name": "云计算数据中心",
        "change_pct": -4.11
      },
      {
        "name": "纺织服装",
        "change_pct": -3.76
      },
      {
        "name": "湖南国企改革",
        "change_pct": -3.92
      },
      {
        "name": "外贸受益概念",
        "change_pct": -4.42
      },
      {
        "name": "东数西算/算力",
        "change_pct": -3.78
      },
      {
        "name": "国企改革",
        "change_pct": -3.09
      },
      {
        "name": "新冠病毒防治",
        "change_pct": -3.59
      },
      {
        "name": "液冷服务器",
        "change_pct": -4.97
      }
    ]
  },
  {
    "code": "600120",
    "name": "浙江东方",
    "hot_rank": 30,
    "hot_rank_chg": 105,
    "stock_cnt": 5872,
    "price": "4.60",
    "change": "10.05",
    "market_id": "17",
    "circulate_market_value": "15710755000.00",
    "change_type": "1",
    "change_section": 1,
    "change_days": 1,
    "change_reason": "量子科技",
    "xgb_concepts": [
      {
        "name": "债转股 · AMC",
        "change_pct": -2.5
      },
      {
        "name": "期货概念",
        "change_pct": -3.44
      },
      {
        "name": "量子通信",
        "change_pct": -0.92
      },
      {
        "name": "浙江国企改革",
        "change_pct": -3.58
      },
      {
        "name": "信托",
        "change_pct": -0.94
      },
      {
        "name": "破净股",
        "change_pct": -2.77
      },
      {
        "name": "独角兽",
        "change_pct": 0.85
      },
      {
        "name": "大金融",
        "change_pct": -0.35
      },
      {
        "name": "国企改革",
        "change_pct": -3.09
      },
      {
        "name": "供应链金融",
        "change_pct": -2.12
      },
      {
        "name": "DeepSeek概念股",
        "change_pct": -3.53
      }
    ]
  },
  {
    "code": "300366",
    "name": "创意信息",
    "hot_rank": 32,
    "hot_rank_chg": 3,
    "stock_cnt": 5872,
    "price": "8.28",
    "change": "20.00",
    "market_id": "33",
    "circulate_market_value": "4182827500.00",
    "change_type": "1",
    "change_section": "3",
    "change_days": "2",
    "change_reason": "华为昇腾",
    "xgb_concepts": [
      {
        "name": "泛在电力物联网",
        "change_pct": -3.2
      },
      {
        "name": "国产软件",
        "change_pct": -3.28
      },
      {
        "name": "股权转让",
        "change_pct": -4.24
      },
      {
        "name": "5G",
        "change_pct": -4.82
      },
      {
        "name": "ST摘帽",
        "change_pct": -4.77
      },
      {
        "name": "网络安全",
        "change_pct": -2.0
      },
      {
        "name": "云计算数据中心",
        "change_pct": -4.11
      },
      {
        "name": "军民融合",
        "change_pct": -4.18
      },
      {
        "name": "物联网",
        "change_pct": -3.41
      },
      {
        "name": "大数据",
        "change_pct": -2.94
      },
      {
        "name": "智慧城市",
        "change_pct": -3.67
      },
      {
        "name": "复牌股",
        "change_pct": -0.47
      },
      {
        "name": "军工",
        "change_pct": -3.84
      },
      {
        "name": "智能制造",
        "change_pct": -4.02
      },
      {
        "name": "工业互联网",
        "change_pct": -3.34
      },
      {
        "name": "数字经济",
        "change_pct": -3.11
      },
      {
        "name": "国产操作系统",
        "change_pct": -1.98
      },
      {
        "name": "阿里巴巴概念股",
        "change_pct": -3.57
      },
      {
        "name": "毫米波通信",
        "change_pct": -4.13
      },
      {
        "name": "全息概念",
        "change_pct": -4.21
      },
      {
        "name": "信创",
        "change_pct": -2.57
      },
      {
        "name": "华为昇腾",
        "change_pct": -3.06
      },
      {
        "name": "数据要素",
        "change_pct": -3.1
      },
      {
        "name": "数字乡村",
        "change_pct": -3.09
      },
      {
        "name": "华为云·鲲鹏",
        "change_pct": -2.06
      },
      {
        "name": "卫星互联网",
        "change_pct": -4.01
      },
      {
        "name": "华为产业链",
        "change_pct": -4.04
      },
      {
        "name": "AI大模型/智能体",
        "change_pct": -3.43
      },
      {
        "name": "智能电网",
        "change_pct": -3.7
      },
      {
        "name": "智谱AI",
        "change_pct": -3.36
      },
      {
        "name": "区块链",
        "change_pct": -2.55
      }
    ]
  },
  {
    "code": "600127",
    "name": "金健米业",
    "hot_rank": 34,
    "hot_rank_chg": 17,
    "stock_cnt": 5872,
    "price": "9.47",
    "change": "3.95",
    "market_id": "17",
    "circulate_market_value": "6077687100.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "乳业（奶粉）",
        "change_pct": -1.74
      },
      {
        "name": "农业种植",
        "change_pct": -0.99
      },
      {
        "name": "湖南国企改革",
        "change_pct": -3.92
      },
      {
        "name": "乡村振兴",
        "change_pct": -3.46
      },
      {
        "name": "休闲食品",
        "change_pct": -2.77
      },
      {
        "name": "食品",
        "change_pct": -2.47
      },
      {
        "name": "食品安全",
        "change_pct": -4.28
      },
      {
        "name": "社区团购",
        "change_pct": -2.81
      },
      {
        "name": "大农业",
        "change_pct": -3.53
      },
      {
        "name": "预制菜",
        "change_pct": -2.62
      },
      {
        "name": "人造肉",
        "change_pct": -2.8
      },
      {
        "name": "国企改革",
        "change_pct": -3.09
      }
    ]
  },
  {
    "code": "002042",
    "name": "华孚时尚",
    "hot_rank": 35,
    "hot_rank_chg": 198,
    "stock_cnt": 5872,
    "price": "4.30",
    "change": "9.97",
    "market_id": "33",
    "circulate_market_value": "7312929800.00",
    "change_type": "1",
    "change_section": 1,
    "change_days": 1,
    "change_reason": "算力租赁",
    "xgb_concepts": [
      {
        "name": "股权转让",
        "change_pct": -4.24
      },
      {
        "name": "农业种植",
        "change_pct": -0.99
      },
      {
        "name": "云计算数据中心",
        "change_pct": -4.11
      },
      {
        "name": "纺织服装",
        "change_pct": -3.76
      },
      {
        "name": "棉花",
        "change_pct": -0.9
      },
      {
        "name": "粤港澳大湾区",
        "change_pct": -2.74
      },
      {
        "name": "大农业",
        "change_pct": -3.53
      },
      {
        "name": "东数西算/算力",
        "change_pct": -3.78
      },
      {
        "name": "供销社",
        "change_pct": -4.22
      },
      {
        "name": "职业教育",
        "change_pct": -4.37
      },
      {
        "name": "C2M",
        "change_pct": -3.16
      }
    ]
  },
  {
    "code": "000525",
    "name": "红太阳",
    "hot_rank": 36,
    "hot_rank_chg": -5,
    "stock_cnt": 5872,
    "price": "5.24",
    "change": "-8.07",
    "market_id": "33",
    "circulate_market_value": "5825622400.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "强势人气股",
        "change_pct": -3.46
      },
      {
        "name": "草铵膦",
        "change_pct": -4.98
      },
      {
        "name": "农药",
        "change_pct": -5.42
      },
      {
        "name": "长寿药NMN",
        "change_pct": -3.08
      },
      {
        "name": "大农业",
        "change_pct": -3.53
      },
      {
        "name": "虫害防治",
        "change_pct": -5.16
      }
    ]
  },
  {
    "code": "002065",
    "name": "东华软件",
    "hot_rank": 38,
    "hot_rank_chg": -5,
    "stock_cnt": 5872,
    "price": "7.35",
    "change": "-0.41",
    "market_id": "33",
    "circulate_market_value": "21651184000.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "车联网/车路云",
        "change_pct": -3.33
      },
      {
        "name": "数字孪生",
        "change_pct": -3.62
      },
      {
        "name": "国产软件",
        "change_pct": -3.28
      },
      {
        "name": "健康中国",
        "change_pct": -1.06
      },
      {
        "name": "无人驾驶",
        "change_pct": -3.84
      },
      {
        "name": "金融科技",
        "change_pct": -2.16
      },
      {
        "name": "人工智能",
        "change_pct": -3.79
      },
      {
        "name": "互联网医疗",
        "change_pct": -3.2
      },
      {
        "name": "VR&AR",
        "change_pct": -4.61
      },
      {
        "name": "网络安全",
        "change_pct": -2.0
      },
      {
        "name": "云计算数据中心",
        "change_pct": -4.11
      },
      {
        "name": "养老产业",
        "change_pct": -3.35
      },
      {
        "name": "水利",
        "change_pct": -3.54
      },
      {
        "name": "物联网",
        "change_pct": -3.41
      },
      {
        "name": "大数据",
        "change_pct": -2.94
      },
      {
        "name": "教育",
        "change_pct": -3.6
      },
      {
        "name": "智慧城市",
        "change_pct": -3.67
      },
      {
        "name": "雄安新区",
        "change_pct": -4.14
      },
      {
        "name": "智能制造",
        "change_pct": -4.02
      },
      {
        "name": "乡村振兴",
        "change_pct": -3.46
      },
      {
        "name": "工业互联网",
        "change_pct": -3.34
      },
      {
        "name": "数字经济",
        "change_pct": -3.11
      },
      {
        "name": "腾讯概念股",
        "change_pct": -3.71
      },
      {
        "name": "虚拟电厂",
        "change_pct": -3.7
      },
      {
        "name": "信创",
        "change_pct": -2.57
      },
      {
        "name": "华为昇腾",
        "change_pct": -3.06
      },
      {
        "name": "元宇宙",
        "change_pct": -4.3
      },
      {
        "name": "东数西算/算力",
        "change_pct": -3.78
      },
      {
        "name": "跨境支付",
        "change_pct": -0.66
      },
      {
        "name": "DRGs概念",
        "change_pct": -4.26
      },
      {
        "name": "数据要素",
        "change_pct": -3.1
      },
      {
        "name": "数字乡村",
        "change_pct": -3.09
      },
      {
        "name": "教育信息化",
        "change_pct": -2.66
      },
      {
        "name": "在线教育",
        "change_pct": -4.22
      },
      {
        "name": "智慧政务",
        "change_pct": -2.95
      },
      {
        "name": "医疗信息化",
        "change_pct": -3.3
      },
      {
        "name": "华为鸿蒙",
        "change_pct": -2.98
      },
      {
        "name": "华为云·鲲鹏",
        "change_pct": -2.06
      },
      {
        "name": "卫星互联网",
        "change_pct": -4.01
      },
      {
        "name": "华为产业链",
        "change_pct": -4.04
      },
      {
        "name": "超节点",
        "change_pct": -3.1
      },
      {
        "name": "算力租赁",
        "change_pct": -4.22
      },
      {
        "name": "服务器",
        "change_pct": -3.41
      },
      {
        "name": "AI大模型/智能体",
        "change_pct": -3.43
      },
      {
        "name": "智谱AI",
        "change_pct": -3.36
      },
      {
        "name": "DeepSeek概念股",
        "change_pct": -3.53
      },
      {
        "name": "AI医疗",
        "change_pct": -3.57
      },
      {
        "name": "区块链",
        "change_pct": -2.55
      }
    ]
  },
  {
    "code": "002104",
    "name": "恒宝股份",
    "hot_rank": 42,
    "hot_rank_chg": -4,
    "stock_cnt": 5872,
    "price": "10.23",
    "change": "8.03",
    "market_id": "33",
    "circulate_market_value": "6215969400.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "车联网/车路云",
        "change_pct": -3.33
      },
      {
        "name": "一带一路",
        "change_pct": -3.44
      },
      {
        "name": "金融科技",
        "change_pct": -2.16
      },
      {
        "name": "移动支付",
        "change_pct": -1.47
      },
      {
        "name": "物联网",
        "change_pct": -3.41
      },
      {
        "name": "数字经济",
        "change_pct": -3.11
      },
      {
        "name": "电子身份证",
        "change_pct": -1.72
      },
      {
        "name": "ETC",
        "change_pct": -2.73
      },
      {
        "name": "数字人民币",
        "change_pct": -1.63
      },
      {
        "name": "智慧政务",
        "change_pct": -2.95
      },
      {
        "name": "eSIM",
        "change_pct": -0.84
      },
      {
        "name": "华为产业链",
        "change_pct": -4.04
      },
      {
        "name": "区块链",
        "change_pct": -2.55
      },
      {
        "name": "RWA",
        "change_pct": -2.78
      }
    ]
  },
  {
    "code": "603030",
    "name": "全筑股份",
    "hot_rank": 48,
    "hot_rank_chg": 19,
    "stock_cnt": 5872,
    "price": "3.13",
    "change": "-10.06",
    "market_id": "17",
    "circulate_market_value": "4122001900.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "跨境电商",
        "change_pct": -3.49
      },
      {
        "name": "长三角一体化",
        "change_pct": -1.99
      },
      {
        "name": "强势人气股",
        "change_pct": -3.46
      },
      {
        "name": "装修装饰",
        "change_pct": -4.23
      },
      {
        "name": "装配式建筑",
        "change_pct": -3.95
      },
      {
        "name": "建筑节能",
        "change_pct": -4.57
      },
      {
        "name": "新型城镇化",
        "change_pct": -4.26
      },
      {
        "name": "光刻机（胶）",
        "change_pct": -4.85
      },
      {
        "name": "旧改",
        "change_pct": -3.77
      }
    ]
  },
  {
    "code": "600715",
    "name": "文投控股",
    "hot_rank": 52,
    "hot_rank_chg": 32,
    "stock_cnt": 5872,
    "price": "2.23",
    "change": "-10.08",
    "market_id": "17",
    "circulate_market_value": "6383090100.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "手游",
        "change_pct": -4.56
      },
      {
        "name": "强势人气股",
        "change_pct": -3.46
      },
      {
        "name": "游戏",
        "change_pct": -5.1
      },
      {
        "name": "影视",
        "change_pct": -5.36
      },
      {
        "name": "低价股",
        "change_pct": -3.95
      },
      {
        "name": "国企改革",
        "change_pct": -3.09
      },
      {
        "name": "短剧/互动影游",
        "change_pct": -5.17
      },
      {
        "name": "AI视频",
        "change_pct": -4.78
      }
    ]
  },
  {
    "code": "002148",
    "name": "北纬科技",
    "hot_rank": 54,
    "hot_rank_chg": 0,
    "stock_cnt": 5872,
    "price": "8.99",
    "change": "-10.01",
    "market_id": "33",
    "circulate_market_value": "4054729200.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "车联网/车路云",
        "change_pct": -3.33
      },
      {
        "name": "手游",
        "change_pct": -4.56
      },
      {
        "name": "强势人气股",
        "change_pct": -3.46
      },
      {
        "name": "游戏",
        "change_pct": -5.1
      },
      {
        "name": "物联网",
        "change_pct": -3.41
      },
      {
        "name": "机器人",
        "change_pct": -4.31
      },
      {
        "name": "无人机",
        "change_pct": -3.85
      },
      {
        "name": "国产芯片",
        "change_pct": -3.58
      },
      {
        "name": "5G消息/RCS",
        "change_pct": -4.32
      },
      {
        "name": "低空经济",
        "change_pct": -3.92
      },
      {
        "name": "无人物流车",
        "change_pct": -3.72
      }
    ]
  },
  {
    "code": "000409",
    "name": "云鼎科技",
    "hot_rank": 56,
    "hot_rank_chg": 87,
    "stock_cnt": 5872,
    "price": "10.48",
    "change": "4.80",
    "market_id": "33",
    "circulate_market_value": "6189028900.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "国产软件",
        "change_pct": -3.28
      },
      {
        "name": "5G",
        "change_pct": -4.82
      },
      {
        "name": "强势人气股",
        "change_pct": -3.46
      },
      {
        "name": "人工智能",
        "change_pct": -3.79
      },
      {
        "name": "云计算数据中心",
        "change_pct": -4.11
      },
      {
        "name": "北斗导航",
        "change_pct": -3.62
      },
      {
        "name": "军民融合",
        "change_pct": -4.18
      },
      {
        "name": "山东国企改革",
        "change_pct": -4.03
      },
      {
        "name": "军工",
        "change_pct": -3.84
      },
      {
        "name": "智能制造",
        "change_pct": -4.02
      },
      {
        "name": "工业互联网",
        "change_pct": -3.34
      },
      {
        "name": "数字经济",
        "change_pct": -3.11
      },
      {
        "name": "腾讯概念股",
        "change_pct": -3.71
      },
      {
        "name": "华为昇腾",
        "change_pct": -3.06
      },
      {
        "name": "东数西算/算力",
        "change_pct": -3.78
      },
      {
        "name": "数据要素",
        "change_pct": -3.1
      },
      {
        "name": "国企改革",
        "change_pct": -3.09
      },
      {
        "name": "华为鸿蒙",
        "change_pct": -2.98
      },
      {
        "name": "华为产业链",
        "change_pct": -4.04
      },
      {
        "name": "煤矿安全",
        "change_pct": -3.31
      },
      {
        "name": "时空大数据",
        "change_pct": -3.81
      },
      {
        "name": "AI大模型/智能体",
        "change_pct": -3.43
      },
      {
        "name": "智能电网",
        "change_pct": -3.7
      },
      {
        "name": "多模态",
        "change_pct": -3.78
      }
    ]
  },
  {
    "code": "300324",
    "name": "旋极信息",
    "hot_rank": 64,
    "hot_rank_chg": -39,
    "stock_cnt": 5872,
    "price": "6.37",
    "change": "4.25",
    "market_id": "33",
    "circulate_market_value": "10892593900.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "泛在电力物联网",
        "change_pct": -3.2
      },
      {
        "name": "数字孪生",
        "change_pct": -3.62
      },
      {
        "name": "半导体",
        "change_pct": -4.39
      },
      {
        "name": "国产软件",
        "change_pct": -3.28
      },
      {
        "name": "人工智能",
        "change_pct": -3.79
      },
      {
        "name": "网络安全",
        "change_pct": -2.0
      },
      {
        "name": "云计算数据中心",
        "change_pct": -4.11
      },
      {
        "name": "大飞机",
        "change_pct": -3.6
      },
      {
        "name": "北斗导航",
        "change_pct": -3.62
      },
      {
        "name": "军民融合",
        "change_pct": -4.18
      },
      {
        "name": "京津冀",
        "change_pct": -3.32
      },
      {
        "name": "物联网",
        "change_pct": -3.41
      },
      {
        "name": "大数据",
        "change_pct": -2.94
      },
      {
        "name": "智慧城市",
        "change_pct": -3.67
      },
      {
        "name": "电子发票",
        "change_pct": -3.55
      },
      {
        "name": "军工",
        "change_pct": -3.84
      },
      {
        "name": "无人机",
        "change_pct": -3.85
      },
      {
        "name": "智能制造",
        "change_pct": -4.02
      },
      {
        "name": "工业互联网",
        "change_pct": -3.34
      },
      {
        "name": "独角兽",
        "change_pct": 0.85
      },
      {
        "name": "数字经济",
        "change_pct": -3.11
      },
      {
        "name": "国产芯片",
        "change_pct": -3.58
      },
      {
        "name": "腾讯概念股",
        "change_pct": -3.71
      },
      {
        "name": "信创",
        "change_pct": -2.57
      },
      {
        "name": "BIPV概念",
        "change_pct": -3.89
      },
      {
        "name": "航天",
        "change_pct": -4.58
      },
      {
        "name": "数字人民币",
        "change_pct": -1.63
      },
      {
        "name": "智慧政务",
        "change_pct": -2.95
      },
      {
        "name": "医疗信息化",
        "change_pct": -3.3
      },
      {
        "name": "云游戏",
        "change_pct": -4.44
      },
      {
        "name": "华为产业链",
        "change_pct": -4.04
      },
      {
        "name": "物理AI",
        "change_pct": -4.49
      },
      {
        "name": "时空大数据",
        "change_pct": -3.81
      },
      {
        "name": "AI算力芯片",
        "change_pct": -1.53
      },
      {
        "name": "军工信息化",
        "change_pct": -2.89
      },
      {
        "name": "财税改革",
        "change_pct": -2.87
      },
      {
        "name": "区块链",
        "change_pct": -2.55
      }
    ]
  },
  {
    "code": "601398",
    "name": "工商银行",
    "hot_rank": 67,
    "hot_rank_chg": -15,
    "stock_cnt": 5872,
    "price": "9.16",
    "change": "0.88",
    "market_id": "17",
    "circulate_market_value": "2469647900000.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "社保重仓",
        "change_pct": -2.59
      },
      {
        "name": "高股息",
        "change_pct": -0.7
      },
      {
        "name": "银行",
        "change_pct": 0.4
      },
      {
        "name": "白马股",
        "change_pct": -0.43
      },
      {
        "name": "破净股",
        "change_pct": -2.77
      },
      {
        "name": "大金融",
        "change_pct": -0.35
      }
    ]
  },
  {
    "code": "600186",
    "name": "莲花控股",
    "hot_rank": 68,
    "hot_rank_chg": -7,
    "stock_cnt": 5872,
    "price": "10.22",
    "change": "-7.59",
    "market_id": "17",
    "circulate_market_value": "18284993000.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "调味品",
        "change_pct": -2.65
      },
      {
        "name": "纯碱",
        "change_pct": -4.95
      },
      {
        "name": "食品",
        "change_pct": -2.47
      },
      {
        "name": "土壤修复",
        "change_pct": -4.45
      },
      {
        "name": "东数西算/算力",
        "change_pct": -3.78
      },
      {
        "name": "OpenClaw概念",
        "change_pct": -1.81
      },
      {
        "name": "算力租赁",
        "change_pct": -4.22
      },
      {
        "name": "DeepSeek概念股",
        "change_pct": -3.53
      }
    ]
  },
  {
    "code": "000417",
    "name": "合百集团",
    "hot_rank": 70,
    "hot_rank_chg": 246,
    "stock_cnt": 5872,
    "price": "6.18",
    "change": "9.96",
    "market_id": "33",
    "circulate_market_value": "4814389600.00",
    "change_type": "1",
    "change_section": 1,
    "change_days": 1,
    "change_reason": "百货零售",
    "xgb_concepts": [
      {
        "name": "跨境电商",
        "change_pct": -3.49
      },
      {
        "name": "新零售",
        "change_pct": -3.79
      },
      {
        "name": "人工智能",
        "change_pct": -3.79
      },
      {
        "name": "安徽国企改革",
        "change_pct": -2.97
      },
      {
        "name": "充电桩",
        "change_pct": -4.24
      },
      {
        "name": "直播/短视频",
        "change_pct": -4.24
      },
      {
        "name": "冷链",
        "change_pct": -3.35
      },
      {
        "name": "新能源汽车",
        "change_pct": -4.52
      },
      {
        "name": "破净股",
        "change_pct": -2.77
      },
      {
        "name": "国企改革",
        "change_pct": -3.09
      },
      {
        "name": "地摊经济",
        "change_pct": -3.45
      },
      {
        "name": "首发经济",
        "change_pct": -3.54
      }
    ]
  },
  {
    "code": "600825",
    "name": "新华传媒",
    "hot_rank": 71,
    "hot_rank_chg": 44,
    "stock_cnt": 5872,
    "price": "9.99",
    "change": "-10.00",
    "market_id": "17",
    "circulate_market_value": "10438429600.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "资产重组",
        "change_pct": -4.78
      },
      {
        "name": "上海国企改革",
        "change_pct": -2.42
      },
      {
        "name": "独角兽",
        "change_pct": 0.85
      },
      {
        "name": "传媒",
        "change_pct": -4.3
      },
      {
        "name": "国企改革",
        "change_pct": -3.09
      }
    ]
  },
  {
    "code": "603366",
    "name": "日出东方",
    "hot_rank": 78,
    "hot_rank_chg": 49,
    "stock_cnt": 5872,
    "price": "9.30",
    "change": "2.09",
    "market_id": "17",
    "circulate_market_value": "7561347300.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "强势人气股",
        "change_pct": -3.46
      },
      {
        "name": "充电桩",
        "change_pct": -4.24
      },
      {
        "name": "光伏",
        "change_pct": -4.77
      },
      {
        "name": "新能源汽车",
        "change_pct": -4.52
      },
      {
        "name": "家电",
        "change_pct": -3.31
      },
      {
        "name": "储能",
        "change_pct": -4.07
      },
      {
        "name": "独角兽",
        "change_pct": 0.85
      },
      {
        "name": "热泵",
        "change_pct": -3.94
      },
      {
        "name": "厨卫家电",
        "change_pct": -3.09
      },
      {
        "name": "华为产业链",
        "change_pct": -4.04
      }
    ]
  },
  {
    "code": "600467",
    "name": "好当家",
    "hot_rank": 79,
    "hot_rank_chg": 3,
    "stock_cnt": 5872,
    "price": "3.31",
    "change": "-8.31",
    "market_id": "17",
    "circulate_market_value": "4835891100.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "中药",
        "change_pct": -3.11
      },
      {
        "name": "强势人气股",
        "change_pct": -3.46
      },
      {
        "name": "冷链",
        "change_pct": -3.35
      },
      {
        "name": "医药",
        "change_pct": -3.57
      },
      {
        "name": "食品",
        "change_pct": -2.47
      },
      {
        "name": "食品安全",
        "change_pct": -4.28
      },
      {
        "name": "预制菜",
        "change_pct": -2.62
      },
      {
        "name": "水产养殖",
        "change_pct": -1.54
      },
      {
        "name": "海洋经济",
        "change_pct": -3.95
      }
    ]
  },
  {
    "code": "600571",
    "name": "信雅达",
    "hot_rank": 81,
    "hot_rank_chg": 124,
    "stock_cnt": 5872,
    "price": "10.69",
    "change": "9.98",
    "market_id": "17",
    "circulate_market_value": "4893365700.00",
    "change_type": "1",
    "change_section": 1,
    "change_days": 1,
    "change_reason": "量子安全",
    "xgb_concepts": [
      {
        "name": "跨境电商",
        "change_pct": -3.49
      },
      {
        "name": "国产软件",
        "change_pct": -3.28
      },
      {
        "name": "金融科技",
        "change_pct": -2.16
      },
      {
        "name": "人工智能",
        "change_pct": -3.79
      },
      {
        "name": "移动支付",
        "change_pct": -1.47
      },
      {
        "name": "大数据",
        "change_pct": -2.94
      },
      {
        "name": "独角兽",
        "change_pct": 0.85
      },
      {
        "name": "数字经济",
        "change_pct": -3.11
      },
      {
        "name": "信创",
        "change_pct": -2.57
      },
      {
        "name": "跨境支付",
        "change_pct": -0.66
      },
      {
        "name": "华为产业链",
        "change_pct": -4.04
      },
      {
        "name": "AI大模型/智能体",
        "change_pct": -3.43
      },
      {
        "name": "量子计算",
        "change_pct": -0.54
      },
      {
        "name": "征信概念",
        "change_pct": -0.24
      },
      {
        "name": "区块链",
        "change_pct": -2.55
      }
    ]
  },
  {
    "code": "002724",
    "name": "海洋王",
    "hot_rank": 83,
    "hot_rank_chg": -6,
    "stock_cnt": 5872,
    "price": "10.29",
    "change": "3.31",
    "market_id": "33",
    "circulate_market_value": "5835789700.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "石墨烯",
        "change_pct": -5.28
      },
      {
        "name": "军民融合",
        "change_pct": -4.18
      },
      {
        "name": "物联网",
        "change_pct": -3.41
      },
      {
        "name": "LED",
        "change_pct": -4.48
      },
      {
        "name": "军工",
        "change_pct": -3.84
      },
      {
        "name": "智慧灯杆",
        "change_pct": -3.84
      },
      {
        "name": "海洋经济",
        "change_pct": -3.95
      }
    ]
  },
  {
    "code": "002081",
    "name": "金螳螂",
    "hot_rank": 86,
    "hot_rank_chg": -14,
    "stock_cnt": 5872,
    "price": "4.48",
    "change": "-8.38",
    "market_id": "33",
    "circulate_market_value": "11883426600.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "强势人气股",
        "change_pct": -3.46
      },
      {
        "name": "装修装饰",
        "change_pct": -4.23
      },
      {
        "name": "装配式建筑",
        "change_pct": -3.95
      },
      {
        "name": "破净股",
        "change_pct": -2.77
      },
      {
        "name": "航天",
        "change_pct": -4.58
      },
      {
        "name": "旧改",
        "change_pct": -3.77
      }
    ]
  },
  {
    "code": "000889",
    "name": "中嘉博创",
    "hot_rank": 99,
    "hot_rank_chg": 6,
    "stock_cnt": 5872,
    "price": "4.07",
    "change": "-9.96",
    "market_id": "33",
    "circulate_market_value": "3540083800.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "金融科技",
        "change_pct": -2.16
      },
      {
        "name": "强势人气股",
        "change_pct": -3.46
      },
      {
        "name": "5G消息/RCS",
        "change_pct": -4.32
      },
      {
        "name": "华为产业链",
        "change_pct": -4.04
      },
      {
        "name": "Kimi概念",
        "change_pct": -4.62
      },
      {
        "name": "智谱AI",
        "change_pct": -3.36
      },
      {
        "name": "区块链",
        "change_pct": -2.55
      }
    ]
  }
];
const RECOMMENDED = [];
const ALL_STOCKS = [{"code": "600839", "name": "四川长虹", "hot_rank": 1, "hot_rank_chg": 4, "stock_cnt": 5872, "price": "8.60", "change": "9.97", "market_id": "17", "circulate_market_value": "39688644000.00", "change_type": "1", "change_section": "6", "change_days": "4", "change_reason": "华为概念", "xgb_concepts": [{"name": "超高清视频", "change_pct": -3.73}, {"name": "国产软件", "change_pct": -3.28}, {"name": "锂电池", "change_pct": -5.26}, {"name": "强势人气股", "change_pct": -3.46}, {"name": "人工智能", "change_pct": -3.79}, {"name": "云计算数据中心", "change_pct": -4.11}, {"name": "养老产业", "change_pct": -3.35}, {"name": "大飞机", "change_pct": -3.6}, {"name": "军民融合", "change_pct": -4.18}, {"name": "物联网", "change_pct": -3.41}, {"name": "大数据", "change_pct": -2.94}, {"name": "智慧城市", "change_pct": -3.67}, {"name": "军工", "change_pct": -3.84}, {"name": "新能源汽车", "change_pct": -4.52}, {"name": "机器人", "change_pct": -4.31}, {"name": "黑色家电", "change_pct": -2.48}, {"name": "家电", "change_pct": -3.31}, {"name": "储能", "change_pct": -4.07}, {"name": "智能制造", "change_pct": -4.02}, {"name": "工业互联网", "change_pct": -3.34}, {"name": "数字经济", "change_pct": -3.11}, {"name": "百度概念股", "change_pct": -3.5}, {"name": "NFT", "change_pct": -3.88}, {"name": "跨境支付", "change_pct": -0.66}, {"name": "华为海思", "change_pct": -3.38}, {"name": "云游戏", "change_pct": -4.44}, {"name": "网红/MCN", "change_pct": -3.92}, {"name": "华为产业链", "change_pct": -4.04}, {"name": "毫米波雷达", "change_pct": -4.44}, {"name": "服务器", "change_pct": -3.41}, {"name": "AI大模型/智能体", "change_pct": -3.43}, {"name": "星闪概念", "change_pct": -2.94}, {"name": "低空经济", "change_pct": -3.92}]}, {"code": "600410", "name": "华胜天成", "hot_rank": 2, "hot_rank_chg": 0, "stock_cnt": 5872, "price": "27.50", "change": "10.00", "market_id": "17", "circulate_market_value": "30153604000.00", "change_type": "1", "change_section": "6", "change_days": "4", "change_reason": "华为算力"}, {"code": "000158", "name": "常山北明", "hot_rank": 3, "hot_rank_chg": -2, "stock_cnt": 5872, "price": "24.19", "change": "8.18", "market_id": "33", "circulate_market_value": "38477670000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002242", "name": "九阳股份", "hot_rank": 4, "hot_rank_chg": -1, "stock_cnt": 5872, "price": "35.60", "change": "-3.76", "market_id": "33", "circulate_market_value": "27118856000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002086", "name": "东方海洋", "hot_rank": 5, "hot_rank_chg": 2, "stock_cnt": 5872, "price": "4.91", "change": "10.09", "market_id": "33", "circulate_market_value": "7762568900.00", "change_type": "1", "change_section": "11", "change_days": "6", "change_reason": "海洋养殖", "xgb_concepts": [{"name": "精准医疗", "change_pct": -2.47}, {"name": "体外诊断", "change_pct": -3.04}, {"name": "医疗器械", "change_pct": -3.28}, {"name": "强势人气股", "change_pct": -3.46}, {"name": "基因测序", "change_pct": -3.3}, {"name": "预制菜", "change_pct": -2.62}, {"name": "水产养殖", "change_pct": -1.54}, {"name": "新冠病毒防治", "change_pct": -3.59}, {"name": "海洋经济", "change_pct": -3.95}]}, {"code": "002261", "name": "拓维信息", "hot_rank": 6, "hot_rank_chg": -2, "stock_cnt": 5872, "price": "32.36", "change": "4.79", "market_id": "33", "circulate_market_value": "37087973000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "000066", "name": "中国长城", "hot_rank": 7, "hot_rank_chg": 16, "stock_cnt": 5872, "price": "14.17", "change": "10.02", "market_id": "33", "circulate_market_value": "45706608000.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "国产CPU"}, {"code": "000536", "name": "华映科技", "hot_rank": 8, "hot_rank_chg": 22, "stock_cnt": 5872, "price": "3.97", "change": "9.97", "market_id": "33", "circulate_market_value": "10969953000.00", "change_type": "1", "change_section": "3", "change_days": "3", "change_reason": "显示面板", "xgb_concepts": [{"name": "手机产业链", "change_pct": -4.77}, {"name": "强势人气股", "change_pct": -3.46}, {"name": "福建自贸/海西概念", "change_pct": -3.66}, {"name": "OLED", "change_pct": -5.02}, {"name": "3D玻璃", "change_pct": -4.15}, {"name": "液晶面板/LCD", "change_pct": -4.98}, {"name": "国企改革", "change_pct": -3.09}, {"name": "华为产业链", "change_pct": -4.04}, {"name": "自贸区", "change_pct": -2.71}]}, {"code": "002642", "name": "荣联科技", "hot_rank": 9, "hot_rank_chg": -3, "stock_cnt": 5872, "price": "13.77", "change": "9.29", "market_id": "33", "circulate_market_value": "9109960900.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002226", "name": "江南化工", "hot_rank": 10, "hot_rank_chg": 4, "stock_cnt": 5872, "price": "7.46", "change": "10.03", "market_id": "33", "circulate_market_value": "19760930000.00", "change_type": "1", "change_section": "2", "change_days": "2", "change_reason": "中国特种化工集团", "xgb_concepts": [{"name": "央企改革", "change_pct": -2.66}, {"name": "一带一路", "change_pct": -3.44}, {"name": "人工智能", "change_pct": -3.79}, {"name": "军工集团", "change_pct": -2.52}, {"name": "民爆", "change_pct": -6.97}, {"name": "风电", "change_pct": -3.84}, {"name": "汽车零部件", "change_pct": -4.14}, {"name": "军工", "change_pct": -3.84}, {"name": "独角兽", "change_pct": 0.85}, {"name": "国企改革", "change_pct": -3.09}, {"name": "中国特化集团概念", "change_pct": -5.78}, {"name": "雅江电站概念股", "change_pct": -3.66}]}, {"code": "603232", "name": "格尔软件", "hot_rank": 11, "hot_rank_chg": 4, "stock_cnt": 5872, "price": "19.37", "change": "9.99", "market_id": "17", "circulate_market_value": "4480280900.00", "change_type": "1", "change_section": "5", "change_days": "4", "change_reason": "抗量子密码"}, {"code": "002131", "name": "利欧股份", "hot_rank": 12, "hot_rank_chg": -3, "stock_cnt": 5872, "price": "4.59", "change": "4.32", "market_id": "33", "circulate_market_value": "26873518000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "人工智能", "change_pct": -3.79}, {"name": "云计算数据中心", "change_pct": -4.11}, {"name": "水利", "change_pct": -3.54}, {"name": "直播/短视频", "change_pct": -4.24}, {"name": "大数据", "change_pct": -2.94}, {"name": "园林", "change_pct": -5.37}, {"name": "独角兽", "change_pct": 0.85}, {"name": "小米概念股", "change_pct": -4.61}, {"name": "数字经济", "change_pct": -3.11}, {"name": "腾讯概念股", "change_pct": -3.71}, {"name": "传媒", "change_pct": -4.3}, {"name": "理想汽车概念股", "change_pct": -4.28}, {"name": "第三代半导体", "change_pct": -4.39}, {"name": "快手概念股", "change_pct": -4.35}, {"name": "IGBT", "change_pct": -2.31}, {"name": "虚拟数字人", "change_pct": -4.41}, {"name": "AIGC概念", "change_pct": -4.13}, {"name": "字节跳动概念股", "change_pct": -4.58}, {"name": "氮化镓", "change_pct": -4.26}, {"name": "AI营销", "change_pct": -4.72}, {"name": "华为产业链", "change_pct": -4.04}, {"name": "回购", "change_pct": -4.7}, {"name": "AI大模型/智能体", "change_pct": -3.43}, {"name": "多模态", "change_pct": -3.78}, {"name": "AI视频", "change_pct": -4.78}, {"name": "液冷服务器", "change_pct": -4.97}, {"name": "小红书概念股", "change_pct": -4.78}, {"name": "区块链", "change_pct": -2.55}]}, {"code": "002685", "name": "华东重机", "hot_rank": 13, "hot_rank_chg": 26, "stock_cnt": 5872, "price": "7.67", "change": "2.13", "market_id": "33", "circulate_market_value": "7728210100.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "一带一路", "change_pct": -3.44}, {"name": "强势人气股", "change_pct": -3.46}, {"name": "工业自动化", "change_pct": -4.65}, {"name": "机械", "change_pct": -3.16}, {"name": "智能制造", "change_pct": -4.02}, {"name": "国产芯片", "change_pct": -3.58}, {"name": "信创", "change_pct": -2.57}, {"name": "传感器", "change_pct": -4.39}, {"name": "AI算力芯片", "change_pct": -1.53}]}, {"code": "000034", "name": "神州数码", "hot_rank": 14, "hot_rank_chg": 10, "stock_cnt": 5872, "price": "28.71", "change": "1.34", "market_id": "33", "circulate_market_value": "24379035000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002579", "name": "中京电子", "hot_rank": 15, "hot_rank_chg": -3, "stock_cnt": 5872, "price": "18.12", "change": "-9.98", "market_id": "33", "circulate_market_value": "10571901200.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002197", "name": "证通电子", "hot_rank": 16, "hot_rank_chg": 2, "stock_cnt": 5872, "price": "10.12", "change": "4.01", "market_id": "33", "circulate_market_value": "5404080100.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "国产软件", "change_pct": -3.28}, {"name": "深圳本地股", "change_pct": -3.92}, {"name": "ST摘帽", "change_pct": -4.77}, {"name": "金融科技", "change_pct": -2.16}, {"name": "强势人气股", "change_pct": -3.46}, {"name": "网络安全", "change_pct": -2.0}, {"name": "充电桩", "change_pct": -4.24}, {"name": "云计算数据中心", "change_pct": -4.11}, {"name": "移动支付", "change_pct": -1.47}, {"name": "教育", "change_pct": -3.6}, {"name": "智慧城市", "change_pct": -3.67}, {"name": "粤港澳大湾区", "change_pct": -2.74}, {"name": "LED", "change_pct": -4.48}, {"name": "新能源汽车", "change_pct": -4.52}, {"name": "机器人", "change_pct": -4.31}, {"name": "数字经济", "change_pct": -3.11}, {"name": "国产芯片", "change_pct": -3.58}, {"name": "阿里巴巴概念股", "change_pct": -3.57}, {"name": "腾讯概念股", "change_pct": -3.71}, {"name": "信创", "change_pct": -2.57}, {"name": "NFT", "change_pct": -3.88}, {"name": "东数西算/算力", "change_pct": -3.78}, {"name": "数字乡村", "change_pct": -3.09}, {"name": "教育信息化", "change_pct": -2.66}, {"name": "数字人民币", "change_pct": -1.63}, {"name": "智慧政务", "change_pct": -2.95}, {"name": "医疗信息化", "change_pct": -3.3}, {"name": "华为鸿蒙", "change_pct": -2.98}, {"name": "华为云·鲲鹏", "change_pct": -2.06}, {"name": "智慧灯杆", "change_pct": -3.84}, {"name": "华为产业链", "change_pct": -4.04}, {"name": "算力租赁", "change_pct": -4.22}]}, {"code": "000555", "name": "神州信息", "hot_rank": 17, "hot_rank_chg": 20, "stock_cnt": 5872, "price": "11.80", "change": "9.97", "market_id": "33", "circulate_market_value": "11504019300.00", "change_type": "1", "change_section": "2", "change_days": "2", "change_reason": "量子科技", "xgb_concepts": [{"name": "国产软件", "change_pct": -3.28}, {"name": "量子通信", "change_pct": -0.92}, {"name": "金融科技", "change_pct": -2.16}, {"name": "人工智能", "change_pct": -3.79}, {"name": "网络安全", "change_pct": -2.0}, {"name": "云计算数据中心", "change_pct": -4.11}, {"name": "物联网", "change_pct": -3.41}, {"name": "大数据", "change_pct": -2.94}, {"name": "智慧城市", "change_pct": -3.67}, {"name": "乡村振兴", "change_pct": -3.46}, {"name": "独角兽", "change_pct": 0.85}, {"name": "数字经济", "change_pct": -3.11}, {"name": "阿里巴巴概念股", "change_pct": -3.57}, {"name": "腾讯概念股", "change_pct": -3.71}, {"name": "信创", "change_pct": -2.57}, {"name": "华为昇腾", "change_pct": -3.06}, {"name": "跨境支付", "change_pct": -0.66}, {"name": "数据要素", "change_pct": -3.1}, {"name": "数字乡村", "change_pct": -3.09}, {"name": "数字人民币", "change_pct": -1.63}, {"name": "智慧政务", "change_pct": -2.95}, {"name": "华为鸿蒙", "change_pct": -2.98}, {"name": "华为云·鲲鹏", "change_pct": -2.06}, {"name": "AI营销", "change_pct": -4.72}, {"name": "华为产业链", "change_pct": -4.04}, {"name": "AI大模型/智能体", "change_pct": -3.43}, {"name": "财税改革", "change_pct": -2.87}, {"name": "区块链", "change_pct": -2.55}]}, {"code": "600198", "name": "大唐电信", "hot_rank": 18, "hot_rank_chg": 25, "stock_cnt": 5872, "price": "8.01", "change": "10.03", "market_id": "17", "circulate_market_value": "10428617900.00", "change_type": "1", "change_section": "3", "change_days": "3", "change_reason": "抗量子芯片", "xgb_concepts": [{"name": "车联网/车路云", "change_pct": -3.33}, {"name": "半导体", "change_pct": -4.39}, {"name": "央企改革", "change_pct": -2.66}, {"name": "5G", "change_pct": -4.82}, {"name": "强势人气股", "change_pct": -3.46}, {"name": "网络安全", "change_pct": -2.0}, {"name": "移动支付", "change_pct": -1.47}, {"name": "人脸识别", "change_pct": -3.48}, {"name": "物联网", "change_pct": -3.41}, {"name": "指纹识别", "change_pct": -3.66}, {"name": "智慧城市", "change_pct": -3.67}, {"name": "国产芯片", "change_pct": -3.58}, {"name": "汽车芯片", "change_pct": -3.69}, {"name": "国企改革", "change_pct": -3.09}, {"name": "卫星互联网", "change_pct": -4.01}, {"name": "IPv6", "change_pct": -1.77}, {"name": "后量子密码", "change_pct": 1.67}]}, {"code": "000530", "name": "冰山冷热", "hot_rank": 19, "hot_rank_chg": -2, "stock_cnt": 5872, "price": "12.91", "change": "-9.97", "market_id": "33", "circulate_market_value": "7747506900.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "体育产业", "change_pct": -4.6}, {"name": "边缘计算", "change_pct": -3.59}, {"name": "股权转让", "change_pct": -4.24}, {"name": "核电", "change_pct": -3.49}, {"name": "海工装备", "change_pct": -3.75}, {"name": "强势人气股", "change_pct": -3.46}, {"name": "云计算数据中心", "change_pct": -4.11}, {"name": "冷链", "change_pct": -3.35}, {"name": "地热", "change_pct": -4.88}, {"name": "储能", "change_pct": -4.07}, {"name": "碳中和", "change_pct": -3.33}, {"name": "独角兽", "change_pct": 0.85}, {"name": "冰雪产业", "change_pct": -4.72}, {"name": "汽车热管理", "change_pct": -4.28}, {"name": "热泵", "change_pct": -3.94}, {"name": "液冷服务器", "change_pct": -4.97}, {"name": "蜜雪冰城概念股", "change_pct": -4.58}, {"name": "海洋经济", "change_pct": -3.95}]}, {"code": "002298", "name": "中电鑫龙", "hot_rank": 20, "hot_rank_chg": 103, "stock_cnt": 5872, "price": "8.69", "change": "10.00", "market_id": "33", "circulate_market_value": "5781674400.00", "change_type": "1", "change_section": "7", "change_days": "4", "change_reason": "算力基础设施", "xgb_concepts": [{"name": "泛在电力物联网", "change_pct": -3.2}, {"name": "国产软件", "change_pct": -3.28}, {"name": "锂电池", "change_pct": -5.26}, {"name": "强势人气股", "change_pct": -3.46}, {"name": "人工智能", "change_pct": -3.79}, {"name": "充电桩", "change_pct": -4.24}, {"name": "云计算数据中心", "change_pct": -4.11}, {"name": "军民融合", "change_pct": -4.18}, {"name": "磁悬浮", "change_pct": -2.99}, {"name": "人脸识别", "change_pct": -3.48}, {"name": "水利", "change_pct": -3.54}, {"name": "物联网", "change_pct": -3.41}, {"name": "大数据", "change_pct": -2.94}, {"name": "智慧城市", "change_pct": -3.67}, {"name": "军工", "change_pct": -3.84}, {"name": "PPP", "change_pct": -0.9}, {"name": "新能源汽车", "change_pct": -4.52}, {"name": "储能", "change_pct": -4.07}, {"name": "智慧安防", "change_pct": -3.38}, {"name": "无人机", "change_pct": -3.85}, {"name": "虚拟电厂", "change_pct": -3.7}, {"name": "信创", "change_pct": -2.57}, {"name": "元宇宙", "change_pct": -4.3}, {"name": "东数西算/算力", "change_pct": -3.78}, {"name": "新型城镇化", "change_pct": -4.26}, {"name": "AIGC概念", "change_pct": -4.13}, {"name": "数字乡村", "change_pct": -3.09}, {"name": "华为海思", "change_pct": -3.38}, {"name": "闪存", "change_pct": -3.16}, {"name": "UWB超宽带", "change_pct": -4.72}, {"name": "智慧政务", "change_pct": -2.95}, {"name": "特高压", "change_pct": -3.65}, {"name": "华为云·鲲鹏", "change_pct": -2.06}, {"name": "华为产业链", "change_pct": -4.04}, {"name": "时空大数据", "change_pct": -3.81}, {"name": "服务器", "change_pct": -3.41}, {"name": "智能电网", "change_pct": -3.7}, {"name": "磁电存储", "change_pct": -1.16}, {"name": "军工信息化", "change_pct": -2.89}, {"name": "光纤概念", "change_pct": -5.93}, {"name": "雅江电站概念股", "change_pct": -3.66}]}, {"code": "000062", "name": "深圳华强", "hot_rank": 21, "hot_rank_chg": -1, "stock_cnt": 5872, "price": "26.67", "change": "2.22", "market_id": "33", "circulate_market_value": "27863799000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600900", "name": "长江电力", "hot_rank": 22, "hot_rank_chg": 128, "stock_cnt": 5872, "price": "31.15", "change": "0.48", "market_id": "17", "circulate_market_value": "762184980000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "000521", "name": "长虹美菱", "hot_rank": 23, "hot_rank_chg": 158, "stock_cnt": 5872, "price": "5.02", "change": "10.09", "market_id": "33", "circulate_market_value": "4393950100.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "量子科技", "xgb_concepts": [{"name": "密集调研", "change_pct": -2.75}, {"name": "医疗器械", "change_pct": -3.28}, {"name": "一带一路", "change_pct": -3.44}, {"name": "人工智能", "change_pct": -3.79}, {"name": "冷链", "change_pct": -3.35}, {"name": "小家电", "change_pct": -2.92}, {"name": "白色家电", "change_pct": -2.53}, {"name": "家电", "change_pct": -3.31}, {"name": "破净股", "change_pct": -2.77}, {"name": "智能制造", "change_pct": -4.02}, {"name": "工业互联网", "change_pct": -3.34}, {"name": "独角兽", "change_pct": 0.85}, {"name": "热泵", "change_pct": -3.94}, {"name": "垃圾分类", "change_pct": -4.06}, {"name": "新冠病毒防治", "change_pct": -3.59}, {"name": "C2M", "change_pct": -3.16}, {"name": "生物安全", "change_pct": -2.49}, {"name": "出海龙头", "change_pct": -1.6}]}, {"code": "600156", "name": "华升股份", "hot_rank": 24, "hot_rank_chg": 94, "stock_cnt": 5872, "price": "8.91", "change": "10.00", "market_id": "17", "circulate_market_value": "3582806400.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "算力租赁", "xgb_concepts": [{"name": "跨境电商", "change_pct": -3.49}, {"name": "强势人气股", "change_pct": -3.46}, {"name": "云计算数据中心", "change_pct": -4.11}, {"name": "纺织服装", "change_pct": -3.76}, {"name": "湖南国企改革", "change_pct": -3.92}, {"name": "外贸受益概念", "change_pct": -4.42}, {"name": "东数西算/算力", "change_pct": -3.78}, {"name": "国企改革", "change_pct": -3.09}, {"name": "新冠病毒防治", "change_pct": -3.59}, {"name": "液冷服务器", "change_pct": -4.97}]}, {"code": "600895", "name": "张江高科", "hot_rank": 25, "hot_rank_chg": 16, "stock_cnt": 5872, "price": "31.42", "change": "10.01", "market_id": "17", "circulate_market_value": "48659826000.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "光刻机"}, {"code": "600722", "name": "金牛化工", "hot_rank": 26, "hot_rank_chg": -16, "stock_cnt": 5872, "price": "14.30", "change": "-9.44", "market_id": "17", "circulate_market_value": "9728571400.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600519", "name": "贵州茅台", "hot_rank": 27, "hot_rank_chg": 9, "stock_cnt": 5872, "price": "1513.00", "change": "1.89", "market_id": "17", "circulate_market_value": "1891373500000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "300308", "name": "中际旭创", "hot_rank": 28, "hot_rank_chg": -20, "stock_cnt": 5872, "price": "440.00", "change": "-9.12", "market_id": "33", "circulate_market_value": "485884930000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002384", "name": "东山精密", "hot_rank": 29, "hot_rank_chg": -16, "stock_cnt": 5872, "price": "80.58", "change": "-9.55", "market_id": "33", "circulate_market_value": "111709804000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600120", "name": "浙江东方", "hot_rank": 30, "hot_rank_chg": 105, "stock_cnt": 5872, "price": "4.60", "change": "10.05", "market_id": "17", "circulate_market_value": "15710755000.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "量子科技", "xgb_concepts": [{"name": "债转股 · AMC", "change_pct": -2.5}, {"name": "期货概念", "change_pct": -3.44}, {"name": "量子通信", "change_pct": -0.92}, {"name": "浙江国企改革", "change_pct": -3.58}, {"name": "信托", "change_pct": -0.94}, {"name": "破净股", "change_pct": -2.77}, {"name": "独角兽", "change_pct": 0.85}, {"name": "大金融", "change_pct": -0.35}, {"name": "国企改革", "change_pct": -3.09}, {"name": "供应链金融", "change_pct": -2.12}, {"name": "DeepSeek概念股", "change_pct": -3.53}]}, {"code": "002268", "name": "电科网安", "hot_rank": 31, "hot_rank_chg": 11, "stock_cnt": 5872, "price": "16.91", "change": "10.02", "market_id": "33", "circulate_market_value": "14290798000.00", "change_type": "1", "change_section": "5", "change_days": "3", "change_reason": "后量子密码"}, {"code": "300366", "name": "创意信息", "hot_rank": 32, "hot_rank_chg": 3, "stock_cnt": 5872, "price": "8.28", "change": "20.00", "market_id": "33", "circulate_market_value": "4182827500.00", "change_type": "1", "change_section": "3", "change_days": "2", "change_reason": "华为昇腾", "xgb_concepts": [{"name": "泛在电力物联网", "change_pct": -3.2}, {"name": "国产软件", "change_pct": -3.28}, {"name": "股权转让", "change_pct": -4.24}, {"name": "5G", "change_pct": -4.82}, {"name": "ST摘帽", "change_pct": -4.77}, {"name": "网络安全", "change_pct": -2.0}, {"name": "云计算数据中心", "change_pct": -4.11}, {"name": "军民融合", "change_pct": -4.18}, {"name": "物联网", "change_pct": -3.41}, {"name": "大数据", "change_pct": -2.94}, {"name": "智慧城市", "change_pct": -3.67}, {"name": "复牌股", "change_pct": -0.47}, {"name": "军工", "change_pct": -3.84}, {"name": "智能制造", "change_pct": -4.02}, {"name": "工业互联网", "change_pct": -3.34}, {"name": "数字经济", "change_pct": -3.11}, {"name": "国产操作系统", "change_pct": -1.98}, {"name": "阿里巴巴概念股", "change_pct": -3.57}, {"name": "毫米波通信", "change_pct": -4.13}, {"name": "全息概念", "change_pct": -4.21}, {"name": "信创", "change_pct": -2.57}, {"name": "华为昇腾", "change_pct": -3.06}, {"name": "数据要素", "change_pct": -3.1}, {"name": "数字乡村", "change_pct": -3.09}, {"name": "华为云·鲲鹏", "change_pct": -2.06}, {"name": "卫星互联网", "change_pct": -4.01}, {"name": "华为产业链", "change_pct": -4.04}, {"name": "AI大模型/智能体", "change_pct": -3.43}, {"name": "智能电网", "change_pct": -3.7}, {"name": "智谱AI", "change_pct": -3.36}, {"name": "区块链", "change_pct": -2.55}]}, {"code": "003040", "name": "楚天龙", "hot_rank": 33, "hot_rank_chg": -11, "stock_cnt": 5872, "price": "14.35", "change": "5.05", "market_id": "33", "circulate_market_value": "6555801200.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600127", "name": "金健米业", "hot_rank": 34, "hot_rank_chg": 17, "stock_cnt": 5872, "price": "9.47", "change": "3.95", "market_id": "17", "circulate_market_value": "6077687100.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "乳业（奶粉）", "change_pct": -1.74}, {"name": "农业种植", "change_pct": -0.99}, {"name": "湖南国企改革", "change_pct": -3.92}, {"name": "乡村振兴", "change_pct": -3.46}, {"name": "休闲食品", "change_pct": -2.77}, {"name": "食品", "change_pct": -2.47}, {"name": "食品安全", "change_pct": -4.28}, {"name": "社区团购", "change_pct": -2.81}, {"name": "大农业", "change_pct": -3.53}, {"name": "预制菜", "change_pct": -2.62}, {"name": "人造肉", "change_pct": -2.8}, {"name": "国企改革", "change_pct": -3.09}]}, {"code": "002042", "name": "华孚时尚", "hot_rank": 35, "hot_rank_chg": 198, "stock_cnt": 5872, "price": "4.30", "change": "9.97", "market_id": "33", "circulate_market_value": "7312929800.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "算力租赁", "xgb_concepts": [{"name": "股权转让", "change_pct": -4.24}, {"name": "农业种植", "change_pct": -0.99}, {"name": "云计算数据中心", "change_pct": -4.11}, {"name": "纺织服装", "change_pct": -3.76}, {"name": "棉花", "change_pct": -0.9}, {"name": "粤港澳大湾区", "change_pct": -2.74}, {"name": "大农业", "change_pct": -3.53}, {"name": "东数西算/算力", "change_pct": -3.78}, {"name": "供销社", "change_pct": -4.22}, {"name": "职业教育", "change_pct": -4.37}, {"name": "C2M", "change_pct": -3.16}]}, {"code": "000525", "name": "红太阳", "hot_rank": 36, "hot_rank_chg": -5, "stock_cnt": 5872, "price": "5.24", "change": "-8.07", "market_id": "33", "circulate_market_value": "5825622400.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "强势人气股", "change_pct": -3.46}, {"name": "草铵膦", "change_pct": -4.98}, {"name": "农药", "change_pct": -5.42}, {"name": "长寿药NMN", "change_pct": -3.08}, {"name": "大农业", "change_pct": -3.53}, {"name": "虫害防治", "change_pct": -5.16}]}, {"code": "603038", "name": "华立股份", "hot_rank": 37, "hot_rank_chg": 236, "stock_cnt": 5872, "price": "13.06", "change": "10.03", "market_id": "17", "circulate_market_value": "3508923000.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "量子科技"}, {"code": "002065", "name": "东华软件", "hot_rank": 38, "hot_rank_chg": -5, "stock_cnt": 5872, "price": "7.35", "change": "-0.41", "market_id": "33", "circulate_market_value": "21651184000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "车联网/车路云", "change_pct": -3.33}, {"name": "数字孪生", "change_pct": -3.62}, {"name": "国产软件", "change_pct": -3.28}, {"name": "健康中国", "change_pct": -1.06}, {"name": "无人驾驶", "change_pct": -3.84}, {"name": "金融科技", "change_pct": -2.16}, {"name": "人工智能", "change_pct": -3.79}, {"name": "互联网医疗", "change_pct": -3.2}, {"name": "VR&AR", "change_pct": -4.61}, {"name": "网络安全", "change_pct": -2.0}, {"name": "云计算数据中心", "change_pct": -4.11}, {"name": "养老产业", "change_pct": -3.35}, {"name": "水利", "change_pct": -3.54}, {"name": "物联网", "change_pct": -3.41}, {"name": "大数据", "change_pct": -2.94}, {"name": "教育", "change_pct": -3.6}, {"name": "智慧城市", "change_pct": -3.67}, {"name": "雄安新区", "change_pct": -4.14}, {"name": "智能制造", "change_pct": -4.02}, {"name": "乡村振兴", "change_pct": -3.46}, {"name": "工业互联网", "change_pct": -3.34}, {"name": "数字经济", "change_pct": -3.11}, {"name": "腾讯概念股", "change_pct": -3.71}, {"name": "虚拟电厂", "change_pct": -3.7}, {"name": "信创", "change_pct": -2.57}, {"name": "华为昇腾", "change_pct": -3.06}, {"name": "元宇宙", "change_pct": -4.3}, {"name": "东数西算/算力", "change_pct": -3.78}, {"name": "跨境支付", "change_pct": -0.66}, {"name": "DRGs概念", "change_pct": -4.26}, {"name": "数据要素", "change_pct": -3.1}, {"name": "数字乡村", "change_pct": -3.09}, {"name": "教育信息化", "change_pct": -2.66}, {"name": "在线教育", "change_pct": -4.22}, {"name": "智慧政务", "change_pct": -2.95}, {"name": "医疗信息化", "change_pct": -3.3}, {"name": "华为鸿蒙", "change_pct": -2.98}, {"name": "华为云·鲲鹏", "change_pct": -2.06}, {"name": "卫星互联网", "change_pct": -4.01}, {"name": "华为产业链", "change_pct": -4.04}, {"name": "超节点", "change_pct": -3.1}, {"name": "算力租赁", "change_pct": -4.22}, {"name": "服务器", "change_pct": -3.41}, {"name": "AI大模型/智能体", "change_pct": -3.43}, {"name": "智谱AI", "change_pct": -3.36}, {"name": "DeepSeek概念股", "change_pct": -3.53}, {"name": "AI医疗", "change_pct": -3.57}, {"name": "区块链", "change_pct": -2.55}]}, {"code": "600371", "name": "万向德农", "hot_rank": 39, "hot_rank_chg": 30, "stock_cnt": 5872, "price": "13.31", "change": "10.00", "market_id": "17", "circulate_market_value": "3894213200.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "玉米种子"}, {"code": "002246", "name": "北化股份", "hot_rank": 40, "hot_rank_chg": -11, "stock_cnt": 5872, "price": "24.59", "change": "-0.61", "market_id": "33", "circulate_market_value": "13500766000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "688825", "name": "长鑫科技", "hot_rank": 41, "hot_rank_chg": -25, "stock_cnt": 5872, "price": "39.30", "change": "0.51", "market_id": "17", "circulate_market_value": "176969430000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002104", "name": "恒宝股份", "hot_rank": 42, "hot_rank_chg": -4, "stock_cnt": 5872, "price": "10.23", "change": "8.03", "market_id": "33", "circulate_market_value": "6215969400.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "车联网/车路云", "change_pct": -3.33}, {"name": "一带一路", "change_pct": -3.44}, {"name": "金融科技", "change_pct": -2.16}, {"name": "移动支付", "change_pct": -1.47}, {"name": "物联网", "change_pct": -3.41}, {"name": "数字经济", "change_pct": -3.11}, {"name": "电子身份证", "change_pct": -1.72}, {"name": "ETC", "change_pct": -2.73}, {"name": "数字人民币", "change_pct": -1.63}, {"name": "智慧政务", "change_pct": -2.95}, {"name": "eSIM", "change_pct": -0.84}, {"name": "华为产业链", "change_pct": -4.04}, {"name": "区块链", "change_pct": -2.55}, {"name": "RWA", "change_pct": -2.78}]}, {"code": "688489", "name": "三未信安", "hot_rank": 43, "hot_rank_chg": 25, "stock_cnt": 5872, "price": "49.61", "change": "20.00", "market_id": "17", "circulate_market_value": "8348244100.00", "change_type": "1", "change_section": "5", "change_days": "3", "change_reason": "抗量子密码"}, {"code": "002771", "name": "真视通", "hot_rank": 44, "hot_rank_chg": 11, "stock_cnt": 5872, "price": "15.44", "change": "-9.97", "market_id": "33", "circulate_market_value": "2788346000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "000995", "name": "皇台酒业", "hot_rank": 45, "hot_rank_chg": 11, "stock_cnt": 5872, "price": "16.94", "change": "5.54", "market_id": "33", "circulate_market_value": "3005291500.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "000628", "name": "高新发展", "hot_rank": 46, "hot_rank_chg": 101, "stock_cnt": 5872, "price": "55.47", "change": "9.99", "market_id": "33", "circulate_market_value": "10663474300.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "曾筹划收购华鲲振宇"}, {"code": "603501", "name": "豪威集团", "hot_rank": 47, "hot_rank_chg": 119, "stock_cnt": 5872, "price": "85.92", "change": "3.54", "market_id": "17", "circulate_market_value": "103794909000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "603030", "name": "全筑股份", "hot_rank": 48, "hot_rank_chg": 19, "stock_cnt": 5872, "price": "3.13", "change": "-10.06", "market_id": "17", "circulate_market_value": "4122001900.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "跨境电商", "change_pct": -3.49}, {"name": "长三角一体化", "change_pct": -1.99}, {"name": "强势人气股", "change_pct": -3.46}, {"name": "装修装饰", "change_pct": -4.23}, {"name": "装配式建筑", "change_pct": -3.95}, {"name": "建筑节能", "change_pct": -4.57}, {"name": "新型城镇化", "change_pct": -4.26}, {"name": "光刻机（胶）", "change_pct": -4.85}, {"name": "旧改", "change_pct": -3.77}]}, {"code": "002281", "name": "光迅科技", "hot_rank": 49, "hot_rank_chg": -22, "stock_cnt": 5872, "price": "112.00", "change": "-9.46", "market_id": "33", "circulate_market_value": "88035332000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "300502", "name": "新易盛", "hot_rank": 50, "hot_rank_chg": -39, "stock_cnt": 5872, "price": "196.50", "change": "-8.24", "market_id": "33", "circulate_market_value": "246553220000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600171", "name": "上海贝岭", "hot_rank": 51, "hot_rank_chg": 43, "stock_cnt": 5872, "price": "21.63", "change": "10.02", "market_id": "17", "circulate_market_value": "15334011000.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "模拟芯片"}, {"code": "600715", "name": "文投控股", "hot_rank": 52, "hot_rank_chg": 32, "stock_cnt": 5872, "price": "2.23", "change": "-10.08", "market_id": "17", "circulate_market_value": "6383090100.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "手游", "change_pct": -4.56}, {"name": "强势人气股", "change_pct": -3.46}, {"name": "游戏", "change_pct": -5.1}, {"name": "影视", "change_pct": -5.36}, {"name": "低价股", "change_pct": -3.95}, {"name": "国企改革", "change_pct": -3.09}, {"name": "短剧/互动影游", "change_pct": -5.17}, {"name": "AI视频", "change_pct": -4.78}]}, {"code": "003029", "name": "吉大正元", "hot_rank": 53, "hot_rank_chg": -4, "stock_cnt": 5872, "price": "21.88", "change": "6.78", "market_id": "33", "circulate_market_value": "3841756900.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002148", "name": "北纬科技", "hot_rank": 54, "hot_rank_chg": 0, "stock_cnt": 5872, "price": "8.99", "change": "-10.01", "market_id": "33", "circulate_market_value": "4054729200.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "车联网/车路云", "change_pct": -3.33}, {"name": "手游", "change_pct": -4.56}, {"name": "强势人气股", "change_pct": -3.46}, {"name": "游戏", "change_pct": -5.1}, {"name": "物联网", "change_pct": -3.41}, {"name": "机器人", "change_pct": -4.31}, {"name": "无人机", "change_pct": -3.85}, {"name": "国产芯片", "change_pct": -3.58}, {"name": "5G消息/RCS", "change_pct": -4.32}, {"name": "低空经济", "change_pct": -3.92}, {"name": "无人物流车", "change_pct": -3.72}]}, {"code": "002889", "name": "东方嘉盛", "hot_rank": 55, "hot_rank_chg": 73, "stock_cnt": 5872, "price": "15.33", "change": "9.97", "market_id": "33", "circulate_market_value": "3852192200.00", "change_type": "1", "change_section": "3", "change_days": "2", "change_reason": "光刻机保税维修"}, {"code": "000409", "name": "云鼎科技", "hot_rank": 56, "hot_rank_chg": 87, "stock_cnt": 5872, "price": "10.48", "change": "4.80", "market_id": "33", "circulate_market_value": "6189028900.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "国产软件", "change_pct": -3.28}, {"name": "5G", "change_pct": -4.82}, {"name": "强势人气股", "change_pct": -3.46}, {"name": "人工智能", "change_pct": -3.79}, {"name": "云计算数据中心", "change_pct": -4.11}, {"name": "北斗导航", "change_pct": -3.62}, {"name": "军民融合", "change_pct": -4.18}, {"name": "山东国企改革", "change_pct": -4.03}, {"name": "军工", "change_pct": -3.84}, {"name": "智能制造", "change_pct": -4.02}, {"name": "工业互联网", "change_pct": -3.34}, {"name": "数字经济", "change_pct": -3.11}, {"name": "腾讯概念股", "change_pct": -3.71}, {"name": "华为昇腾", "change_pct": -3.06}, {"name": "东数西算/算力", "change_pct": -3.78}, {"name": "数据要素", "change_pct": -3.1}, {"name": "国企改革", "change_pct": -3.09}, {"name": "华为鸿蒙", "change_pct": -2.98}, {"name": "华为产业链", "change_pct": -4.04}, {"name": "煤矿安全", "change_pct": -3.31}, {"name": "时空大数据", "change_pct": -3.81}, {"name": "AI大模型/智能体", "change_pct": -3.43}, {"name": "智能电网", "change_pct": -3.7}, {"name": "多模态", "change_pct": -3.78}]}, {"code": "002959", "name": "小熊电器", "hot_rank": 57, "hot_rank_chg": 107, "stock_cnt": 5872, "price": "38.45", "change": "10.01", "market_id": "33", "circulate_market_value": "5375094300.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "小家电"}, {"code": "300339", "name": "润和软件", "hot_rank": 58, "hot_rank_chg": -39, "stock_cnt": 5872, "price": "42.40", "change": "0.95", "market_id": "33", "circulate_market_value": "32973915000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "000678", "name": "襄阳轴承", "hot_rank": 60, "hot_rank_chg": -13, "stock_cnt": 5872, "price": "16.69", "change": "-9.98", "market_id": "33", "circulate_market_value": "7670920900.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600036", "name": "招商银行", "hot_rank": 61, "hot_rank_chg": 161, "stock_cnt": 5872, "price": "42.18", "change": "0.31", "market_id": "17", "circulate_market_value": "870128880000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "300750", "name": "宁德时代", "hot_rank": 62, "hot_rank_chg": -14, "stock_cnt": 5872, "price": "205.02", "change": "-3.13", "market_id": "33", "circulate_market_value": "873511710000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002460", "name": "赣锋锂业", "hot_rank": 63, "hot_rank_chg": 217, "stock_cnt": 5872, "price": "33.00", "change": "-5.71", "market_id": "33", "circulate_market_value": "39963353000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "300324", "name": "旋极信息", "hot_rank": 64, "hot_rank_chg": -39, "stock_cnt": 5872, "price": "6.37", "change": "4.25", "market_id": "33", "circulate_market_value": "10892593900.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "泛在电力物联网", "change_pct": -3.2}, {"name": "数字孪生", "change_pct": -3.62}, {"name": "半导体", "change_pct": -4.39}, {"name": "国产软件", "change_pct": -3.28}, {"name": "人工智能", "change_pct": -3.79}, {"name": "网络安全", "change_pct": -2.0}, {"name": "云计算数据中心", "change_pct": -4.11}, {"name": "大飞机", "change_pct": -3.6}, {"name": "北斗导航", "change_pct": -3.62}, {"name": "军民融合", "change_pct": -4.18}, {"name": "京津冀", "change_pct": -3.32}, {"name": "物联网", "change_pct": -3.41}, {"name": "大数据", "change_pct": -2.94}, {"name": "智慧城市", "change_pct": -3.67}, {"name": "电子发票", "change_pct": -3.55}, {"name": "军工", "change_pct": -3.84}, {"name": "无人机", "change_pct": -3.85}, {"name": "智能制造", "change_pct": -4.02}, {"name": "工业互联网", "change_pct": -3.34}, {"name": "独角兽", "change_pct": 0.85}, {"name": "数字经济", "change_pct": -3.11}, {"name": "国产芯片", "change_pct": -3.58}, {"name": "腾讯概念股", "change_pct": -3.71}, {"name": "信创", "change_pct": -2.57}, {"name": "BIPV概念", "change_pct": -3.89}, {"name": "航天", "change_pct": -4.58}, {"name": "数字人民币", "change_pct": -1.63}, {"name": "智慧政务", "change_pct": -2.95}, {"name": "医疗信息化", "change_pct": -3.3}, {"name": "云游戏", "change_pct": -4.44}, {"name": "华为产业链", "change_pct": -4.04}, {"name": "物理AI", "change_pct": -4.49}, {"name": "时空大数据", "change_pct": -3.81}, {"name": "AI算力芯片", "change_pct": -1.53}, {"name": "军工信息化", "change_pct": -2.89}, {"name": "财税改革", "change_pct": -2.87}, {"name": "区块链", "change_pct": -2.55}]}, {"code": "605018", "name": "长华集团", "hot_rank": 66, "hot_rank_chg": 140, "stock_cnt": 5872, "price": "13.06", "change": "10.03", "market_id": "17", "circulate_market_value": "6139059300.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "人形机器人"}, {"code": "601398", "name": "工商银行", "hot_rank": 67, "hot_rank_chg": -15, "stock_cnt": 5872, "price": "9.16", "change": "0.88", "market_id": "17", "circulate_market_value": "2469647900000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "社保重仓", "change_pct": -2.59}, {"name": "高股息", "change_pct": -0.7}, {"name": "银行", "change_pct": 0.4}, {"name": "白马股", "change_pct": -0.43}, {"name": "破净股", "change_pct": -2.77}, {"name": "大金融", "change_pct": -0.35}]}, {"code": "600186", "name": "莲花控股", "hot_rank": 68, "hot_rank_chg": -7, "stock_cnt": 5872, "price": "10.22", "change": "-7.59", "market_id": "17", "circulate_market_value": "18284993000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "调味品", "change_pct": -2.65}, {"name": "纯碱", "change_pct": -4.95}, {"name": "食品", "change_pct": -2.47}, {"name": "土壤修复", "change_pct": -4.45}, {"name": "东数西算/算力", "change_pct": -3.78}, {"name": "OpenClaw概念", "change_pct": -1.81}, {"name": "算力租赁", "change_pct": -4.22}, {"name": "DeepSeek概念股", "change_pct": -3.53}]}, {"code": "688629", "name": "华丰科技", "hot_rank": 69, "hot_rank_chg": -10, "stock_cnt": 5872, "price": "147.20", "change": "3.12", "market_id": "17", "circulate_market_value": "67858145000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "000417", "name": "合百集团", "hot_rank": 70, "hot_rank_chg": 246, "stock_cnt": 5872, "price": "6.18", "change": "9.96", "market_id": "33", "circulate_market_value": "4814389600.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "百货零售", "xgb_concepts": [{"name": "跨境电商", "change_pct": -3.49}, {"name": "新零售", "change_pct": -3.79}, {"name": "人工智能", "change_pct": -3.79}, {"name": "安徽国企改革", "change_pct": -2.97}, {"name": "充电桩", "change_pct": -4.24}, {"name": "直播/短视频", "change_pct": -4.24}, {"name": "冷链", "change_pct": -3.35}, {"name": "新能源汽车", "change_pct": -4.52}, {"name": "破净股", "change_pct": -2.77}, {"name": "国企改革", "change_pct": -3.09}, {"name": "地摊经济", "change_pct": -3.45}, {"name": "首发经济", "change_pct": -3.54}]}, {"code": "600825", "name": "新华传媒", "hot_rank": 71, "hot_rank_chg": 44, "stock_cnt": 5872, "price": "9.99", "change": "-10.00", "market_id": "17", "circulate_market_value": "10438429600.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "资产重组", "change_pct": -4.78}, {"name": "上海国企改革", "change_pct": -2.42}, {"name": "独角兽", "change_pct": 0.85}, {"name": "传媒", "change_pct": -4.3}, {"name": "国企改革", "change_pct": -3.09}]}, {"code": "600584", "name": "长电科技", "hot_rank": 72, "hot_rank_chg": -14, "stock_cnt": 5872, "price": "58.50", "change": "-3.94", "market_id": "17", "circulate_market_value": "104680752000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002026", "name": "山东威达", "hot_rank": 73, "hot_rank_chg": 158, "stock_cnt": 5872, "price": "16.08", "change": "9.99", "market_id": "33", "circulate_market_value": "7083142100.00", "change_type": "1", "change_section": "5", "change_days": "3", "change_reason": "机器人"}, {"code": "600619", "name": "海立股份", "hot_rank": 75, "hot_rank_chg": -5, "stock_cnt": 5872, "price": "16.72", "change": "3.66", "market_id": "17", "circulate_market_value": "13195002600.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "603919", "name": "金徽酒", "hot_rank": 76, "hot_rank_chg": 82, "stock_cnt": 5872, "price": "17.20", "change": "9.97", "market_id": "17", "circulate_market_value": "8724871900.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "白酒"}, {"code": "002407", "name": "多氟多", "hot_rank": 77, "hot_rank_chg": -51, "stock_cnt": 5872, "price": "21.37", "change": "-9.98", "market_id": "33", "circulate_market_value": "23099224000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "603366", "name": "日出东方", "hot_rank": 78, "hot_rank_chg": 49, "stock_cnt": 5872, "price": "9.30", "change": "2.09", "market_id": "17", "circulate_market_value": "7561347300.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "强势人气股", "change_pct": -3.46}, {"name": "充电桩", "change_pct": -4.24}, {"name": "光伏", "change_pct": -4.77}, {"name": "新能源汽车", "change_pct": -4.52}, {"name": "家电", "change_pct": -3.31}, {"name": "储能", "change_pct": -4.07}, {"name": "独角兽", "change_pct": 0.85}, {"name": "热泵", "change_pct": -3.94}, {"name": "厨卫家电", "change_pct": -3.09}, {"name": "华为产业链", "change_pct": -4.04}]}, {"code": "600467", "name": "好当家", "hot_rank": 79, "hot_rank_chg": 3, "stock_cnt": 5872, "price": "3.31", "change": "-8.31", "market_id": "17", "circulate_market_value": "4835891100.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "中药", "change_pct": -3.11}, {"name": "强势人气股", "change_pct": -3.46}, {"name": "冷链", "change_pct": -3.35}, {"name": "医药", "change_pct": -3.57}, {"name": "食品", "change_pct": -2.47}, {"name": "食品安全", "change_pct": -4.28}, {"name": "预制菜", "change_pct": -2.62}, {"name": "水产养殖", "change_pct": -1.54}, {"name": "海洋经济", "change_pct": -3.95}]}, {"code": "601899", "name": "紫金矿业", "hot_rank": 80, "hot_rank_chg": 11, "stock_cnt": 5872, "price": "24.05", "change": "-2.63", "market_id": "17", "circulate_market_value": "495473130000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600571", "name": "信雅达", "hot_rank": 81, "hot_rank_chg": 124, "stock_cnt": 5872, "price": "10.69", "change": "9.98", "market_id": "17", "circulate_market_value": "4893365700.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "量子安全", "xgb_concepts": [{"name": "跨境电商", "change_pct": -3.49}, {"name": "国产软件", "change_pct": -3.28}, {"name": "金融科技", "change_pct": -2.16}, {"name": "人工智能", "change_pct": -3.79}, {"name": "移动支付", "change_pct": -1.47}, {"name": "大数据", "change_pct": -2.94}, {"name": "独角兽", "change_pct": 0.85}, {"name": "数字经济", "change_pct": -3.11}, {"name": "信创", "change_pct": -2.57}, {"name": "跨境支付", "change_pct": -0.66}, {"name": "华为产业链", "change_pct": -4.04}, {"name": "AI大模型/智能体", "change_pct": -3.43}, {"name": "量子计算", "change_pct": -0.54}, {"name": "征信概念", "change_pct": -0.24}, {"name": "区块链", "change_pct": -2.55}]}, {"code": "000333", "name": "美的集团", "hot_rank": 82, "hot_rank_chg": 63, "stock_cnt": 5872, "price": "93.56", "change": "3.58", "market_id": "33", "circulate_market_value": "644358280000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002724", "name": "海洋王", "hot_rank": 83, "hot_rank_chg": -6, "stock_cnt": 5872, "price": "10.29", "change": "3.31", "market_id": "33", "circulate_market_value": "5835789700.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "石墨烯", "change_pct": -5.28}, {"name": "军民融合", "change_pct": -4.18}, {"name": "物联网", "change_pct": -3.41}, {"name": "LED", "change_pct": -4.48}, {"name": "军工", "change_pct": -3.84}, {"name": "智慧灯杆", "change_pct": -3.84}, {"name": "海洋经济", "change_pct": -3.95}]}, {"code": "002708", "name": "光洋股份", "hot_rank": 84, "hot_rank_chg": -18, "stock_cnt": 5872, "price": "27.06", "change": "2.50", "market_id": "33", "circulate_market_value": "14551113000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600641", "name": "先导基电", "hot_rank": 85, "hot_rank_chg": -28, "stock_cnt": 5872, "price": "33.15", "change": "-3.18", "market_id": "17", "circulate_market_value": "30850382000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002081", "name": "金螳螂", "hot_rank": 86, "hot_rank_chg": -14, "stock_cnt": 5872, "price": "4.48", "change": "-8.38", "market_id": "33", "circulate_market_value": "11883426600.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "强势人气股", "change_pct": -3.46}, {"name": "装修装饰", "change_pct": -4.23}, {"name": "装配式建筑", "change_pct": -3.95}, {"name": "破净股", "change_pct": -2.77}, {"name": "航天", "change_pct": -4.58}, {"name": "旧改", "change_pct": -3.77}]}, {"code": "000823", "name": "超声电子", "hot_rank": 87, "hot_rank_chg": -24, "stock_cnt": 5872, "price": "20.07", "change": "-7.81", "market_id": "33", "circulate_market_value": "11940288600.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002594", "name": "比亚迪", "hot_rank": 88, "hot_rank_chg": 38, "stock_cnt": 5872, "price": "72.20", "change": "-1.86", "market_id": "33", "circulate_market_value": "251766360000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "603960", "name": "克来机电", "hot_rank": 89, "hot_rank_chg": -1, "stock_cnt": 5872, "price": "18.35", "change": "-10.01", "market_id": "17", "circulate_market_value": "4811331500.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "603324", "name": "盛剑科技", "hot_rank": 90, "hot_rank_chg": 17, "stock_cnt": 5872, "price": "31.67", "change": "-10.00", "market_id": "17", "circulate_market_value": "4619969600.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "300394", "name": "天孚通信", "hot_rank": 91, "hot_rank_chg": -70, "stock_cnt": 5872, "price": "140.20", "change": "-11.52", "market_id": "33", "circulate_market_value": "152592000000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002017", "name": "东信和平", "hot_rank": 92, "hot_rank_chg": -18, "stock_cnt": 5872, "price": "13.89", "change": "6.76", "market_id": "33", "circulate_market_value": "8058594500.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "000988", "name": "华工科技", "hot_rank": 93, "hot_rank_chg": -10, "stock_cnt": 5872, "price": "73.25", "change": "-6.39", "market_id": "33", "circulate_market_value": "73615199000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "603083", "name": "剑桥科技", "hot_rank": 94, "hot_rank_chg": -48, "stock_cnt": 5872, "price": "106.76", "change": "-9.83", "market_id": "17", "circulate_market_value": "29421815000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "688836", "name": "宇树科技", "hot_rank": 95, "hot_rank_chg": -61, "stock_cnt": 5872, "price": "708.98", "change": "-4.83", "market_id": "17", "circulate_market_value": "21331592000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600206", "name": "有研新材", "hot_rank": 96, "hot_rank_chg": -51, "stock_cnt": 5872, "price": "41.82", "change": "-7.25", "market_id": "17", "circulate_market_value": "35402860000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600487", "name": "亨通光电", "hot_rank": 97, "hot_rank_chg": -53, "stock_cnt": 5872, "price": "39.99", "change": "-6.13", "market_id": "17", "circulate_market_value": "98121314000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "603986", "name": "兆易创新", "hot_rank": 98, "hot_rank_chg": -70, "stock_cnt": 5872, "price": "231.89", "change": "-3.75", "market_id": "17", "circulate_market_value": "155532870000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "000889", "name": "中嘉博创", "hot_rank": 99, "hot_rank_chg": 6, "stock_cnt": 5872, "price": "4.07", "change": "-9.96", "market_id": "33", "circulate_market_value": "3540083800.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "金融科技", "change_pct": -2.16}, {"name": "强势人气股", "change_pct": -3.46}, {"name": "5G消息/RCS", "change_pct": -4.32}, {"name": "华为产业链", "change_pct": -4.04}, {"name": "Kimi概念", "change_pct": -4.62}, {"name": "智谱AI", "change_pct": -3.36}, {"name": "区块链", "change_pct": -2.55}]}, {"code": "000858", "name": "五粮液", "hot_rank": 100, "hot_rank_chg": 14, "stock_cnt": 5872, "price": "74.46", "change": "0.55", "market_id": "33", "circulate_market_value": "289017490000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}];
const LIMIT_UP_POOL = [];
const RISK_STOCKS = {"688130": "[立案调查] 晶华微：晶华微关于立案调查进展暨风险提示公告", "688613": "[立案调查] 奥精医疗：奥精医疗：关于立案调查进展暨风险提示公告", "920964": "[立案调查] [临时公告]润农节水:关于公司董事、常务副总经理被立案调查和留置的公告", "524990": "[立案调查] 26宏桂02：申万宏源证券有限公司关于广西宏桂资本运营集团有限公司高级管理人员被", "524505": "[立案调查] 25宏桂01：申万宏源证券有限公司关于广西宏桂资本运营集团有限公司高级管理人员被", "524784": "[立案调查] 26宏桂01：申万宏源证券有限公司关于广西宏桂资本运营集团有限公司高级管理人员被", "524583": "[立案调查] 25宏桂02：申万宏源证券有限公司关于广西宏桂资本运营集团有限公司高级管理人员被", "300347": "[立案调查] 泰格医药：关于公司实际控制人被中国证券监督管理委员会立案调查的进展公告", "688121": "[立案调查] *ST卓然：关于公司立案调查进展暨退市风险提示公告", "002731": "[立案调查] *ST萃华：关于立案调查进展暨未在规定期限内披露定期报告暨股票可能被终止上市的第", "603922": "[立案调查] ST金鸿顺：金鸿顺关于立案调查进展暨风险提示公告", "603199": "[立案调查] 九华旅游：九华旅游关于副总经理被立案审查调查并留置的公告", "301139": "[立案调查] 元道通信：关于立案调查进展暨风险提示的公告", "688496": "[立案调查] 清越科技：清越科技关于立案调查进展暨风险提示公告", "603008": "[立案调查] 喜临门：喜临门健康睡眠科技股份公司关于立案调查进展暨风险提示公告", "524341": "[立案调查] 25蓉环KV2：东方金诚国际信用评估有限公司关于成都环境投资集团有限公司副董事长", "524488": "[立案调查] 25蓉环YK1：东方金诚国际信用评估有限公司关于成都环境投资集团有限公司副董事长", "920305": "[立案调查] [临时公告]*ST云创:关于公司股票可能被终止上市暨立案调查进展的第六次风险提示", "000638": "[立案调查] *ST万方：关于立案调查进展暨风险提示公告", "524256": "[立案调查] 25蓉环G1：关于成都环境投资集团有限公司副董事长、董事会秘书接受立案调查与留置", "524697": "[立案调查] 26蓉环V1：关于成都环境投资集团有限公司副董事长、董事会秘书接受立案调查与留置", "920370": "[立案调查] [临时公告]新安洁:关于董事长被立案调查和留置的公告", "603169": "[立案调查] 兰石重装：兰石重装关于公司副总经理被留置并立案调查的公告", "300391": "[立案调查] *ST长药：关于立案调查进展暨风险提示公告", "300344": "[立案调查] ST立方：关于立案调查事项进展暨风险提示的公告", "600581": "[立案调查] 八一钢铁：八一钢铁关于中国证券监督管理委员会对控股股东立案调查的公告", "603388": "[立案调查] *ST元成：元成环境股份有限公司关于立案调查进展暨风险提示公告", "300379": "[立案调查] *ST东通：关于立案调查进展暨风险提示公告", "688692": "[立案调查] 达梦数据：关于公司董事兼高级副总经理被立案调查的公告", "000851": "[立案调查] *ST高鸿：关于立案调查进展暨风险提示公告", "300900": "[立案调查] 广联航空：中证鹏元关于关注广联航空工业股份有限公司控股股东、实际控制人、董事长被", "300276": "[立案调查] 三丰智能：关于公司董事被立案调查的公告", "600200": "[立案调查] *ST苏吴：江苏吴中医药发展股份有限公司关于立案调查进展暨风险提示公告", "920023": "[行政处罚事先告知书] [临时公告]*ST田野:关于公司及相关当事人收到中国证券监督管理委员会广西监管局", "148759": "[行政处罚事先告知书] 24天材K3：中信证券股份有限公司关于天山材料股份有限公司及相关当事人收到《行政", "000877": "[行政处罚事先告知书] 天山股份：中信证券股份有限公司关于天山材料股份有限公司及相关当事人收到《行政处罚", "148712": "[行政处罚事先告知书] 24天山K1：中信证券股份有限公司关于天山材料股份有限公司及相关当事人收到《行政", "600476": "[行政处罚事先告知书] *ST湘邮：湖南湘邮科技股份有限公司关于收到中国证券监督管理委员会湖南监管局《行", "002963": "[行政处罚事先告知书] 豪尔赛：关于收到《行政处罚事先告知书》的公告", "300663": "[行政处罚事先告知书] 科蓝软件：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "000820": "[行政处罚事先告知书] 神雾节能：关于收到《行政处罚事先告知书》的公告", "688225": "[行政处罚事先告知书] 亚信集团：关于公司财务总监因非本公司事项收到行政处罚事先告知书暨辞去职务的公告", "300670": "[行政处罚事先告知书] 大烨智能：关于收到《行政处罚事先告知书》的公告", "300500": "[行政处罚事先告知书] 启迪设计：关于收到中国证券监督管理委员会江苏监管局《行政处罚事先告知书》的公告", "301030": "[行政处罚事先告知书] *ST仕净：关于收到《行政处罚事先告知书》的公告", "688033": "[行政处罚事先告知书] *ST天宜：关于公司收到中国证券监督管理委员会北京监管局《行政处罚事先告知书》的", "000892": "[行政处罚事先告知书] 欢瑞世纪：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "920249": "[行政处罚事先告知书] [临时公告]利尔达:关于公司及相关当事人收到中国证券监督管理委员会浙江监管局行政", "000593": "[行政处罚事先告知书] 德龙汇能：关于公司董事长因非本公司事项收到《行政处罚事先告知书》的公告", "002855": "[行政处罚事先告知书] 捷荣技术：关于收到《行政处罚事先告知书》的补充公告", "300169": "[行政处罚事先告知书] 天晟新材：关于收到《行政处罚事先告知书》的公告", "603599": "[行政处罚事先告知书] 广信股份：关于控股股东收到行政处罚事先告知书的公告", "002535": "[行政处罚事先告知书] 林州重机：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "002717": "[行政处罚事先告知书] *ST岭南：关于收到万安县住房和城乡建设局《行政处罚事先告知书》的公告", "600095": "[行政处罚事先告知书] 湘财股份：湘财股份关于子公司收到中国证券监督管理委员会湖南监管局行政处罚事先告知", "002670": "[行政处罚事先告知书] 国盛证券：关于公司及相关当事人收到《行政处罚事先告知书》及《行政监管措施事先告知", "000909": "[行政处罚事先告知书] *ST数源：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "002424": "[行政处罚事先告知书] ST百灵：关于实际控制人收到《行政处罚事先告知书》的公告", "603828": "[行政处罚事先告知书] *ST利达：柯利达关于收到中国证券监督管理委员会江苏监管局《行政处罚事先告知书》", "603363": "[行政处罚事先告知书] 傲农生物：福建傲农生物科技集团股份有限公司关于公司及相关当事人收到中国证券监督管", "301117": "[行政处罚事先告知书] 佳缘科技：关于收到《行政处罚事先告知书》的公告", "600080": "[行政处罚事先告知书] ST金花：金花企业（集团）股份有限公司关于公司董事长收到中国证券监督管理委员会陕", "600299": "[行政处罚事先告知书] 安迪苏：安迪苏关于公司副总经理因非本公司事项收到行政处罚事先告知书的公告", "002779": "[行政处罚事先告知书] 中坚科技：关于收到中国证券监督管理委员会浙江监管局行政处罚事先告知书的公告", "300152": "[行政处罚事先告知书] *ST动力：关于公司及相关人员收到河北监管局行政处罚事先告知书的公告", "603773": "[行政处罚事先告知书] 沃格光电：江西沃格光电集团股份有限公司关于控股股东、实际控制人及持股5%以上股东", "002536": "[行政处罚事先告知书] 飞龙股份：关于独立董事因非本公司事项收到《行政处罚事先告知书》的公告", "002108": "[行政处罚事先告知书] 沧州明珠：沧州明珠关于独立董事因非本公司事项收到《行政处罚事先告知书》的公告", "600530": "[行政处罚事先告知书] 交大昂立：关于收到《行政处罚事先告知书》的公告", "600439": "[行政处罚事先告知书] 瑞贝卡：关于收到《行政处罚事先告知书》的公告", "603300": "[行政处罚事先告知书] 海南华铁：浙江海控南科华铁数智科技股份有限公司关于收到《行政处罚事先告知书》的公", "300278": "[行政处罚事先告知书] 华昌达：关于公司董事长因非本公司事项收到《行政处罚事先告知书》的公告", "603717": "[行政处罚事先告知书] 天域生物：关于实际控制人收到中国证券监督管理委员会行政处罚事先告知书的公告", "000911": "[行政处罚事先告知书] *ST广糖：广西农投糖业集团股份有限公司关于公司及相关当事人收到《行政处罚事先告", "002528": "[行政处罚事先告知书] *ST英飞：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "600735": "[行政处罚事先告知书] ST新华锦：新华锦关于收到《行政处罚事先告知书》的公告", "300716": "[行政处罚事先告知书] *ST泉为：关于收到《行政处罚事先告知书》的公告", "002759": "[行政处罚事先告知书] 天际股份：关于收到《行政处罚事先告知书》的公告", "002342": "[行政处罚事先告知书] 巨力索具：关于收到中国证券监督管理委员会河北监管局《行政处罚事先告知书》的公告", "600525": "[行政处罚事先告知书] ST长园：关于收到《行政处罚事先告知书》的公告", "300087": "[行政处罚事先告知书] 荃银高科：关于收到《行政处罚事先告知书》的公告", "688793": "[行政处罚事先告知书] 倍轻松：关于实际控制人收到《行政处罚事先告知书》的公告", "002217": "[行政处罚事先告知书] 合力泰：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "300096": "[行政处罚事先告知书] ST易联众：关于收到《行政处罚事先告知书》的公告", "688189": "[行政处罚事先告知书] 南新制药：关于收到《行政处罚事先告知书》的公告", "300831": "[行政处罚事先告知书] 派瑞股份：关于收到《行政处罚事先告知书》的公告", "000716": "[行政处罚事先告知书] 黑芝麻：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "603733": "[行政处罚事先告知书] 仙鹤股份：仙鹤股份有限公司关于实际控制人之一收到行政处罚事先告知书的公告", "605199": "[行政处罚事先告知书] ST葫芦娃：葫芦娃关于收到中国证券监督管理委员会海南监管局《行政处罚事先告知书》", "600850": "[行政处罚事先告知书] 电科数字：中电科数字技术股份有限公司关于收到中国证券监督管理委员会上海监管局《行", "300163": "[行政处罚事先告知书] 先锋新材：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "002193": "[行政处罚事先告知书] 如意集团：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "601718": "[行政处罚事先告知书] 际华集团：际华集团关于收到中国证券监督管理委员会行政处罚事先告知书的公告", "600157": "[行政处罚事先告知书] 永泰能源：永泰能源集团股份有限公司关于公司实际控制人因非本公司事项收到中国证券监", "300201": "[行政处罚事先告知书] 海伦哲：关于第一大股东之控股股东及其实际控制人因非本公司事项收到《行政处罚事先告", "000567": "[行政处罚事先告知书] 海德股份：关于公司及相关人员收到《行政处罚事先告知书》的公告", "601212": "[行政处罚事先告知书] 白银有色：白银有色集团股份有限公司关于公司董事长因非本公司事项收到《行政处罚事先", "688270": "[行政处罚事先告知书] 臻镭科技：浙江臻镭科技股份有限公司关于收到《行政处罚事先告知书》的公告", "603377": "[行政处罚事先告知书] ST东时：关于实际控制人收到北京证监局《行政处罚事先告知书》的公告", "300205": "[行政处罚事先告知书] *ST天喻：关于收到中国证券监督管理委员会湖北监管局《行政处罚事先告知书》的公告", "600082": "[行政处罚事先告知书] 海泰发展：天津海泰科技发展股份有限公司关于收到中国证券监督管理委员会天津监管局《", "600599": "[行政处罚事先告知书] *ST熊猫：*ST熊猫关于收到中国证监会湖南监管局《行政处罚事先告知书》的公告", "600759": "[行政处罚事先告知书] 洲际油气：洲际油气股份有限公司关于公司股东收到行政处罚事先告知书的公告", "002598": "[行政处罚事先告知书] 山东章鼓：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "300081": "[行政处罚事先告知书] 恒信东方：关于收到中国证券监督管理委员会北京监管局《行政处罚事先告知书》的公告", "002159": "[行政处罚事先告知书] 三特索道：关于公司及相关责任人收到《行政处罚事先告知书》的公告", "002538": "[行政处罚事先告知书] 司尔特：关于公司及相关当事人收到中国证监会安徽监管局《行政处罚及市场禁入事先告知", "600481": "[行政处罚事先告知书] 双良节能：双良节能系统股份有限公司关于公司及控股股东收到行政处罚事先告知书的公告", "688209": "[行政处罚事先告知书] 英集芯：英集芯关于收到《行政处罚事先告知书》的公告", "300209": "[行政处罚事先告知书] 行云科技：关于股东收到《行政处罚事先告知书》的公告", "603789": "[行政处罚事先告知书] *ST星农：*ST星农关于收到《行政处罚事先告知书》的公告", "300796": "[行政处罚事先告知书] 贝斯美：关于实际控制人收到《行政处罚事先告知书》的公告", "601162": "[行政处罚事先告知书] 天风证券：天风证券股份有限公司关于收到中国证券监督管理委员会福建监管局《行政处罚", "300111": "[行政处罚事先告知书] 向日葵：关于收到《行政处罚事先告知书》的公告", "603398": "[行政处罚事先告知书] *ST沐邦：江西沐邦高科股份有限公司关于公司及相关当事人收到《行政处罚事先告知书", "688575": "[行政处罚事先告知书] 亚辉龙：关于收到行政处罚事先告知书的公告", "600753": "[行政处罚事先告知书] *ST海钦：海钦股份关于收到《行政处罚事先告知书》的公告", "002512": "[行政处罚事先告知书] 达华智能：关于收到中国证券监督管理委员会福建监管局《行政处罚事先告知书》的公告", "688005": "[行政处罚事先告知书] 容百科技：关于收到《行政处罚事先告知书》的公告", "603421": "[行政处罚事先告知书] 鼎信通讯：鼎信通讯关于公司董事兼副总经理收到行政处罚事先告知书的公告"};