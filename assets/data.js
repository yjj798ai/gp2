const UPDATE_TIME = "2026-12-17 16:20";
const THS_HOT = [
  {
    "name": "人形机器人",
    "rise": 1.09,
    "rate": 0,
    "tag": "9家涨停",
    "hotTag": "连续46天上榜",
    "rankChg": 0,
    "etfName": "机器人ETF",
    "code": "886069"
  },
  {
    "name": "量子科技",
    "rise": 2.14,
    "rate": 0,
    "tag": "3家涨停",
    "hotTag": "连续14天上榜",
    "rankChg": 0,
    "etfName": "云计算ETF",
    "code": "885730"
  },
  {
    "name": "共封装光学(CPO)",
    "rise": 0.84,
    "rate": 0,
    "tag": "1家涨停",
    "hotTag": "连续354天上榜",
    "rankChg": 0,
    "etfName": "创业板人工智能ETF",
    "code": "886033"
  },
  {
    "name": "机器人概念",
    "rise": 0.74,
    "rate": 0,
    "tag": "20家涨停",
    "hotTag": "连续45天上榜",
    "rankChg": 0,
    "etfName": "机器人ETF",
    "code": "885517"
  },
  {
    "name": "网络安全",
    "rise": 1.81,
    "rate": 0,
    "tag": "9家涨停",
    "hotTag": "连续15天上榜",
    "rankChg": 0,
    "etfName": "云计算ETF",
    "code": "885459"
  },
  {
    "name": "光纤概念",
    "rise": 1.1,
    "rate": 0,
    "tag": "4家涨停",
    "hotTag": "",
    "rankChg": 2,
    "etfName": "深成长ETF",
    "code": "886084"
  },
  {
    "name": "人工智能",
    "rise": 0.62,
    "rate": 0,
    "tag": "15家涨停",
    "hotTag": "连续61天上榜",
    "rankChg": 0,
    "etfName": "科创创业人工智能ETF",
    "code": "885728"
  },
  {
    "name": "英伟达概念",
    "rise": 0.64,
    "rate": 0,
    "tag": "",
    "hotTag": "",
    "rankChg": -2,
    "etfName": "创业板人工智能ETF",
    "code": "886048"
  },
  {
    "name": "芯片概念",
    "rise": 0.5,
    "rate": 0,
    "tag": "14家涨停",
    "hotTag": "连续64天上榜",
    "rankChg": 0,
    "etfName": "芯片ETF",
    "code": "885756"
  },
  {
    "name": "创新药",
    "rise": -0.2,
    "rate": 0,
    "tag": "",
    "hotTag": "连续184天上榜",
    "rankChg": 0,
    "etfName": "科创创新药ETF",
    "code": "886015"
  },
  {
    "name": "华为昇腾",
    "rise": 0.39,
    "rate": 0,
    "tag": "1家涨停",
    "hotTag": "连续17天上榜",
    "rankChg": 0,
    "etfName": "软件ETF",
    "code": "886058"
  },
  {
    "name": "存储芯片",
    "rise": -0.12,
    "rate": 0,
    "tag": "2家涨停",
    "hotTag": "连续307天上榜",
    "rankChg": 0,
    "etfName": "芯片ETF",
    "code": "886042"
  },
  {
    "name": "PCB概念",
    "rise": 0.7,
    "rate": 0,
    "tag": "1家涨停",
    "hotTag": "连续177天上榜",
    "rankChg": 0,
    "etfName": "消费电子ETF",
    "code": "885959"
  },
  {
    "name": "可控核聚变",
    "rise": 0.88,
    "rate": 0,
    "tag": "4家涨停",
    "hotTag": "10天8次上榜",
    "rankChg": 0,
    "etfName": "电网设备ETF",
    "code": "886065"
  },
  {
    "name": "电子身份证",
    "rise": 2.66,
    "rate": 0,
    "tag": "1家涨停",
    "hotTag": "5天3次上榜",
    "rankChg": 0,
    "etfName": "信息安全ETF",
    "code": "885975"
  },
  {
    "name": "ST板块",
    "rise": -2.38,
    "rate": 0,
    "tag": "2家涨停",
    "hotTag": "10天8次上榜",
    "rankChg": 0,
    "etfName": "",
    "code": "885699"
  },
  {
    "name": "消费电子概念",
    "rise": 1.45,
    "rate": 0,
    "tag": "13家涨停",
    "hotTag": "",
    "rankChg": 0,
    "etfName": "消费电子ETF",
    "code": "885800"
  },
  {
    "name": "先进封装",
    "rise": -0.09,
    "rate": 0,
    "tag": "1家涨停",
    "hotTag": "5天4次上榜",
    "rankChg": 0,
    "etfName": "芯片ETF",
    "code": "886009"
  },
  {
    "name": "商业航天",
    "rise": 0.78,
    "rate": 0,
    "tag": "11家涨停",
    "hotTag": "连续283天上榜",
    "rankChg": 0,
    "etfName": "卫星ETF",
    "code": "886078"
  },
  {
    "name": "核电",
    "rise": 0.38,
    "rate": 0,
    "tag": "8家涨停",
    "hotTag": "",
    "rankChg": 0,
    "etfName": "绿色电力ETF",
    "code": "885571"
  }
];
const THS_EVENTS = [
  {
    "title": "传OpenAI首款AI硬件明年量产 或成IPO差异化卖点",
    "desc": "",
    "heat": 317465,
    "direction": "端侧AI",
    "themes": [
      "端侧AI",
      "智能音箱",
      "消费电子"
    ],
    "stocks": [
      {
        "name": "慧为智能",
        "code": "920876",
        "chg": 30.0
      }
    ]
  },
  {
    "title": "谷歌发布网络安全AI模型Gemini Titanium，48小时发现超100个零日漏洞，暂不向公众开放",
    "desc": "",
    "heat": 311869,
    "direction": "网络安全",
    "themes": [
      "网络安全"
    ],
    "stocks": [
      {
        "name": "思特奇",
        "code": "300608",
        "chg": 20.0
      }
    ]
  },
  {
    "title": "特斯拉Optimus，明年上岗洗车",
    "desc": "",
    "heat": 295637,
    "direction": "人形机器人",
    "themes": [
      "人形机器人",
      "减速器",
      "电机"
    ],
    "stocks": [
      {
        "name": "广和通",
        "code": "300638",
        "chg": 19.988707
      }
    ]
  },
  {
    "title": "全球电力行业首张“通量密”一体路由器IP专网在深圳成功试点",
    "desc": "",
    "heat": 260429,
    "direction": "量子科技",
    "themes": [
      "量子科技"
    ],
    "stocks": [
      {
        "name": "盛邦安全",
        "code": "688651",
        "chg": 16.027088
      }
    ]
  },
  {
    "title": "SpaceX 星舰第 16 次试飞定档 12 月 20 日，将尝试同时回收助推器和飞船",
    "desc": "",
    "heat": 210479,
    "direction": "商业航天",
    "themes": [
      "商业航天"
    ],
    "stocks": [
      {
        "name": "广和通",
        "code": "300638",
        "chg": 19.988707
      }
    ]
  },
  {
    "title": "调研三农工作",
    "desc": "",
    "heat": 158467,
    "direction": "农业",
    "themes": [
      "农业种植",
      "生态农业"
    ],
    "stocks": [
      {
        "name": "飞鹿股份",
        "code": "300665",
        "chg": 5.718954
      }
    ]
  },
  {
    "title": "利好突袭！清晨，全线拉升！芯片巨头，重大宣布",
    "desc": "",
    "heat": 126420,
    "direction": "存储芯片",
    "themes": [
      "存储芯片",
      "半导体",
      "光刻机"
    ],
    "stocks": [
      {
        "name": "科翔股份",
        "code": "300903",
        "chg": 10.601266
      }
    ]
  },
  {
    "title": "金刚石散热片“放量”尚需时日",
    "desc": "",
    "heat": 1081,
    "direction": "金刚石散热",
    "themes": [
      "金刚石散热",
      "培育钻石"
    ],
    "stocks": [
      {
        "name": "沃尔德",
        "code": "688028",
        "chg": 2.379916
      }
    ]
  }
];
const XGT_HOT = [];
const PREV_RECOMMENDED = [];
const CHEAP_STOCKS = [
  {
    "code": "002467",
    "name": "二六三",
    "hot_rank": 1,
    "hot_rank_chg": 0,
    "stock_cnt": 5893,
    "price": "7.45",
    "change": "10.04",
    "market_id": "33",
    "circulate_market_value": "10190078600.00",
    "change_type": "1",
    "change_section": "8",
    "change_days": "6",
    "change_reason": "网络安全",
    "xgb_concepts": []
  },
  {
    "code": "002086",
    "name": "东方海洋",
    "hot_rank": 4,
    "hot_rank_chg": 0,
    "stock_cnt": 5893,
    "price": "6.76",
    "change": "-3.15",
    "market_id": "33",
    "circulate_market_value": "10687365800.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": []
  },
  {
    "code": "600376",
    "name": "首开股份",
    "hot_rank": 6,
    "hot_rank_chg": 0,
    "stock_cnt": 5893,
    "price": "3.49",
    "change": "10.10",
    "market_id": "17",
    "circulate_market_value": "9002682700.00",
    "change_type": "1",
    "change_section": "4",
    "change_days": "4",
    "change_reason": "人形机器人",
    "xgb_concepts": []
  },
  {
    "code": "002685",
    "name": "华东重机",
    "hot_rank": 9,
    "hot_rank_chg": 0,
    "stock_cnt": 5893,
    "price": "7.50",
    "change": "-9.96",
    "market_id": "33",
    "circulate_market_value": "7557679800.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": []
  },
  {
    "code": "002045",
    "name": "国光电器",
    "hot_rank": 10,
    "hot_rank_chg": 2,
    "stock_cnt": 5893,
    "price": "12.24",
    "change": "9.97",
    "market_id": "33",
    "circulate_market_value": "6876834500.00",
    "change_type": "1",
    "change_section": "5",
    "change_days": "3",
    "change_reason": "AI眼镜",
    "xgb_concepts": []
  },
  {
    "code": "000721",
    "name": "西安饮食",
    "hot_rank": 11,
    "hot_rank_chg": -1,
    "stock_cnt": 5893,
    "price": "9.48",
    "change": "5.69",
    "market_id": "33",
    "circulate_market_value": "4857175700.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": []
  },
  {
    "code": "002724",
    "name": "海洋王",
    "hot_rank": 14,
    "hot_rank_chg": 1,
    "stock_cnt": 5893,
    "price": "10.54",
    "change": "10.02",
    "market_id": "33",
    "circulate_market_value": "5977572800.00",
    "change_type": "1",
    "change_section": 1,
    "change_days": 1,
    "change_reason": "专业照明",
    "xgb_concepts": []
  },
  {
    "code": "600797",
    "name": "浙大网新",
    "hot_rank": 15,
    "hot_rank_chg": -1,
    "stock_cnt": 5893,
    "price": "8.33",
    "change": "-10.04",
    "market_id": "17",
    "circulate_market_value": "8559294700.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": []
  },
  {
    "code": "002197",
    "name": "证通电子",
    "hot_rank": 16,
    "hot_rank_chg": 0,
    "stock_cnt": 5893,
    "price": "9.00",
    "change": "10.02",
    "market_id": "33",
    "circulate_market_value": "4806000100.00",
    "change_type": "1",
    "change_section": 1,
    "change_days": 1,
    "change_reason": "IDC及云计算",
    "xgb_concepts": []
  },
  {
    "code": "002583",
    "name": "海能达",
    "hot_rank": 19,
    "hot_rank_chg": 0,
    "stock_cnt": 5893,
    "price": "9.32",
    "change": "10.04",
    "market_id": "33",
    "circulate_market_value": "11958843300.00",
    "change_type": "1",
    "change_section": 1,
    "change_days": 1,
    "change_reason": "量子科技",
    "xgb_concepts": []
  },
  {
    "code": "000656",
    "name": "金科股份",
    "hot_rank": 20,
    "hot_rank_chg": 0,
    "stock_cnt": 5893,
    "price": "0.57",
    "change": "-9.52",
    "market_id": "33",
    "circulate_market_value": "5349657000.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": []
  },
  {
    "code": "600839",
    "name": "四川长虹",
    "hot_rank": 21,
    "hot_rank_chg": 0,
    "stock_cnt": 5893,
    "price": "6.74",
    "change": "2.74",
    "market_id": "17",
    "circulate_market_value": "31104821000.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": []
  },
  {
    "code": "000530",
    "name": "冰山冷热",
    "hot_rank": 29,
    "hot_rank_chg": 0,
    "stock_cnt": 5893,
    "price": "10.20",
    "change": "-8.36",
    "market_id": "33",
    "circulate_market_value": "6121190600.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": []
  },
  {
    "code": "601777",
    "name": "千里科技",
    "hot_rank": 30,
    "hot_rank_chg": 1,
    "stock_cnt": 5893,
    "price": "7.46",
    "change": "10.03",
    "market_id": "17",
    "circulate_market_value": "33727407000.00",
    "change_type": "1",
    "change_section": "2",
    "change_days": "2",
    "change_reason": "JEPA",
    "xgb_concepts": []
  },
  {
    "code": "600103",
    "name": "青山纸业",
    "hot_rank": 33,
    "hot_rank_chg": 1,
    "stock_cnt": 5893,
    "price": "3.63",
    "change": "3.71",
    "market_id": "17",
    "circulate_market_value": "8030754400.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": []
  },
  {
    "code": "002642",
    "name": "荣联科技",
    "hot_rank": 34,
    "hot_rank_chg": 1,
    "stock_cnt": 5893,
    "price": "10.08",
    "change": "-10.00",
    "market_id": "33",
    "circulate_market_value": "6668729600.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": []
  },
  {
    "code": "300608",
    "name": "思特奇",
    "hot_rank": 36,
    "hot_rank_chg": 1,
    "stock_cnt": 5893,
    "price": "12.90",
    "change": "20.00",
    "market_id": "33",
    "circulate_market_value": "3926322100.00",
    "change_type": "1",
    "change_section": "2",
    "change_days": "2",
    "change_reason": "参股考拉悠然（JEPA概念）",
    "xgb_concepts": []
  },
  {
    "code": "000586",
    "name": "汇源通信",
    "hot_rank": 37,
    "hot_rank_chg": 1,
    "stock_cnt": 5893,
    "price": "11.26",
    "change": "9.96",
    "market_id": "33",
    "circulate_market_value": "2152799400.00",
    "change_type": "1",
    "change_section": "2",
    "change_days": "2",
    "change_reason": "光通信",
    "xgb_concepts": []
  },
  {
    "code": "000818",
    "name": "航锦科技",
    "hot_rank": 38,
    "hot_rank_chg": -2,
    "stock_cnt": 5893,
    "price": "11.95",
    "change": "5.47",
    "market_id": "33",
    "circulate_market_value": "7865626700.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": []
  },
  {
    "code": "002506",
    "name": "协鑫集成",
    "hot_rank": 41,
    "hot_rank_chg": 1,
    "stock_cnt": 5893,
    "price": "1.63",
    "change": "-9.95",
    "market_id": "33",
    "circulate_market_value": "9526440500.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": []
  },
  {
    "code": "001208",
    "name": "华菱线缆",
    "hot_rank": 42,
    "hot_rank_chg": 2,
    "stock_cnt": 5893,
    "price": "12.36",
    "change": "9.96",
    "market_id": "33",
    "circulate_market_value": "3939548000.00",
    "change_type": "1",
    "change_section": 1,
    "change_days": 1,
    "change_reason": "拟收购鑫诠脑",
    "xgb_concepts": []
  },
  {
    "code": "600776",
    "name": "东方通信",
    "hot_rank": 46,
    "hot_rank_chg": 3,
    "stock_cnt": 5893,
    "price": "12.18",
    "change": "10.03",
    "market_id": "17",
    "circulate_market_value": "11644080800.00",
    "change_type": "1",
    "change_section": 1,
    "change_days": 1,
    "change_reason": "网络安全",
    "xgb_concepts": []
  },
  {
    "code": "600722",
    "name": "金牛化工",
    "hot_rank": 51,
    "hot_rank_chg": 2,
    "stock_cnt": 5893,
    "price": "12.82",
    "change": "5.51",
    "market_id": "17",
    "circulate_market_value": "8721698200.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": []
  },
  {
    "code": "002969",
    "name": "嘉美包装",
    "hot_rank": 54,
    "hot_rank_chg": 0,
    "stock_cnt": 5893,
    "price": "8.86",
    "change": "10.06",
    "market_id": "33",
    "circulate_market_value": "9681621000.00",
    "change_type": "1",
    "change_section": 1,
    "change_days": 1,
    "change_reason": "实控人俞浩（追觅）",
    "xgb_concepts": []
  },
  {
    "code": "600654",
    "name": "中安科",
    "hot_rank": 57,
    "hot_rank_chg": 0,
    "stock_cnt": 5893,
    "price": "2.87",
    "change": "9.96",
    "market_id": "17",
    "circulate_market_value": "6651029300.00",
    "change_type": "1",
    "change_section": 1,
    "change_days": 1,
    "change_reason": "网络安全",
    "xgb_concepts": []
  },
  {
    "code": "600719",
    "name": "大连热电",
    "hot_rank": 59,
    "hot_rank_chg": 0,
    "stock_cnt": 5893,
    "price": "7.45",
    "change": "-3.75",
    "market_id": "17",
    "circulate_market_value": "3014267000.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": []
  },
  {
    "code": "600468",
    "name": "百利电气",
    "hot_rank": 63,
    "hot_rank_chg": 0,
    "stock_cnt": 5893,
    "price": "5.69",
    "change": "10.06",
    "market_id": "17",
    "circulate_market_value": "6189214000.00",
    "change_type": "1",
    "change_section": 1,
    "change_days": 1,
    "change_reason": "可控核聚变",
    "xgb_concepts": []
  },
  {
    "code": "000881",
    "name": "中广核技",
    "hot_rank": 73,
    "hot_rank_chg": 2,
    "stock_cnt": 5893,
    "price": "6.25",
    "change": "10.04",
    "market_id": "33",
    "circulate_market_value": "5719855300.00",
    "change_type": "1",
    "change_section": 1,
    "change_days": 1,
    "change_reason": "核电材料",
    "xgb_concepts": []
  },
  {
    "code": "000525",
    "name": "红太阳",
    "hot_rank": 74,
    "hot_rank_chg": -2,
    "stock_cnt": 5893,
    "price": "5.00",
    "change": "3.09",
    "market_id": "33",
    "circulate_market_value": "5558800000.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": []
  },
  {
    "code": "002235",
    "name": "安妮股份",
    "hot_rank": 75,
    "hot_rank_chg": 1,
    "stock_cnt": 5893,
    "price": "6.62",
    "change": "9.97",
    "market_id": "33",
    "circulate_market_value": "3664688400.00",
    "change_type": "1",
    "change_section": 1,
    "change_days": 1,
    "change_reason": "彩票印制",
    "xgb_concepts": []
  },
  {
    "code": "600785",
    "name": "新华百货",
    "hot_rank": 78,
    "hot_rank_chg": 5,
    "stock_cnt": 5893,
    "price": "10.96",
    "change": "10.04",
    "market_id": "17",
    "circulate_market_value": "3462086400.00",
    "change_type": "1",
    "change_section": 1,
    "change_days": 1,
    "change_reason": "零售",
    "xgb_concepts": []
  },
  {
    "code": "600396",
    "name": "华电辽能",
    "hot_rank": 79,
    "hot_rank_chg": -2,
    "stock_cnt": 5893,
    "price": "8.92",
    "change": "-1.44",
    "market_id": "17",
    "circulate_market_value": "13136544800.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": []
  },
  {
    "code": "000559",
    "name": "万向钱潮",
    "hot_rank": 81,
    "hot_rank_chg": -2,
    "stock_cnt": 5893,
    "price": "12.25",
    "change": "2.60",
    "market_id": "33",
    "circulate_market_value": "40756719000.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": []
  },
  {
    "code": "000066",
    "name": "中国长城",
    "hot_rank": 82,
    "hot_rank_chg": -2,
    "stock_cnt": 5893,
    "price": "12.84",
    "change": "0.55",
    "market_id": "33",
    "circulate_market_value": "41416574000.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": []
  },
  {
    "code": "000521",
    "name": "长虹美菱",
    "hot_rank": 84,
    "hot_rank_chg": 0,
    "stock_cnt": 5893,
    "price": "5.01",
    "change": "-3.84",
    "market_id": "33",
    "circulate_market_value": "4385197200.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": []
  },
  {
    "code": "002212",
    "name": "天融信",
    "hot_rank": 85,
    "hot_rank_chg": -3,
    "stock_cnt": 5893,
    "price": "7.09",
    "change": "1.72",
    "market_id": "33",
    "circulate_market_value": "8272960700.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": []
  },
  {
    "code": "603758",
    "name": "秦安股份",
    "hot_rank": 88,
    "hot_rank_chg": 3,
    "stock_cnt": 5893,
    "price": "9.67",
    "change": "10.01",
    "market_id": "17",
    "circulate_market_value": "4188232200.00",
    "change_type": "1",
    "change_section": 1,
    "change_days": 1,
    "change_reason": "投资墨现科技",
    "xgb_concepts": []
  },
  {
    "code": "002015",
    "name": "协鑫能科",
    "hot_rank": 94,
    "hot_rank_chg": 1,
    "stock_cnt": 5893,
    "price": "9.54",
    "change": "-5.64",
    "market_id": "33",
    "circulate_market_value": "15486517000.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": []
  },
  {
    "code": "000592",
    "name": "平潭发展",
    "hot_rank": 95,
    "hot_rank_chg": 1,
    "stock_cnt": 5893,
    "price": "6.62",
    "change": "-4.06",
    "market_id": "33",
    "circulate_market_value": "12677912000.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": []
  },
  {
    "code": "002249",
    "name": "大洋电机",
    "hot_rank": 98,
    "hot_rank_chg": 0,
    "stock_cnt": 5893,
    "price": "6.99",
    "change": "4.64",
    "market_id": "33",
    "circulate_market_value": "13046099300.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": []
  },
  {
    "code": "600381",
    "name": "青海春天",
    "hot_rank": 99,
    "hot_rank_chg": 4,
    "stock_cnt": 5893,
    "price": "5.51",
    "change": "9.98",
    "market_id": "17",
    "circulate_market_value": "3234704700.00",
    "change_type": "1",
    "change_section": 1,
    "change_days": 1,
    "change_reason": "白酒",
    "xgb_concepts": []
  },
  {
    "code": "600172",
    "name": "黄河旋风",
    "hot_rank": 100,
    "hot_rank_chg": -1,
    "stock_cnt": 5893,
    "price": "10.05",
    "change": "-1.37",
    "market_id": "17",
    "circulate_market_value": "12907423700.00",
    "change_type": "",
    "change_section": "",
    "change_days": "",
    "change_reason": "",
    "xgb_concepts": []
  }
];
const RECOMMENDED = [];
const ALL_STOCKS = [{"code": "002467", "name": "二六三", "hot_rank": 1, "hot_rank_chg": 0, "stock_cnt": 5893, "price": "7.45", "change": "10.04", "market_id": "33", "circulate_market_value": "10190078600.00", "change_type": "1", "change_section": "8", "change_days": "6", "change_reason": "网络安全", "xgb_concepts": []}, {"code": "000158", "name": "常山北明", "hot_rank": 2, "hot_rank_chg": 0, "stock_cnt": 5893, "price": "18.40", "change": "-9.76", "market_id": "33", "circulate_market_value": "29267843000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002268", "name": "电科网安", "hot_rank": 3, "hot_rank_chg": 0, "stock_cnt": 5893, "price": "26.02", "change": "10.02", "market_id": "33", "circulate_market_value": "21989744000.00", "change_type": "1", "change_section": "11", "change_days": "6", "change_reason": "量子科技"}, {"code": "002086", "name": "东方海洋", "hot_rank": 4, "hot_rank_chg": 0, "stock_cnt": 5893, "price": "6.76", "change": "-3.15", "market_id": "33", "circulate_market_value": "10687365800.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": []}, {"code": "002384", "name": "东山精密", "hot_rank": 5, "hot_rank_chg": 0, "stock_cnt": 5893, "price": "81.84", "change": "6.12", "market_id": "33", "circulate_market_value": "113456570000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600376", "name": "首开股份", "hot_rank": 6, "hot_rank_chg": 0, "stock_cnt": 5893, "price": "3.49", "change": "10.10", "market_id": "17", "circulate_market_value": "9002682700.00", "change_type": "1", "change_section": "4", "change_days": "4", "change_reason": "人形机器人", "xgb_concepts": []}, {"code": "600877", "name": "电科芯片", "hot_rank": 7, "hot_rank_chg": 0, "stock_cnt": 5893, "price": "13.70", "change": "10.04", "market_id": "17", "circulate_market_value": "16221615000.00", "change_type": "1", "change_section": "3", "change_days": "3", "change_reason": "硅基模拟芯片"}, {"code": "002242", "name": "九阳股份", "hot_rank": 8, "hot_rank_chg": 0, "stock_cnt": 5893, "price": "32.75", "change": "2.34", "market_id": "33", "circulate_market_value": "24947824000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002685", "name": "华东重机", "hot_rank": 9, "hot_rank_chg": 0, "stock_cnt": 5893, "price": "7.50", "change": "-9.96", "market_id": "33", "circulate_market_value": "7557679800.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": []}, {"code": "002045", "name": "国光电器", "hot_rank": 10, "hot_rank_chg": 2, "stock_cnt": 5893, "price": "12.24", "change": "9.97", "market_id": "33", "circulate_market_value": "6876834500.00", "change_type": "1", "change_section": "5", "change_days": "3", "change_reason": "AI眼镜", "xgb_concepts": []}, {"code": "000721", "name": "西安饮食", "hot_rank": 11, "hot_rank_chg": -1, "stock_cnt": 5893, "price": "9.48", "change": "5.69", "market_id": "33", "circulate_market_value": "4857175700.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": []}, {"code": "000678", "name": "襄阳轴承", "hot_rank": 12, "hot_rank_chg": -1, "stock_cnt": 5893, "price": "18.46", "change": "10.01", "market_id": "33", "circulate_market_value": "8484433800.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "机器人轴承"}, {"code": "600410", "name": "华胜天成", "hot_rank": 13, "hot_rank_chg": 0, "stock_cnt": 5893, "price": "21.23", "change": "-4.02", "market_id": "17", "circulate_market_value": "23278582000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002724", "name": "海洋王", "hot_rank": 14, "hot_rank_chg": 1, "stock_cnt": 5893, "price": "10.54", "change": "10.02", "market_id": "33", "circulate_market_value": "5977572800.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "专业照明", "xgb_concepts": []}, {"code": "600797", "name": "浙大网新", "hot_rank": 15, "hot_rank_chg": -1, "stock_cnt": 5893, "price": "8.33", "change": "-10.04", "market_id": "17", "circulate_market_value": "8559294700.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": []}, {"code": "002197", "name": "证通电子", "hot_rank": 16, "hot_rank_chg": 0, "stock_cnt": 5893, "price": "9.00", "change": "10.02", "market_id": "33", "circulate_market_value": "4806000100.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "IDC及云计算", "xgb_concepts": []}, {"code": "603728", "name": "鸣志电器", "hot_rank": 17, "hot_rank_chg": 1, "stock_cnt": 5893, "price": "66.50", "change": "10.01", "market_id": "17", "circulate_market_value": "27855686000.00", "change_type": "1", "change_section": "2", "change_days": "2", "change_reason": "人形机器人"}, {"code": "300308", "name": "中际旭创", "hot_rank": 18, "hot_rank_chg": -1, "stock_cnt": 5893, "price": "457.99", "change": "2.92", "market_id": "33", "circulate_market_value": "505751000000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002583", "name": "海能达", "hot_rank": 19, "hot_rank_chg": 0, "stock_cnt": 5893, "price": "9.32", "change": "10.04", "market_id": "33", "circulate_market_value": "11958843300.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "量子科技", "xgb_concepts": []}, {"code": "000656", "name": "金科股份", "hot_rank": 20, "hot_rank_chg": 0, "stock_cnt": 5893, "price": "0.57", "change": "-9.52", "market_id": "33", "circulate_market_value": "5349657000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": []}, {"code": "600839", "name": "四川长虹", "hot_rank": 21, "hot_rank_chg": 0, "stock_cnt": 5893, "price": "6.74", "change": "2.74", "market_id": "17", "circulate_market_value": "31104821000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": []}, {"code": "603893", "name": "瑞芯微", "hot_rank": 23, "hot_rank_chg": -1, "stock_cnt": 5893, "price": "239.00", "change": "6.96", "market_id": "17", "circulate_market_value": "101180351000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "603009", "name": "北特科技", "hot_rank": 24, "hot_rank_chg": 0, "stock_cnt": 5893, "price": "79.86", "change": "10.00", "market_id": "17", "circulate_market_value": "27662691000.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "人形机器人丝杠"}, {"code": "300502", "name": "新易盛", "hot_rank": 26, "hot_rank_chg": 0, "stock_cnt": 5893, "price": "202.05", "change": "1.46", "market_id": "33", "circulate_market_value": "253516930000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002432", "name": "九安医疗", "hot_rank": 27, "hot_rank_chg": 1, "stock_cnt": 5893, "price": "60.50", "change": "6.31", "market_id": "33", "circulate_market_value": "28170780000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "000555", "name": "神州信息", "hot_rank": 28, "hot_rank_chg": -3, "stock_cnt": 5893, "price": "13.09", "change": "2.99", "market_id": "33", "circulate_market_value": "12761662100.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "000530", "name": "冰山冷热", "hot_rank": 29, "hot_rank_chg": 0, "stock_cnt": 5893, "price": "10.20", "change": "-8.36", "market_id": "33", "circulate_market_value": "6121190600.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": []}, {"code": "601777", "name": "千里科技", "hot_rank": 30, "hot_rank_chg": 1, "stock_cnt": 5893, "price": "7.46", "change": "10.03", "market_id": "17", "circulate_market_value": "33727407000.00", "change_type": "1", "change_section": "2", "change_days": "2", "change_reason": "JEPA", "xgb_concepts": []}, {"code": "000888", "name": "峨眉山A", "hot_rank": 31, "hot_rank_chg": -1, "stock_cnt": 5893, "price": "13.60", "change": "-5.09", "market_id": "33", "circulate_market_value": "7166018200.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "300638", "name": "广和通", "hot_rank": 32, "hot_rank_chg": 0, "stock_cnt": 5893, "price": "21.25", "change": "19.99", "market_id": "33", "circulate_market_value": "11214979200.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "端侧AI"}, {"code": "600103", "name": "青山纸业", "hot_rank": 33, "hot_rank_chg": 1, "stock_cnt": 5893, "price": "3.63", "change": "3.71", "market_id": "17", "circulate_market_value": "8030754400.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": []}, {"code": "002642", "name": "荣联科技", "hot_rank": 34, "hot_rank_chg": 1, "stock_cnt": 5893, "price": "10.08", "change": "-10.00", "market_id": "33", "circulate_market_value": "6668729600.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": []}, {"code": "603667", "name": "五洲新春", "hot_rank": 35, "hot_rank_chg": -2, "stock_cnt": 5893, "price": "64.31", "change": "-0.45", "market_id": "17", "circulate_market_value": "24640500000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "300608", "name": "思特奇", "hot_rank": 36, "hot_rank_chg": 1, "stock_cnt": 5893, "price": "12.90", "change": "20.00", "market_id": "33", "circulate_market_value": "3926322100.00", "change_type": "1", "change_section": "2", "change_days": "2", "change_reason": "参股考拉悠然（JEPA概念）", "xgb_concepts": []}, {"code": "000586", "name": "汇源通信", "hot_rank": 37, "hot_rank_chg": 1, "stock_cnt": 5893, "price": "11.26", "change": "9.96", "market_id": "33", "circulate_market_value": "2152799400.00", "change_type": "1", "change_section": "2", "change_days": "2", "change_reason": "光通信", "xgb_concepts": []}, {"code": "000818", "name": "航锦科技", "hot_rank": 38, "hot_rank_chg": -2, "stock_cnt": 5893, "price": "11.95", "change": "5.47", "market_id": "33", "circulate_market_value": "7865626700.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": []}, {"code": "601138", "name": "工业富联", "hot_rank": 39, "hot_rank_chg": 0, "stock_cnt": 5893, "price": "38.68", "change": "2.41", "market_id": "17", "circulate_market_value": "767569490000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002364", "name": "中恒电气", "hot_rank": 40, "hot_rank_chg": 0, "stock_cnt": 5893, "price": "27.46", "change": "6.72", "market_id": "33", "circulate_market_value": "15326989000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002506", "name": "协鑫集成", "hot_rank": 41, "hot_rank_chg": 1, "stock_cnt": 5893, "price": "1.63", "change": "-9.95", "market_id": "33", "circulate_market_value": "9526440500.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": []}, {"code": "001208", "name": "华菱线缆", "hot_rank": 42, "hot_rank_chg": 2, "stock_cnt": 5893, "price": "12.36", "change": "9.96", "market_id": "33", "circulate_market_value": "3939548000.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "拟收购鑫诠脑", "xgb_concepts": []}, {"code": "002368", "name": "太极股份", "hot_rank": 43, "hot_rank_chg": 4, "stock_cnt": 5893, "price": "13.02", "change": "9.97", "market_id": "33", "circulate_market_value": "8092927000.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "算力网"}, {"code": "002261", "name": "拓维信息", "hot_rank": 44, "hot_rank_chg": -3, "stock_cnt": 5893, "price": "26.09", "change": "-2.90", "market_id": "33", "circulate_market_value": "29901892000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002017", "name": "东信和平", "hot_rank": 45, "hot_rank_chg": 1, "stock_cnt": 5893, "price": "16.78", "change": "3.84", "market_id": "33", "circulate_market_value": "9735292700.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600776", "name": "东方通信", "hot_rank": 46, "hot_rank_chg": 3, "stock_cnt": 5893, "price": "12.18", "change": "10.03", "market_id": "17", "circulate_market_value": "11644080800.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "网络安全", "xgb_concepts": []}, {"code": "002579", "name": "中京电子", "hot_rank": 47, "hot_rank_chg": -4, "stock_cnt": 5893, "price": "15.09", "change": "-3.58", "market_id": "33", "circulate_market_value": "8804083300.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "603232", "name": "格尔软件", "hot_rank": 48, "hot_rank_chg": -3, "stock_cnt": 5893, "price": "21.75", "change": "6.72", "market_id": "17", "circulate_market_value": "5030774900.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600171", "name": "上海贝岭", "hot_rank": 49, "hot_rank_chg": -1, "stock_cnt": 5893, "price": "23.61", "change": "-6.50", "market_id": "17", "circulate_market_value": "16737679000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "000823", "name": "超声电子", "hot_rank": 50, "hot_rank_chg": 0, "stock_cnt": 5893, "price": "20.87", "change": "0.34", "market_id": "33", "circulate_market_value": "12416234300.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600722", "name": "金牛化工", "hot_rank": 51, "hot_rank_chg": 2, "stock_cnt": 5893, "price": "12.82", "change": "5.51", "market_id": "17", "circulate_market_value": "8721698200.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": []}, {"code": "603370", "name": "华新精科", "hot_rank": 52, "hot_rank_chg": -1, "stock_cnt": 5893, "price": "36.65", "change": "4.83", "market_id": "17", "circulate_market_value": "3095228200.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "603400", "name": "华之杰", "hot_rank": 53, "hot_rank_chg": 3, "stock_cnt": 5893, "price": "39.26", "change": "10.00", "market_id": "17", "circulate_market_value": "1422392700.00", "change_type": "1", "change_section": "3", "change_days": "2", "change_reason": "人形机器人"}, {"code": "002969", "name": "嘉美包装", "hot_rank": 54, "hot_rank_chg": 0, "stock_cnt": 5893, "price": "8.86", "change": "10.06", "market_id": "33", "circulate_market_value": "9681621000.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "实控人俞浩（追觅）", "xgb_concepts": []}, {"code": "001317", "name": "三羊马", "hot_rank": 55, "hot_rank_chg": 3, "stock_cnt": 5893, "price": "40.87", "change": "10.01", "market_id": "33", "circulate_market_value": "3494487900.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "汽车物流"}, {"code": "300394", "name": "天孚通信", "hot_rank": 56, "hot_rank_chg": -4, "stock_cnt": 5893, "price": "154.20", "change": "0.88", "market_id": "33", "circulate_market_value": "167829440000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600654", "name": "中安科", "hot_rank": 57, "hot_rank_chg": 0, "stock_cnt": 5893, "price": "2.87", "change": "9.96", "market_id": "17", "circulate_market_value": "6651029300.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "网络安全", "xgb_concepts": []}, {"code": "002281", "name": "光迅科技", "hot_rank": 58, "hot_rank_chg": -3, "stock_cnt": 5893, "price": "106.90", "change": "1.05", "market_id": "33", "circulate_market_value": "84026580000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600719", "name": "大连热电", "hot_rank": 59, "hot_rank_chg": 0, "stock_cnt": 5893, "price": "7.45", "change": "-3.75", "market_id": "17", "circulate_market_value": "3014267000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": []}, {"code": "002881", "name": "美格智能", "hot_rank": 60, "hot_rank_chg": 1, "stock_cnt": 5893, "price": "43.05", "change": "9.99", "market_id": "33", "circulate_market_value": "7905601300.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "端侧AI"}, {"code": "002164", "name": "宁波东力", "hot_rank": 61, "hot_rank_chg": -1, "stock_cnt": 5893, "price": "26.34", "change": "4.11", "market_id": "33", "circulate_market_value": "12637277300.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "601869", "name": "长飞光纤", "hot_rank": 62, "hot_rank_chg": 2, "stock_cnt": 5893, "price": "260.15", "change": "2.22", "market_id": "17", "circulate_market_value": "105708912000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600468", "name": "百利电气", "hot_rank": 63, "hot_rank_chg": 0, "stock_cnt": 5893, "price": "5.69", "change": "10.06", "market_id": "17", "circulate_market_value": "6189214000.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "可控核聚变", "xgb_concepts": []}, {"code": "603986", "name": "兆易创新", "hot_rank": 64, "hot_rank_chg": -2, "stock_cnt": 5893, "price": "226.95", "change": "1.78", "market_id": "17", "circulate_market_value": "152219520000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "603266", "name": "天龙股份", "hot_rank": 65, "hot_rank_chg": 2, "stock_cnt": 5893, "price": "15.47", "change": "10.03", "market_id": "17", "circulate_market_value": "3076778000.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "人形机器人"}, {"code": "002475", "name": "立讯精密", "hot_rank": 66, "hot_rank_chg": -1, "stock_cnt": 5893, "price": "48.89", "change": "3.10", "market_id": "33", "circulate_market_value": "358579960000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600276", "name": "恒瑞医药", "hot_rank": 67, "hot_rank_chg": 3, "stock_cnt": 5893, "price": "45.55", "change": "-5.30", "market_id": "17", "circulate_market_value": "290563550000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "688836", "name": "宇树科技", "hot_rank": 68, "hot_rank_chg": 0, "stock_cnt": 5893, "price": "748.00", "change": "-1.88", "market_id": "17", "circulate_market_value": "22505615000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "603051", "name": "鹿山新材", "hot_rank": 69, "hot_rank_chg": 2, "stock_cnt": 5893, "price": "32.34", "change": "10.00", "market_id": "17", "circulate_market_value": "5227207900.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "电子皮肤"}, {"code": "002708", "name": "光洋股份", "hot_rank": 70, "hot_rank_chg": -4, "stock_cnt": 5893, "price": "30.37", "change": "2.36", "market_id": "33", "circulate_market_value": "16331016000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002463", "name": "沪电股份", "hot_rank": 71, "hot_rank_chg": -2, "stock_cnt": 5893, "price": "82.63", "change": "3.90", "market_id": "33", "circulate_market_value": "159689820000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "688825", "name": "长鑫科技", "hot_rank": 72, "hot_rank_chg": 1, "stock_cnt": 5893, "price": "40.52", "change": "0.72", "market_id": "17", "circulate_market_value": "182463140000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "000881", "name": "中广核技", "hot_rank": 73, "hot_rank_chg": 2, "stock_cnt": 5893, "price": "6.25", "change": "10.04", "market_id": "33", "circulate_market_value": "5719855300.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "核电材料", "xgb_concepts": []}, {"code": "000525", "name": "红太阳", "hot_rank": 74, "hot_rank_chg": -2, "stock_cnt": 5893, "price": "5.00", "change": "3.09", "market_id": "33", "circulate_market_value": "5558800000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": []}, {"code": "002235", "name": "安妮股份", "hot_rank": 75, "hot_rank_chg": 1, "stock_cnt": 5893, "price": "6.62", "change": "9.97", "market_id": "33", "circulate_market_value": "3664688400.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "彩票印制", "xgb_concepts": []}, {"code": "605488", "name": "福莱新材", "hot_rank": 76, "hot_rank_chg": -2, "stock_cnt": 5893, "price": "55.32", "change": "4.28", "market_id": "17", "circulate_market_value": "16511839000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600487", "name": "亨通光电", "hot_rank": 77, "hot_rank_chg": 1, "stock_cnt": 5893, "price": "39.36", "change": "0.67", "market_id": "17", "circulate_market_value": "96575517000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600785", "name": "新华百货", "hot_rank": 78, "hot_rank_chg": 5, "stock_cnt": 5893, "price": "10.96", "change": "10.04", "market_id": "17", "circulate_market_value": "3462086400.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "零售", "xgb_concepts": []}, {"code": "600396", "name": "华电辽能", "hot_rank": 79, "hot_rank_chg": -2, "stock_cnt": 5893, "price": "8.92", "change": "-1.44", "market_id": "17", "circulate_market_value": "13136544800.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": []}, {"code": "003021", "name": "兆威机电", "hot_rank": 80, "hot_rank_chg": 1, "stock_cnt": 5893, "price": "109.00", "change": "-0.79", "market_id": "33", "circulate_market_value": "22710059000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "000559", "name": "万向钱潮", "hot_rank": 81, "hot_rank_chg": -2, "stock_cnt": 5893, "price": "12.25", "change": "2.60", "market_id": "33", "circulate_market_value": "40756719000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": []}, {"code": "000066", "name": "中国长城", "hot_rank": 82, "hot_rank_chg": -2, "stock_cnt": 5893, "price": "12.84", "change": "0.55", "market_id": "33", "circulate_market_value": "41416574000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": []}, {"code": "301689", "name": "电科思仪", "hot_rank": 83, "hot_rank_chg": 2, "stock_cnt": 5893, "price": "47.11", "change": "11.29", "market_id": "33", "circulate_market_value": "2711720000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "000521", "name": "长虹美菱", "hot_rank": 84, "hot_rank_chg": 0, "stock_cnt": 5893, "price": "5.01", "change": "-3.84", "market_id": "33", "circulate_market_value": "4385197200.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": []}, {"code": "002212", "name": "天融信", "hot_rank": 85, "hot_rank_chg": -3, "stock_cnt": 5893, "price": "7.09", "change": "1.72", "market_id": "33", "circulate_market_value": "8272960700.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": []}, {"code": "600584", "name": "长电科技", "hot_rank": 86, "hot_rank_chg": 4, "stock_cnt": 5893, "price": "55.18", "change": "-0.92", "market_id": "17", "circulate_market_value": "98739896000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600183", "name": "生益科技", "hot_rank": 87, "hot_rank_chg": -1, "stock_cnt": 5893, "price": "66.68", "change": "3.25", "market_id": "17", "circulate_market_value": "160815410000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "603758", "name": "秦安股份", "hot_rank": 88, "hot_rank_chg": 3, "stock_cnt": 5893, "price": "9.67", "change": "10.01", "market_id": "17", "circulate_market_value": "4188232200.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "投资墨现科技", "xgb_concepts": []}, {"code": "002009", "name": "天奇股份", "hot_rank": 89, "hot_rank_chg": -1, "stock_cnt": 5893, "price": "17.46", "change": "0.23", "market_id": "33", "circulate_market_value": "6184878800.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "000700", "name": "模塑科技", "hot_rank": 90, "hot_rank_chg": -1, "stock_cnt": 5893, "price": "19.09", "change": "7.01", "market_id": "33", "circulate_market_value": "17524914000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600641", "name": "先导基电", "hot_rank": 91, "hot_rank_chg": -4, "stock_cnt": 5893, "price": "31.88", "change": "-2.12", "market_id": "17", "circulate_market_value": "29668482000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "605179", "name": "一鸣食品", "hot_rank": 92, "hot_rank_chg": 0, "stock_cnt": 5893, "price": "22.74", "change": "3.79", "market_id": "17", "circulate_market_value": "9118740000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002888", "name": "惠威科技", "hot_rank": 93, "hot_rank_chg": 1, "stock_cnt": 5893, "price": "17.22", "change": "10.03", "market_id": "33", "circulate_market_value": "1290174400.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "智能音箱"}, {"code": "002015", "name": "协鑫能科", "hot_rank": 94, "hot_rank_chg": 1, "stock_cnt": 5893, "price": "9.54", "change": "-5.64", "market_id": "33", "circulate_market_value": "15486517000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": []}, {"code": "000592", "name": "平潭发展", "hot_rank": 95, "hot_rank_chg": 1, "stock_cnt": 5893, "price": "6.62", "change": "-4.06", "market_id": "33", "circulate_market_value": "12677912000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": []}, {"code": "603083", "name": "剑桥科技", "hot_rank": 96, "hot_rank_chg": -3, "stock_cnt": 5893, "price": "105.35", "change": "-0.89", "market_id": "17", "circulate_market_value": "29033235000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "600519", "name": "贵州茅台", "hot_rank": 97, "hot_rank_chg": 0, "stock_cnt": 5893, "price": "1512.00", "change": "-0.13", "market_id": "17", "circulate_market_value": "1890123400000.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": ""}, {"code": "002249", "name": "大洋电机", "hot_rank": 98, "hot_rank_chg": 0, "stock_cnt": 5893, "price": "6.99", "change": "4.64", "market_id": "33", "circulate_market_value": "13046099300.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": []}, {"code": "600381", "name": "青海春天", "hot_rank": 99, "hot_rank_chg": 4, "stock_cnt": 5893, "price": "5.51", "change": "9.98", "market_id": "17", "circulate_market_value": "3234704700.00", "change_type": "1", "change_section": 1, "change_days": 1, "change_reason": "白酒", "xgb_concepts": []}, {"code": "600172", "name": "黄河旋风", "hot_rank": 100, "hot_rank_chg": -1, "stock_cnt": 5893, "price": "10.05", "change": "-1.37", "market_id": "17", "circulate_market_value": "12907423700.00", "change_type": "", "change_section": "", "change_days": "", "change_reason": "", "xgb_concepts": []}];
const LIMIT_UP_POOL = [];
const RISK_STOCKS = {"688130": "[立案调查] 晶华微：晶华微关于立案调查进展暨风险提示公告", "688613": "[立案调查] 奥精医疗：奥精医疗：关于立案调查进展暨风险提示公告", "920964": "[立案调查] [临时公告]润农节水:关于公司董事、常务副总经理被立案调查和留置的公告", "524990": "[立案调查] 26宏桂02：申万宏源证券有限公司关于广西宏桂资本运营集团有限公司高级管理人员被", "524505": "[立案调查] 25宏桂01：申万宏源证券有限公司关于广西宏桂资本运营集团有限公司高级管理人员被", "524784": "[立案调查] 26宏桂01：申万宏源证券有限公司关于广西宏桂资本运营集团有限公司高级管理人员被", "524583": "[立案调查] 25宏桂02：申万宏源证券有限公司关于广西宏桂资本运营集团有限公司高级管理人员被", "300347": "[立案调查] 泰格医药：关于公司实际控制人被中国证券监督管理委员会立案调查的进展公告", "688121": "[立案调查] *ST卓然：关于公司立案调查进展暨退市风险提示公告", "002731": "[立案调查] *ST萃华：关于立案调查进展暨未在规定期限内披露定期报告暨股票可能被终止上市的第", "603922": "[立案调查] ST金鸿顺：金鸿顺关于立案调查进展暨风险提示公告", "603199": "[立案调查] 九华旅游：九华旅游关于副总经理被立案审查调查并留置的公告", "301139": "[立案调查] 元道通信：关于立案调查进展暨风险提示的公告", "688496": "[立案调查] 清越科技：清越科技关于立案调查进展暨风险提示公告", "603008": "[立案调查] 喜临门：喜临门健康睡眠科技股份公司关于立案调查进展暨风险提示公告", "524341": "[立案调查] 25蓉环KV2：东方金诚国际信用评估有限公司关于成都环境投资集团有限公司副董事长", "524488": "[立案调查] 25蓉环YK1：东方金诚国际信用评估有限公司关于成都环境投资集团有限公司副董事长", "920305": "[立案调查] [临时公告]*ST云创:关于公司股票可能被终止上市暨立案调查进展的第六次风险提示", "000638": "[立案调查] *ST万方：关于立案调查进展暨风险提示公告", "524256": "[立案调查] 25蓉环G1：关于成都环境投资集团有限公司副董事长、董事会秘书接受立案调查与留置", "524697": "[立案调查] 26蓉环V1：关于成都环境投资集团有限公司副董事长、董事会秘书接受立案调查与留置", "920370": "[立案调查] [临时公告]新安洁:关于董事长被立案调查和留置的公告", "603169": "[立案调查] 兰石重装：兰石重装关于公司副总经理被留置并立案调查的公告", "300391": "[立案调查] *ST长药：关于立案调查进展暨风险提示公告", "300344": "[立案调查] ST立方：关于立案调查事项进展暨风险提示的公告", "600581": "[立案调查] 八一钢铁：八一钢铁关于中国证券监督管理委员会对控股股东立案调查的公告", "603388": "[立案调查] *ST元成：元成环境股份有限公司关于立案调查进展暨风险提示公告", "300379": "[立案调查] *ST东通：关于立案调查进展暨风险提示公告", "688692": "[立案调查] 达梦数据：关于公司董事兼高级副总经理被立案调查的公告", "000851": "[立案调查] *ST高鸿：关于立案调查进展暨风险提示公告", "300900": "[立案调查] 广联航空：中证鹏元关于关注广联航空工业股份有限公司控股股东、实际控制人、董事长被", "300276": "[立案调查] 三丰智能：关于公司董事被立案调查的公告", "300376": "[行政处罚事先告知书] 易事特：关于董事及独立董事因非本公司事项收到《行政处罚事先告知书》的公告", "002102": "[行政处罚事先告知书] ST能特：关于收到中国证券监督管理委员会湖北监管局《行政处罚事先告知书》的公告", "002674": "[行政处罚事先告知书] 兴业科技：关于收到行政处罚事先告知书的公告", "920023": "[行政处罚事先告知书] [临时公告]*ST田野:关于公司及相关当事人收到中国证券监督管理委员会广西监管局", "148759": "[行政处罚事先告知书] 24天材K3：中信证券股份有限公司关于天山材料股份有限公司及相关当事人收到《行政", "000877": "[行政处罚事先告知书] 天山股份：中信证券股份有限公司关于天山材料股份有限公司及相关当事人收到《行政处罚", "148712": "[行政处罚事先告知书] 24天山K1：中信证券股份有限公司关于天山材料股份有限公司及相关当事人收到《行政", "600476": "[行政处罚事先告知书] *ST湘邮：湖南湘邮科技股份有限公司关于收到中国证券监督管理委员会湖南监管局《行", "002963": "[行政处罚事先告知书] 豪尔赛：关于收到《行政处罚事先告知书》的公告", "300663": "[行政处罚事先告知书] 科蓝软件：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "000820": "[行政处罚事先告知书] 神雾节能：关于收到《行政处罚事先告知书》的公告", "688225": "[行政处罚事先告知书] 亚信集团：关于公司财务总监因非本公司事项收到行政处罚事先告知书暨辞去职务的公告", "300670": "[行政处罚事先告知书] 大烨智能：关于收到《行政处罚事先告知书》的公告", "300500": "[行政处罚事先告知书] 启迪设计：关于收到中国证券监督管理委员会江苏监管局《行政处罚事先告知书》的公告", "301030": "[行政处罚事先告知书] *ST仕净：关于收到《行政处罚事先告知书》的公告", "688033": "[行政处罚事先告知书] *ST天宜：关于公司收到中国证券监督管理委员会北京监管局《行政处罚事先告知书》的", "000892": "[行政处罚事先告知书] 欢瑞世纪：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "920249": "[行政处罚事先告知书] [临时公告]利尔达:关于公司及相关当事人收到中国证券监督管理委员会浙江监管局行政", "000593": "[行政处罚事先告知书] 德龙汇能：关于公司董事长因非本公司事项收到《行政处罚事先告知书》的公告", "002855": "[行政处罚事先告知书] 捷荣技术：关于收到《行政处罚事先告知书》的补充公告", "300169": "[行政处罚事先告知书] 天晟新材：关于收到《行政处罚事先告知书》的公告", "603599": "[行政处罚事先告知书] 广信股份：关于控股股东收到行政处罚事先告知书的公告", "002535": "[行政处罚事先告知书] 林州重机：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "002717": "[行政处罚事先告知书] *ST岭南：关于收到万安县住房和城乡建设局《行政处罚事先告知书》的公告", "600095": "[行政处罚事先告知书] 湘财股份：湘财股份关于子公司收到中国证券监督管理委员会湖南监管局行政处罚事先告知", "002670": "[行政处罚事先告知书] 国盛证券：关于公司及相关当事人收到《行政处罚事先告知书》及《行政监管措施事先告知", "000909": "[行政处罚事先告知书] *ST数源：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "002424": "[行政处罚事先告知书] ST百灵：关于实际控制人收到《行政处罚事先告知书》的公告", "603828": "[行政处罚事先告知书] *ST利达：柯利达关于收到中国证券监督管理委员会江苏监管局《行政处罚事先告知书》", "603363": "[行政处罚事先告知书] 傲农生物：福建傲农生物科技集团股份有限公司关于公司及相关当事人收到中国证券监督管", "301117": "[行政处罚事先告知书] 佳缘科技：关于收到《行政处罚事先告知书》的公告", "600080": "[行政处罚事先告知书] ST金花：金花企业（集团）股份有限公司关于公司董事长收到中国证券监督管理委员会陕", "600299": "[行政处罚事先告知书] 安迪苏：安迪苏关于公司副总经理因非本公司事项收到行政处罚事先告知书的公告", "002779": "[行政处罚事先告知书] 中坚科技：关于收到中国证券监督管理委员会浙江监管局行政处罚事先告知书的公告", "300152": "[行政处罚事先告知书] *ST动力：关于公司及相关人员收到河北监管局行政处罚事先告知书的公告", "603773": "[行政处罚事先告知书] 沃格光电：江西沃格光电集团股份有限公司关于控股股东、实际控制人及持股5%以上股东", "002536": "[行政处罚事先告知书] 飞龙股份：关于独立董事因非本公司事项收到《行政处罚事先告知书》的公告", "002108": "[行政处罚事先告知书] 沧州明珠：沧州明珠关于独立董事因非本公司事项收到《行政处罚事先告知书》的公告", "600530": "[行政处罚事先告知书] 交大昂立：关于收到《行政处罚事先告知书》的公告", "600439": "[行政处罚事先告知书] 瑞贝卡：关于收到《行政处罚事先告知书》的公告", "603300": "[行政处罚事先告知书] 海南华铁：浙江海控南科华铁数智科技股份有限公司关于收到《行政处罚事先告知书》的公", "300278": "[行政处罚事先告知书] 华昌达：关于公司董事长因非本公司事项收到《行政处罚事先告知书》的公告", "603717": "[行政处罚事先告知书] 天域生物：关于实际控制人收到中国证券监督管理委员会行政处罚事先告知书的公告", "000911": "[行政处罚事先告知书] *ST广糖：广西农投糖业集团股份有限公司关于公司及相关当事人收到《行政处罚事先告", "002528": "[行政处罚事先告知书] *ST英飞：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "600735": "[行政处罚事先告知书] ST新华锦：新华锦关于收到《行政处罚事先告知书》的公告", "300716": "[行政处罚事先告知书] *ST泉为：关于收到《行政处罚事先告知书》的公告", "002759": "[行政处罚事先告知书] 天际股份：关于收到《行政处罚事先告知书》的公告", "002342": "[行政处罚事先告知书] 巨力索具：关于收到中国证券监督管理委员会河北监管局《行政处罚事先告知书》的公告", "600525": "[行政处罚事先告知书] ST长园：关于收到《行政处罚事先告知书》的公告", "300087": "[行政处罚事先告知书] 荃银高科：关于收到《行政处罚事先告知书》的公告", "688793": "[行政处罚事先告知书] 倍轻松：关于实际控制人收到《行政处罚事先告知书》的公告", "002217": "[行政处罚事先告知书] 合力泰：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "300096": "[行政处罚事先告知书] ST易联众：关于收到《行政处罚事先告知书》的公告", "688189": "[行政处罚事先告知书] 南新制药：关于收到《行政处罚事先告知书》的公告", "300831": "[行政处罚事先告知书] 派瑞股份：关于收到《行政处罚事先告知书》的公告", "000716": "[行政处罚事先告知书] 黑芝麻：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "603733": "[行政处罚事先告知书] 仙鹤股份：仙鹤股份有限公司关于实际控制人之一收到行政处罚事先告知书的公告", "605199": "[行政处罚事先告知书] ST葫芦娃：葫芦娃关于收到中国证券监督管理委员会海南监管局《行政处罚事先告知书》", "600850": "[行政处罚事先告知书] 电科数字：中电科数字技术股份有限公司关于收到中国证券监督管理委员会上海监管局《行", "300163": "[行政处罚事先告知书] 先锋新材：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "002193": "[行政处罚事先告知书] 如意集团：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "601718": "[行政处罚事先告知书] 际华集团：际华集团关于收到中国证券监督管理委员会行政处罚事先告知书的公告", "600157": "[行政处罚事先告知书] 永泰能源：永泰能源集团股份有限公司关于公司实际控制人因非本公司事项收到中国证券监", "300201": "[行政处罚事先告知书] 海伦哲：关于第一大股东之控股股东及其实际控制人因非本公司事项收到《行政处罚事先告", "000567": "[行政处罚事先告知书] 海德股份：关于公司及相关人员收到《行政处罚事先告知书》的公告", "601212": "[行政处罚事先告知书] 白银有色：白银有色集团股份有限公司关于公司董事长因非本公司事项收到《行政处罚事先", "688270": "[行政处罚事先告知书] 臻镭科技：浙江臻镭科技股份有限公司关于收到《行政处罚事先告知书》的公告", "603377": "[行政处罚事先告知书] ST东时：关于实际控制人收到北京证监局《行政处罚事先告知书》的公告", "300205": "[行政处罚事先告知书] *ST天喻：关于收到中国证券监督管理委员会湖北监管局《行政处罚事先告知书》的公告", "600082": "[行政处罚事先告知书] 海泰发展：天津海泰科技发展股份有限公司关于收到中国证券监督管理委员会天津监管局《", "600599": "[行政处罚事先告知书] *ST熊猫：*ST熊猫关于收到中国证监会湖南监管局《行政处罚事先告知书》的公告", "600759": "[行政处罚事先告知书] 洲际油气：洲际油气股份有限公司关于公司股东收到行政处罚事先告知书的公告", "002598": "[行政处罚事先告知书] 山东章鼓：关于公司及相关当事人收到《行政处罚事先告知书》的公告", "300081": "[行政处罚事先告知书] 恒信东方：关于收到中国证券监督管理委员会北京监管局《行政处罚事先告知书》的公告", "002159": "[行政处罚事先告知书] 三特索道：关于公司及相关责任人收到《行政处罚事先告知书》的公告", "002538": "[行政处罚事先告知书] 司尔特：关于公司及相关当事人收到中国证监会安徽监管局《行政处罚及市场禁入事先告知", "600481": "[行政处罚事先告知书] 双良节能：双良节能系统股份有限公司关于公司及控股股东收到行政处罚事先告知书的公告", "688209": "[行政处罚事先告知书] 英集芯：英集芯关于收到《行政处罚事先告知书》的公告", "300209": "[行政处罚事先告知书] 行云科技：关于股东收到《行政处罚事先告知书》的公告", "603789": "[行政处罚事先告知书] *ST星农：*ST星农关于收到《行政处罚事先告知书》的公告", "300796": "[行政处罚事先告知书] 贝斯美：关于实际控制人收到《行政处罚事先告知书》的公告", "601162": "[行政处罚事先告知书] 天风证券：天风证券股份有限公司关于收到中国证券监督管理委员会福建监管局《行政处罚", "300111": "[行政处罚事先告知书] 向日葵：关于收到《行政处罚事先告知书》的公告", "603398": "[行政处罚事先告知书] *ST沐邦：江西沐邦高科股份有限公司关于公司及相关当事人收到《行政处罚事先告知书", "688575": "[行政处罚事先告知书] 亚辉龙：关于收到行政处罚事先告知书的公告", "600753": "[行政处罚事先告知书] *ST海钦：海钦股份关于收到《行政处罚事先告知书》的公告"};