const UPDATE_TIME = "2026-12-04 22:58";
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
    "etfName": "云计算ETF",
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
    "name": "华为鲲鹏",
    "rise": -2.5,
    "rate": 0,
    "tag": "8家涨停",
    "hotTag": "5天3次上榜",
    "rankChg": 0,
    "etfName": "金融科技ETF",
    "code": "885980"
  },
  {
    "name": "白酒概念",
    "rise": -0.84,
    "rate": 0,
    "tag": "1家涨停",
    "hotTag": "5天3次上榜",
    "rankChg": 1,
    "etfName": "食品饮料ETF",
    "code": "885525"
  },
  {
    "name": "光刻机",
    "rise": -3.5,
    "rate": 0,
    "tag": "2家涨停",
    "hotTag": "10天9次上榜",
    "rankChg": -1,
    "etfName": "半导体设备ETF",
    "code": "886054"
  },
  {
    "name": "芯片概念",
    "rise": -4.48,
    "rate": 0,
    "tag": "12家涨停",
    "hotTag": "连续54天上榜",
    "rankChg": 0,
    "etfName": "半导体ETF",
    "code": "885756"
  },
  {
    "name": "创新药",
    "rise": -3.24,
    "rate": 0,
    "tag": "",
    "hotTag": "连续174天上榜",
    "rankChg": 0,
    "etfName": "科创创新药ETF",
    "code": "886015"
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
    "name": "机器人概念",
    "rise": -4.19,
    "rate": 0,
    "tag": "6家涨停",
    "hotTag": "连续35天上榜",
    "rankChg": 1,
    "etfName": "机器人ETF",
    "code": "885517"
  },
  {
    "name": "黄金概念",
    "rise": -4.31,
    "rate": 0,
    "tag": "1家涨停",
    "hotTag": "10天8次上榜",
    "rankChg": -1,
    "etfName": "黄金股ETF",
    "code": "885530"
  },
  {
    "name": "超级品牌",
    "rise": -0.65,
    "rate": 0,
    "tag": "",
    "hotTag": "",
    "rankChg": 1,
    "etfName": "食品饮料ETF",
    "code": "885761"
  },
  {
    "name": "存储芯片",
    "rise": -4.42,
    "rate": 0,
    "tag": "2家涨停",
    "hotTag": "连续297天上榜",
    "rankChg": -1,
    "etfName": "集成电路ETF",
    "code": "886042"
  },
  {
    "name": "共封装光学(CPO)",
    "rise": -5.52,
    "rate": 0,
    "tag": "2家涨停",
    "hotTag": "连续344天上榜",
    "rankChg": 0,
    "etfName": "创业板人工智能ETF",
    "code": "886033"
  },
  {
    "name": "商业航天",
    "rise": -4.35,
    "rate": 0,
    "tag": "6家涨停",
    "hotTag": "连续273天上榜",
    "rankChg": 0,
    "etfName": "卫星ETF",
    "code": "886078"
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
    "name": "PCB概念",
    "rise": -5.84,
    "rate": 0,
    "tag": "",
    "hotTag": "连续167天上榜",
    "rankChg": 0,
    "etfName": "电子ETF",
    "code": "885959"
  }
];
const THS_EVENTS = [
  {
    "title": "白酒板块集体反弹 贵州茅台收复1500元创近10个月新高",
    "desc": "",
    "heat": 320724,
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
    "heat": 184487,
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
    "heat": 149048,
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
    "heat": 61226,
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
    "heat": 60005,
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
    "heat": 57955,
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
    "title": "闪迪CEO：数据中心占NAND总需求50%，2027年预计达60%",
    "desc": "",
    "heat": 53501,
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
  },
  {
    "title": "荷兰批评美拟进一步限制阿斯麦对华出口",
    "desc": "",
    "heat": 53164,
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
    "title": "金银跳水！非农前夜市场押注美联储加息，特朗普称就业或强劲并呼吁降息",
    "desc": "",
    "heat": 46731,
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
        "chg": 9.964413
      }
    ]
  },
  {
    "title": "消息称特斯拉与 SpaceX 加速合并谈判，力争圣诞节前宣布交易",
    "desc": "",
    "heat": 34542,
    "direction": "并购重组",
    "themes": [
      "股权转让(并购重组)"
    ],
    "stocks": [
      {
        "name": "华升股份",
        "code": "600156",
        "chg": 10.0
      }
    ]
  },
  {
    "title": "A股化工板块多股涨停 机构看好2027年化工行业景气新周期",
    "desc": "",
    "heat": 20040,
    "direction": "特种化工",
    "themes": [
      "特种化工",
      "民爆概念",
      "化学原料"
    ],
    "stocks": [
      {
        "name": "江南化工",
        "code": "002226",
        "chg": 10.029499
      }
    ]
  },
  {
    "title": "马斯克直言“开车睡一觉就到”已接近实现！回应特斯拉FSD入华审批",
    "desc": "",
    "heat": 18833,
    "direction": "无人驾驶",
    "themes": [
      "激光雷达",
      "车载摄像头",
      "HUD抬头显示",
      "线控系统",
      "无人驾驶"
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
    "stock_cnt": 5795,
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
    "stock_cnt": 5795,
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
    "hot_rank": 9,
    "hot_rank_chg": 21,
    "stock_cnt": 5795,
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
    "stock_cnt": 5795,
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
    "stock_cnt": 5795,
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
    "code": "000555",
    "name": "神州信息",
    "hot_rank": 13,
    "hot_rank_chg": 24,
    "stock_cnt": 5795,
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
    "hot_rank": 14,
    "hot_rank_chg": 29,
    "stock_cnt": 5795,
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
    "code": "002197",
    "name": "证通电子",
    "hot_rank": 15,
    "hot_rank_chg": 3,
    "stock_cnt": 5795,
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
    "code": "000530",
    "name": "冰山冷热",
    "hot_rank": 21,
    "hot_rank_chg": -4,
    "stock_cnt": 5795,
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
    "code": "300366",
    "name": "创意信息",
    "hot_rank": 24,
    "hot_rank_chg": 11,
    "stock_cnt": 5795,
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
    "code": "002298",
    "name": "中电鑫龙",
    "hot_rank": 25,
    "hot_rank_chg": 98,
    "stock_cnt": 5795,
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
    "code": "002685",
    "name": "华东重机",
    "hot_rank": 29,
    "hot_rank_chg": 10,
    "stock_cnt": 5795,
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
    "code": "600156",
    "name": "华升股份",
    "hot_rank": 30,
    "hot_rank_chg": 88,
    "stock_cnt": 5795,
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
    "code": "000521",
    "name": "长虹美菱",
    "hot_rank": 31,
    "hot_rank_chg": 150,
    "stock_cnt": 5795,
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
    "code": "600120",
    "name": "浙江东方",
    "hot_rank": 32,
    "hot_rank_chg": 103,
    "stock_cnt": 5795,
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
    "code": "600127",
    "name": "金健米业",
    "hot_rank": 37,
    "hot_rank_chg": 14,
    "stock_cnt": 5795,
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
    "code": "000525",
    "name": "红太阳",
    "hot_rank": 39,
    "hot_rank_chg": -8,
    "stock_cnt": 5795,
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
    "code": "002042",
    "name": "华孚时尚",
    "hot_rank": 41,
    "hot_rank_chg": 192,
    "stock_cnt": 5795,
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
    "code": "002065",
    "name": "东华软件",
    "hot_rank": 43,
    "hot_rank_chg": -10,
    "stock_cnt": 5795,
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
    "hot_rank": 45,
    "hot_rank_chg": -7,
    "stock_cnt": 5795,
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
    "code": "300324",
    "name": "旋极信息",
    "hot_rank": 49,
    "hot_rank_chg": -24,
    "stock_cnt": 5795,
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
    "code": "603030",
    "name": "全筑股份",
    "hot_rank": 55,
    "hot_rank_chg": 12,
    "stock_cnt": 5795,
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
    "hot_rank": 58,
    "hot_rank_chg": 26,
    "stock_cnt": 5795,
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
    "code": "000409",
    "name": "云鼎科技",
    "hot_rank": 61,
    "hot_rank_chg": 82,
    "stock_cnt": 5795,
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
    "code": "600825",
    "name": "新华传媒",
    "hot_rank": 69,
    "hot_rank_chg": 46,
    "stock_cnt": 5795,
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
    "code": "002081",
    "name": "金螳螂",
    "hot_rank": 70,
    "hot_rank_chg": 2,
    "stock_cnt": 5795,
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
    "code": "601398",
    "name": "工商银行",
    "hot_rank": 71,
    "hot_rank_chg": -19,
    "stock_cnt": 5795,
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
    "code": "603366",
    "name": "日出东方",
    "hot_rank": 74,
    "hot_rank_chg": 53,
    "stock_cnt": 5795,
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
    "code": "002148",
    "name": "北纬科技",
    "hot_rank": 75,
    "hot_rank_chg": -21,
    "stock_cnt": 5795,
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
    "code": "002724",
    "name": "海洋王",
    "hot_rank": 78,
    "hot_rank_chg": -1,
    "stock_cnt": 5795,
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
    "code": "600186",
    "name": "莲花控股",
    "hot_rank": 81,
    "hot_rank_chg": -20,
    "stock_cnt": 5795,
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
    "hot_rank": 84,
    "hot_rank_chg": 232,
    "stock_cnt": 5795,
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
    "code": "600571",
    "name": "信雅达",
    "hot_rank": 91,
    "hot_rank_chg": 114,
    "stock_cnt": 5795,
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
    "code": "600467",
    "name": "好当家",
    "hot_rank": 92,
    "hot_rank_chg": -10,
    "stock_cnt": 5795,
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
    "code": "000545",
    "name": "金浦钛业",
    "hot_rank": 93,
    "hot_rank_chg": 205,
    "stock_cnt": 5795,
    "price": "2.20",
    "change": "10.00",
    "market_id": "33",
    "circulate_market_value": "2167886800.00",
    "change_type": "1",
    "change_section": "2",
    "change_days": "2",
    "change_reason": "钛白粉",
    "xgb_concepts": [
      {
        "name": "锂电池",
        "change_pct": -5.26
      },
      {
        "name": "钛白粉",
        "change_pct": -3.7
      },
      {
        "name": "有色 · 钛",
        "change_pct": -3.44
      },
      {
        "name": "有色金属",
        "change_pct": -4.72
      },
      {
        "name": "新能源汽车",
        "change_pct": -4.52
      },
      {
        "name": "低价股",
        "change_pct": -3.95
      },
      {
        "name": "磷酸铁锂",
        "change_pct": -5.2
      }
    ]
  },
  {
    "code": "000725",
    "name": "京东方A",
    "hot_rank": 100,
    "hot_rank_chg": -15,
    "stock_cnt": 5795,
    "price": "4.30",
    "change": "-5.08",
    "market_id": "33",
    "circulate_market_value": "151258090000.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": [
      {
        "name": "折叠屏",
        "change_pct": -5.39
      },
      {
        "name": "手机产业链",
        "change_pct": -4.77
      },
      {
        "name": "超高清视频",
        "change_pct": -3.73
      },
      {
        "name": "苹果产业链",
        "change_pct": -5.36
      },
      {
        "name": "电竞",
        "change_pct": -4.22
      },
      {
        "name": "半导体",
        "change_pct": -4.39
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
        "name": "OLED",
        "change_pct": -5.02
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
        "name": "指纹识别",
        "change_pct": -3.66
      },
      {
        "name": "汽车零部件",
        "change_pct": -4.14
      },
      {
        "name": "白马股",
        "change_pct": -0.43
      },
      {
        "name": "智能制造",
        "change_pct": -4.02
      },
      {
        "name": "小米概念股",
        "change_pct": -4.61
      },
      {
        "name": "国产芯片",
        "change_pct": -3.58
      },
      {
        "name": "液晶面板/LCD",
        "change_pct": -4.98
      },
      {
        "name": "全息概念",
        "change_pct": -4.21
      },
      {
        "name": "理想汽车概念股",
        "change_pct": -4.28
      },
      {
        "name": "MicroLED",
        "change_pct": -4.8
      },
      {
        "name": "钙钛矿电池",
        "change_pct": -5.2
      },
      {
        "name": "智能手表",
        "change_pct": -4.55
      },
      {
        "name": "MiniLED",
        "change_pct": -5.08
      },
      {
        "name": "传感器",
        "change_pct": -4.39
      },
      {
        "name": "大硅片",
        "change_pct": -4.13
      },
      {
        "name": "AI PC",
        "change_pct": -4.4
      },
      {
        "name": "华为产业链",
        "change_pct": -4.04
      },
      {
        "name": "光电共封装CPO",
        "change_pct": -6.68
      },
      {
        "name": "智能眼镜/MR头显",
        "change_pct": -4.85
      },
      {
        "name": "玻璃基板封装",
        "change_pct": -5.86
      }
    ]
  }
];
const RECOMMENDED = [];
const ALL_STOCKS = [{"code": "600839", "name": "四川长虹", "hot_rank": 1, "hot_rank_chg": 4, "stock_cnt": 5795, "price": "8.60", "change": "9.97", "market_id": "17", "circulate_market_value": "39688644000.00", "change_type": "1", "change_section": "6", "change_days": "4", "change_reason": "华为概念", "xgb_concepts": [{"name": "超高清视频", "change_pct": -3.73}, {"name": "国产软件", "change_pct": -3.28}, {"name": "锂电池", "change_pct": -5.26}, {"name": "强势人气股", "change_pct": -3.46}, {"name": "人工智能", "change_pct": -3.79}, {"name": "云计算数据中心", "change_pct": -4.11}, {"name": "养老产业", "change_pct": -3.35}, {"name": "大飞机", "change_pct": -3.6}, {"name": "军民融合", "change_pct": -4.18}, {"name": "物联网", "change_pct": -3.41}, {"name": "大数据", "change_pct": -2.94}, {"name": "智慧城市", "change_pct": -3.67}, {"name": "军工", "change_pct": -3.84}, {"name": "新能源汽车", "change_pct": -4.52}, {"name": "机器人", "change_pct": -4.31}, {"name": "黑色家电", "change_pct": -2.48}, {"name": "家电", "change_pct": -3.31}, {"name": "储能", "change_pct": -4.07}, {"name": "智能制造", "change_pct": -4.02}, {"name": "工业互联网", "change_pct": -3.34}, {"name": "数字经济", "change_pct": -3.11}, {"name": "百度概念股", "change_pct": -3.5}, {"name": "NFT", "change_pct": -3.88}, {"name": "跨境支付", "change_pct": -0.66}, {"name": "华为海思", "change_pct": -3.38}, {"name": "云游戏", "change_pct": -4.44}, {"name": "网红/MCN", "change_pct": -3.92}, {"name": "华为产业链", "change_pct": -4.04}, {"name": "毫米波雷达", "change_pct": -4.44}, {"name": "服务器", "change_pct": -3.41}, {"name": "AI大模型/智能体", "change_pct": -3.43}, {"name": "星闪概念", "change_pct": -2.94}, {"name": "低空经济", "change_pct": -3.92}]}, {"code": "600410", "name": "华胜天成", "hot_rank": 2, "hot_rank_chg": 0, "stock_cnt": 5795, "price": "27.50", "change": "10.00", "market_id": "17", "circulate_market_value": "30153604000.00", "change_type": "1", "change_section": "6", "change_days": "4", "change_reason": "华为算力"}, {"code": "000158", "name": "常山北明", "hot_rank": 3, "hot_rank_chg": -2, "stock_cnt": 5795, "price": "24.19", "change": "8.18", "market_id": "33", "circulate_market_value": "38477670000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002242", "name": "九阳股份", "hot_rank": 4, "hot_rank_chg": -1, "stock_cnt": 5795, "price": "35.60", "change": "-3.76", "market_id": "33", "circulate_market_value": "27118856000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002086", "name": "东方海洋", "hot_rank": 5, "hot_rank_chg": 2, "stock_cnt": 5795, "price": "4.91", "change": "10.09", "market_id": "33", "circulate_market_value": "7762568900.00", "change_type": "1", "change_section": "11", "change_days": "6", "change_reason": "海洋养殖", "xgb_concepts": [{"name": "精准医疗", "change_pct": -2.47}, {"name": "体外诊断", "change_pct": -3.04}, {"name": "医疗器械", "change_pct": -3.28}, {"name": "强势人气股", "change_pct": -3.46}, {"name": "基因测序", "change_pct": -3.3}, {"name": "预制菜", "change_pct": -2.62}, {"name": "水产养殖", "change_pct": -1.54}, {"name": "新冠病毒防治", "change_pct": -3.59}, {"name": "海洋经济", "change_pct": -3.95}]}, {"code": "000066", "name": "中国长城", "hot_rank": 6, "hot_rank_chg": 17, "stock_cnt": 5795, "price": "14.17", "change": "10.02", "market_id": "33", "circulate_market_value": "45706608000.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "国产CPU"}, {"code": "002261", "name": "拓维信息", "hot_rank": 7, "hot_rank_chg": -3, "stock_cnt": 5795, "price": "32.36", "change": "4.79", "market_id": "33", "circulate_market_value": "37087973000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002642", "name": "荣联科技", "hot_rank": 8, "hot_rank_chg": -2, "stock_cnt": 5795, "price": "13.77", "change": "9.29", "market_id": "33", "circulate_market_value": "9109960900.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "000536", "name": "华映科技", "hot_rank": 9, "hot_rank_chg": 21, "stock_cnt": 5795, "price": "3.97", "change": "9.97", "market_id": "33", "circulate_market_value": "10969953000.00", "change_type": "1", "change_section": "3", "change_days": "3", "change_reason": "显示面板", "xgb_concepts": [{"name": "手机产业链", "change_pct": -4.77}, {"name": "强势人气股", "change_pct": -3.46}, {"name": "福建自贸/海西概念", "change_pct": -3.66}, {"name": "OLED", "change_pct": -5.02}, {"name": "3D玻璃", "change_pct": -4.15}, {"name": "液晶面板/LCD", "change_pct": -4.98}, {"name": "国企改革", "change_pct": -3.09}, {"name": "华为产业链", "change_pct": -4.04}, {"name": "自贸区", "change_pct": -2.71}]}, {"code": "002226", "name": "江南化工", "hot_rank": 10, "hot_rank_chg": 4, "stock_cnt": 5795, "price": "7.46", "change": "10.03", "market_id": "33", "circulate_market_value": "19760930000.00", "change_type": "1", "change_section": "2", "change_days": "2", "change_reason": "中国特种化工集团", "xgb_concepts": [{"name": "央企改革", "change_pct": -2.66}, {"name": "一带一路", "change_pct": -3.44}, {"name": "人工智能", "change_pct": -3.79}, {"name": "军工集团", "change_pct": -2.52}, {"name": "民爆", "change_pct": -6.97}, {"name": "风电", "change_pct": -3.84}, {"name": "汽车零部件", "change_pct": -4.14}, {"name": "军工", "change_pct": -3.84}, {"name": "独角兽", "change_pct": 0.85}, {"name": "国企改革", "change_pct": -3.09}, {"name": "中国特化集团概念", "change_pct": -5.78}, {"name": "雅江电站概念股", "change_pct": -3.66}]}, {"code": "603232", "name": "格尔软件", "hot_rank": 11, "hot_rank_chg": 4, "stock_cnt": 5795, "price": "19.37", "change": "9.99", "market_id": "17", "circulate_market_value": "4480280900.00", "change_type": "1", "change_section": "5", "change_days": "4", "change_reason": "抗量子密码"}, {"code": "002131", "name": "利欧股份", "hot_rank": 12, "hot_rank_chg": -3, "stock_cnt": 5795, "price": "4.59", "change": "4.32", "market_id": "33", "circulate_market_value": "26873518000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "人工智能", "change_pct": -3.79}, {"name": "云计算数据中心", "change_pct": -4.11}, {"name": "水利", "change_pct": -3.54}, {"name": "直播/短视频", "change_pct": -4.24}, {"name": "大数据", "change_pct": -2.94}, {"name": "园林", "change_pct": -5.37}, {"name": "独角兽", "change_pct": 0.85}, {"name": "小米概念股", "change_pct": -4.61}, {"name": "数字经济", "change_pct": -3.11}, {"name": "腾讯概念股", "change_pct": -3.71}, {"name": "传媒", "change_pct": -4.3}, {"name": "理想汽车概念股", "change_pct": -4.28}, {"name": "第三代半导体", "change_pct": -4.39}, {"name": "快手概念股", "change_pct": -4.35}, {"name": "IGBT", "change_pct": -2.31}, {"name": "虚拟数字人", "change_pct": -4.41}, {"name": "AIGC概念", "change_pct": -4.13}, {"name": "字节跳动概念股", "change_pct": -4.58}, {"name": "氮化镓", "change_pct": -4.26}, {"name": "AI营销", "change_pct": -4.72}, {"name": "华为产业链", "change_pct": -4.04}, {"name": "回购", "change_pct": -4.7}, {"name": "AI大模型/智能体", "change_pct": -3.43}, {"name": "多模态", "change_pct": -3.78}, {"name": "AI视频", "change_pct": -4.78}, {"name": "液冷服务器", "change_pct": -4.97}, {"name": "小红书概念股", "change_pct": -4.78}, {"name": "区块链", "change_pct": -2.55}]}, {"code": "000555", "name": "神州信息", "hot_rank": 13, "hot_rank_chg": 24, "stock_cnt": 5795, "price": "11.80", "change": "9.97", "market_id": "33", "circulate_market_value": "11504019300.00", "change_type": "1", "change_section": "2", "change_days": "2", "change_reason": "量子科技", "xgb_concepts": [{"name": "国产软件", "change_pct": -3.28}, {"name": "量子通信", "change_pct": -0.92}, {"name": "金融科技", "change_pct": -2.16}, {"name": "人工智能", "change_pct": -3.79}, {"name": "网络安全", "change_pct": -2.0}, {"name": "云计算数据中心", "change_pct": -4.11}, {"name": "物联网", "change_pct": -3.41}, {"name": "大数据", "change_pct": -2.94}, {"name": "智慧城市", "change_pct": -3.67}, {"name": "乡村振兴", "change_pct": -3.46}, {"name": "独角兽", "change_pct": 0.85}, {"name": "数字经济", "change_pct": -3.11}, {"name": "阿里巴巴概念股", "change_pct": -3.57}, {"name": "腾讯概念股", "change_pct": -3.71}, {"name": "信创", "change_pct": -2.57}, {"name": "华为昇腾", "change_pct": -3.06}, {"name": "跨境支付", "change_pct": -0.66}, {"name": "数据要素", "change_pct": -3.1}, {"name": "数字乡村", "change_pct": -3.09}, {"name": "数字人民币", "change_pct": -1.63}, {"name": "智慧政务", "change_pct": -2.95}, {"name": "华为鸿蒙", "change_pct": -2.98}, {"name": "华为云·鲲鹏", "change_pct": -2.06}, {"name": "AI营销", "change_pct": -4.72}, {"name": "华为产业链", "change_pct": -4.04}, {"name": "AI大模型/智能体", "change_pct": -3.43}, {"name": "财税改革", "change_pct": -2.87}, {"name": "区块链", "change_pct": -2.55}]}, {"code": "600198", "name": "大唐电信", "hot_rank": 14, "hot_rank_chg": 29, "stock_cnt": 5795, "price": "8.01", "change": "10.03", "market_id": "17", "circulate_market_value": "10428617900.00", "change_type": "1", "change_section": "3", "change_days": "3", "change_reason": "抗量子芯片", "xgb_concepts": [{"name": "车联网/车路云", "change_pct": -3.33}, {"name": "半导体", "change_pct": -4.39}, {"name": "央企改革", "change_pct": -2.66}, {"name": "5G", "change_pct": -4.82}, {"name": "强势人气股", "change_pct": -3.46}, {"name": "网络安全", "change_pct": -2.0}, {"name": "移动支付", "change_pct": -1.47}, {"name": "人脸识别", "change_pct": -3.48}, {"name": "物联网", "change_pct": -3.41}, {"name": "指纹识别", "change_pct": -3.66}, {"name": "智慧城市", "change_pct": -3.67}, {"name": "国产芯片", "change_pct": -3.58}, {"name": "汽车芯片", "change_pct": -3.69}, {"name": "国企改革", "change_pct": -3.09}, {"name": "卫星互联网", "change_pct": -4.01}, {"name": "IPv6", "change_pct": -1.77}, {"name": "后量子密码", "change_pct": 1.67}]}, {"code": "002197", "name": "证通电子", "hot_rank": 15, "hot_rank_chg": 3, "stock_cnt": 5795, "price": "10.12", "change": "4.01", "market_id": "33", "circulate_market_value": "5404080100.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "国产软件", "change_pct": -3.28}, {"name": "深圳本地股", "change_pct": -3.92}, {"name": "ST摘帽", "change_pct": -4.77}, {"name": "金融科技", "change_pct": -2.16}, {"name": "强势人气股", "change_pct": -3.46}, {"name": "网络安全", "change_pct": -2.0}, {"name": "充电桩", "change_pct": -4.24}, {"name": "云计算数据中心", "change_pct": -4.11}, {"name": "移动支付", "change_pct": -1.47}, {"name": "教育", "change_pct": -3.6}, {"name": "智慧城市", "change_pct": -3.67}, {"name": "粤港澳大湾区", "change_pct": -2.74}, {"name": "LED", "change_pct": -4.48}, {"name": "新能源汽车", "change_pct": -4.52}, {"name": "机器人", "change_pct": -4.31}, {"name": "数字经济", "change_pct": -3.11}, {"name": "国产芯片", "change_pct": -3.58}, {"name": "阿里巴巴概念股", "change_pct": -3.57}, {"name": "腾讯概念股", "change_pct": -3.71}, {"name": "信创", "change_pct": -2.57}, {"name": "NFT", "change_pct": -3.88}, {"name": "东数西算/算力", "change_pct": -3.78}, {"name": "数字乡村", "change_pct": -3.09}, {"name": "教育信息化", "change_pct": -2.66}, {"name": "数字人民币", "change_pct": -1.63}, {"name": "智慧政务", "change_pct": -2.95}, {"name": "医疗信息化", "change_pct": -3.3}, {"name": "华为鸿蒙", "change_pct": -2.98}, {"name": "华为云·鲲鹏", "change_pct": -2.06}, {"name": "智慧灯杆", "change_pct": -3.84}, {"name": "华为产业链", "change_pct": -4.04}, {"name": "算力租赁", "change_pct": -4.22}]}, {"code": "300308", "name": "中际旭创", "hot_rank": 16, "hot_rank_chg": -8, "stock_cnt": 5795, "price": "440.00", "change": "-9.12", "market_id": "33", "circulate_market_value": "485884930000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600519", "name": "贵州茅台", "hot_rank": 17, "hot_rank_chg": 19, "stock_cnt": 5795, "price": "1513.00", "change": "1.89", "market_id": "17", "circulate_market_value": "1891373500000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600895", "name": "张江高科", "hot_rank": 18, "hot_rank_chg": 23, "stock_cnt": 5795, "price": "31.42", "change": "10.01", "market_id": "17", "circulate_market_value": "48659826000.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "光刻机"}, {"code": "688825", "name": "长鑫科技", "hot_rank": 19, "hot_rank_chg": -3, "stock_cnt": 5795, "price": "39.30", "change": "0.51", "market_id": "17", "circulate_market_value": "176969430000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "000034", "name": "神州数码", "hot_rank": 20, "hot_rank_chg": 4, "stock_cnt": 5795, "price": "28.71", "change": "1.34", "market_id": "33", "circulate_market_value": "24379035000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "000530", "name": "冰山冷热", "hot_rank": 21, "hot_rank_chg": -4, "stock_cnt": 5795, "price": "12.91", "change": "-9.97", "market_id": "33", "circulate_market_value": "7747506900.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "体育产业", "change_pct": -4.6}, {"name": "边缘计算", "change_pct": -3.59}, {"name": "股权转让", "change_pct": -4.24}, {"name": "核电", "change_pct": -3.49}, {"name": "海工装备", "change_pct": -3.75}, {"name": "强势人气股", "change_pct": -3.46}, {"name": "云计算数据中心", "change_pct": -4.11}, {"name": "冷链", "change_pct": -3.35}, {"name": "地热", "change_pct": -4.88}, {"name": "储能", "change_pct": -4.07}, {"name": "碳中和", "change_pct": -3.33}, {"name": "独角兽", "change_pct": 0.85}, {"name": "冰雪产业", "change_pct": -4.72}, {"name": "汽车热管理", "change_pct": -4.28}, {"name": "热泵", "change_pct": -3.94}, {"name": "液冷服务器", "change_pct": -4.97}, {"name": "蜜雪冰城概念股", "change_pct": -4.58}, {"name": "海洋经济", "change_pct": -3.95}]}, {"code": "002579", "name": "中京电子", "hot_rank": 22, "hot_rank_chg": -10, "stock_cnt": 5795, "price": "18.12", "change": "-9.98", "market_id": "33", "circulate_market_value": "10571901200.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "000062", "name": "深圳华强", "hot_rank": 23, "hot_rank_chg": -3, "stock_cnt": 5795, "price": "26.67", "change": "2.22", "market_id": "33", "circulate_market_value": "27863799000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "300366", "name": "创意信息", "hot_rank": 24, "hot_rank_chg": 11, "stock_cnt": 5795, "price": "8.28", "change": "20.00", "market_id": "33", "circulate_market_value": "4182827500.00", "change_type": "1", "change_section": "3", "change_days": "2", "change_reason": "华为昇腾", "xgb_concepts": [{"name": "泛在电力物联网", "change_pct": -3.2}, {"name": "国产软件", "change_pct": -3.28}, {"name": "股权转让", "change_pct": -4.24}, {"name": "5G", "change_pct": -4.82}, {"name": "ST摘帽", "change_pct": -4.77}, {"name": "网络安全", "change_pct": -2.0}, {"name": "云计算数据中心", "change_pct": -4.11}, {"name": "军民融合", "change_pct": -4.18}, {"name": "物联网", "change_pct": -3.41}, {"name": "大数据", "change_pct": -2.94}, {"name": "智慧城市", "change_pct": -3.67}, {"name": "复牌股", "change_pct": -0.47}, {"name": "军工", "change_pct": -3.84}, {"name": "智能制造", "change_pct": -4.02}, {"name": "工业互联网", "change_pct": -3.34}, {"name": "数字经济", "change_pct": -3.11}, {"name": "国产操作系统", "change_pct": -1.98}, {"name": "阿里巴巴概念股", "change_pct": -3.57}, {"name": "毫米波通信", "change_pct": -4.13}, {"name": "全息概念", "change_pct": -4.21}, {"name": "信创", "change_pct": -2.57}, {"name": "华为昇腾", "change_pct": -3.06}, {"name": "数据要素", "change_pct": -3.1}, {"name": "数字乡村", "change_pct": -3.09}, {"name": "华为云·鲲鹏", "change_pct": -2.06}, {"name": "卫星互联网", "change_pct": -4.01}, {"name": "华为产业链", "change_pct": -4.04}, {"name": "AI大模型/智能体", "change_pct": -3.43}, {"name": "智能电网", "change_pct": -3.7}, {"name": "智谱AI", "change_pct": -3.36}, {"name": "区块链", "change_pct": -2.55}]}, {"code": "002298", "name": "中电鑫龙", "hot_rank": 25, "hot_rank_chg": 98, "stock_cnt": 5795, "price": "8.69", "change": "10.00", "market_id": "33", "circulate_market_value": "5781674400.00", "change_type": "1", "change_section": "7", "change_days": "4", "change_reason": "算力基础设施", "xgb_concepts": [{"name": "泛在电力物联网", "change_pct": -3.2}, {"name": "国产软件", "change_pct": -3.28}, {"name": "锂电池", "change_pct": -5.26}, {"name": "强势人气股", "change_pct": -3.46}, {"name": "人工智能", "change_pct": -3.79}, {"name": "充电桩", "change_pct": -4.24}, {"name": "云计算数据中心", "change_pct": -4.11}, {"name": "军民融合", "change_pct": -4.18}, {"name": "磁悬浮", "change_pct": -2.99}, {"name": "人脸识别", "change_pct": -3.48}, {"name": "水利", "change_pct": -3.54}, {"name": "物联网", "change_pct": -3.41}, {"name": "大数据", "change_pct": -2.94}, {"name": "智慧城市", "change_pct": -3.67}, {"name": "军工", "change_pct": -3.84}, {"name": "PPP", "change_pct": -0.9}, {"name": "新能源汽车", "change_pct": -4.52}, {"name": "储能", "change_pct": -4.07}, {"name": "智慧安防", "change_pct": -3.38}, {"name": "无人机", "change_pct": -3.85}, {"name": "虚拟电厂", "change_pct": -3.7}, {"name": "信创", "change_pct": -2.57}, {"name": "元宇宙", "change_pct": -4.3}, {"name": "东数西算/算力", "change_pct": -3.78}, {"name": "新型城镇化", "change_pct": -4.26}, {"name": "AIGC概念", "change_pct": -4.13}, {"name": "数字乡村", "change_pct": -3.09}, {"name": "华为海思", "change_pct": -3.38}, {"name": "闪存", "change_pct": -3.16}, {"name": "UWB超宽带", "change_pct": -4.72}, {"name": "智慧政务", "change_pct": -2.95}, {"name": "特高压", "change_pct": -3.65}, {"name": "华为云·鲲鹏", "change_pct": -2.06}, {"name": "华为产业链", "change_pct": -4.04}, {"name": "时空大数据", "change_pct": -3.81}, {"name": "服务器", "change_pct": -3.41}, {"name": "智能电网", "change_pct": -3.7}, {"name": "磁电存储", "change_pct": -1.16}, {"name": "军工信息化", "change_pct": -2.89}, {"name": "光纤概念", "change_pct": -5.93}, {"name": "雅江电站概念股", "change_pct": -3.66}]}, {"code": "002384", "name": "东山精密", "hot_rank": 26, "hot_rank_chg": -13, "stock_cnt": 5795, "price": "80.58", "change": "-9.55", "market_id": "33", "circulate_market_value": "111709804000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600722", "name": "金牛化工", "hot_rank": 27, "hot_rank_chg": -17, "stock_cnt": 5795, "price": "14.30", "change": "-9.44", "market_id": "17", "circulate_market_value": "9728571400.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002268", "name": "电科网安", "hot_rank": 28, "hot_rank_chg": 14, "stock_cnt": 5795, "price": "16.91", "change": "10.02", "market_id": "33", "circulate_market_value": "14290798000.00", "change_type": "1", "change_section": "5", "change_days": "3", "change_reason": "后量子密码"}, {"code": "002685", "name": "华东重机", "hot_rank": 29, "hot_rank_chg": 10, "stock_cnt": 5795, "price": "7.67", "change": "2.13", "market_id": "33", "circulate_market_value": "7728210100.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "一带一路", "change_pct": -3.44}, {"name": "强势人气股", "change_pct": -3.46}, {"name": "工业自动化", "change_pct": -4.65}, {"name": "机械", "change_pct": -3.16}, {"name": "智能制造", "change_pct": -4.02}, {"name": "国产芯片", "change_pct": -3.58}, {"name": "信创", "change_pct": -2.57}, {"name": "传感器", "change_pct": -4.39}, {"name": "AI算力芯片", "change_pct": -1.53}]}, {"code": "600156", "name": "华升股份", "hot_rank": 30, "hot_rank_chg": 88, "stock_cnt": 5795, "price": "8.91", "change": "10.00", "market_id": "17", "circulate_market_value": "3582806400.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "算力租赁", "xgb_concepts": [{"name": "跨境电商", "change_pct": -3.49}, {"name": "强势人气股", "change_pct": -3.46}, {"name": "云计算数据中心", "change_pct": -4.11}, {"name": "纺织服装", "change_pct": -3.76}, {"name": "湖南国企改革", "change_pct": -3.92}, {"name": "外贸受益概念", "change_pct": -4.42}, {"name": "东数西算/算力", "change_pct": -3.78}, {"name": "国企改革", "change_pct": -3.09}, {"name": "新冠病毒防治", "change_pct": -3.59}, {"name": "液冷服务器", "change_pct": -4.97}]}, {"code": "000521", "name": "长虹美菱", "hot_rank": 31, "hot_rank_chg": 150, "stock_cnt": 5795, "price": "5.02", "change": "10.09", "market_id": "33", "circulate_market_value": "4393950100.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "量子科技", "xgb_concepts": [{"name": "密集调研", "change_pct": -2.75}, {"name": "医疗器械", "change_pct": -3.28}, {"name": "一带一路", "change_pct": -3.44}, {"name": "人工智能", "change_pct": -3.79}, {"name": "冷链", "change_pct": -3.35}, {"name": "小家电", "change_pct": -2.92}, {"name": "白色家电", "change_pct": -2.53}, {"name": "家电", "change_pct": -3.31}, {"name": "破净股", "change_pct": -2.77}, {"name": "智能制造", "change_pct": -4.02}, {"name": "工业互联网", "change_pct": -3.34}, {"name": "独角兽", "change_pct": 0.85}, {"name": "热泵", "change_pct": -3.94}, {"name": "垃圾分类", "change_pct": -4.06}, {"name": "新冠病毒防治", "change_pct": -3.59}, {"name": "C2M", "change_pct": -3.16}, {"name": "生物安全", "change_pct": -2.49}, {"name": "出海龙头", "change_pct": -1.6}]}, {"code": "600120", "name": "浙江东方", "hot_rank": 32, "hot_rank_chg": 103, "stock_cnt": 5795, "price": "4.60", "change": "10.05", "market_id": "17", "circulate_market_value": "15710755000.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "量子科技", "xgb_concepts": [{"name": "债转股 · AMC", "change_pct": -2.5}, {"name": "期货概念", "change_pct": -3.44}, {"name": "量子通信", "change_pct": -0.92}, {"name": "浙江国企改革", "change_pct": -3.58}, {"name": "信托", "change_pct": -0.94}, {"name": "破净股", "change_pct": -2.77}, {"name": "独角兽", "change_pct": 0.85}, {"name": "大金融", "change_pct": -0.35}, {"name": "国企改革", "change_pct": -3.09}, {"name": "供应链金融", "change_pct": -2.12}, {"name": "DeepSeek概念股", "change_pct": -3.53}]}, {"code": "300502", "name": "新易盛", "hot_rank": 33, "hot_rank_chg": -22, "stock_cnt": 5795, "price": "196.50", "change": "-8.24", "market_id": "33", "circulate_market_value": "246553220000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "003040", "name": "楚天龙", "hot_rank": 34, "hot_rank_chg": -12, "stock_cnt": 5795, "price": "14.35", "change": "5.05", "market_id": "33", "circulate_market_value": "6555801200.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002281", "name": "光迅科技", "hot_rank": 35, "hot_rank_chg": -8, "stock_cnt": 5795, "price": "112.00", "change": "-9.46", "market_id": "33", "circulate_market_value": "88035332000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "603501", "name": "豪威集团", "hot_rank": 36, "hot_rank_chg": 130, "stock_cnt": 5795, "price": "85.92", "change": "3.54", "market_id": "17", "circulate_market_value": "103794909000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600127", "name": "金健米业", "hot_rank": 37, "hot_rank_chg": 14, "stock_cnt": 5795, "price": "9.47", "change": "3.95", "market_id": "17", "circulate_market_value": "6077687100.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "乳业（奶粉）", "change_pct": -1.74}, {"name": "农业种植", "change_pct": -0.99}, {"name": "湖南国企改革", "change_pct": -3.92}, {"name": "乡村振兴", "change_pct": -3.46}, {"name": "休闲食品", "change_pct": -2.77}, {"name": "食品", "change_pct": -2.47}, {"name": "食品安全", "change_pct": -4.28}, {"name": "社区团购", "change_pct": -2.81}, {"name": "大农业", "change_pct": -3.53}, {"name": "预制菜", "change_pct": -2.62}, {"name": "人造肉", "change_pct": -2.8}, {"name": "国企改革", "change_pct": -3.09}]}, {"code": "600171", "name": "上海贝岭", "hot_rank": 38, "hot_rank_chg": 56, "stock_cnt": 5795, "price": "21.63", "change": "10.02", "market_id": "17", "circulate_market_value": "15334011000.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "模拟芯片"}, {"code": "000525", "name": "红太阳", "hot_rank": 39, "hot_rank_chg": -8, "stock_cnt": 5795, "price": "5.24", "change": "-8.07", "market_id": "33", "circulate_market_value": "5825622400.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "强势人气股", "change_pct": -3.46}, {"name": "草铵膦", "change_pct": -4.98}, {"name": "农药", "change_pct": -5.42}, {"name": "长寿药NMN", "change_pct": -3.08}, {"name": "大农业", "change_pct": -3.53}, {"name": "虫害防治", "change_pct": -5.16}]}, {"code": "002246", "name": "北化股份", "hot_rank": 40, "hot_rank_chg": -11, "stock_cnt": 5795, "price": "24.59", "change": "-0.61", "market_id": "33", "circulate_market_value": "13500766000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002042", "name": "华孚时尚", "hot_rank": 41, "hot_rank_chg": 192, "stock_cnt": 5795, "price": "4.30", "change": "9.97", "market_id": "33", "circulate_market_value": "7312929800.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "算力租赁", "xgb_concepts": [{"name": "股权转让", "change_pct": -4.24}, {"name": "农业种植", "change_pct": -0.99}, {"name": "云计算数据中心", "change_pct": -4.11}, {"name": "纺织服装", "change_pct": -3.76}, {"name": "棉花", "change_pct": -0.9}, {"name": "粤港澳大湾区", "change_pct": -2.74}, {"name": "大农业", "change_pct": -3.53}, {"name": "东数西算/算力", "change_pct": -3.78}, {"name": "供销社", "change_pct": -4.22}, {"name": "职业教育", "change_pct": -4.37}, {"name": "C2M", "change_pct": -3.16}]}, {"code": "600371", "name": "万向德农", "hot_rank": 42, "hot_rank_chg": 27, "stock_cnt": 5795, "price": "13.31", "change": "10.00", "market_id": "17", "circulate_market_value": "3894213200.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "玉米种子"}, {"code": "002065", "name": "东华软件", "hot_rank": 43, "hot_rank_chg": -10, "stock_cnt": 5795, "price": "7.35", "change": "-0.41", "market_id": "33", "circulate_market_value": "21651184000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "车联网/车路云", "change_pct": -3.33}, {"name": "数字孪生", "change_pct": -3.62}, {"name": "国产软件", "change_pct": -3.28}, {"name": "健康中国", "change_pct": -1.06}, {"name": "无人驾驶", "change_pct": -3.84}, {"name": "金融科技", "change_pct": -2.16}, {"name": "人工智能", "change_pct": -3.79}, {"name": "互联网医疗", "change_pct": -3.2}, {"name": "VR&AR", "change_pct": -4.61}, {"name": "网络安全", "change_pct": -2.0}, {"name": "云计算数据中心", "change_pct": -4.11}, {"name": "养老产业", "change_pct": -3.35}, {"name": "水利", "change_pct": -3.54}, {"name": "物联网", "change_pct": -3.41}, {"name": "大数据", "change_pct": -2.94}, {"name": "教育", "change_pct": -3.6}, {"name": "智慧城市", "change_pct": -3.67}, {"name": "雄安新区", "change_pct": -4.14}, {"name": "智能制造", "change_pct": -4.02}, {"name": "乡村振兴", "change_pct": -3.46}, {"name": "工业互联网", "change_pct": -3.34}, {"name": "数字经济", "change_pct": -3.11}, {"name": "腾讯概念股", "change_pct": -3.71}, {"name": "虚拟电厂", "change_pct": -3.7}, {"name": "信创", "change_pct": -2.57}, {"name": "华为昇腾", "change_pct": -3.06}, {"name": "元宇宙", "change_pct": -4.3}, {"name": "东数西算/算力", "change_pct": -3.78}, {"name": "跨境支付", "change_pct": -0.66}, {"name": "DRGs概念", "change_pct": -4.26}, {"name": "数据要素", "change_pct": -3.1}, {"name": "数字乡村", "change_pct": -3.09}, {"name": "教育信息化", "change_pct": -2.66}, {"name": "在线教育", "change_pct": -4.22}, {"name": "智慧政务", "change_pct": -2.95}, {"name": "医疗信息化", "change_pct": -3.3}, {"name": "华为鸿蒙", "change_pct": -2.98}, {"name": "华为云·鲲鹏", "change_pct": -2.06}, {"name": "卫星互联网", "change_pct": -4.01}, {"name": "华为产业链", "change_pct": -4.04}, {"name": "超节点", "change_pct": -3.1}, {"name": "算力租赁", "change_pct": -4.22}, {"name": "服务器", "change_pct": -3.41}, {"name": "AI大模型/智能体", "change_pct": -3.43}, {"name": "智谱AI", "change_pct": -3.36}, {"name": "DeepSeek概念股", "change_pct": -3.53}, {"name": "AI医疗", "change_pct": -3.57}, {"name": "区块链", "change_pct": -2.55}]}, {"code": "603038", "name": "华立股份", "hot_rank": 44, "hot_rank_chg": 229, "stock_cnt": 5795, "price": "13.06", "change": "10.03", "market_id": "17", "circulate_market_value": "3508923000.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "量子科技"}, {"code": "002104", "name": "恒宝股份", "hot_rank": 45, "hot_rank_chg": -7, "stock_cnt": 5795, "price": "10.23", "change": "8.03", "market_id": "33", "circulate_market_value": "6215969400.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "车联网/车路云", "change_pct": -3.33}, {"name": "一带一路", "change_pct": -3.44}, {"name": "金融科技", "change_pct": -2.16}, {"name": "移动支付", "change_pct": -1.47}, {"name": "物联网", "change_pct": -3.41}, {"name": "数字经济", "change_pct": -3.11}, {"name": "电子身份证", "change_pct": -1.72}, {"name": "ETC", "change_pct": -2.73}, {"name": "数字人民币", "change_pct": -1.63}, {"name": "智慧政务", "change_pct": -2.95}, {"name": "eSIM", "change_pct": -0.84}, {"name": "华为产业链", "change_pct": -4.04}, {"name": "区块链", "change_pct": -2.55}, {"name": "RWA", "change_pct": -2.78}]}, {"code": "600900", "name": "长江电力", "hot_rank": 46, "hot_rank_chg": 104, "stock_cnt": 5795, "price": "31.15", "change": "0.48", "market_id": "17", "circulate_market_value": "762184980000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "688489", "name": "三未信安", "hot_rank": 47, "hot_rank_chg": 21, "stock_cnt": 5795, "price": "49.61", "change": "20.00", "market_id": "17", "circulate_market_value": "8348244100.00", "change_type": "1", "change_section": "5", "change_days": "3", "change_reason": "抗量子密码"}, {"code": "000995", "name": "皇台酒业", "hot_rank": 48, "hot_rank_chg": 8, "stock_cnt": 5795, "price": "16.94", "change": "5.54", "market_id": "33", "circulate_market_value": "3005291500.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "300324", "name": "旋极信息", "hot_rank": 49, "hot_rank_chg": -24, "stock_cnt": 5795, "price": "6.37", "change": "4.25", "market_id": "33", "circulate_market_value": "10892593900.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "泛在电力物联网", "change_pct": -3.2}, {"name": "数字孪生", "change_pct": -3.62}, {"name": "半导体", "change_pct": -4.39}, {"name": "国产软件", "change_pct": -3.28}, {"name": "人工智能", "change_pct": -3.79}, {"name": "网络安全", "change_pct": -2.0}, {"name": "云计算数据中心", "change_pct": -4.11}, {"name": "大飞机", "change_pct": -3.6}, {"name": "北斗导航", "change_pct": -3.62}, {"name": "军民融合", "change_pct": -4.18}, {"name": "京津冀", "change_pct": -3.32}, {"name": "物联网", "change_pct": -3.41}, {"name": "大数据", "change_pct": -2.94}, {"name": "智慧城市", "change_pct": -3.67}, {"name": "电子发票", "change_pct": -3.55}, {"name": "军工", "change_pct": -3.84}, {"name": "无人机", "change_pct": -3.85}, {"name": "智能制造", "change_pct": -4.02}, {"name": "工业互联网", "change_pct": -3.34}, {"name": "独角兽", "change_pct": 0.85}, {"name": "数字经济", "change_pct": -3.11}, {"name": "国产芯片", "change_pct": -3.58}, {"name": "腾讯概念股", "change_pct": -3.71}, {"name": "信创", "change_pct": -2.57}, {"name": "BIPV概念", "change_pct": -3.89}, {"name": "航天", "change_pct": -4.58}, {"name": "数字人民币", "change_pct": -1.63}, {"name": "智慧政务", "change_pct": -2.95}, {"name": "医疗信息化", "change_pct": -3.3}, {"name": "云游戏", "change_pct": -4.44}, {"name": "华为产业链", "change_pct": -4.04}, {"name": "物理AI", "change_pct": -4.49}, {"name": "时空大数据", "change_pct": -3.81}, {"name": "AI算力芯片", "change_pct": -1.53}, {"name": "军工信息化", "change_pct": -2.89}, {"name": "财税改革", "change_pct": -2.87}, {"name": "区块链", "change_pct": -2.55}]}, {"code": "002889", "name": "东方嘉盛", "hot_rank": 50, "hot_rank_chg": 78, "stock_cnt": 5795, "price": "15.33", "change": "9.97", "market_id": "33", "circulate_market_value": "3852192200.00", "change_type": "1", "change_section": "3", "change_days": "2", "change_reason": "光刻机保税维修"}, {"code": "000628", "name": "高新发展", "hot_rank": 51, "hot_rank_chg": 96, "stock_cnt": 5795, "price": "55.47", "change": "9.99", "market_id": "33", "circulate_market_value": "10663474300.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "曾筹划收购华鲲振宇"}, {"code": "003029", "name": "吉大正元", "hot_rank": 53, "hot_rank_chg": -4, "stock_cnt": 5795, "price": "21.88", "change": "6.78", "market_id": "33", "circulate_market_value": "3841756900.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002407", "name": "多氟多", "hot_rank": 54, "hot_rank_chg": -28, "stock_cnt": 5795, "price": "21.37", "change": "-9.98", "market_id": "33", "circulate_market_value": "23099224000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "603030", "name": "全筑股份", "hot_rank": 55, "hot_rank_chg": 12, "stock_cnt": 5795, "price": "3.13", "change": "-10.06", "market_id": "17", "circulate_market_value": "4122001900.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "跨境电商", "change_pct": -3.49}, {"name": "长三角一体化", "change_pct": -1.99}, {"name": "强势人气股", "change_pct": -3.46}, {"name": "装修装饰", "change_pct": -4.23}, {"name": "装配式建筑", "change_pct": -3.95}, {"name": "建筑节能", "change_pct": -4.57}, {"name": "新型城镇化", "change_pct": -4.26}, {"name": "光刻机（胶）", "change_pct": -4.85}, {"name": "旧改", "change_pct": -3.77}]}, {"code": "603919", "name": "金徽酒", "hot_rank": 56, "hot_rank_chg": 102, "stock_cnt": 5795, "price": "17.20", "change": "9.97", "market_id": "17", "circulate_market_value": "8724871900.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "白酒"}, {"code": "300339", "name": "润和软件", "hot_rank": 57, "hot_rank_chg": -38, "stock_cnt": 5795, "price": "42.40", "change": "0.95", "market_id": "33", "circulate_market_value": "32973915000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600715", "name": "文投控股", "hot_rank": 58, "hot_rank_chg": 26, "stock_cnt": 5795, "price": "2.23", "change": "-10.08", "market_id": "17", "circulate_market_value": "6383090100.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "手游", "change_pct": -4.56}, {"name": "强势人气股", "change_pct": -3.46}, {"name": "游戏", "change_pct": -5.1}, {"name": "影视", "change_pct": -5.36}, {"name": "低价股", "change_pct": -3.95}, {"name": "国企改革", "change_pct": -3.09}, {"name": "短剧/互动影游", "change_pct": -5.17}, {"name": "AI视频", "change_pct": -4.78}]}, {"code": "300394", "name": "天孚通信", "hot_rank": 59, "hot_rank_chg": -38, "stock_cnt": 5795, "price": "140.20", "change": "-11.52", "market_id": "33", "circulate_market_value": "152592000000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "688836", "name": "宇树科技", "hot_rank": 60, "hot_rank_chg": -26, "stock_cnt": 5795, "price": "708.98", "change": "-4.83", "market_id": "17", "circulate_market_value": "21331592000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "000409", "name": "云鼎科技", "hot_rank": 61, "hot_rank_chg": 82, "stock_cnt": 5795, "price": "10.48", "change": "4.80", "market_id": "33", "circulate_market_value": "6189028900.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "国产软件", "change_pct": -3.28}, {"name": "5G", "change_pct": -4.82}, {"name": "强势人气股", "change_pct": -3.46}, {"name": "人工智能", "change_pct": -3.79}, {"name": "云计算数据中心", "change_pct": -4.11}, {"name": "北斗导航", "change_pct": -3.62}, {"name": "军民融合", "change_pct": -4.18}, {"name": "山东国企改革", "change_pct": -4.03}, {"name": "军工", "change_pct": -3.84}, {"name": "智能制造", "change_pct": -4.02}, {"name": "工业互联网", "change_pct": -3.34}, {"name": "数字经济", "change_pct": -3.11}, {"name": "腾讯概念股", "change_pct": -3.71}, {"name": "华为昇腾", "change_pct": -3.06}, {"name": "东数西算/算力", "change_pct": -3.78}, {"name": "数据要素", "change_pct": -3.1}, {"name": "国企改革", "change_pct": -3.09}, {"name": "华为鸿蒙", "change_pct": -2.98}, {"name": "华为产业链", "change_pct": -4.04}, {"name": "煤矿安全", "change_pct": -3.31}, {"name": "时空大数据", "change_pct": -3.81}, {"name": "AI大模型/智能体", "change_pct": -3.43}, {"name": "智能电网", "change_pct": -3.7}, {"name": "多模态", "change_pct": -3.78}]}, {"code": "002959", "name": "小熊电器", "hot_rank": 62, "hot_rank_chg": 102, "stock_cnt": 5795, "price": "38.45", "change": "10.01", "market_id": "33", "circulate_market_value": "5375094300.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "小家电"}, {"code": "300750", "name": "宁德时代", "hot_rank": 63, "hot_rank_chg": -15, "stock_cnt": 5795, "price": "205.02", "change": "-3.13", "market_id": "33", "circulate_market_value": "873511710000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "605018", "name": "长华集团", "hot_rank": 64, "hot_rank_chg": 142, "stock_cnt": 5795, "price": "13.06", "change": "10.03", "market_id": "17", "circulate_market_value": "6139059300.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "人形机器人"}, {"code": "000858", "name": "五粮液", "hot_rank": 65, "hot_rank_chg": 49, "stock_cnt": 5795, "price": "74.46", "change": "0.55", "market_id": "33", "circulate_market_value": "289017490000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "000678", "name": "襄阳轴承", "hot_rank": 66, "hot_rank_chg": -19, "stock_cnt": 5795, "price": "16.69", "change": "-9.98", "market_id": "33", "circulate_market_value": "7670920900.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002771", "name": "真视通", "hot_rank": 67, "hot_rank_chg": -12, "stock_cnt": 5795, "price": "15.44", "change": "-9.97", "market_id": "33", "circulate_market_value": "2788346000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002026", "name": "山东威达", "hot_rank": 68, "hot_rank_chg": 163, "stock_cnt": 5795, "price": "16.08", "change": "9.99", "market_id": "33", "circulate_market_value": "7083142100.00", "change_type": "1", "change_section": "5", "change_days": "3", "change_reason": "机器人"}, {"code": "600825", "name": "新华传媒", "hot_rank": 69, "hot_rank_chg": 46, "stock_cnt": 5795, "price": "9.99", "change": "-10.00", "market_id": "17", "circulate_market_value": "10438429600.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "资产重组", "change_pct": -4.78}, {"name": "上海国企改革", "change_pct": -2.42}, {"name": "独角兽", "change_pct": 0.85}, {"name": "传媒", "change_pct": -4.3}, {"name": "国企改革", "change_pct": -3.09}]}, {"code": "002081", "name": "金螳螂", "hot_rank": 70, "hot_rank_chg": 2, "stock_cnt": 5795, "price": "4.48", "change": "-8.38", "market_id": "33", "circulate_market_value": "11883426600.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "强势人气股", "change_pct": -3.46}, {"name": "装修装饰", "change_pct": -4.23}, {"name": "装配式建筑", "change_pct": -3.95}, {"name": "破净股", "change_pct": -2.77}, {"name": "航天", "change_pct": -4.58}, {"name": "旧改", "change_pct": -3.77}]}, {"code": "601398", "name": "工商银行", "hot_rank": 71, "hot_rank_chg": -19, "stock_cnt": 5795, "price": "9.16", "change": "0.88", "market_id": "17", "circulate_market_value": "2469647900000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "社保重仓", "change_pct": -2.59}, {"name": "高股息", "change_pct": -0.7}, {"name": "银行", "change_pct": 0.4}, {"name": "白马股", "change_pct": -0.43}, {"name": "破净股", "change_pct": -2.77}, {"name": "大金融", "change_pct": -0.35}]}, {"code": "600036", "name": "招商银行", "hot_rank": 72, "hot_rank_chg": 150, "stock_cnt": 5795, "price": "42.18", "change": "0.31", "market_id": "17", "circulate_market_value": "870128880000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "000333", "name": "美的集团", "hot_rank": 73, "hot_rank_chg": 72, "stock_cnt": 5795, "price": "93.56", "change": "3.58", "market_id": "33", "circulate_market_value": "644358280000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "603366", "name": "日出东方", "hot_rank": 74, "hot_rank_chg": 53, "stock_cnt": 5795, "price": "9.30", "change": "2.09", "market_id": "17", "circulate_market_value": "7561347300.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "强势人气股", "change_pct": -3.46}, {"name": "充电桩", "change_pct": -4.24}, {"name": "光伏", "change_pct": -4.77}, {"name": "新能源汽车", "change_pct": -4.52}, {"name": "家电", "change_pct": -3.31}, {"name": "储能", "change_pct": -4.07}, {"name": "独角兽", "change_pct": 0.85}, {"name": "热泵", "change_pct": -3.94}, {"name": "厨卫家电", "change_pct": -3.09}, {"name": "华为产业链", "change_pct": -4.04}]}, {"code": "002148", "name": "北纬科技", "hot_rank": 75, "hot_rank_chg": -21, "stock_cnt": 5795, "price": "8.99", "change": "-10.01", "market_id": "33", "circulate_market_value": "4054729200.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "车联网/车路云", "change_pct": -3.33}, {"name": "手游", "change_pct": -4.56}, {"name": "强势人气股", "change_pct": -3.46}, {"name": "游戏", "change_pct": -5.1}, {"name": "物联网", "change_pct": -3.41}, {"name": "机器人", "change_pct": -4.31}, {"name": "无人机", "change_pct": -3.85}, {"name": "国产芯片", "change_pct": -3.58}, {"name": "5G消息/RCS", "change_pct": -4.32}, {"name": "低空经济", "change_pct": -3.92}, {"name": "无人物流车", "change_pct": -3.72}]}, {"code": "601899", "name": "紫金矿业", "hot_rank": 76, "hot_rank_chg": 15, "stock_cnt": 5795, "price": "24.05", "change": "-2.63", "market_id": "17", "circulate_market_value": "495473130000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600641", "name": "先导基电", "hot_rank": 77, "hot_rank_chg": -20, "stock_cnt": 5795, "price": "33.15", "change": "-3.18", "market_id": "17", "circulate_market_value": "30850382000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002724", "name": "海洋王", "hot_rank": 78, "hot_rank_chg": -1, "stock_cnt": 5795, "price": "10.29", "change": "3.31", "market_id": "33", "circulate_market_value": "5835789700.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "石墨烯", "change_pct": -5.28}, {"name": "军民融合", "change_pct": -4.18}, {"name": "物联网", "change_pct": -3.41}, {"name": "LED", "change_pct": -4.48}, {"name": "军工", "change_pct": -3.84}, {"name": "智慧灯杆", "change_pct": -3.84}, {"name": "海洋经济", "change_pct": -3.95}]}, {"code": "603986", "name": "兆易创新", "hot_rank": 79, "hot_rank_chg": -51, "stock_cnt": 5795, "price": "231.89", "change": "-3.75", "market_id": "17", "circulate_market_value": "155532870000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600584", "name": "长电科技", "hot_rank": 80, "hot_rank_chg": -22, "stock_cnt": 5795, "price": "58.50", "change": "-3.94", "market_id": "17", "circulate_market_value": "104680752000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600186", "name": "莲花控股", "hot_rank": 81, "hot_rank_chg": -20, "stock_cnt": 5795, "price": "10.22", "change": "-7.59", "market_id": "17", "circulate_market_value": "18284993000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "调味品", "change_pct": -2.65}, {"name": "纯碱", "change_pct": -4.95}, {"name": "食品", "change_pct": -2.47}, {"name": "土壤修复", "change_pct": -4.45}, {"name": "东数西算/算力", "change_pct": -3.78}, {"name": "OpenClaw概念", "change_pct": -1.81}, {"name": "算力租赁", "change_pct": -4.22}, {"name": "DeepSeek概念股", "change_pct": -3.53}]}, {"code": "603960", "name": "克来机电", "hot_rank": 82, "hot_rank_chg": 6, "stock_cnt": 5795, "price": "18.35", "change": "-10.01", "market_id": "17", "circulate_market_value": "4811331500.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "000417", "name": "合百集团", "hot_rank": 84, "hot_rank_chg": 232, "stock_cnt": 5795, "price": "6.18", "change": "9.96", "market_id": "33", "circulate_market_value": "4814389600.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "百货零售", "xgb_concepts": [{"name": "跨境电商", "change_pct": -3.49}, {"name": "新零售", "change_pct": -3.79}, {"name": "人工智能", "change_pct": -3.79}, {"name": "安徽国企改革", "change_pct": -2.97}, {"name": "充电桩", "change_pct": -4.24}, {"name": "直播/短视频", "change_pct": -4.24}, {"name": "冷链", "change_pct": -3.35}, {"name": "新能源汽车", "change_pct": -4.52}, {"name": "破净股", "change_pct": -2.77}, {"name": "国企改革", "change_pct": -3.09}, {"name": "地摊经济", "change_pct": -3.45}, {"name": "首发经济", "change_pct": -3.54}]}, {"code": "002017", "name": "东信和平", "hot_rank": 85, "hot_rank_chg": -11, "stock_cnt": 5795, "price": "13.89", "change": "6.76", "market_id": "33", "circulate_market_value": "8058594500.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "603083", "name": "剑桥科技", "hot_rank": 86, "hot_rank_chg": -40, "stock_cnt": 5795, "price": "106.76", "change": "-9.83", "market_id": "17", "circulate_market_value": "29421815000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600206", "name": "有研新材", "hot_rank": 87, "hot_rank_chg": -42, "stock_cnt": 5795, "price": "41.82", "change": "-7.25", "market_id": "17", "circulate_market_value": "35402860000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002708", "name": "光洋股份", "hot_rank": 88, "hot_rank_chg": -22, "stock_cnt": 5795, "price": "27.06", "change": "2.50", "market_id": "33", "circulate_market_value": "14551113000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600619", "name": "海立股份", "hot_rank": 90, "hot_rank_chg": -20, "stock_cnt": 5795, "price": "16.72", "change": "3.66", "market_id": "17", "circulate_market_value": "13195002600.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600571", "name": "信雅达", "hot_rank": 91, "hot_rank_chg": 114, "stock_cnt": 5795, "price": "10.69", "change": "9.98", "market_id": "17", "circulate_market_value": "4893365700.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "量子安全", "xgb_concepts": [{"name": "跨境电商", "change_pct": -3.49}, {"name": "国产软件", "change_pct": -3.28}, {"name": "金融科技", "change_pct": -2.16}, {"name": "人工智能", "change_pct": -3.79}, {"name": "移动支付", "change_pct": -1.47}, {"name": "大数据", "change_pct": -2.94}, {"name": "独角兽", "change_pct": 0.85}, {"name": "数字经济", "change_pct": -3.11}, {"name": "信创", "change_pct": -2.57}, {"name": "跨境支付", "change_pct": -0.66}, {"name": "华为产业链", "change_pct": -4.04}, {"name": "AI大模型/智能体", "change_pct": -3.43}, {"name": "量子计算", "change_pct": -0.54}, {"name": "征信概念", "change_pct": -0.24}, {"name": "区块链", "change_pct": -2.55}]}, {"code": "600467", "name": "好当家", "hot_rank": 92, "hot_rank_chg": -10, "stock_cnt": 5795, "price": "3.31", "change": "-8.31", "market_id": "17", "circulate_market_value": "4835891100.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "中药", "change_pct": -3.11}, {"name": "强势人气股", "change_pct": -3.46}, {"name": "冷链", "change_pct": -3.35}, {"name": "医药", "change_pct": -3.57}, {"name": "食品", "change_pct": -2.47}, {"name": "食品安全", "change_pct": -4.28}, {"name": "预制菜", "change_pct": -2.62}, {"name": "水产养殖", "change_pct": -1.54}, {"name": "海洋经济", "change_pct": -3.95}]}, {"code": "000545", "name": "金浦钛业", "hot_rank": 93, "hot_rank_chg": 205, "stock_cnt": 5795, "price": "2.20", "change": "10.00", "market_id": "33", "circulate_market_value": "2167886800.00", "change_type": "1", "change_section": "2", "change_days": "2", "change_reason": "钛白粉", "xgb_concepts": [{"name": "锂电池", "change_pct": -5.26}, {"name": "钛白粉", "change_pct": -3.7}, {"name": "有色 · 钛", "change_pct": -3.44}, {"name": "有色金属", "change_pct": -4.72}, {"name": "新能源汽车", "change_pct": -4.52}, {"name": "低价股", "change_pct": -3.95}, {"name": "磷酸铁锂", "change_pct": -5.2}]}, {"code": "000823", "name": "超声电子", "hot_rank": 95, "hot_rank_chg": -32, "stock_cnt": 5795, "price": "20.07", "change": "-7.81", "market_id": "33", "circulate_market_value": "11940288600.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "688629", "name": "华丰科技", "hot_rank": 96, "hot_rank_chg": -37, "stock_cnt": 5795, "price": "147.20", "change": "3.12", "market_id": "17", "circulate_market_value": "67858145000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "000988", "name": "华工科技", "hot_rank": 97, "hot_rank_chg": -14, "stock_cnt": 5795, "price": "73.25", "change": "-6.39", "market_id": "33", "circulate_market_value": "73615199000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002164", "name": "宁波东力", "hot_rank": 98, "hot_rank_chg": 1, "stock_cnt": 5795, "price": "23.51", "change": "1.29", "market_id": "33", "circulate_market_value": "11279513600.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600487", "name": "亨通光电", "hot_rank": 99, "hot_rank_chg": -55, "stock_cnt": 5795, "price": "39.99", "change": "-6.13", "market_id": "17", "circulate_market_value": "98121314000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "000725", "name": "京东方A", "hot_rank": 100, "hot_rank_chg": -15, "stock_cnt": 5795, "price": "4.30", "change": "-5.08", "market_id": "33", "circulate_market_value": "151258090000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": [{"name": "折叠屏", "change_pct": -5.39}, {"name": "手机产业链", "change_pct": -4.77}, {"name": "超高清视频", "change_pct": -3.73}, {"name": "苹果产业链", "change_pct": -5.36}, {"name": "电竞", "change_pct": -4.22}, {"name": "半导体", "change_pct": -4.39}, {"name": "人工智能", "change_pct": -3.79}, {"name": "互联网医疗", "change_pct": -3.2}, {"name": "VR&AR", "change_pct": -4.61}, {"name": "OLED", "change_pct": -5.02}, {"name": "京津冀", "change_pct": -3.32}, {"name": "物联网", "change_pct": -3.41}, {"name": "指纹识别", "change_pct": -3.66}, {"name": "汽车零部件", "change_pct": -4.14}, {"name": "白马股", "change_pct": -0.43}, {"name": "智能制造", "change_pct": -4.02}, {"name": "小米概念股", "change_pct": -4.61}, {"name": "国产芯片", "change_pct": -3.58}, {"name": "液晶面板/LCD", "change_pct": -4.98}, {"name": "全息概念", "change_pct": -4.21}, {"name": "理想汽车概念股", "change_pct": -4.28}, {"name": "MicroLED", "change_pct": -4.8}, {"name": "钙钛矿电池", "change_pct": -5.2}, {"name": "智能手表", "change_pct": -4.55}, {"name": "MiniLED", "change_pct": -5.08}, {"name": "传感器", "change_pct": -4.39}, {"name": "大硅片", "change_pct": -4.13}, {"name": "AI PC", "change_pct": -4.4}, {"name": "华为产业链", "change_pct": -4.04}, {"name": "光电共封装CPO", "change_pct": -6.68}, {"name": "智能眼镜/MR头显", "change_pct": -4.85}, {"name": "玻璃基板封装", "change_pct": -5.86}]}];
const LIMIT_UP_POOL = [{"code": "600120", "name": "浙江东方", "price": 4.6, "change_pct": 10.05, "reason": "量子通信龙头之一，全球首条量子通信商用干线—沪杭干线承建方；公司下属控股子公司浙江神州量子通信技术有限公司是集设计-施工-维护-运营为一体的专业公司，拥有的“沪杭量子商用干线”已融入国家量子通信骨干网", "plates": ["后量子密码"], "limit_up_days": 1, "turnover_ratio": 7.3, "first_limit_up": 1796347805, "break_limit_up_times": 12}, {"code": "002086", "name": "东方海洋", "price": 4.91, "change_pct": 10.09, "reason": "公司主要从事海水苗种繁育、养殖，水产品加工等，水产品加工主要包括调理食品系列、冷冻鱼片系列、海参系列加工产品等", "plates": ["大消费"], "limit_up_days": 1, "turnover_ratio": 32.71, "first_limit_up": 1796348079, "break_limit_up_times": 4}, {"code": "688656", "name": "浩欧博", "price": 121.48, "change_pct": 20.0, "reason": "过敏检测领域国产龙头，此前中国生物制药拟收购公司最多55%股份", "plates": ["其他"], "limit_up_days": 1, "turnover_ratio": 3.19, "first_limit_up": 1796350800, "break_limit_up_times": 1}, {"code": "000521", "name": "长虹美菱", "price": 5.02, "change_pct": 10.09, "reason": "1、公司此前与国盾量子一起研发量子工业网关，将量子技术赋能智能制造；\n2、公司完成了综合白电的产业布局，覆盖了冰箱柜、洗衣机、空调、厨卫、小家电等全产品线；\n3、旗下全资子公司四川虹美智能科技有限公司获得华为鸿蒙生态模组技术认证证书，并开始提供鸿蒙OS模组", "plates": ["后量子密码"], "limit_up_days": 1, "turnover_ratio": 3.63, "first_limit_up": 1796347908, "break_limit_up_times": 0}, {"code": "002042", "name": "华孚时尚", "price": 4.3, "change_pct": 9.97, "reason": "公司上虞AIGC智算中心已对外租赁算力，阿克苏城市公共算力平台项目施工设备已进场，项目正在正常推进中", "plates": ["云计算数据中心"], "limit_up_days": 1, "turnover_ratio": 7.4, "first_limit_up": 1796352738, "break_limit_up_times": 0}, {"code": "002298", "name": "中电鑫龙", "price": 8.69, "change_pct": 10.0, "reason": "1、公司子公司北京中电兴发与华为完成信创技术与产品互认证并签署战略合作协议，双方在智慧城市、大数据中心等领域推进项目落地；\n2、公司在算力基础设施方面为客户提供智能输配电设备与算力建设服务解决方案，相关产品与服务已应用于苏州市人工智能算力中心、芜湖数据中心集群等项目", "plates": ["华为昇腾"], "limit_up_days": 1, "turnover_ratio": 8.66, "first_limit_up": 1796348385, "break_limit_up_times": 0}, {"code": "000417", "name": "合百集团", "price": 6.18, "change_pct": 9.96, "reason": "安徽区域市场的零售龙头企业；公司实缴出资2.225亿元分别参投了合肥兴泰慧科创业投资基金、合肥市国联资本股权投资基金、合肥市共创接力创业投资基金，三支基金已投资长鑫科技集团股份有限公司等", "plates": ["大消费"], "limit_up_days": 1, "turnover_ratio": 8.79, "first_limit_up": 1796351226, "break_limit_up_times": 2}, {"code": "603377", "name": "ST东时", "price": 2.77, "change_pct": 9.92, "reason": "公司处于预重整阶段", "plates": ["ST股"], "limit_up_days": 1, "turnover_ratio": 2.67, "first_limit_up": 1796348299, "break_limit_up_times": 12}, {"code": "000628", "name": "高新发展", "price": 55.47, "change_pct": 9.99, "reason": "公司功率半导体业务已形成IGBT、SiC、Si MOSFET全谱系产品，第七代IGBT及混合型SiC功率模块实现批量供货", "plates": ["国产芯片"], "limit_up_days": 1, "turnover_ratio": 14.25, "first_limit_up": 1796349711, "break_limit_up_times": 2}, {"code": "688081", "name": "兴图新科", "price": 25.22, "change_pct": 19.98, "reason": "军队专用视频指挥控制系统提供商；公司深度融合量子通信技术，发布基于量子可信的视频指挥体系，为特种领域、电力、公证等对安全性要求极高的行业提供技术保障", "plates": ["后量子密码"], "limit_up_days": 1, "turnover_ratio": 5.5, "first_limit_up": 1796348395, "break_limit_up_times": 2}, {"code": "603919", "name": "金徽酒", "price": 17.2, "change_pct": 9.97, "reason": "公司为甘肃浓香型白酒龙头", "plates": ["白酒"], "limit_up_days": 1, "turnover_ratio": 4.28, "first_limit_up": 1796350524, "break_limit_up_times": 3}, {"code": "000536", "name": "华映科技", "price": 3.97, "change_pct": 9.97, "reason": "公司地处福州，主要从事LCD显示面板、液晶模组的研产销，为华为AI眼镜核心屏幕供应商，柔性OLED技术适配多形态终端", "plates": ["其他"], "limit_up_days": 3, "turnover_ratio": 17.86, "first_limit_up": 1796350536, "break_limit_up_times": 2}, {"code": "688709", "name": "成都华微", "price": 25.24, "change_pct": 20.02, "reason": "特种集成电路领域的核心企业，公司覆盖512Kbit 至 1Gbit容量范围", "plates": ["国产芯片"], "limit_up_days": 1, "turnover_ratio": 9.7, "first_limit_up": 1796348692, "break_limit_up_times": 6}, {"code": "600371", "name": "万向德农", "price": 13.31, "change_pct": 10.0, "reason": "公司主要从事玉米杂交种子的研产销，单倍体育种技术领先", "plates": ["其他"], "limit_up_days": 1, "turnover_ratio": 21.99, "first_limit_up": 1796350894, "break_limit_up_times": 1}, {"code": "002959", "name": "小熊电器", "price": 38.45, "change_pct": 10.01, "reason": "国内领先的“创意小家电+互联网”企业，产品有养生壶、电炖盅、电动打蛋器等", "plates": ["大消费"], "limit_up_days": 1, "turnover_ratio": 9.16, "first_limit_up": 1796363484, "break_limit_up_times": 1}, {"code": "001255", "name": "博菲电气", "price": 25.51, "change_pct": 10.0, "reason": "公司绝缘材料已配套航天军工等高端装备、半导体封装等领域，还可以应用于核电发电机组上", "plates": ["其他"], "limit_up_days": 2, "turnover_ratio": 3.92, "first_limit_up": 1796347881, "break_limit_up_times": 0}, {"code": "603038", "name": "华立股份", "price": 13.06, "change_pct": 10.03, "reason": "公司与上海图灵智算量子科技股份有限公司共建的华立股份量子智算中心9月2日在郑州正式启动，双方将围绕多类水务场景深度探索量子计算、量子安全技术融合，打造“量子+水务”行业应用标杆", "plates": ["后量子密码"], "limit_up_days": 1, "turnover_ratio": 8.83, "first_limit_up": 1796347500, "break_limit_up_times": 1}, {"code": "603838", "name": "四通股份", "price": 12.86, "change_pct": 10.01, "reason": "公司拟收购胜创光电51%股权，切入高速光模块及光纤连接领域，同时出售亏损业务及资产，向全资子公司划转卫生陶瓷及日用艺术陶瓷业务资产", "plates": ["资产重组"], "limit_up_days": 1, "turnover_ratio": 0.2, "first_limit_up": 1796347500, "break_limit_up_times": 0}, {"code": "600156", "name": "华升股份", "price": 8.91, "change_pct": 10.0, "reason": "公司拟6.62亿元购买易信科技97.40%股份，标的公司深耕AIDC领域，业务涉及智算中心双冷源阶梯冷却技术", "plates": ["云计算数据中心"], "limit_up_days": 1, "turnover_ratio": 21.1, "first_limit_up": 1796365302, "break_limit_up_times": 4}, {"code": "000555", "name": "神州信息", "price": 11.8, "change_pct": 9.97, "reason": "公司作为国家量子产业联盟首批会员单位，是量子保密通信干线的重要服务商之一，与国盾量子、国翔辰瑞共同出资成立神州国信量子科技，面向量子通信骨干网、城域网、行业专网等领域提供量子通信设备，并为政府、金融等行业客户提供量子通信解决方案及服务", "plates": ["后量子密码"], "limit_up_days": 2, "turnover_ratio": 1.81, "first_limit_up": 1796347500, "break_limit_up_times": 0}, {"code": "688489", "name": "三未信安", "price": 49.61, "change_pct": 20.0, "reason": "1、公司密码整机取得国际安全认证并融合抗量子算法合规验证，将重点拓展海外金融、政务及关键基础设施市场；\n2、公司作为密码基础设施提供厂商，已经参与了香港地区虚拟货币和稳定币等相关业务", "plates": ["网络安全", "后量子密码"], "limit_up_days": 2, "turnover_ratio": 15.94, "first_limit_up": 1796348335, "break_limit_up_times": 1}, {"code": "300366", "name": "创意信息", "price": 8.28, "change_pct": 20.0, "reason": "1、公司自主研发系列信息安全防护技术与配套解决方案，为政企、能源、运营商客户提供数据加密、权限访问控制、网络风险监测、数据全生命周期安全治理等安全服务，同时依托国产数据库、卫星通信业务配套网络传输安全防护能力，保障客户网络与数字资产安全稳定运行；\n2、控股子公司创智联恒主要拥有低轨卫星通信载荷等系列自主产品，是专业从事5G通信和低轨卫星通信业务的设备商，为国家首批试验星的载荷承制厂家，首批参与中国卫星网络集团有限公司卫星标准研究并提案的厂家之一", "plates": ["网络安全"], "limit_up_days": 1, "turnover_ratio": 37.34, "first_limit_up": 1796360739, "break_limit_up_times": 0}, {"code": "603169", "name": "兰石重装", "price": 5.7, "change_pct": 10.04, "reason": "公司子公司研发的新型微通道焊接式热交换器（PCHE）应用于中国聚变工程实验堆（CFETR）氦冷固态包层热工测试项目，且公司承接了核聚变真空室构件研发任务，与相关企业达成战略合作", "plates": ["核聚变"], "limit_up_days": 2, "turnover_ratio": 6.37, "first_limit_up": 1796349061, "break_limit_up_times": 3}, {"code": "000066", "name": "中国长城", "price": 14.17, "change_pct": 10.02, "reason": "1、公司与华为共建“鹏腾”生态，在产业标准、伙伴计划、技术协同、开源贡献、市场营销、人才培养等方面深度合作；\n2、公司飞腾芯片产品主要包括高性能服务器CPU、高效能桌面CPU等四大系列，为从端到云的各型设备提供核心算力支撑", "plates": ["华为昇腾"], "limit_up_days": 1, "turnover_ratio": 7.46, "first_limit_up": 1796348529, "break_limit_up_times": 1}, {"code": "002855", "name": "捷荣技术", "price": 11.92, "change_pct": 9.96, "reason": "公司精密结构件产品经客户ODM厂家间接供应华为品牌终端，应用于华为手机等产品", "plates": ["华为昇腾"], "limit_up_days": 1, "turnover_ratio": 6.52, "first_limit_up": 1796350626, "break_limit_up_times": 0}, {"code": "600410", "name": "华胜天成", "price": 27.5, "change_pct": 10.0, "reason": "华为昇腾生态合作伙伴，提供算力平台集成、软件适配及运维服务，为政企客户搭建基于昇腾芯片的智算平台；共同参与多个省市智算中心规划建设项目，目前承建的智算中心使用的服务器主要为鲲鹏、昇腾", "plates": ["华为昇腾"], "limit_up_days": 1, "turnover_ratio": 38.61, "first_limit_up": 1796348561, "break_limit_up_times": 4}, {"code": "002889", "name": "东方嘉盛", "price": 15.33, "change_pct": 9.97, "reason": "1、公司与国际头部芯片光刻机厂商合作，共同在深圳建设寄售维修保税仓库，为华南片区集成电路制造企业提供全天候快速响应的光刻机寄售维修服务；\n2、公司是国内领先的一体化供应链服务商；为客户提供包括原材料、零部件及产成品采购、订单及合同管理、进出口代理等在内的一体化供应链管理服务", "plates": ["光刻机（胶）"], "limit_up_days": 1, "turnover_ratio": 20.74, "first_limit_up": 1796361318, "break_limit_up_times": 2}, {"code": "600571", "name": "信雅达", "price": 10.69, "change_pct": 9.98, "reason": "人民币跨境支付系统提供商，昆仑银行跨境支付系统服务商；公司作为有限合伙人参与福州宜德股权投资合伙企业，该基金投资了本源量子计算，以参股基金方式间接涉足量子计算领域", "plates": ["后量子密码"], "limit_up_days": 1, "turnover_ratio": 14.16, "first_limit_up": 1796347922, "break_limit_up_times": 10}, {"code": "000545", "name": "金浦钛业", "price": 2.2, "change_pct": 10.0, "reason": "国内较大的硫酸法钛白粉生产企业之一，子公司徐州钛白金红石生产线已于11月9日开始投料复产", "plates": ["其他"], "limit_up_days": 2, "turnover_ratio": 11.76, "first_limit_up": 1796348664, "break_limit_up_times": 1}, {"code": "002026", "name": "山东威达", "price": 16.08, "change_pct": 9.99, "reason": "公司拟收购航宇九天不低于51%股权，拓展特种电机领域", "plates": ["机器人"], "limit_up_days": 1, "turnover_ratio": 17.48, "first_limit_up": 1796348463, "break_limit_up_times": 3}, {"code": "002226", "name": "江南化工", "price": 7.46, "change_pct": 10.03, "reason": "中国兵工集团旗下，国内品种最齐全的民爆企业之一，实际控制人将变更为中国特种化工集团", "plates": ["其他"], "limit_up_days": 2, "turnover_ratio": 7.2, "first_limit_up": 1796347500, "break_limit_up_times": 0}, {"code": "605018", "name": "长华集团", "price": 13.06, "change_pct": 10.03, "reason": "汽车金属零部件供应商；公司拓展人形机器人用行星滚柱丝杠，产品精度为C5级并向C3级提升，规划新生产线预计2026年三季度建成", "plates": ["机器人"], "limit_up_days": 1, "turnover_ratio": 8.68, "first_limit_up": 1796348305, "break_limit_up_times": 8}, {"code": "600839", "name": "四川长虹", "price": 8.6, "change_pct": 9.97, "reason": "子公司虹信软件的天宫AT800是基于Intel处理器+华为昇腾芯片的AI训练服务器", "plates": ["华为昇腾"], "limit_up_days": 1, "turnover_ratio": 16.38, "first_limit_up": 1796360556, "break_limit_up_times": 0}, {"code": "600180", "name": "*ST瑞茂", "price": 0.89, "change_pct": 9.88, "reason": "公司与新疆金正解除重整投资协议", "plates": ["ST股"], "limit_up_days": 1, "turnover_ratio": 4.69, "first_limit_up": 1796348954, "break_limit_up_times": 8}, {"code": "600198", "name": "大唐电信", "price": 8.01, "change_pct": 10.03, "reason": "1、公司以“自主可控、双模兼容”为目标研发抗量子芯片，采用双模融合架构支持传统与抗量子密码体制平滑过渡，安全芯片产品集成CPU、存储、密码算法及多种通信接口，安全MCU产品可应用于物联终端、工业网络等场景；\n2、公司已布局低轨卫星通信领域，产品包括卫星通信终端、相控阵天线，成功进入卫星通信市场；\n3、中国信息通信科技集团旗下，聚焦集成电路设计和特种通信领域；公司是国内最早从事安全芯片设计的企业之一，二代身份证芯片、社保卡芯片、金融支付芯片等产品已广泛应用，与金融、社保、政府等行业客户形成良好合作关系", "plates": ["后量子密码"], "limit_up_days": 3, "turnover_ratio": 6.88, "first_limit_up": 1796347500, "break_limit_up_times": 3}, {"code": "603232", "name": "格尔软件", "price": 19.37, "change_pct": 9.99, "reason": "1、公司已加入上海鲲鹏生态联盟，投资的上海泓格后量子科技有限公司致力于抗量子密码领域技术研究、标准制定、产品研发，在政务、金融、军队等领域开展试点、和应用推广工作；\n2、公司“格尔AI大模型应用安全护栏系统”成为首个通过中国信通院大模型安全围栏能力评估的系统，并前瞻性地为AI智能体构建“数字身份与信任体系”", "plates": ["后量子密码", "网络安全"], "limit_up_days": 3, "turnover_ratio": 3.03, "first_limit_up": 1796347500, "break_limit_up_times": 0}, {"code": "600895", "name": "张江高科", "price": 31.42, "change_pct": 10.01, "reason": "全资子公司张江浩成创业投资有限公司持有上海微电子10.78%股份；上海微电子是国产光刻机龙头", "plates": ["光刻机（胶）"], "limit_up_days": 1, "turnover_ratio": 8.84, "first_limit_up": 1796363269, "break_limit_up_times": 4}, {"code": "002268", "name": "电科网安", "price": 16.91, "change_pct": 10.02, "reason": "1、公司持续开展量子保密通信技术的研发工作，着力于后量子密码前沿技术研究、标准制定以及产品落地，在抗量子攻击密码算法设计和商用密码算法加速实现等方面进行突破；\n2、公司围绕卫星、终端、天地链路、地面设施等安全需求，打造数据密码机、星端安全组件等产品并实现应用，支撑国家卫星互联网建设", "plates": ["网络安全", "后量子密码"], "limit_up_days": 2, "turnover_ratio": 1.89, "first_limit_up": 1796347500, "break_limit_up_times": 0}, {"code": "600171", "name": "上海贝岭", "price": 21.63, "change_pct": 10.02, "reason": "老牌模拟电路龙头，具备独立的IGBT芯片设计能力，与华大九天在EDA工具、IP定制等诸多方面均有密切合作", "plates": ["国产芯片"], "limit_up_days": 1, "turnover_ratio": 4.7, "first_limit_up": 1796348272, "break_limit_up_times": 1}];
const RISK_STOCKS = {"688130": "[立案调查] 晶华微：晶华微关于立案调查进展暨风险提示公告", "688613": "[立案调查] 奥精医疗：奥精医疗：关于立案调查进展暨风险提示公告", "920964": "[立案调查] [临时公告]润农节水:关于公司董事、常务副总经理被立案调查和留置的公告", "524990": "[立案调查] 26宏桂02：申万宏源证券有限公司关于广西宏桂资本运营集团有限公司高级管理人员被", "524505": "[立案调查] 25宏桂01：申万宏源证券有限公司关于广西宏桂资本运营集团有限公司高级管理人员被", "524784": "[立案调查] 26宏桂01：申万宏源证券有限公司关于广西宏桂资本运营集团有限公司高级管理人员被", "524583": "[立案调查] 25宏桂02：申万宏源证券有限公司关于广西宏桂资本运营集团有限公司高级管理人员被", "300347": "[立案调查] 泰格医药：关于公司实际控制人被中国证券监督管理委员会立案调查的进展公告", "688121": "[立案调查] *ST卓然：关于公司立案调查进展暨退市风险提示公告", "002731": "[立案调查] *ST萃华：关于立案调查进展暨未在规定期限内披露定期报告暨股票可能被终止上市的第", "603922": "[立案调查] ST金鸿顺：金鸿顺关于立案调查进展暨风险提示公告", "603199": "[立案调查] 九华旅游：九华旅游关于副总经理被立案审查调查并留置的公告", "301139": "[立案调查] 元道通信：关于立案调查进展暨风险提示的公告", "688496": "[立案调查] 清越科技：清越科技关于立案调查进展暨风险提示公告", "603008": "[立案调查] 喜临门：喜临门健康睡眠科技股份公司关于立案调查进展暨风险提示公告", "524341": "[立案调查] 25蓉环KV2：东方金诚国际信用评估有限公司关于成都环境投资集团有限公司副董事长", "524488": "[立案调查] 25蓉环YK1：东方金诚国际信用评估有限公司关于成都环境投资集团有限公司副董事长", "920305": "[立案调查] [临时公告]*ST云创:关于公司股票可能被终止上市暨立案调查进展的第六次风险提示", "000638": "[立案调查] *ST万方：关于立案调查进展暨风险提示公告", "524256": "[立案调查] 25蓉环G1：关于成都环境投资集团有限公司副董事长、董事会秘书接受立案调查与留置", "524697": "[立案调查] 26蓉环V1：关于成都环境投资集团有限公司副董事长、董事会秘书接受立案调查与留置", "920370": "[立案调查] [临时公告]新安洁:关于董事长被立案调查和留置的公告", "603169": "[立案调查] 兰石重装：兰石重装关于公司副总经理被留置并立案调查的公告", "300391": "[立案调查] *ST长药：关于立案调查进展暨风险提示公告", "300344": "[立案调查] ST立方：关于立案调查事项进展暨风险提示的公告", "600581": "[立案调查] 八一钢铁：八一钢铁关于中国证券监督管理委员会对控股股东立案调查的公告", "603388": "[立案调查] *ST元成：元成环境股份有限公司关于立案调查进展暨风险提示公告", "300379": "[立案调查] *ST东通：关于立案调查进展暨风险提示公告", "688692": "[立案调查] 达梦数据：关于公司董事兼高级副总经理被立案调查的公告", "000851": "[立案调查] *ST高鸿：关于立案调查进展暨风险提示公告", "300900": "[立案调查] 广联航空：中证鹏元关于关注广联航空工业股份有限公司控股股东、实际控制人、董事长被", "300276": "[立案调查] 三丰智能：关于公司董事被立案调查的公告", "600200": "[立案调查] *ST苏吴：江苏吴中医药发展股份有限公司关于立案调查进展暨风险提示公告", "920023": "[行政处罚事先告知书] [临时公告]*ST田野:关于公司及相关当事人收到中国证券监督管理委员会广西监管局", "148759": "[行政处罚事先告知书] 24天材K3：中信证券股份有限公司关于天山材料股份有限公司及相关当事人收到《行政", "000877": "[行政处罚事先告知书] 天山股份：中信证券股份有限公司关于天山材料股份有限公司及相关当事人收到《行政处罚", "148712": "[行政处罚事先告知书] 24天山K1：中信证券股份有限公司关于天山材料股份有限公司及相关当事人收到《行政", "600476": "[行政处罚事先告知书] *ST湘邮：湖南湘邮科技股份有限公司关于收到中国证券监督管理委员会湖南监管局《行", "002963": "[行政处罚事先告知书] 豪尔赛：关于收到《行政处罚事先告知书》的公告", "300663": "ST/风险警示股", "000820": "[行政处罚事先告知书] 神雾节能：关于收到《行政处罚事先告知书》的公告", "688225": "[行政处罚事先告知书] 亚信集团：关于公司财务总监因非本公司事项收到行政处罚事先告知书暨辞去职务的公告", "300670": "[行政处罚事先告知书] 大烨智能：关于收到《行政处罚事先告知书》的公告", "300500": "[行政处罚事先告知书] 启迪设计：关于收到中国证券监督管理委员会江苏监管局《行政处罚事先告知书》的公告", "301030": "[行政处罚事先告知书] *ST仕净：关于收到《行政处罚事先告知书》的公告", "688033": "[行政处罚事先告知书] *ST天宜：关于公司收到中国证券监督管理委员会北京监管局《行政处罚事先告知书》的", "000892": "[行政处罚事先告知书] 欢瑞世纪：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "920249": "[行政处罚事先告知书] [临时公告]利尔达:关于公司及相关当事人收到中国证券监督管理委员会浙江监管局行政", "000593": "[行政处罚事先告知书] 德龙汇能：关于公司董事长因非本公司事项收到《行政处罚事先告知书》的公告", "002855": "[行政处罚事先告知书] 捷荣技术：关于收到《行政处罚事先告知书》的补充公告", "300169": "[行政处罚事先告知书] 天晟新材：关于收到《行政处罚事先告知书》的公告", "603599": "[行政处罚事先告知书] 广信股份：关于控股股东收到行政处罚事先告知书的公告", "002535": "[行政处罚事先告知书] 林州重机：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "002717": "[行政处罚事先告知书] *ST岭南：关于收到万安县住房和城乡建设局《行政处罚事先告知书》的公告", "600095": "[行政处罚事先告知书] 湘财股份：湘财股份关于子公司收到中国证券监督管理委员会湖南监管局行政处罚事先告知", "002670": "[行政处罚事先告知书] 国盛证券：关于公司及相关当事人收到《行政处罚事先告知书》及《行政监管措施事先告知", "000909": "[行政处罚事先告知书] *ST数源：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "002424": "[行政处罚事先告知书] ST百灵：关于实际控制人收到《行政处罚事先告知书》的公告", "603828": "[行政处罚事先告知书] *ST利达：柯利达关于收到中国证券监督管理委员会江苏监管局《行政处罚事先告知书》", "603363": "[行政处罚事先告知书] 傲农生物：福建傲农生物科技集团股份有限公司关于公司及相关当事人收到中国证券监督管", "301117": "[行政处罚事先告知书] 佳缘科技：关于收到《行政处罚事先告知书》的公告", "600080": "[行政处罚事先告知书] ST金花：金花企业（集团）股份有限公司关于公司董事长收到中国证券监督管理委员会陕", "600299": "[行政处罚事先告知书] 安迪苏：安迪苏关于公司副总经理因非本公司事项收到行政处罚事先告知书的公告", "002779": "[行政处罚事先告知书] 中坚科技：关于收到中国证券监督管理委员会浙江监管局行政处罚事先告知书的公告", "300152": "[行政处罚事先告知书] *ST动力：关于公司及相关人员收到河北监管局行政处罚事先告知书的公告", "603773": "[行政处罚事先告知书] 沃格光电：江西沃格光电集团股份有限公司关于控股股东、实际控制人及持股5%以上股东", "002536": "[行政处罚事先告知书] 飞龙股份：关于独立董事因非本公司事项收到《行政处罚事先告知书》的公告", "002108": "[行政处罚事先告知书] 沧州明珠：沧州明珠关于独立董事因非本公司事项收到《行政处罚事先告知书》的公告", "600530": "[行政处罚事先告知书] 交大昂立：关于收到《行政处罚事先告知书》的公告", "600439": "[行政处罚事先告知书] 瑞贝卡：关于收到《行政处罚事先告知书》的公告", "603300": "[行政处罚事先告知书] 海南华铁：浙江海控南科华铁数智科技股份有限公司关于收到《行政处罚事先告知书》的公", "300278": "[行政处罚事先告知书] 华昌达：关于公司董事长因非本公司事项收到《行政处罚事先告知书》的公告", "603717": "[行政处罚事先告知书] 天域生物：关于实际控制人收到中国证券监督管理委员会行政处罚事先告知书的公告", "000911": "[行政处罚事先告知书] *ST广糖：广西农投糖业集团股份有限公司关于公司及相关当事人收到《行政处罚事先告", "002528": "[行政处罚事先告知书] *ST英飞：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "600735": "[行政处罚事先告知书] ST新华锦：新华锦关于收到《行政处罚事先告知书》的公告", "300716": "[行政处罚事先告知书] *ST泉为：关于收到《行政处罚事先告知书》的公告", "002759": "[行政处罚事先告知书] 天际股份：关于收到《行政处罚事先告知书》的公告", "002342": "[行政处罚事先告知书] 巨力索具：关于收到中国证券监督管理委员会河北监管局《行政处罚事先告知书》的公告", "600525": "[行政处罚事先告知书] ST长园：关于收到《行政处罚事先告知书》的公告", "300087": "[行政处罚事先告知书] 荃银高科：关于收到《行政处罚事先告知书》的公告", "688793": "[行政处罚事先告知书] 倍轻松：关于实际控制人收到《行政处罚事先告知书》的公告", "002217": "[行政处罚事先告知书] 合力泰：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "300096": "[行政处罚事先告知书] ST易联众：关于收到《行政处罚事先告知书》的公告", "688189": "[行政处罚事先告知书] 南新制药：关于收到《行政处罚事先告知书》的公告", "300831": "[行政处罚事先告知书] 派瑞股份：关于收到《行政处罚事先告知书》的公告", "000716": "[行政处罚事先告知书] 黑芝麻：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "603733": "[行政处罚事先告知书] 仙鹤股份：仙鹤股份有限公司关于实际控制人之一收到行政处罚事先告知书的公告", "605199": "[行政处罚事先告知书] ST葫芦娃：葫芦娃关于收到中国证券监督管理委员会海南监管局《行政处罚事先告知书》", "600850": "[行政处罚事先告知书] 电科数字：中电科数字技术股份有限公司关于收到中国证券监督管理委员会上海监管局《行", "300163": "[行政处罚事先告知书] 先锋新材：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "002193": "[行政处罚事先告知书] 如意集团：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "601718": "[行政处罚事先告知书] 际华集团：际华集团关于收到中国证券监督管理委员会行政处罚事先告知书的公告", "600157": "[行政处罚事先告知书] 永泰能源：永泰能源集团股份有限公司关于公司实际控制人因非本公司事项收到中国证券监", "300201": "[行政处罚事先告知书] 海伦哲：关于第一大股东之控股股东及其实际控制人因非本公司事项收到《行政处罚事先告", "000567": "[行政处罚事先告知书] 海德股份：关于公司及相关人员收到《行政处罚事先告知书》的公告", "601212": "[行政处罚事先告知书] 白银有色：白银有色集团股份有限公司关于公司董事长因非本公司事项收到《行政处罚事先", "688270": "[行政处罚事先告知书] 臻镭科技：浙江臻镭科技股份有限公司关于收到《行政处罚事先告知书》的公告", "603377": "[行政处罚事先告知书] ST东时：关于实际控制人收到北京证监局《行政处罚事先告知书》的公告", "300205": "[行政处罚事先告知书] *ST天喻：关于收到中国证券监督管理委员会湖北监管局《行政处罚事先告知书》的公告", "600082": "[行政处罚事先告知书] 海泰发展：天津海泰科技发展股份有限公司关于收到中国证券监督管理委员会天津监管局《", "600599": "[行政处罚事先告知书] *ST熊猫：*ST熊猫关于收到中国证监会湖南监管局《行政处罚事先告知书》的公告", "600759": "[行政处罚事先告知书] 洲际油气：洲际油气股份有限公司关于公司股东收到行政处罚事先告知书的公告", "002598": "[行政处罚事先告知书] 山东章鼓：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "300081": "[行政处罚事先告知书] 恒信东方：关于收到中国证券监督管理委员会北京监管局《行政处罚事先告知书》的公告", "002159": "[行政处罚事先告知书] 三特索道：关于公司及相关责任人收到《行政处罚事先告知书》的公告", "002538": "[行政处罚事先告知书] 司尔特：关于公司及相关当事人收到中国证监会安徽监管局《行政处罚及市场禁入事先告知", "600481": "[行政处罚事先告知书] 双良节能：双良节能系统股份有限公司关于公司及控股股东收到行政处罚事先告知书的公告", "688209": "[行政处罚事先告知书] 英集芯：英集芯关于收到《行政处罚事先告知书》的公告", "300209": "[行政处罚事先告知书] 行云科技：关于股东收到《行政处罚事先告知书》的公告", "603789": "[行政处罚事先告知书] *ST星农：*ST星农关于收到《行政处罚事先告知书》的公告", "300796": "[行政处罚事先告知书] 贝斯美：关于实际控制人收到《行政处罚事先告知书》的公告", "601162": "[行政处罚事先告知书] 天风证券：天风证券股份有限公司关于收到中国证券监督管理委员会福建监管局《行政处罚", "300111": "[行政处罚事先告知书] 向日葵：关于收到《行政处罚事先告知书》的公告", "603398": "[行政处罚事先告知书] *ST沐邦：江西沐邦高科股份有限公司关于公司及相关当事人收到《行政处罚事先告知书", "688575": "[行政处罚事先告知书] 亚辉龙：关于收到行政处罚事先告知书的公告", "600753": "[行政处罚事先告知书] *ST海钦：海钦股份关于收到《行政处罚事先告知书》的公告", "002512": "[行政处罚事先告知书] 达华智能：关于收到中国证券监督管理委员会福建监管局《行政处罚事先告知书》的公告", "688005": "[行政处罚事先告知书] 容百科技：关于收到《行政处罚事先告知书》的公告", "603421": "[行政处罚事先告知书] 鼎信通讯：鼎信通讯关于公司董事兼副总经理收到行政处罚事先告知书的公告"};