// 2017–2026 English II: cloze, reading Part A and Part B, including question stems/options.
// Public transcriptions; frequencies are automatic form matches, not official statistics.
const CURATED_GROUPS = [
  {
    "id": "e2-core-001",
    "cat": "主题词组",
    "title": "关切与涉及",
    "tip": "concern 不只表示担心；be concerned about 是担忧，be concerned with 是涉及。",
    "words": [
      {
        "en": "concern",
        "pos": "n./v.",
        "zh": "担忧；关切；涉及"
      },
      {
        "en": "involve",
        "pos": "v.",
        "zh": "涉及；使参与"
      },
      {
        "en": "relate",
        "pos": "v.",
        "zh": "联系；有关"
      }
    ],
    "core": true
  },
  {
    "id": "e2-core-002",
    "cat": "近义词",
    "title": "益处与利益",
    "tip": "benefit 强调益处，advantage 强调优势；interest 在公共议题中也可表示利益。",
    "words": [
      {
        "en": "benefit",
        "pos": "n./v.",
        "zh": "益处；使受益"
      },
      {
        "en": "interest",
        "pos": "n.",
        "zh": "兴趣；利益"
      },
      {
        "en": "advantage",
        "pos": "n.",
        "zh": "优势；有利条件"
      },
      {
        "en": "profit",
        "pos": "n./v.",
        "zh": "利润；获益"
      }
    ],
    "core": true
  },
  {
    "id": "e2-core-003",
    "cat": "近义词",
    "title": "重点与注意",
    "tip": "focus on 聚焦于；pay attention to 注意；concentrate on 集中精力于。",
    "words": [
      {
        "en": "focus",
        "pos": "n./v.",
        "zh": "重点；集中"
      },
      {
        "en": "attention",
        "pos": "n.",
        "zh": "注意；关注"
      },
      {
        "en": "concentrate",
        "pos": "v.",
        "zh": "集中注意力"
      }
    ],
    "core": true
  },
  {
    "id": "e2-core-004",
    "cat": "近义词",
    "title": "努力与奋斗",
    "tip": "make an effort to do 努力做；struggle 强调克服困难的过程，strive for 表示努力争取。",
    "words": [
      {
        "en": "effort",
        "pos": "n.",
        "zh": "努力；尝试"
      },
      {
        "en": "struggle",
        "pos": "n./v.",
        "zh": "艰难努力；斗争"
      },
      {
        "en": "strive",
        "pos": "v.",
        "zh": "努力；力争"
      }
    ],
    "core": true
  },
  {
    "id": "e2-core-005",
    "cat": "近义词",
    "title": "鼓励与激励",
    "tip": "encourage 可表示促进某种行为；incentive 是激励因素，initiative 是倡议或主动性。",
    "words": [
      {
        "en": "encourage",
        "pos": "v.",
        "zh": "鼓励；促进"
      },
      {
        "en": "motivate",
        "pos": "v.",
        "zh": "激励；驱使"
      },
      {
        "en": "incentive",
        "pos": "n.",
        "zh": "激励；刺激因素"
      },
      {
        "en": "initiative",
        "pos": "n.",
        "zh": "倡议；主动性"
      }
    ],
    "core": true
  },
  {
    "id": "e2-core-006",
    "cat": "词族辨析",
    "title": "财政与资金",
    "tip": "financial pressure 财务压力；fund 作动词表示资助，funding 指资金支持。",
    "words": [
      {
        "en": "financial",
        "pos": "adj.",
        "zh": "财务的；金融的"
      },
      {
        "en": "finance",
        "pos": "n./v.",
        "zh": "财政；为……提供资金"
      },
      {
        "en": "fund",
        "pos": "n./v.",
        "zh": "资金；资助"
      },
      {
        "en": "funding",
        "pos": "n.",
        "zh": "资金支持"
      }
    ],
    "core": true
  },
  {
    "id": "e2-core-007",
    "cat": "主题词组",
    "title": "政策与公共事务",
    "tip": "policy 是政策，government 是政府；local authorities 常指地方当局。",
    "words": [
      {
        "en": "policy",
        "pos": "n.",
        "zh": "政策；方针"
      },
      {
        "en": "public",
        "pos": "adj./n.",
        "zh": "公共的；公众"
      },
      {
        "en": "government",
        "pos": "n.",
        "zh": "政府"
      },
      {
        "en": "authority",
        "pos": "n.",
        "zh": "权力；权威；当局"
      }
    ],
    "core": true
  },
  {
    "id": "e2-core-008",
    "cat": "主题词组",
    "title": "社区与个体",
    "tip": "community 不只指居住社区，也可指具有共同特征的群体；individual 强调单个个体。",
    "words": [
      {
        "en": "community",
        "pos": "n.",
        "zh": "社区；群体"
      },
      {
        "en": "individual",
        "pos": "n./adj.",
        "zh": "个人；个体的"
      },
      {
        "en": "population",
        "pos": "n.",
        "zh": "人口；群体"
      }
    ],
    "core": true
  },
  {
    "id": "e2-core-009",
    "cat": "主题词组",
    "title": "行为与理解",
    "tip": "perception 是看法，interpret 是作出解释；assumption 是未经充分证实的假定。",
    "words": [
      {
        "en": "behavior",
        "pos": "n.",
        "zh": "行为；举止"
      },
      {
        "en": "perception",
        "pos": "n.",
        "zh": "感知；看法"
      },
      {
        "en": "interpret",
        "pos": "v.",
        "zh": "理解；解释"
      },
      {
        "en": "assumption",
        "pos": "n.",
        "zh": "假定；设想"
      }
    ],
    "core": true
  },
  {
    "id": "e2-core-010",
    "cat": "主题词组",
    "title": "问题与影响",
    "tip": "issue 可表示有待讨论的问题；consequence 常强调某种行为产生的后果。",
    "words": [
      {
        "en": "issue",
        "pos": "n./v.",
        "zh": "问题；议题；发布"
      },
      {
        "en": "impact",
        "pos": "n./v.",
        "zh": "影响；冲击"
      },
      {
        "en": "consequence",
        "pos": "n.",
        "zh": "后果；结果"
      },
      {
        "en": "crisis",
        "pos": "n.",
        "zh": "危机"
      }
    ],
    "core": true
  },
  {
    "id": "e2-core-011",
    "cat": "近义词",
    "title": "方法与措施",
    "tip": "an approach to a problem 处理问题的方法；take measures 采取措施。",
    "words": [
      {
        "en": "approach",
        "pos": "n./v.",
        "zh": "方法；接近；处理"
      },
      {
        "en": "method",
        "pos": "n.",
        "zh": "方法；办法"
      },
      {
        "en": "measure",
        "pos": "n./v.",
        "zh": "措施；衡量"
      },
      {
        "en": "strategy",
        "pos": "n.",
        "zh": "策略；战略"
      }
    ],
    "core": true
  },
  {
    "id": "e2-core-012",
    "cat": "近义词",
    "title": "维持与保护",
    "tip": "maintain 可接观点表示坚持认为；preserve 强调保护原有状态。",
    "words": [
      {
        "en": "maintain",
        "pos": "v.",
        "zh": "维持；维护；坚持认为"
      },
      {
        "en": "preserve",
        "pos": "v.",
        "zh": "保护；保存"
      }
    ],
    "core": true
  },
  {
    "id": "e2-core-013",
    "cat": "近义词",
    "title": "需求与供给",
    "tip": "demand 可表示市场需求或强烈要求；a shortage of 表示缺少。",
    "words": [
      {
        "en": "demand",
        "pos": "n./v.",
        "zh": "需求；要求"
      },
      {
        "en": "supply",
        "pos": "n./v.",
        "zh": "供给；供应"
      },
      {
        "en": "requirement",
        "pos": "n.",
        "zh": "要求；所需之物"
      },
      {
        "en": "shortage",
        "pos": "n.",
        "zh": "短缺；不足"
      }
    ],
    "core": true
  },
  {
    "id": "e2-core-014",
    "cat": "近义词",
    "title": "机会与可能",
    "tip": "opportunity 强调可利用的时机；possibility 强调是否可能；potential 强调尚未实现的潜力。",
    "words": [
      {
        "en": "opportunity",
        "pos": "n.",
        "zh": "机会；时机"
      },
      {
        "en": "possibility",
        "pos": "n.",
        "zh": "可能性；可能的情况"
      },
      {
        "en": "potential",
        "pos": "n./adj.",
        "zh": "潜力；潜在的"
      }
    ],
    "core": true
  },
  {
    "id": "e2-core-015",
    "cat": "主题词组",
    "title": "责任与职责",
    "tip": "take responsibility for 对……负责；role 可表示某事物发挥的作用。",
    "words": [
      {
        "en": "responsibility",
        "pos": "n.",
        "zh": "责任；职责"
      },
      {
        "en": "duty",
        "pos": "n.",
        "zh": "职责；义务"
      },
      {
        "en": "role",
        "pos": "n.",
        "zh": "作用；角色"
      }
    ],
    "core": true
  },
  {
    "id": "e2-core-016",
    "cat": "近义词",
    "title": "忽视与否定",
    "tip": "overlook 常指没有注意到；ignore 可指有意不理；dismiss an idea 是不予考虑某观点。",
    "words": [
      {
        "en": "overlook",
        "pos": "v.",
        "zh": "忽视；未注意到"
      },
      {
        "en": "ignore",
        "pos": "v.",
        "zh": "忽视；不理会"
      },
      {
        "en": "neglect",
        "pos": "v./n.",
        "zh": "疏于照顾；忽视"
      },
      {
        "en": "dismiss",
        "pos": "v.",
        "zh": "不予考虑；解雇"
      }
    ],
    "core": true
  },
  {
    "id": "e2-core-017",
    "cat": "近义词",
    "title": "评价与态度",
    "tip": "critical 不一定表示批评，也可表示至关重要；optimistic 和 supportive 不可混为一谈。",
    "words": [
      {
        "en": "critical",
        "pos": "adj.",
        "zh": "关键的；批评的"
      },
      {
        "en": "optimistic",
        "pos": "adj.",
        "zh": "乐观的"
      },
      {
        "en": "supportive",
        "pos": "adj.",
        "zh": "支持的"
      },
      {
        "en": "doubt",
        "pos": "n./v.",
        "zh": "怀疑；疑问"
      }
    ],
    "core": true
  },
  {
    "id": "e2-core-018",
    "cat": "短语辨析",
    "title": "转折与替代",
    "tip": "however 表转折；instead 表替代；otherwise 常引出不满足前述条件的后果。",
    "words": [
      {
        "en": "however",
        "pos": "adv.",
        "zh": "然而；不过"
      },
      {
        "en": "nevertheless",
        "pos": "adv.",
        "zh": "尽管如此；仍然"
      },
      {
        "en": "instead",
        "pos": "adv.",
        "zh": "代替；反而"
      },
      {
        "en": "otherwise",
        "pos": "adv.",
        "zh": "否则；在其他方面"
      }
    ],
    "core": true
  },
  {
    "id": "e2-core-019",
    "cat": "短语辨析",
    "title": "让步、条件与结果",
    "tip": "although 表让步；unless 相当于 if not；whereas 表对比；therefore 表结果。",
    "words": [
      {
        "en": "although",
        "pos": "conj.",
        "zh": "虽然；尽管"
      },
      {
        "en": "unless",
        "pos": "conj.",
        "zh": "除非；如果不"
      },
      {
        "en": "whereas",
        "pos": "conj.",
        "zh": "然而；相比之下"
      },
      {
        "en": "therefore",
        "pos": "adv.",
        "zh": "因此；所以"
      }
    ],
    "core": true
  },
  {
    "id": "e2-core-020",
    "cat": "近义词",
    "title": "变化与调整",
    "tip": "shift 强调方向、位置或重点的转移；adjust 常指为适应情况而调整。",
    "words": [
      {
        "en": "alter",
        "pos": "v.",
        "zh": "改变；更改"
      },
      {
        "en": "shift",
        "pos": "n./v.",
        "zh": "转变；转移"
      },
      {
        "en": "change",
        "pos": "n./v.",
        "zh": "改变；变化"
      },
      {
        "en": "adjust",
        "pos": "v.",
        "zh": "调整；适应"
      }
    ],
    "core": true
  },
  {
    "id": "e2-core-021",
    "cat": "主题词组",
    "title": "资源与基础设施",
    "tip": "resources 可指资金、人力等可用资源；infrastructure 指支撑运行的基础设施。",
    "words": [
      {
        "en": "resource",
        "pos": "n.",
        "zh": "资源；可利用的条件"
      },
      {
        "en": "material",
        "pos": "n./adj.",
        "zh": "材料；物质的"
      },
      {
        "en": "infrastructure",
        "pos": "n.",
        "zh": "基础设施"
      },
      {
        "en": "capacity",
        "pos": "n.",
        "zh": "容量；能力"
      }
    ],
    "core": true
  },
  {
    "id": "e2-core-022",
    "cat": "主题词组",
    "title": "数字技术与隐私",
    "tip": "digital 指数字技术形式，online 指联网状态；privacy 不等于数据安全。",
    "words": [
      {
        "en": "digital",
        "pos": "adj.",
        "zh": "数字的；数码的"
      },
      {
        "en": "online",
        "pos": "adj./adv.",
        "zh": "在线的；在网上"
      },
      {
        "en": "privacy",
        "pos": "n.",
        "zh": "隐私；私密性"
      },
      {
        "en": "data",
        "pos": "n.",
        "zh": "数据；资料"
      }
    ],
    "core": true
  },
  {
    "id": "e2-core-023",
    "cat": "主题词组",
    "title": "差距与平等",
    "tip": "gap 可指能力、认知或供需缺口；inequality 强调不平等；balance 可作动词表示权衡。",
    "words": [
      {
        "en": "gap",
        "pos": "n.",
        "zh": "差距；缺口"
      },
      {
        "en": "inequality",
        "pos": "n.",
        "zh": "不平等；差距"
      },
      {
        "en": "balance",
        "pos": "n./v.",
        "zh": "平衡；权衡"
      }
    ],
    "core": true
  },
  {
    "id": "e2-core-024",
    "cat": "近义词",
    "title": "认可与接受",
    "tip": "recognize 不只指认出，也可表示认识到；acknowledge 强调承认事实或问题。",
    "words": [
      {
        "en": "recognize",
        "pos": "v.",
        "zh": "识别；承认；认可"
      },
      {
        "en": "acknowledge",
        "pos": "v.",
        "zh": "承认；认可"
      },
      {
        "en": "accept",
        "pos": "v.",
        "zh": "接受；认可"
      }
    ],
    "core": true
  },
  {
    "id": "e2-core-025",
    "cat": "近义词",
    "title": "处理与解决",
    "tip": "address a problem 表示着手处理，不保证已经解决；resolve 更强调解决问题。",
    "words": [
      {
        "en": "address",
        "pos": "v.",
        "zh": "处理；应对；向……讲话"
      },
      {
        "en": "resolve",
        "pos": "v.",
        "zh": "解决；决心"
      },
      {
        "en": "handle",
        "pos": "v.",
        "zh": "处理；应付"
      }
    ],
    "core": true
  },
  {
    "id": "e2-core-026",
    "cat": "词族辨析",
    "title": "恢复与保护",
    "tip": "restore 是动词，restoration 是名词；recovery 常指健康或经济恢复，conservation 强调保护。",
    "words": [
      {
        "en": "restore",
        "pos": "v.",
        "zh": "恢复；修复"
      },
      {
        "en": "restoration",
        "pos": "n.",
        "zh": "恢复；修复"
      },
      {
        "en": "recovery",
        "pos": "n.",
        "zh": "恢复；复苏"
      },
      {
        "en": "conservation",
        "pos": "n.",
        "zh": "保护；保存"
      }
    ],
    "core": true
  },
  {
    "id": "e2-core-027",
    "cat": "词族辨析",
    "title": "制造与制造商",
    "tip": "manufacture 是制造，manufacturer 是制造商；manufacturing 常表示制造业。",
    "words": [
      {
        "en": "manufacture",
        "pos": "v./n.",
        "zh": "制造；生产"
      },
      {
        "en": "manufacturer",
        "pos": "n.",
        "zh": "制造商；生产者"
      },
      {
        "en": "manufacturing",
        "pos": "n./adj.",
        "zh": "制造业；制造的"
      },
      {
        "en": "product",
        "pos": "n.",
        "zh": "产品；产物"
      }
    ],
    "core": true
  },
  {
    "id": "e2-core-028",
    "cat": "近义词",
    "title": "削弱与威胁",
    "tip": "undermine 强调逐渐损害；threaten 表示构成威胁；be vulnerable to 易受……影响。",
    "words": [
      {
        "en": "undermine",
        "pos": "v.",
        "zh": "逐渐削弱；损害"
      },
      {
        "en": "threaten",
        "pos": "v.",
        "zh": "威胁；危及"
      },
      {
        "en": "vulnerable",
        "pos": "adj.",
        "zh": "脆弱的；易受伤害的"
      }
    ],
    "core": true
  },
  {
    "id": "e2-core-029",
    "cat": "短语辨析",
    "title": "参与与干扰",
    "tip": "engage in 与 participate in 表参与；interfere with 表干扰；contribute to 不只表示积极贡献。",
    "words": [
      {
        "en": "engage in",
        "pos": "phr.",
        "zh": "参与；从事"
      },
      {
        "en": "participate in",
        "pos": "phr.",
        "zh": "参与；参加"
      },
      {
        "en": "interfere with",
        "pos": "phr.",
        "zh": "干扰；妨碍"
      },
      {
        "en": "contribute to",
        "pos": "phr.",
        "zh": "有助于；促成；为……作贡献"
      }
    ],
    "core": true
  },
  {
    "id": "e2-core-030",
    "cat": "近义词",
    "title": "解释与证明合理",
    "tip": "explain 说明原因；justify 强调为行为或判断提供合理依据。",
    "words": [
      {
        "en": "explain",
        "pos": "v.",
        "zh": "解释；说明"
      },
      {
        "en": "justify",
        "pos": "v.",
        "zh": "证明……合理；为……辩解"
      },
      {
        "en": "reasonable",
        "pos": "adj.",
        "zh": "合理的；通情达理的"
      }
    ],
    "core": true
  }
];
const CORE_LEGACY_IDS = new Set(["e2-001", "e2-002", "e2-003", "e2-004", "e2-005", "e2-006", "e2-008", "e2-009", "e2-010", "e2-012", "e2-013", "e2-014", "e2-015", "e2-017", "e2-018", "e2-025", "e2-026", "e2-027", "e2-028", "e2-029", "e2-030", "e2-032", "e2-033", "e2-035", "e2-036", "e2-037", "e2-038", "e2-040", "e2-041", "e2-042", "e2-044", "e2-050", "e2-051", "e2-052", "e2-053", "e2-054", "e2-055", "e2-056", "e2-057", "e2-058", "e2-059", "e2-060", "e2-061", "e2-062", "e2-063", "e2-064", "e2-065", "e2-066", "e2-067", "e2-070", "e2-071", "e2-072", "e2-073", "e2-074", "e2-075", "e2-077", "e2-078", "e2-079", "e2-080", "e2-081", "e2-082", "e2-083", "e2-084", "e2-086", "e2-087", "e2-090", "e2-092", "e2-093"]);
const WORD_EVIDENCE = {"affect":{"years":[2017,2020,2021,2023,2024,2026],"passage":5,"stems":1,"options":4},"effect":{"years":[2017,2018,2019,2020,2022,2023,2024,2025],"passage":18,"stems":2,"options":2},"effective":{"years":[2018,2019,2021,2025],"passage":3,"stems":0,"options":3},"efficient":{"years":[2018],"passage":1,"stems":0,"options":0},"economic":{"years":[2017,2018,2020,2021,2022,2023,2024,2026],"passage":10,"stems":2,"options":4},"economical":{"years":[],"passage":0,"stems":0,"options":0},"economy":{"years":[2018,2020,2021,2022,2024,2026],"passage":16,"stems":0,"options":6},"economics":{"years":[2022,2024],"passage":2,"stems":0,"options":0},"adapt":{"years":[2020,2023,2025],"passage":5,"stems":0,"options":0},"adopt":{"years":[2025],"passage":1,"stems":0,"options":0},"adept":{"years":[],"passage":0,"stems":0,"options":0},"income":{"years":[2022,2023,2025],"passage":5,"stems":0,"options":5},"outcome":{"years":[2018,2019,2020,2025,2026],"passage":2,"stems":0,"options":4},"overcome":{"years":[2025],"passage":0,"stems":0,"options":1},"become":{"years":[2017,2018,2019,2020,2021,2022,2023,2024,2025,2026],"passage":32,"stems":1,"options":11},"employer":{"years":[2019,2020,2021,2025,2026],"passage":8,"stems":1,"options":0},"employee":{"years":[2023,2025,2026],"passage":4,"stems":1,"options":2},"employment":{"years":[2017,2020,2021,2026],"passage":4,"stems":0,"options":1},"unemployment":{"years":[2021],"passage":3,"stems":0,"options":0},"personal":{"years":[2018,2019,2020,2022,2023,2024,2026],"passage":10,"stems":0,"options":2},"personnel":{"years":[2021],"passage":1,"stems":0,"options":0},"personality":{"years":[2023],"passage":0,"stems":0,"options":1},"price":{"years":[2017,2018,2020,2021,2022,2023,2024,2025],"passage":17,"stems":1,"options":7},"prize":{"years":[],"passage":0,"stems":0,"options":0},"praise":{"years":[],"passage":0,"stems":0,"options":0},"rise":{"years":[2017,2018,2019,2020,2021,2022,2023,2024,2025,2026],"passage":11,"stems":2,"options":8},"raise":{"years":[2017,2020,2021,2023,2024,2025,2026],"passage":9,"stems":0,"options":6},"arise":{"years":[2019],"passage":0,"stems":0,"options":1},"arouse":{"years":[2020],"passage":0,"stems":0,"options":1},"consume":{"years":[2017,2019,2021,2023],"passage":5,"stems":0,"options":2},"consumer":{"years":[2018,2019,2022,2023,2024],"passage":14,"stems":0,"options":4},"consumption":{"years":[2021,2024,2025],"passage":1,"stems":0,"options":3},"assume":{"years":[2018,2019,2020,2021,2024,2025,2026],"passage":7,"stems":0,"options":1},"compete":{"years":[2026],"passage":0,"stems":0,"options":1},"competent":{"years":[2025],"passage":1,"stems":0,"options":0},"competition":{"years":[2017,2018,2021,2024],"passage":5,"stems":2,"options":7},"competitive":{"years":[2018],"passage":0,"stems":0,"options":1},"position":{"years":[2021,2024],"passage":3,"stems":0,"options":0},"positive":{"years":[2019,2020,2023,2024,2025,2026],"passage":9,"stems":0,"options":3},"possess":{"years":[],"passage":0,"stems":0,"options":0},"possession":{"years":[],"passage":0,"stems":0,"options":0},"process":{"years":[2019,2021,2022,2023,2024,2025,2026],"passage":12,"stems":1,"options":3},"progress":{"years":[2018,2019,2022,2024,2025,2026],"passage":6,"stems":1,"options":3},"proceed":{"years":[2019,2025],"passage":2,"stems":0,"options":0},"procedure":{"years":[2019],"passage":0,"stems":0,"options":1},"contract":{"years":[],"passage":0,"stems":0,"options":0},"contrast":{"years":[2017,2024],"passage":1,"stems":0,"options":1},"contact":{"years":[2018],"passage":3,"stems":0,"options":0},"principle":{"years":[2017,2018,2019],"passage":1,"stems":0,"options":2},"principal":{"years":[2018],"passage":1,"stems":0,"options":0},"acquire":{"years":[2018],"passage":1,"stems":1,"options":0},"require":{"years":[2017,2019,2020,2022,2023,2024,2026],"passage":16,"stems":3,"options":2},"inquire":{"years":[],"passage":0,"stems":0,"options":0},"inquiry":{"years":[2018],"passage":0,"stems":0,"options":1},"assure":{"years":[],"passage":0,"stems":0,"options":0},"ensure":{"years":[2017,2019,2020,2022,2023,2024,2025],"passage":7,"stems":0,"options":4},"insure":{"years":[],"passage":0,"stems":0,"options":0},"advice":{"years":[2018,2019,2020,2021,2024,2025,2026],"passage":5,"stems":1,"options":2},"advise":{"years":[2018,2019,2024,2025],"passage":4,"stems":0,"options":1},"device":{"years":[2017,2024,2025],"passage":5,"stems":1,"options":0},"devise":{"years":[2017],"passage":1,"stems":0,"options":0},"perspective":{"years":[2017,2019,2023,2025,2026],"passage":4,"stems":0,"options":1},"prospect":{"years":[2021,2022,2024],"passage":2,"stems":0,"options":2},"prospective":{"years":[],"passage":0,"stems":0,"options":0},"attitude":{"years":[2017,2018,2019,2021,2022],"passage":2,"stems":4,"options":0},"altitude":{"years":[],"passage":0,"stems":0,"options":0},"aptitude":{"years":[],"passage":0,"stems":0,"options":0},"quantity":{"years":[],"passage":0,"stems":0,"options":0},"quality":{"years":[2017,2018,2020,2021,2023,2024,2025,2026],"passage":7,"stems":0,"options":9},"qualify":{"years":[2024],"passage":0,"stems":0,"options":1},"qualification":{"years":[],"passage":0,"stems":0,"options":0},"respectful":{"years":[],"passage":0,"stems":0,"options":0},"respectable":{"years":[2023],"passage":0,"stems":0,"options":1},"respective":{"years":[],"passage":0,"stems":0,"options":0},"respectively":{"years":[2021],"passage":1,"stems":0,"options":0},"sensitive":{"years":[2017,2020,2021,2022,2023,2024,2026],"passage":8,"stems":0,"options":2},"sensible":{"years":[],"passage":0,"stems":0,"options":0},"sensory":{"years":[],"passage":0,"stems":0,"options":0},"industrial":{"years":[],"passage":0,"stems":0,"options":0},"industrious":{"years":[],"passage":0,"stems":0,"options":0},"industry":{"years":[2017,2019,2021,2022,2023,2024,2026],"passage":12,"stems":0,"options":4},"valuable":{"years":[2019,2020,2021,2023,2025,2026],"passage":3,"stems":2,"options":3},"invaluable":{"years":[],"passage":0,"stems":0,"options":0},"valueless":{"years":[],"passage":0,"stems":0,"options":0},"continuous":{"years":[2018],"passage":0,"stems":0,"options":1},"continual":{"years":[2020],"passage":0,"stems":0,"options":1},"consistent":{"years":[],"passage":0,"stems":0,"options":0},"considerable":{"years":[2021,2023],"passage":2,"stems":0,"options":1},"considerate":{"years":[],"passage":0,"stems":0,"options":0},"consideration":{"years":[2019],"passage":2,"stems":0,"options":0},"available":{"years":[2017,2019,2020,2023,2024],"passage":5,"stems":0,"options":1},"accessible":{"years":[2022],"passage":1,"stems":0,"options":0},"reliable":{"years":[2018],"passage":0,"stems":0,"options":1},"support":{"years":[2019,2021,2023,2024,2025,2026],"passage":12,"stems":1,"options":10},"suppose":{"years":[2018,2022],"passage":1,"stems":0,"options":1},"oppose":{"years":[2019,2020],"passage":0,"stems":0,"options":2},"propose":{"years":[2019,2021,2023,2025],"passage":2,"stems":1,"options":1},"complement":{"years":[],"passage":0,"stems":0,"options":0},"compliment":{"years":[2018,2020],"passage":1,"stems":0,"options":2},"supplement":{"years":[2022,2025],"passage":1,"stems":0,"options":1},"imply":{"years":[2017,2019,2024,2025,2026],"passage":3,"stems":5,"options":0},"infer":{"years":[2018,2020,2022,2025],"passage":0,"stems":6,"options":0},"refer":{"years":[2020],"passage":1,"stems":0,"options":0},"prefer":{"years":[2023,2026],"passage":2,"stems":0,"options":0},"receipt":{"years":[2022],"passage":1,"stems":0,"options":0},"recipe":{"years":[],"passage":0,"stems":0,"options":0},"recipient":{"years":[],"passage":0,"stems":0,"options":0},"reception":{"years":[],"passage":0,"stems":0,"options":0},"capital":{"years":[2017,2021],"passage":2,"stems":0,"options":0},"captain":{"years":[],"passage":0,"stems":0,"options":0},"capacity":{"years":[2018,2019,2023,2025,2026],"passage":9,"stems":0,"options":2},"asset":{"years":[2018,2024],"passage":1,"stems":0,"options":2},"assert":{"years":[2021],"passage":1,"stems":0,"options":0},"assess":{"years":[2021,2024],"passage":0,"stems":0,"options":3},"access":{"years":[2020,2022,2026],"passage":1,"stems":0,"options":3},"objective":{"years":[2021,2023,2026],"passage":2,"stems":0,"options":3},"subjective":{"years":[2026],"passage":1,"stems":0,"options":0},"objection":{"years":[],"passage":0,"stems":0,"options":0},"object":{"years":[],"passage":0,"stems":0,"options":0},"prevent":{"years":[2017,2019,2022,2023,2025],"passage":3,"stems":0,"options":3},"protect":{"years":[2017,2018,2022,2023,2026],"passage":5,"stems":1,"options":3},"preserve":{"years":[2019,2022,2023,2025],"passage":1,"stems":0,"options":3},"reserve":{"years":[2017,2020,2021],"passage":4,"stems":0,"options":0},"distribute":{"years":[2025],"passage":1,"stems":0,"options":0},"contribute":{"years":[2020,2021,2022,2023,2024,2025,2026],"passage":3,"stems":1,"options":6},"attribute":{"years":[2022],"passage":1,"stems":0,"options":0},"reduce":{"years":[2017,2018,2019,2021,2022,2023,2024,2025,2026],"passage":13,"stems":0,"options":9},"deduce":{"years":[],"passage":0,"stems":0,"options":0},"produce":{"years":[2017,2018,2019,2021,2023,2024,2026],"passage":14,"stems":0,"options":2},"reproduce":{"years":[2018],"passage":1,"stems":0,"options":0},"transform":{"years":[2018],"passage":1,"stems":0,"options":0},"transfer":{"years":[2021,2023],"passage":0,"stems":0,"options":2},"transport":{"years":[2024,2026],"passage":1,"stems":0,"options":1},"transmit":{"years":[],"passage":0,"stems":0,"options":0},"appropriate":{"years":[],"passage":0,"stems":0,"options":0},"approximate":{"years":[],"passage":0,"stems":0,"options":0},"appreciate":{"years":[2020,2023,2025],"passage":2,"stems":0,"options":1},"extend":{"years":[2020,2023,2024],"passage":4,"stems":0,"options":2},"extent":{"years":[],"passage":0,"stems":0,"options":0},"expand":{"years":[2020,2023,2024,2025],"passage":2,"stems":0,"options":2},"expense":{"years":[2017,2020,2021,2022],"passage":4,"stems":0,"options":0},"health":{"years":[2018,2019,2020,2021,2022,2024,2025,2026],"passage":43,"stems":7,"options":16},"wealth":{"years":[2022,2024],"passage":2,"stems":0,"options":0},"welfare":{"years":[2019],"passage":0,"stems":0,"options":1},"well-being":{"years":[2018,2019,2021],"passage":1,"stems":0,"options":2},"conscious":{"years":[2021],"passage":1,"stems":0,"options":0},"conscience":{"years":[2019],"passage":1,"stems":0,"options":0},"conscientious":{"years":[],"passage":0,"stems":0,"options":0},"simulate":{"years":[],"passage":0,"stems":0,"options":0},"stimulate":{"years":[],"passage":0,"stems":0,"options":0},"simulation":{"years":[],"passage":0,"stems":0,"options":0},"stimulation":{"years":[],"passage":0,"stems":0,"options":0},"immigrant":{"years":[2019],"passage":1,"stems":0,"options":2},"emigrant":{"years":[],"passage":0,"stems":0,"options":0},"migrate":{"years":[2019],"passage":1,"stems":0,"options":0},"discrete":{"years":[],"passage":0,"stems":0,"options":0},"discreet":{"years":[],"passage":0,"stems":0,"options":0},"discretion":{"years":[],"passage":0,"stems":0,"options":0},"increase":{"years":[2017,2018,2019,2020,2021,2022,2023,2024,2025,2026],"passage":22,"stems":2,"options":15},"grow":{"years":[2017,2019,2020,2021,2022,2023,2024,2025],"passage":18,"stems":1,"options":7},"surge":{"years":[],"passage":0,"stems":0,"options":0},"decline":{"years":[2017,2019,2021,2023,2024,2025,2026],"passage":6,"stems":0,"options":7},"decrease":{"years":[2022,2023],"passage":1,"stems":0,"options":1},"drop":{"years":[2021],"passage":1,"stems":0,"options":0},"plunge":{"years":[],"passage":0,"stems":0,"options":0},"remain stable":{"years":[],"passage":0,"stems":0,"options":0},"level off":{"years":[],"passage":0,"stems":0,"options":0},"fluctuate":{"years":[2024],"passage":1,"stems":1,"options":0},"vary":{"years":[2020],"passage":1,"stems":0,"options":0},"proportion":{"years":[],"passage":0,"stems":0,"options":0},"percentage":{"years":[2017,2022],"passage":2,"stems":0,"options":1},"share":{"years":[2018,2019,2021,2022,2023,2024,2025,2026],"passage":24,"stems":2,"options":7},"ratio":{"years":[],"passage":0,"stems":0,"options":0},"significant":{"years":[2017,2019,2020,2023,2024,2026],"passage":12,"stems":0,"options":2},"essential":{"years":[2018,2019,2025],"passage":0,"stems":1,"options":2},"crucial":{"years":[2017,2025],"passage":1,"stems":0,"options":1},"necessary":{"years":[2018,2020,2023,2024],"passage":4,"stems":0,"options":0},"cause":{"years":[2017,2018,2019,2020,2022,2023,2024,2026],"passage":10,"stems":2,"options":5},"reason":{"years":[2017,2019,2020,2021,2022,2023,2025,2026],"passage":16,"stems":2,"options":1},"factor":{"years":[2017,2018,2021,2022,2023,2025,2026],"passage":4,"stems":0,"options":7},"element":{"years":[2017,2020,2026],"passage":2,"stems":1,"options":1},"obtain":{"years":[2019,2024,2026],"passage":1,"stems":0,"options":3},"gain":{"years":[2017,2018,2019,2021,2024,2025,2026],"passage":8,"stems":0,"options":4},"achieve":{"years":[2019,2020,2021],"passage":4,"stems":0,"options":2},"attain":{"years":[2020],"passage":0,"stems":0,"options":1},"improve":{"years":[2017,2019,2020,2021,2022,2023,2024,2025,2026],"passage":7,"stems":0,"options":12},"enhance":{"years":[2017,2023,2024,2025,2026],"passage":2,"stems":0,"options":4},"promote":{"years":[2017,2018,2023,2024,2025,2026],"passage":4,"stems":0,"options":6},"boost":{"years":[2017,2018,2020,2021,2022,2023,2024,2025],"passage":7,"stems":0,"options":7},"alleviate":{"years":[2023],"passage":1,"stems":0,"options":0},"relieve":{"years":[2017,2018,2020,2022],"passage":0,"stems":0,"options":4},"ease":{"years":[2017],"passage":0,"stems":0,"options":1},"job":{"years":[2017,2018,2019,2020,2021,2022,2024],"passage":35,"stems":0,"options":15},"work":{"years":[2017,2018,2019,2020,2021,2022,2023,2024,2025,2026],"passage":64,"stems":1,"options":15},"career":{"years":[2017,2018,2020,2024,2026],"passage":6,"stems":0,"options":4},"occupation":{"years":[],"passage":0,"stems":0,"options":0},"ability":{"years":[2018,2019,2020,2021,2022,2023,2024,2025],"passage":12,"stems":0,"options":6},"skill":{"years":[2017,2019,2020,2021,2022,2024],"passage":13,"stems":1,"options":5},"competence":{"years":[],"passage":0,"stems":0,"options":0},"potential":{"years":[2017,2019,2021,2022,2024,2026],"passage":5,"stems":0,"options":3},"salary":{"years":[2020,2025],"passage":2,"stems":0,"options":0},"wage":{"years":[2017,2025],"passage":6,"stems":0,"options":0},"reward":{"years":[2021,2023,2025,2026],"passage":7,"stems":0,"options":4},"company":{"years":[2018,2020,2021,2022,2023,2024],"passage":27,"stems":3,"options":5},"firm":{"years":[2017,2020,2022,2023,2024],"passage":6,"stems":0,"options":1},"enterprise":{"years":[],"passage":0,"stems":0,"options":0},"business":{"years":[2017,2018,2019,2020,2021,2022,2023,2024,2025,2026],"passage":30,"stems":2,"options":13},"purchase":{"years":[2018,2019,2022,2023,2025],"passage":8,"stems":0,"options":2},"spend":{"years":[2017,2020,2021,2022,2023,2024,2026],"passage":12,"stems":0,"options":4},"cost":{"years":[2018,2019,2020,2021,2022,2023,2024,2025,2026],"passage":23,"stems":0,"options":9},"afford":{"years":[2023,2024],"passage":1,"stems":0,"options":1},"customer":{"years":[2018,2021,2022,2023,2025],"passage":14,"stems":0,"options":6},"client":{"years":[],"passage":0,"stems":0,"options":0},"audience":{"years":[2025],"passage":1,"stems":0,"options":0},"education":{"years":[2017,2018,2021,2023,2024],"passage":6,"stems":1,"options":3},"training":{"years":[2018,2019,2020,2022],"passage":6,"stems":0,"options":4},"instruction":{"years":[],"passage":0,"stems":0,"options":0},"learning":{"years":[2017,2018,2022,2023],"passage":5,"stems":0,"options":1},"evidence":{"years":[2022,2023,2024,2026],"passage":4,"stems":0,"options":1},"proof":{"years":[2025,2026],"passage":1,"stems":0,"options":1},"data":{"years":[2017,2018,2021,2022,2023,2024,2026],"passage":17,"stems":0,"options":5},"information":{"years":[2018,2019,2020,2021,2022,2023,2024,2025,2026],"passage":17,"stems":1,"options":8},"research":{"years":[2017,2018,2019,2020,2021,2023,2024,2025,2026],"passage":16,"stems":2,"options":6},"survey":{"years":[2019,2020,2022,2023,2026],"passage":15,"stems":2,"options":0},"investigate":{"years":[2022],"passage":1,"stems":0,"options":0},"examine":{"years":[2021,2023],"passage":0,"stems":0,"options":2},"view":{"years":[2017,2018,2019,2021,2023,2025,2026],"passage":15,"stems":1,"options":4},"opinion":{"years":[2018,2019,2020,2021,2025,2026],"passage":15,"stems":0,"options":6},"argument":{"years":[2021,2022],"passage":4,"stems":0,"options":0},"claim":{"years":[2017,2018,2019,2021,2023,2024],"passage":5,"stems":0,"options":2},"indicate":{"years":[2018,2019,2022,2023],"passage":0,"stems":3,"options":1},"demonstrate":{"years":[2021,2024],"passage":6,"stems":0,"options":1},"reveal":{"years":[2018,2020,2021,2023,2025],"passage":3,"stems":1,"options":3},"suggest":{"years":[2017,2018,2019,2020,2021,2022,2023,2024,2025,2026],"passage":21,"stems":5,"options":0},"difficulty":{"years":[2019,2024,2025,2026],"passage":3,"stems":0,"options":2},"obstacle":{"years":[],"passage":0,"stems":0,"options":0},"challenge":{"years":[2017,2018,2019,2020,2021,2022,2023,2024,2025,2026],"passage":9,"stems":2,"options":6},"barrier":{"years":[2025],"passage":1,"stems":0,"options":0},"environment":{"years":[2017,2019,2022,2023,2025],"passage":11,"stems":0,"options":1},"ecology":{"years":[2017],"passage":1,"stems":0,"options":1},"sustainable":{"years":[2018,2022,2023,2024],"passage":3,"stems":0,"options":3},"renewable":{"years":[2018],"passage":5,"stems":2,"options":0},"beneficial":{"years":[2024],"passage":1,"stems":0,"options":1},"favorable":{"years":[],"passage":0,"stems":0,"options":0},"harmful":{"years":[2019,2023],"passage":1,"stems":0,"options":1},"adverse":{"years":[],"passage":0,"stems":0,"options":0},"shortage":{"years":[2017,2018,2019,2021,2022,2023,2024,2026],"passage":10,"stems":2,"options":4},"deficit":{"years":[2025],"passage":1,"stems":0,"options":0},"defect":{"years":[],"passage":0,"stems":0,"options":0},"drawback":{"years":[],"passage":0,"stems":0,"options":0},"choice":{"years":[2017,2019,2020,2021,2022,2023,2024,2025,2026],"passage":9,"stems":0,"options":5},"option":{"years":[2020,2021,2025,2026],"passage":3,"stems":0,"options":2},"alternative":{"years":[2018,2021,2023],"passage":2,"stems":0,"options":2},"decision":{"years":[2019,2020,2021,2022,2023],"passage":11,"stems":1,"options":5},"employ":{"years":[2020,2022],"passage":3,"stems":0,"options":0},"employable":{"years":[],"passage":0,"stems":0,"options":0},"unemployed":{"years":[2017,2021],"passage":4,"stems":0,"options":1},"develop":{"years":[2017,2018,2023,2024,2025,2026],"passage":5,"stems":0,"options":4},"development":{"years":[2017,2019,2020,2023,2025,2026],"passage":5,"stems":0,"options":5},"developing":{"years":[2017,2018,2024,2026],"passage":4,"stems":0,"options":1},"developed":{"years":[],"passage":0,"stems":0,"options":0},"product":{"years":[2017,2018,2021,2022,2023,2026],"passage":15,"stems":2,"options":9},"production":{"years":[2019,2020,2021,2024,2026],"passage":9,"stems":0,"options":4},"productivity":{"years":[2018,2021,2024,2026],"passage":5,"stems":0,"options":0},"social":{"years":[2017,2018,2019,2020,2021,2022,2023,2024,2025],"passage":36,"stems":1,"options":9},"society":{"years":[2017,2023],"passage":5,"stems":0,"options":1},"sociable":{"years":[2020,2022],"passage":0,"stems":0,"options":2},"socialize":{"years":[2020],"passage":0,"stems":0,"options":1},"technology":{"years":[2017,2018,2021,2022,2023,2024,2025,2026],"passage":16,"stems":2,"options":7},"technological":{"years":[2017],"passage":0,"stems":0,"options":1},"technique":{"years":[2022],"passage":1,"stems":0,"options":0},"technical":{"years":[],"passage":0,"stems":0,"options":0},"compare":{"years":[2018,2020,2021,2022,2025],"passage":2,"stems":3,"options":2},"comparison":{"years":[],"passage":0,"stems":0,"options":0},"comparative":{"years":[],"passage":0,"stems":0,"options":0},"comparable":{"years":[],"passage":0,"stems":0,"options":0},"cooperate":{"years":[2020,2023],"passage":1,"stems":0,"options":1},"cooperation":{"years":[2019,2020,2026],"passage":2,"stems":1,"options":2},"cooperative":{"years":[2019],"passage":1,"stems":0,"options":0},"corporate":{"years":[2020],"passage":3,"stems":0,"options":2},"depend":{"years":[2017,2019,2020,2021,2022,2023,2026],"passage":5,"stems":1,"options":2},"dependent":{"years":[2023],"passage":1,"stems":0,"options":0},"independent":{"years":[2022,2023,2024,2026],"passage":3,"stems":0,"options":2},"dependence":{"years":[],"passage":0,"stems":0,"options":0},"innovate":{"years":[2026],"passage":0,"stems":0,"options":1},"innovation":{"years":[2021,2022,2024,2025],"passage":4,"stems":0,"options":2},"innovative":{"years":[2021,2022,2023,2025],"passage":4,"stems":0,"options":1},"invention":{"years":[2024],"passage":1,"stems":0,"options":0},"legal":{"years":[2018,2020,2022,2023,2024],"passage":5,"stems":0,"options":3},"illegal":{"years":[2019],"passage":0,"stems":0,"options":1},"regular":{"years":[2020,2022,2023,2026],"passage":4,"stems":0,"options":3},"irregular":{"years":[],"passage":0,"stems":0,"options":0},"lead to":{"years":[2017,2018,2020,2021,2023,2025],"passage":6,"stems":0,"options":2},"result in":{"years":[2018,2022],"passage":1,"stems":0,"options":1},"result from":{"years":[2019,2023],"passage":0,"stems":0,"options":2},"give rise to":{"years":[],"passage":0,"stems":0,"options":0},"account for":{"years":[2018,2019,2021,2024,2025,2026],"passage":5,"stems":0,"options":3},"make up":{"years":[2017,2019,2022,2023],"passage":4,"stems":0,"options":2},"amount to":{"years":[],"passage":0,"stems":0,"options":0},"add up to":{"years":[2017],"passage":1,"stems":0,"options":0},"compared with":{"years":[2020,2021,2025],"passage":1,"stems":3,"options":0},"in contrast to":{"years":[],"passage":0,"stems":0,"options":0},"by contrast":{"years":[2017],"passage":1,"stems":0,"options":0},"on the contrary":{"years":[2025],"passage":0,"stems":0,"options":1},"due to":{"years":[2018,2019,2021,2023,2026],"passage":2,"stems":2,"options":1},"despite":{"years":[2017,2019,2020,2023,2024,2025,2026],"passage":8,"stems":1,"options":1},"regardless of":{"years":[2018,2019],"passage":0,"stems":0,"options":2},"in spite of":{"years":[],"passage":0,"stems":0,"options":0},"pay attention to":{"years":[2026],"passage":0,"stems":0,"options":1},"attach importance to":{"years":[],"passage":0,"stems":0,"options":0},"take into account":{"years":[2026],"passage":0,"stems":0,"options":1},"turn a blind eye to":{"years":[],"passage":0,"stems":0,"options":0},"adapt to":{"years":[2023,2025],"passage":4,"stems":0,"options":0},"adjust to":{"years":[2017],"passage":1,"stems":0,"options":0},"be used to":{"years":[],"passage":0,"stems":0,"options":0},"used to":{"years":[2017,2018,2021,2025],"passage":2,"stems":1,"options":3},"deal with":{"years":[2018,2020,2021,2026],"passage":4,"stems":1,"options":0},"cope with":{"years":[2019,2022,2023],"passage":1,"stems":1,"options":1},"address a problem":{"years":[],"passage":0,"stems":0,"options":0},"work out":{"years":[2017,2019],"passage":2,"stems":0,"options":0},"in the end":{"years":[],"passage":0,"stems":0,"options":0},"at the end of":{"years":[],"passage":0,"stems":0,"options":0},"end up":{"years":[2017,2026],"passage":3,"stems":0,"options":0},"by the end of":{"years":[],"passage":0,"stems":0,"options":0},"put forward":{"years":[],"passage":0,"stems":0,"options":0},"carry out":{"years":[2026],"passage":1,"stems":0,"options":0},"bring about":{"years":[2018,2019,2024],"passage":0,"stems":0,"options":4},"come up with":{"years":[],"passage":0,"stems":0,"options":0},"increase to":{"years":[],"passage":0,"stems":0,"options":0},"increase by":{"years":[2023],"passage":2,"stems":0,"options":0},"range from":{"years":[2017,2021,2022,2023,2024],"passage":6,"stems":0,"options":0},"stand at":{"years":[2020,2023],"passage":2,"stems":0,"options":0},"consist of":{"years":[],"passage":0,"stems":0,"options":0},"be composed of":{"years":[],"passage":0,"stems":0,"options":0},"consist in":{"years":[],"passage":0,"stems":0,"options":0},"be made up of":{"years":[],"passage":0,"stems":0,"options":0},"in favor of":{"years":[2017,2019,2020],"passage":0,"stems":0,"options":3},"in terms of":{"years":[2026],"passage":1,"stems":0,"options":0},"in charge of":{"years":[2022],"passage":0,"stems":0,"options":1},"in light of":{"years":[2025],"passage":1,"stems":0,"options":0},"as long as":{"years":[2023,2024,2026],"passage":3,"stems":0,"options":0},"as far as":{"years":[],"passage":0,"stems":0,"options":0},"even if":{"years":[2018,2021,2022,2024],"passage":7,"stems":0,"options":0},"now that":{"years":[2020],"passage":1,"stems":0,"options":0},"apart from":{"years":[],"passage":0,"stems":0,"options":0},"other than":{"years":[],"passage":0,"stems":0,"options":0},"rather than":{"years":[2017,2018,2019,2020,2021,2022,2023,2025],"passage":15,"stems":0,"options":2},"more than":{"years":[2017,2018,2019,2021,2022,2023,2024,2025,2026],"passage":28,"stems":0,"options":0},"in my view":{"years":[],"passage":0,"stems":0,"options":0},"to some extent":{"years":[],"passage":0,"stems":0,"options":0},"as a whole":{"years":[2026],"passage":1,"stems":0,"options":0},"in particular":{"years":[2018],"passage":1,"stems":0,"options":0},"concern":{"years":[2017,2018,2019,2020,2021,2022,2023,2024,2025,2026],"passage":16,"stems":4,"options":6},"involve":{"years":[2017,2019,2020,2021,2022,2023,2024,2025,2026],"passage":15,"stems":0,"options":1},"relate":{"years":[2021,2023,2024],"passage":5,"stems":0,"options":2},"benefit":{"years":[2017,2018,2019,2020,2021,2022,2023,2024,2025,2026],"passage":21,"stems":0,"options":7},"interest":{"years":[2017,2020,2021,2022,2023,2024,2025,2026],"passage":9,"stems":0,"options":4},"advantage":{"years":[2024],"passage":2,"stems":0,"options":0},"profit":{"years":[2021,2022,2023,2024],"passage":0,"stems":0,"options":5},"focus":{"years":[2017,2018,2019,2021,2022,2023,2024,2025,2026],"passage":28,"stems":1,"options":9},"attention":{"years":[2017,2018,2020,2022,2024,2025,2026],"passage":6,"stems":0,"options":9},"concentrate":{"years":[2017,2023,2024,2026],"passage":3,"stems":0,"options":1},"effort":{"years":[2017,2018,2019,2020,2021,2023,2024,2025,2026],"passage":20,"stems":3,"options":3},"struggle":{"years":[2017,2025,2026],"passage":5,"stems":0,"options":0},"strive":{"years":[2026],"passage":2,"stems":0,"options":0},"encourage":{"years":[2017,2018,2019,2021,2022,2023,2024,2025,2026],"passage":8,"stems":0,"options":5},"motivate":{"years":[2018,2026],"passage":1,"stems":0,"options":1},"incentive":{"years":[2024,2025],"passage":2,"stems":1,"options":0},"initiative":{"years":[2021],"passage":1,"stems":0,"options":0},"financial":{"years":[2017,2018,2019,2020,2021,2022,2024,2026],"passage":12,"stems":0,"options":6},"finance":{"years":[2019,2020,2021,2022,2023,2026],"passage":3,"stems":0,"options":3},"fund":{"years":[2017,2018,2023,2024,2025,2026],"passage":11,"stems":0,"options":8},"funding":{"years":[2023,2024,2025,2026],"passage":6,"stems":0,"options":3},"policy":{"years":[2017,2019,2021,2022,2023,2025,2026],"passage":10,"stems":0,"options":6},"public":{"years":[2017,2019,2020,2021,2023,2024,2025,2026],"passage":14,"stems":1,"options":14},"government":{"years":[2017,2018,2019,2020,2021,2023,2024,2025,2026],"passage":15,"stems":4,"options":8},"authority":{"years":[2017,2023,2025,2026],"passage":4,"stems":0,"options":1},"community":{"years":[2017,2019,2022,2024,2025,2026],"passage":14,"stems":0,"options":4},"individual":{"years":[2019,2020,2021,2023,2026],"passage":9,"stems":1,"options":1},"population":{"years":[2017,2021,2022,2025],"passage":8,"stems":0,"options":3},"behavior":{"years":[2019,2020,2021,2022,2023,2025],"passage":14,"stems":1,"options":3},"perception":{"years":[2017,2024,2026],"passage":2,"stems":0,"options":1},"interpret":{"years":[2018,2021,2022,2024,2025,2026],"passage":4,"stems":1,"options":3},"assumption":{"years":[2025,2026],"passage":2,"stems":0,"options":0},"issue":{"years":[2019,2020,2021,2022,2023,2024,2025,2026],"passage":8,"stems":0,"options":2},"impact":{"years":[2017,2022,2023,2024,2025],"passage":10,"stems":0,"options":1},"consequence":{"years":[2018,2019,2021],"passage":4,"stems":0,"options":1},"crisis":{"years":[2019,2023,2024,2025,2026],"passage":6,"stems":1,"options":4},"approach":{"years":[2018,2019,2023,2025],"passage":8,"stems":0,"options":3},"method":{"years":[2019,2023,2026],"passage":1,"stems":0,"options":2},"measure":{"years":[2017,2020,2021,2022,2023,2024,2025,2026],"passage":8,"stems":2,"options":5},"strategy":{"years":[2017,2018,2019,2020,2021,2022,2023,2024,2025],"passage":9,"stems":0,"options":4},"maintain":{"years":[2019,2020,2023,2025,2026],"passage":4,"stems":1,"options":4},"demand":{"years":[2017,2019,2021,2022,2023,2024,2025],"passage":8,"stems":0,"options":8},"supply":{"years":[2018,2020,2021,2022,2023,2024,2026],"passage":11,"stems":1,"options":5},"requirement":{"years":[2017,2019,2021,2022,2023,2024],"passage":5,"stems":0,"options":3},"opportunity":{"years":[2018,2019,2020,2021,2023,2024],"passage":10,"stems":0,"options":4},"possibility":{"years":[2017,2025],"passage":3,"stems":0,"options":0},"responsibility":{"years":[2017,2018,2019,2023,2024,2025,2026],"passage":5,"stems":0,"options":2},"duty":{"years":[2018,2023],"passage":1,"stems":0,"options":1},"role":{"years":[2017,2019,2021,2022,2023,2024,2025,2026],"passage":6,"stems":0,"options":5},"overlook":{"years":[2017,2018,2019,2022,2026],"passage":4,"stems":0,"options":4},"ignore":{"years":[2017,2018,2019,2021,2022,2024],"passage":2,"stems":0,"options":5},"neglect":{"years":[2017,2024,2025,2026],"passage":3,"stems":0,"options":1},"dismiss":{"years":[2018,2022,2023,2024],"passage":3,"stems":0,"options":1},"critical":{"years":[2017,2020,2021,2022,2024,2026],"passage":3,"stems":0,"options":4},"optimistic":{"years":[2020,2021,2025],"passage":1,"stems":0,"options":2},"supportive":{"years":[2018,2019,2026],"passage":1,"stems":0,"options":2},"doubt":{"years":[2022,2025],"passage":1,"stems":0,"options":2},"however":{"years":[2018,2019,2020,2021,2023,2024,2025],"passage":10,"stems":0,"options":4},"nevertheless":{"years":[2017],"passage":0,"stems":0,"options":1},"instead":{"years":[2017,2019,2020,2021,2022,2024,2025],"passage":11,"stems":0,"options":4},"otherwise":{"years":[2019,2020,2025,2026],"passage":3,"stems":0,"options":2},"although":{"years":[2018,2021,2022,2024,2025],"passage":7,"stems":0,"options":1},"unless":{"years":[2018,2019,2020,2022,2023,2024,2025],"passage":0,"stems":0,"options":7},"whereas":{"years":[2024],"passage":0,"stems":0,"options":1},"therefore":{"years":[2019,2020,2021,2023],"passage":2,"stems":0,"options":3},"alter":{"years":[2019,2022,2023,2026],"passage":4,"stems":0,"options":1},"shift":{"years":[2017,2018,2019,2020,2021,2026],"passage":7,"stems":2,"options":2},"change":{"years":[2017,2018,2019,2020,2021,2022,2023,2024,2025,2026],"passage":59,"stems":3,"options":13},"adjust":{"years":[2017,2019,2024,2026],"passage":1,"stems":0,"options":3},"resource":{"years":[2017,2025,2026],"passage":3,"stems":0,"options":1},"material":{"years":[2019,2023,2026],"passage":5,"stems":0,"options":0},"infrastructure":{"years":[2017,2023,2026],"passage":6,"stems":0,"options":2},"digital":{"years":[2017,2018,2022,2024,2025,2026],"passage":15,"stems":3,"options":6},"online":{"years":[2018,2024,2025],"passage":4,"stems":0,"options":0},"privacy":{"years":[2022,2024,2026],"passage":11,"stems":1,"options":1},"gap":{"years":[2017,2018,2019,2021,2023,2024,2026],"passage":16,"stems":3,"options":6},"inequality":{"years":[2017,2019,2024],"passage":2,"stems":0,"options":1},"balance":{"years":[2017,2018,2019,2020,2023,2024,2026],"passage":8,"stems":0,"options":7},"recognize":{"years":[2017,2020,2023,2024],"passage":4,"stems":0,"options":1},"acknowledge":{"years":[2017,2019,2026],"passage":3,"stems":0,"options":0},"accept":{"years":[2018,2019,2022,2024],"passage":1,"stems":0,"options":3},"address":{"years":[2018,2019,2020,2022,2024,2025,2026],"passage":6,"stems":2,"options":2},"resolve":{"years":[2018,2021],"passage":0,"stems":1,"options":1},"handle":{"years":[2019,2021,2022,2024],"passage":2,"stems":1,"options":1},"restore":{"years":[2017,2019,2021,2026],"passage":2,"stems":0,"options":3},"restoration":{"years":[2026],"passage":13,"stems":0,"options":5},"recovery":{"years":[2017,2021,2026],"passage":2,"stems":0,"options":1},"conservation":{"years":[2017,2026],"passage":2,"stems":0,"options":0},"manufacture":{"years":[2017,2018,2020,2024],"passage":13,"stems":0,"options":6},"manufacturer":{"years":[2017,2018,2020],"passage":4,"stems":0,"options":1},"manufacturing":{"years":[2017,2018,2020,2024],"passage":13,"stems":0,"options":5},"undermine":{"years":[2022,2026],"passage":2,"stems":0,"options":1},"threaten":{"years":[2019,2021,2022],"passage":4,"stems":0,"options":1},"vulnerable":{"years":[2020,2026],"passage":1,"stems":0,"options":1},"engage in":{"years":[2020,2022,2024,2026],"passage":2,"stems":0,"options":2},"participate in":{"years":[2024],"passage":2,"stems":0,"options":1},"interfere with":{"years":[2023,2024,2026],"passage":1,"stems":0,"options":3},"contribute to":{"years":[2020,2021,2022,2024,2026],"passage":2,"stems":1,"options":4},"explain":{"years":[2019,2020,2021,2022,2023,2025,2026],"passage":6,"stems":0,"options":4},"justify":{"years":[2018,2020,2026],"passage":2,"stems":1,"options":1},"reasonable":{"years":[2025],"passage":0,"stems":0,"options":1}};
const EXTRA_GROUPS = [
  {"id":"e2-pivot-2025-q26","cat":"真题切入点","core":true,"title":"服务可及性","tip":"候诊与服务难以获得共同指向需求未满足；别把其他服务预算受挤压读成医疗系统自己缺钱。","source":{"year":2025,"text":2,"question":26,"answer":"B","url":"https://www.yingyuzhenti.com/papers/2025-english-two/reading-text-2"},"words":[{"en":"inaccessible","pos":"adj.","zh":"难以获得的"},{"en":"lag behind","pos":"phr.","zh":"落后于"}]},
  {"id":"e2-pivot-2025-q27","cat":"真题切入点","core":true,"title":"需求往哪儿去","tip":"分流医院需求的做法是增加基层投入，不是提高医院效率。","source":{"year":2025,"text":2,"question":27,"answer":"C","url":"https://www.yingyuzhenti.com/papers/2025-english-two/reading-text-2"},"words":[{"en":"divert","pos":"v.","zh":"分流"},{"en":"primary care","pos":"n.","zh":"初级医疗服务"}]},
  {"id":"e2-pivot-2025-q28","cat":"真题切入点","core":true,"title":"改革的层次","tip":"重新审视以医院为中心的模式，选项概括为重构体系；不是恢复某项旧改革。","source":{"year":2025,"text":2,"question":28,"answer":"C","url":"https://www.yingyuzhenti.com/papers/2025-english-two/reading-text-2"},"words":[{"en":"rethink","pos":"n./v.","zh":"重新审视"},{"en":"restructure","pos":"v.","zh":"重构"}]},
  {"id":"e2-pivot-2025-q29","cat":"真题切入点","core":true,"title":"原因还是结果","tip":"居住和工作条件属于健康的影响因素，建议针对成因，而非重新评估结果。","source":{"year":2025,"text":2,"question":29,"answer":"B","url":"https://www.yingyuzhenti.com/papers/2025-english-two/reading-text-2"},"words":[{"en":"determinant","pos":"n.","zh":"决定因素"},{"en":"outcome","pos":"n.","zh":"结果"}]},
  {"id":"e2-pivot-2025-q30","cat":"真题切入点","core":true,"title":"职能如何分配","tip":"问哪些职能交给地方，是主张地方承担更大角色；了解居民需求是理由，不是待实现的目标。","source":{"year":2025,"text":2,"question":30,"answer":"C","url":"https://www.yingyuzhenti.com/papers/2025-english-two/reading-text-2"},"words":[{"en":"distribute","pos":"v.","zh":"分配"},{"en":"function","pos":"n.","zh":"职能"}]},
  {"id":"e2-pivot-2025-q31","cat":"真题切入点","core":true,"title":"措施的共同目的","tip":"留出病房和安排工人休息都为应对酷热；不能把一个例子缩成单纯解决工作量。","source":{"year":2025,"text":3,"question":31,"answer":"A","url":"https://www.yingyuzhenti.com/papers/2025-english-two/reading-text-3"},"words":[{"en":"set aside","pos":"phr.","zh":"专门留出"},{"en":"tackle","pos":"v.","zh":"应对"}]},
  {"id":"e2-pivot-2025-q32","cat":"真题切入点","core":true,"title":"预警标准","tip":"不同地方不能只用同一温度门槛，缺的是因地制宜的标准，不是警报发得晚。","source":{"year":2025,"text":3,"question":32,"answer":"B","url":"https://www.yingyuzhenti.com/papers/2025-english-two/reading-text-3"},"words":[{"en":"threshold","pos":"n.","zh":"触发阈值"},{"en":"customize","pos":"v.","zh":"按具体需要调整"}]},
  {"id":"e2-pivot-2025-q33","cat":"真题切入点","core":true,"title":"低于预警线","tip":"气温尚未达线，湿度却会加重危害；题眼是漏算另一种因素，不是温差细微。","source":{"year":2025,"text":3,"question":33,"answer":"A","url":"https://www.yingyuzhenti.com/papers/2025-english-two/reading-text-3"},"words":[{"en":"shy of","pos":"phr.","zh":"未达到；差一点"},{"en":"amplify","pos":"v.","zh":"放大；加剧"}]},
  {"id":"e2-pivot-2025-q34","cat":"真题切入点","core":true,"title":"救援对象","tip":"地图用来找出应优先关注的街区；识别风险不等于已消除风险。","source":{"year":2025,"text":3,"question":34,"answer":"B","url":"https://www.yingyuzhenti.com/papers/2025-english-two/reading-text-3"},"words":[{"en":"vulnerability","pos":"n.","zh":"脆弱性；易受害程度"},{"en":"target","pos":"v.","zh":"把……作为重点对象"}]},
  {"id":"e2-pivot-2025-q35","cat":"真题切入点","core":true,"title":"从应急到预防","tip":"改造房屋说明方案还管长期预防；若只加强中暑急救，范围仍太窄。","source":{"year":2025,"text":3,"question":35,"answer":"D","url":"https://www.yingyuzhenti.com/papers/2025-english-two/reading-text-3"},"words":[{"en":"retrofit","pos":"v.","zh":"改造既有设施"},{"en":"short-term","pos":"adj.","zh":"短期的"}]},
  {"id":"e2-pivot-2025-q36","cat":"真题切入点","core":true,"title":"捷径的动机","tip":"行人抄近道说明追求方便；山坡和草地是地点，不是动机。","source":{"year":2025,"text":4,"question":36,"answer":"C","url":"https://www.yingyuzhenti.com/papers/2025-english-two/reading-text-4"},"words":[{"en":"shortcut","pos":"n.","zh":"捷径"},{"en":"convenience","pos":"n.","zh":"便利"}]},
  {"id":"e2-pivot-2025-q37","cat":"真题切入点","core":true,"title":"从行动推态度","tip":"先任学生走、后铺路，能推出学校认可已有路线，不能推出学校事先引导。","source":{"year":2025,"text":4,"question":37,"answer":"D","url":"https://www.yingyuzhenti.com/papers/2025-english-two/reading-text-4"},"words":[{"en":"pave","pos":"v.","zh":"铺设路面"},{"en":"freely","pos":"adv.","zh":"自由地"}]},
  {"id":"e2-pivot-2025-q38","cat":"真题切入点","core":true,"title":"规定与实际行为","tip":"路牌要求遵守指定路线，人们却另走小路；两者并置说明意见冲突。","source":{"year":2025,"text":4,"question":38,"answer":"A","url":"https://www.yingyuzhenti.com/papers/2025-english-two/reading-text-4"},"words":[{"en":"adhere to","pos":"phr.","zh":"遵守"},{"en":"clash","pos":"n.","zh":"冲突"}]},
  {"id":"e2-pivot-2025-q39","cat":"真题切入点","core":true,"title":"从事例推结论","tip":"小路后来被拓宽作为正式道路，体现认可；拓宽者不是最初开路者。","source":{"year":2025,"text":4,"question":39,"answer":"D","url":"https://www.yingyuzhenti.com/papers/2025-english-two/reading-text-4"},"words":[{"en":"recognition","pos":"n.","zh":"认可；承认"},{"en":"widen","pos":"v.","zh":"拓宽"}]},
  {"id":"e2-pivot-2025-q40","cat":"真题切入点","core":true,"title":"共有不等于模仿","tip":"人和动物都会开辟路线，是并列举例；不能推出人模仿动物。","source":{"year":2025,"text":4,"question":40,"answer":"D","url":"https://www.yingyuzhenti.com/papers/2025-english-two/reading-text-4"},"words":[{"en":"shared trait","pos":"n.","zh":"共同特征"},{"en":"forge","pos":"v.","zh":"开辟"}]},
  {"id":"e2-deep-1","cat":"主题词组","title":"公园为什么修不起","tip":"缺口是钱不够，积压是工作没做完，最后一个短语说的是公园在什么条件下维持运营。","core":true,"level":"进阶","priority":1,"source":{"year":2023,"text":2,"url":"https://www.yingyuzhenti.com/papers/2023-english-two/reading-text-2"},"words":[{"en":"funding gap","pos":"n.","zh":"资金缺口"},{"en":"maintenance backlog","pos":"n.","zh":"积压的维修任务"},{"en":"on a shoestring","pos":"phr.","zh":"靠极少的经费"}]},
  {"id":"e2-deep-2","cat":"主题词组","title":"预算数字有没有真的增长","tip":"先看拨款，再看比较口径。实际拨款持平，不等于名义金额从未增加。","core":true,"level":"进阶","priority":1,"source":{"year":2023,"text":2,"url":"https://www.yingyuzhenti.com/papers/2023-english-two/reading-text-2"},"words":[{"en":"allocate","pos":"v.","zh":"拨给；划拨"},{"en":"inflation-adjusted","pos":"adj.","zh":"扣除通胀影响的"},{"en":"flat","pos":"adj.","zh":"（数值）持平的"}]},
  {"id":"e2-deep-3","cat":"近义词","title":"两种不同的商业介入","tip":"前者看谁来运营，后者看是否按商业方式经营；公共场所引入收费服务，并不必然意味着所有权转移。","core":true,"level":"进阶","priority":1,"source":{"year":2023,"text":2,"url":"https://www.yingyuzhenti.com/papers/2023-english-two/reading-text-2"},"words":[{"en":"privatize","pos":"v.","zh":"使私营化"},{"en":"commercialize","pos":"v.","zh":"使商业化"}]},
  {"id":"e2-deep-4","cat":"主题词组","title":"退休：应付眼前还是为以后储备","tip":"前者是当期现金流，第二个指已经攒下的储备，第三个引出提前储蓄的原因。继续工作不能一概归因于缺钱。","core":true,"level":"进阶","priority":1,"source":{"year":2022,"text":2,"url":"https://www.yingyuzhenti.com/papers/2022-english-two/reading-text-2"},"words":[{"en":"make ends meet","pos":"phr.","zh":"使收支相抵"},{"en":"nest egg","pos":"n.","zh":"为将来积攒的一笔钱"},{"en":"in anticipation of","pos":"phr.","zh":"预期到……而提前准备"}]},
  {"id":"e2-deep-5","cat":"近义词","title":"改变：渐变还是颠覆","tip":"文中逐渐演变的是退休观念，可能被颠覆的是原有用工模式。两者都可译为改变，力度和对象不同。","core":true,"level":"进阶","priority":1,"source":{"year":2022,"text":2,"url":"https://www.yingyuzhenti.com/papers/2022-english-two/reading-text-2"},"words":[{"en":"evolve","pos":"v.","zh":"逐渐演变"},{"en":"upend","pos":"v.","zh":"从根本上打乱"}]},
  {"id":"e2-deep-6","cat":"近义词","title":"思考：反思还是权衡","tip":"两者在文中都与直觉形成对照；deliberation 更突出有意识地权衡。不要把 reflection 读成镜面反射。","core":true,"level":"进阶","priority":1,"source":{"year":2021,"text":4,"url":"https://www.yingyuzhenti.com/papers/2021-english-two/reading-text-4"},"words":[{"en":"reflection","pos":"n.","zh":"反思；仔细思考"},{"en":"deliberation","pos":"n.","zh":"审慎思考；反复权衡"}]},
  {"id":"e2-deep-7","cat":"近义词","title":"负面评价：多余还是碍事","tip":"前者表示没必要，后者更强：不仅帮不上忙，还可能干扰本来有效的直觉判断。","core":true,"level":"进阶","priority":1,"source":{"year":2021,"text":4,"url":"https://www.yingyuzhenti.com/papers/2021-english-two/reading-text-4"},"words":[{"en":"extraneous","pos":"adj.","zh":"与当前判断无关的；多余的"},{"en":"intrusive","pos":"adj.","zh":"侵扰性的；妨碍正常判断的"}]},
  {"id":"e2-deep-8","cat":"主题词组","title":"判断为何会失准","tip":"醒目的单一线索不等于可靠线索；实验将盯住个别细节与整合多个微弱信号作对照。","core":true,"level":"进阶","priority":1,"source":{"year":2021,"text":4,"url":"https://www.yingyuzhenti.com/papers/2021-english-two/reading-text-4"},"words":[{"en":"misleading cue","pos":"n.","zh":"容易误导判断的线索"},{"en":"interplay","pos":"n.","zh":"相互作用"},{"en":"holistic impression","pos":"n.","zh":"整体印象"}]},
  {"id":"e2-deep-9","cat":"主题词组","title":"好行情为何没消除求稳心态","tip":"关键在 assuage 前的程度限制：经济繁荣并没有明显缓解焦虑。不能据此推断年轻人更愿意冒险。","core":true,"level":"进阶","priority":1,"source":{"year":2020,"text":4,"url":"https://www.yingyuzhenti.com/papers/2020-english-two/reading-text-4"},"words":[{"en":"assuage","pos":"v.","zh":"缓和（焦虑等）"},{"en":"underlying","pos":"adj.","zh":"潜在的；深层的"},{"en":"risk averse","pos":"adj.","zh":"倾向于规避风险的"}]},
  {"id":"e2-deep-10","cat":"近义词","title":"就业诉求：有保障还是少波动","tip":"在择业语境中相近但侧重点不同：会不会失去工作、状态会不会频繁变化、未来能不能预期。","core":true,"level":"进阶","priority":1,"source":{"year":2020,"text":4,"url":"https://www.yingyuzhenti.com/papers/2020-english-two/reading-text-4"},"words":[{"en":"security","pos":"n.","zh":"保障；免于失业的安全感"},{"en":"stability","pos":"n.","zh":"稳定性；持续性"},{"en":"certainty","pos":"n.","zh":"确定性；可预期性"}]},
];
const BASE_GROUPS = [...CURATED_GROUPS, ...LEGACY_GROUPS.map(g=>({...g,core:CORE_LEGACY_IDS.has(g.id)}))]
  .map(g=>['近义词','主题词组'].includes(g.cat)?{...g,level:'基础',priority:2}:g)
  .concat(EXTRA_GROUPS, [
    {"id":"e2-phr-17C10","cat":"短语辨析","title":"担心还是抛下","core":true,"level":"进阶","priority":1,"source":{"year":2017,"section":"完形","url":"https://www.yingyuzhenti.com/papers/2017-english-two/cloze","question":10,"answer":"C"},"tip":"原题选 C（worry about）。人们担心失业后的无聊，并非已经摆脱无聊。set aside 接顾虑是搁置，接时间或钱则是留出。","words":[{"en":"worry about","zh":"为……担忧","pos":"phr."},{"en":"leave behind","zh":"把……抛在身后","pos":"phr."},{"en":"set aside","zh":"暂时搁置；留出","pos":"phr."}]},
    {"id":"e2-phr-18C9","cat":"短语辨析","title":"举例、取舍与归因","core":true,"level":"进阶","priority":1,"source":{"year":2018,"section":"完形","url":"https://www.yingyuzhenti.com/papers/2018-english-two/cloze","question":9,"answer":"C"},"tip":"原题选 C（such as）。后文列举两种刺激，属于前面的大类；不是交代原因，也没有二选一。","words":[{"en":"such as","zh":"例如，后接实例","pos":"phr."},{"en":"owing to","zh":"由于；因为","pos":"phr."},{"en":"rather than","zh":"而非；而不是","pos":"phr."}]},
    {"id":"e2-phr-18C12","cat":"短语辨析","title":"因果箭头朝哪边","core":true,"level":"进阶","priority":1,"source":{"year":2018,"section":"完形","url":"https://www.yingyuzhenti.com/papers/2018-english-two/cloze","question":12,"answer":"A"},"tip":"原题选 A（lead to）。好奇心推动科学进步。若用 rest on，就成了好奇心以科学进步为基础。","words":[{"en":"lead to","zh":"促成；导致","pos":"phr."},{"en":"rest on","zh":"以……为基础；取决于","pos":"phr."},{"en":"begin with","zh":"以……开始","pos":"phr."}]},
    {"id":"e2-phr-19C7","cat":"短语辨析","title":"原因、伴随与排除","core":true,"level":"进阶","priority":1,"source":{"year":2019,"section":"完形","url":"https://www.yingyuzhenti.com/papers/2019-english-two/cloze","question":7,"answer":"A"},"tip":"原题选 A（due to）。训练调整是体重变化的原因。两件事一起发生，不等于前者解释后者。","words":[{"en":"due to","zh":"由……引起","pos":"phr."},{"en":"along with","zh":"与……一起；伴随","pos":"phr."},{"en":"aside from","zh":"除……以外","pos":"phr."},{"en":"regardless of","zh":"不论；不顾","pos":"phr."}]},
    {"id":"e2-phr-19C12","cat":"短语辨析","title":"解释、赞成还是依赖","core":true,"level":"进阶","priority":1,"source":{"year":2019,"section":"完形","url":"https://www.yingyuzhenti.com/papers/2019-english-two/cloze","question":12,"answer":"D"},"tip":"原题选 D（account for）。先观察到变化，再解释它。这时 account for 不是“占比”，后面接的是待解释的现象。","words":[{"en":"account for","zh":"解释……的原因","pos":"phr."},{"en":"approve of","zh":"赞同；认可","pos":"phr."},{"en":"depend on","zh":"取决于；依靠","pos":"phr."},{"en":"hold onto","zh":"抓住；保留","pos":"phr."}]},
    {"id":"e2-phr-20C2","cat":"短语辨析","title":"举例还是追加观点","core":true,"level":"进阶","priority":1,"source":{"year":2020,"section":"完形","url":"https://www.yingyuzhenti.com/papers/2020-english-two/cloze","question":2,"answer":"B"},"tip":"原题选 B（for example）。前句是概括，后句用不同孩子的反应来说明，不是再提一个独立观点。","words":[{"en":"for example","zh":"例如；举例来说","pos":"phr."},{"en":"in addition","zh":"此外；再者","pos":"phr."},{"en":"by accident","zh":"偶然；意外地","pos":"phr."}]},
    {"id":"e2-phr-20C11","cat":"短语辨析","title":"想重来还是想掩盖","core":true,"level":"进阶","priority":1,"source":{"year":2020,"section":"完形","url":"https://www.yingyuzhenti.com/papers/2020-english-two/cloze","question":11,"answer":"A"},"tip":"原题选 A（turn back the clock）。后文说想重新开始，提示 clock 是比喻，不是要拆钟。第一项按填入后的完整搭配收录。","words":[{"en":"turn back the clock","zh":"让时光倒流","pos":"phr."},{"en":"cover up","zh":"掩盖；隐瞒","pos":"phr."},{"en":"take apart","zh":"拆开；拆解","pos":"phr."}]},
    {"id":"e2-phr-21C18","cat":"短语辨析","title":"相关、要求与因果","core":true,"level":"进阶","priority":1,"source":{"year":2021,"section":"完形","url":"https://www.yingyuzhenti.com/papers/2021-english-two/cloze","question":18,"answer":"C"},"tip":"原题选 C（relate to）。时间、成本和质量是标准涉及的方面，不是标准造成的结果。原选项均用 -ing 形式。","words":[{"en":"relate to","zh":"涉及；与……相关","pos":"phr."},{"en":"call for","zh":"需要；要求","pos":"phr."},{"en":"lead to","zh":"引起；导致","pos":"phr."},{"en":"account for","zh":"解释；说明原因","pos":"phr."}]},
    {"id":"e2-phr-22C12","cat":"短语辨析","title":"减少、弥补还是忍受","core":true,"level":"进阶","priority":1,"source":{"year":2022,"section":"完形","url":"https://www.yingyuzhenti.com/papers/2022-english-two/cloze","question":12,"answer":"D"},"tip":"原题选 D（cut down on）。要腾出写作时间，需压缩运动量。make up for 则是把损失补回来，方向相反。","words":[{"en":"cut down on","zh":"减少用量或频次","pos":"phr."},{"en":"make up for","zh":"弥补不足或损失","pos":"phr."},{"en":"put up with","zh":"忍受；容忍","pos":"phr."},{"en":"hang on to","zh":"留住；不放弃","pos":"phr."}]},
    {"id":"e2-phr-22C16","cat":"短语辨析","title":"额外保留还是直接替代","core":true,"level":"进阶","priority":1,"source":{"year":2022,"section":"完形","url":"https://www.yingyuzhenti.com/papers/2022-english-two/cloze","question":16,"answer":"D"},"tip":"原题选 D（in addition to）。写作和阅读都要保留。若选 in place of，就变成用阅读替代写作。","words":[{"en":"in addition to","zh":"除……外还包括","pos":"phr."},{"en":"in place of","zh":"取代；代替","pos":"phr."},{"en":"in response to","zh":"作为对……的回应","pos":"phr."},{"en":"in charge of","zh":"负责；主管","pos":"phr."}]},
    {"id":"e2-phr-22C20","cat":"短语辨析","title":"优先级还是数量上限","core":true,"level":"进阶","priority":1,"source":{"year":2022,"section":"完形","url":"https://www.yingyuzhenti.com/papers/2022-english-two/cloze","question":20,"answer":"D"},"tip":"原题选 D（above all）。这里在强调写作者最重要的事，不是在限定写多久。above all 表优先，不表数量。","words":[{"en":"above all","zh":"最重要的是","pos":"phr."},{"en":"at most","zh":"至多；最多","pos":"phr."},{"en":"on average","zh":"平均而言","pos":"phr."},{"en":"in turn","zh":"依次；转而又","pos":"phr."}]},
    {"id":"e2-phr-23C14","cat":"短语辨析","title":"结果、让步与限定","core":true,"level":"进阶","priority":1,"source":{"year":2023,"section":"完形","url":"https://www.yingyuzhenti.com/papers/2023-english-two/cloze","question":14,"answer":"A"},"tip":"原题选 A（as a result）。推广后升级人数和收入增加，后句在交代结果。in a sense 只限定说法的适用角度。","words":[{"en":"as a result","zh":"因此；结果是","pos":"phr."},{"en":"at any rate","zh":"无论如何；至少","pos":"phr."},{"en":"in a sense","zh":"在某种意义上","pos":"phr."},{"en":"by the way","zh":"顺便说一句","pos":"phr."}]},
    {"id":"e2-phr-24C7","cat":"短语辨析","title":"同接 on，方向不同","core":true,"level":"进阶","priority":1,"source":{"year":2024,"section":"完形","url":"https://www.yingyuzhenti.com/papers/2024-english-two/cloze","question":7,"answer":"B"},"tip":"原题选 B（miss out on）。居家办公让人错过闲聊，并非主动减少闲聊，更不是看不起闲聊。on 在空格后，三项均补全搭配。","words":[{"en":"miss out on","zh":"错过参与……的机会","pos":"phr."},{"en":"cut back on","zh":"削减……的量","pos":"phr."},{"en":"look down on","zh":"看不起……","pos":"phr."}]},
    {"id":"e2-phr-24C10","cat":"短语辨析","title":"起初、准时与偶然","core":true,"level":"进阶","priority":1,"source":{"year":2024,"section":"完形","url":"https://www.yingyuzhenti.com/papers/2024-english-two/cloze","question":10,"answer":"A"},"tip":"原题选 A（at first）。困难发生在重建社交的初期，不是在说是否赶上约定时间。","words":[{"en":"at first","zh":"起初；最开始时","pos":"phr."},{"en":"on time","zh":"按时；准时","pos":"phr."},{"en":"by chance","zh":"碰巧；偶然","pos":"phr."},{"en":"in turn","zh":"依次；继而","pos":"phr."}]},
    {"id":"e2-phr-24C18","cat":"短语辨析","title":"划出、接管还是合计","core":true,"level":"进阶","priority":1,"source":{"year":2024,"section":"完形","url":"https://www.yingyuzhenti.com/papers/2024-english-two/cloze","question":18,"answer":"D"},"tip":"原题选 D（mark out）。日程表里要划出一段独处时间；不是把已有安排擦掉。","words":[{"en":"mark out","zh":"标出；划定","pos":"phr."},{"en":"take over","zh":"接手；接管","pos":"phr."},{"en":"add up","zh":"加起来；说得通","pos":"phr."},{"en":"wipe off","zh":"擦掉；抹去","pos":"phr."}]},
    {"id":"e2-phr-25C4","cat":"短语辨析","title":"复述还是反驳","core":true,"level":"进阶","priority":1,"source":{"year":2025,"section":"完形","url":"https://www.yingyuzhenti.com/papers/2025-english-two/cloze","question":4,"answer":"B"},"tip":"原题选 B（in other words）。承认做不到和暴露弱点是同一顾虑的两种说法。on the contrary 要推翻前一说法。","words":[{"en":"in other words","zh":"换句话说","pos":"phr."},{"en":"on the contrary","zh":"恰恰相反","pos":"phr."},{"en":"by all means","zh":"当然可以；务必","pos":"phr."},{"en":"at any time","zh":"随时","pos":"phr."}]},
    {"id":"e2-phr-25C10","cat":"短语辨析","title":"求助还是回顾","core":true,"level":"进阶","priority":1,"source":{"year":2025,"section":"完形","url":"https://www.yingyuzhenti.com/papers/2025-english-two/cloze","question":10,"answer":"A"},"tip":"原题选 A（reach out for help）。先看空后的 for help，再判断动作指向别人还是自己。第一项补全了题干搭配。","words":[{"en":"reach out for help","zh":"主动寻求帮助","pos":"phr."},{"en":"look back","zh":"回顾过去","pos":"phr."},{"en":"settle down","zh":"安顿下来；平静下来","pos":"phr."},{"en":"turn over","zh":"翻转；移交","pos":"phr."}]},
    {"id":"e2-phr-26C15","cat":"短语辨析","title":"参与、干扰与解释","core":true,"level":"进阶","priority":1,"source":{"year":2026,"section":"完形","url":"https://www.yingyuzhenti.com/papers/2026-english-two/cloze","question":15,"answer":"C"},"tip":"原题选 C（engage in）。要避免的是自己陷入某种思维模式，不是阻止别人这样想。原选项均用 -ing 形式。","words":[{"en":"engage in","zh":"从事；陷入某种活动或习惯","pos":"phr."},{"en":"interfere with","zh":"妨碍；干扰","pos":"phr."},{"en":"argue about","zh":"就……争论","pos":"phr."},{"en":"account for","zh":"解释……的原因","pos":"phr."}]},
    {"id":"e2-phr-17N","cat":"短语辨析","title":"裁员还是结果叠加","core":true,"level":"进阶","priority":1,"source":{"year":2017,"section":"新题型","url":"https://www.yingyuzhenti.com/papers/2017-english-two/new-type"},"tip":"先区分说话对象：父母曾被裁员是过去经历，多种因素叠加却可让今天的工厂面临招工竞争。","words":[{"en":"be laid off","zh":"被裁员","pos":"phr."},{"en":"add up to","zh":"综合起来意味着","pos":"phr."}]},
    {"id":"e2-phr-19R2","cat":"短语辨析","title":"疏林与抵御虫害","core":true,"level":"进阶","priority":1,"source":{"year":2019,"section":"阅读","url":"https://www.yingyuzhenti.com/papers/2019-english-two/reading-text-2","text":2},"tip":"前者是人为减少林木密度，后者是健康树木抵御害虫。别把疏林读成砍光。","words":[{"en":"thin out","zh":"疏除一部分；使稀疏","pos":"phr."},{"en":"fend off","zh":"抵御；挡开","pos":"phr."}]},
    {"id":"e2-phr-19R4","cat":"短语辨析","title":"换掉还是全盘否定","core":true,"level":"进阶","priority":1,"source":{"year":2019,"section":"阅读","url":"https://www.yingyuzhenti.com/papers/2019-english-two/reading-text-4","text":4},"tip":"可替换的是一次性用品。否定词修饰 write off 时，意思是并没有否定个人行动的价值。","words":[{"en":"swap out","zh":"替换掉","pos":"phr."},{"en":"write off","zh":"认定无用而不再考虑","pos":"phr."}]},
    {"id":"e2-phr-20R3","cat":"短语辨析","title":"推出措施与否定推论","core":true,"level":"进阶","priority":1,"source":{"year":2020,"section":"阅读","url":"https://www.yingyuzhenti.com/papers/2020-english-two/reading-text-3","text":3},"tip":"先找 it 指代的判断：作者反驳的是“这些措施无用”，并没有否认措施已经推出。","words":[{"en":"roll out","zh":"推出；开始实施","pos":"phr."},{"en":"far from it","zh":"完全不是这样；恰恰相反","pos":"phr."}]},
    {"id":"e2-phr-20N","cat":"短语辨析","title":"说服和倾听","core":true,"level":"进阶","priority":1,"source":{"year":2020,"section":"新题型","url":"https://www.yingyuzhenti.com/papers/2020-english-two/new-type"},"tip":"听完同事的想法是做法，争取认同是目标。开头从少数人到更多人是在递进困难，不是数量变少。","words":[{"en":"win over","zh":"赢得……支持","pos":"phr."},{"en":"hear out","zh":"耐心听……说完","pos":"phr."},{"en":"much less","zh":"更不用说（承接否定或困难）","pos":"phr."}]},
    {"id":"e2-phr-21N","cat":"短语辨析","title":"暂缓表态与展开理由","core":true,"level":"进阶","priority":1,"source":{"year":2021,"section":"新题型","url":"https://www.yingyuzhenti.com/papers/2021-english-two/new-type"},"tip":"先判断时机，再决定如何说明理由。暂缓表达不等于放弃反对意见。","words":[{"en":"hold off on","zh":"暂缓做……","pos":"phr."},{"en":"lay out","zh":"有条理地说明；列出","pos":"phr."}]},
    {"id":"e2-phr-22R3","cat":"短语辨析","title":"点击流程与退出选择","core":true,"level":"进阶","priority":1,"source":{"year":2022,"section":"阅读","url":"https://www.yingyuzhenti.com/papers/2022-english-two/reading-text-3","text":3},"tip":"前者描述用户被迫完成的步骤，后者才是用户目的。点击页面不表示同意继续订阅。","words":[{"en":"click through","zh":"逐页点击通过","pos":"phr."},{"en":"opt out","zh":"主动选择退出","pos":"phr."}]},
    {"id":"e2-phr-22N","cat":"短语辨析","title":"降低强度与体力耗尽","core":true,"level":"进阶","priority":1,"source":{"year":2022,"section":"新题型","url":"https://www.yingyuzhenti.com/papers/2022-english-two/new-type"},"tip":"运动中说不完整句子就应减量；精疲力竭是过量信号。这里不是让人永久停练。","words":[{"en":"back off","zh":"减轻强度；退让","pos":"phr."},{"en":"feel wiped out","zh":"感到筋疲力尽","pos":"phr."}]},
    {"id":"e2-phr-23N","cat":"短语辨析","title":"规定已生效还是买不起","core":true,"level":"进阶","priority":1,"source":{"year":2023,"section":"新题型","url":"https://www.yingyuzhenti.com/papers/2023-english-two/new-type"},"tip":"前者说明规定何时开始执行，后者说购房者承担不起价格，不是法规禁止其买房。","words":[{"en":"come into effect","zh":"正式生效","pos":"phr."},{"en":"be priced out of","zh":"因价格过高而无力进入市场","pos":"phr."}]},
    {"id":"e2-phr-24R3","cat":"短语辨析","title":"交出与跟进","core":true,"level":"进阶","priority":1,"source":{"year":2024,"section":"阅读","url":"https://www.yingyuzhenti.com/papers/2024-english-two/reading-text-3","text":3},"tip":"前者是司机交出钥匙，后者说医生跟进患者。辨别动作的执行者，不能把两者混成移交责任。","words":[{"en":"turn over the keys","zh":"交出车钥匙；放弃驾驶","pos":"phr."},{"en":"follow through with","zh":"持续跟进；落实后续行动","pos":"phr."}]},
    {"id":"e2-phr-25R1","cat":"短语辨析","title":"逐渐扩散还是逐渐消退","core":true,"level":"进阶","priority":1,"source":{"year":2025,"section":"阅读","url":"https://www.yingyuzhenti.com/papers/2025-english-two/reading-text-1","text":1},"tip":"扩散的是索要小费的做法，消退的是取消小费的运动。两句的主语不同，趋势并不矛盾。","words":[{"en":"creep into","zh":"悄然进入；逐渐渗入","pos":"phr."},{"en":"fizzle out","zh":"逐渐失去势头；不了了之","pos":"phr."}]},
    {"id":"e2-phr-25N","cat":"短语辨析","title":"突出与经受考验","core":true,"level":"进阶","priority":1,"source":{"year":2025,"section":"新题型","url":"https://www.yingyuzhenti.com/papers/2025-english-two/new-type"},"tip":"方案引人注意用 out，经得起审查用 up to。这里不是起身，也不一定表示对抗别人。","words":[{"en":"stand out","zh":"显得突出；脱颖而出","pos":"phr."},{"en":"stand up to","zh":"经得住；抵挡","pos":"phr."}]},
    {"id":"e2-phr-26R4","cat":"短语辨析","title":"从扩大到收缩","core":true,"level":"进阶","priority":1,"source":{"year":2026,"section":"阅读","url":"https://www.yingyuzhenti.com/papers/2026-english-two/reading-text-4","text":4},"tip":"前者讲活动从小到大的历史，后者讲当年被迫缩减范围；不能把往年增长套到今年。","words":[{"en":"blossom into","zh":"发展成为；兴盛为","pos":"phr."},{"en":"scale back","zh":"缩减规模","pos":"phr."}]},
    {"id":"e2-phr-24C5","cat":"短语辨析","title":"促成、依靠还是违反","core":true,"level":"进阶","priority":1,"source":{"year":2024,"section":"完形","url":"https://www.yingyuzhenti.com/papers/2024-english-two/cloze","question":5,"answer":"A"},"tip":"原题选 A（contribute to）。孤独是情绪低落的诱因之一。rely on 会把低落读成孤独所依赖的条件。","words":[{"en":"contribute to","zh":"促成；导致","pos":"phr."},{"en":"rely on","zh":"依靠；依赖","pos":"phr."},{"en":"go against","zh":"违背；与……相悖","pos":"phr."},{"en":"interfere with","zh":"妨碍；干扰","pos":"phr."}]},
    {"id":"e2-phr-24C6","cat":"短语辨析","title":"举例还是纠正印象","core":true,"level":"进阶","priority":1,"source":{"year":2024,"section":"完形","url":"https://www.yingyuzhenti.com/papers/2024-english-two/cloze","question":6,"answer":"C"},"tip":"原题选 C（for example）。居家办公是可能感到孤独的一种情形，不是在纠正前文，也不是给出统计均值。","words":[{"en":"for example","zh":"举例来说","pos":"phr."},{"en":"in fact","zh":"事实上；用于补充或纠正","pos":"phr."},{"en":"of course","zh":"当然；自然","pos":"phr."},{"en":"on average","zh":"平均而言","pos":"phr."}]},
    {"id":"e2-extension-01","cat":"短语辨析","core":false,"level":"拓展","priority":2,"relatedGroupId":"e2-phr-18C12","title":"因果方向：起因还是后果","tip":"同类拓展（关联2018 年完形第 12 题，非原题选项组）｜A stems from B 中 B 是原因；A brings on B 中 B 是结果。give way to 只说明更替，不保证有因果关系。","words":[{"en":"stem from","pos":"phr.","zh":"源于；起因于"},{"en":"give way to","pos":"phr.","zh":"让位于；被……取代"},{"en":"bring on","pos":"phr.","zh":"引发（常指不良后果）"}]},
    {"id":"e2-extension-02","cat":"短语辨析","core":false,"level":"拓展","priority":2,"relatedGroupId":"e2-phr-19C12","title":"归因时谁是原因","tip":"同类拓展（关联2019 年完形第 12 题，非原题选项组）｜前两项的原因在后，第三项的功劳归给前面的 A。注意区别“把失败归咎于谁”和“把成功归功于谁”。","words":[{"en":"attribute A to B","pos":"phr.","zh":"把 A 归因于 B"},{"en":"blame A on B","pos":"phr.","zh":"把 A 归咎于 B"},{"en":"credit A with B","pos":"phr.","zh":"认为 A 促成了 B；把 B 归功于 A"}]},
    {"id":"e2-extension-03","cat":"短语辨析","core":false,"level":"拓展","priority":2,"relatedGroupId":"e2-phr-21C18","title":"相关不等于依赖","tip":"同类拓展（关联2021 年完形第 18 题，非原题选项组）｜若只说两件事同期发生，用 coincide with。hinge on 强调一件事成不成要看另一件事，不能凭同时发生就选它。","words":[{"en":"have a bearing on","pos":"phr.","zh":"与……有关；影响……"},{"en":"hinge on","pos":"phr.","zh":"取决于……这个关键条件"},{"en":"coincide with","pos":"phr.","zh":"与……同时发生；与……一致"}]},
    {"id":"e2-extension-04","cat":"短语辨析","core":false,"level":"拓展","priority":2,"relatedGroupId":"e2-phr-22C12","title":"削减到哪一步","tip":"同类拓展（关联2022 年完形第 12 题，非原题选项组）｜预算变少不等于项目取消。phase out 还说明会逐步退出；do away with 本身不交代快慢。","words":[{"en":"trim down","pos":"phr.","zh":"精简；缩减"},{"en":"phase out","pos":"phr.","zh":"分阶段淘汰"},{"en":"do away with","pos":"phr.","zh":"废除；取消"}]},
    {"id":"e2-extension-05","cat":"短语辨析","core":false,"level":"拓展","priority":2,"relatedGroupId":"e2-phr-22C16","title":"增补、替换与代办","tip":"同类拓展（关联2022 年完形第 16 题，非原题选项组）｜额外发奖金是 on top of；以调休代替加班费是 in lieu of；代表同事发言才用 on behalf of。","words":[{"en":"on top of","pos":"phr.","zh":"除……以外还；加上"},{"en":"in lieu of","pos":"phr.","zh":"代替；作为……的替代"},{"en":"on behalf of","pos":"phr.","zh":"代表；为了……的利益"}]},
    {"id":"e2-extension-06","cat":"短语辨析","core":false,"level":"拓展","priority":2,"relatedGroupId":"e2-phr-22C20","title":"边界：上限、下限与保守估计","tip":"同类拓展（关联2022 年完形第 20 题，非原题选项组）｜at best 给出最乐观的判断，at the very least 给出底线。if anything 常用于纠正预期，不表示“如果有东西”。","words":[{"en":"at best","pos":"phr.","zh":"往好了说；充其量"},{"en":"at the very least","pos":"phr.","zh":"至少；最低限度"},{"en":"if anything","pos":"phr.","zh":"要说有区别的话，反倒……"}]},
    {"id":"e2-extension-07","cat":"短语辨析","core":false,"level":"拓展","priority":2,"relatedGroupId":"e2-phr-23C14","title":"结论、条件与保留","tip":"同类拓展（关联2023 年完形第 14 题，非原题选项组）｜前句是目标，后句给做法，用 to that end；后句要限制前面的判断，用 that said。as such 要找前文的身份或性质。","words":[{"en":"that said","pos":"phr.","zh":"话虽如此"},{"en":"as such","pos":"phr.","zh":"作为这样的人或事物；以此身份"},{"en":"to that end","pos":"phr.","zh":"为此；为了实现这一目标"}]},
    {"id":"e2-extension-08","cat":"短语辨析","core":false,"level":"拓展","priority":2,"relatedGroupId":"e2-phr-24C7","title":"错过、落后与脱离","tip":"同类拓展（关联2024 年完形第 7 题，非原题选项组）｜没拿到机会、欠下进度和退出活动是三种结果。落下功课不代表已经退学。","words":[{"en":"lose out on","pos":"phr.","zh":"未能得到本有机会获得的事物"},{"en":"fall behind on","pos":"phr.","zh":"未按期完成或支付"},{"en":"drop out of","pos":"phr.","zh":"中途退出；退学"}]},
    {"id":"e2-extension-09","cat":"短语辨析","core":false,"level":"拓展","priority":2,"relatedGroupId":"e2-phr-24C18","title":"划出时间还是腾出资源","tip":"同类拓展（关联2024 年完形第 18 题，非原题选项组）｜取消会议可 free up 时间，给写作固定留两小时可 block out 时间；carve out 突出从忙碌中硬挤出来。","words":[{"en":"carve out","pos":"phr.","zh":"费力争取或腾出（时间、空间）"},{"en":"free up","pos":"phr.","zh":"释放原先被占用的资源"},{"en":"block out","pos":"phr.","zh":"在日程中预留；遮挡"}]},
    {"id":"e2-extension-10","cat":"短语辨析","core":false,"level":"拓展","priority":2,"relatedGroupId":"e2-phr-25C4","title":"换言之还是更正","tip":"同类拓展（关联2025 年完形第 4 题，非原题选项组）｜第一项重述，第二项修正刚才的措辞。第三项重心在 B，并不一定彻底否定 A。","words":[{"en":"that is to say","pos":"phr.","zh":"也就是说；即"},{"en":"or rather","pos":"phr.","zh":"更确切地说；倒不如说"},{"en":"not so much A as B","pos":"phr.","zh":"与其说是 A，不如说是 B"}]},
    {"id":"e2-extension-11","cat":"短语辨析","core":false,"level":"拓展","priority":2,"relatedGroupId":"e2-phr-20R3","title":"否定的力度","tip":"同类拓展（关联2020 年阅读 Text 3，非原题选项组）｜not necessarily effective 仍可能有效；by no means effective 直接否定效果。anything but 后接形容词时也常是强否定。","words":[{"en":"not necessarily","pos":"phr.","zh":"未必；不一定"},{"en":"by no means","pos":"phr.","zh":"绝不；丝毫不"},{"en":"anything but","pos":"phr.","zh":"一点也不；绝非"}]},
    {"id":"e2-extension-12","cat":"短语辨析","core":false,"level":"拓展","priority":2,"relatedGroupId":"e2-phr-21N","title":"推迟、取消还是坚持计划","tip":"同类拓展（关联2021 年新题型，非原题选项组）｜会议改到下周是推迟，不再举行才是取消。go ahead with 常暗示尽管有阻力仍继续。","words":[{"en":"put off","pos":"phr.","zh":"推迟；使反感"},{"en":"call off","pos":"phr.","zh":"取消（原定活动）"},{"en":"go ahead with","pos":"phr.","zh":"继续进行；照计划实施"}]},
    {"id":"e2-extension-13","cat":"短语辨析","core":false,"level":"拓展","priority":2,"relatedGroupId":"e2-phr-22R3","title":"主动退出还是被排除","tip":"同类拓展（关联2022 年阅读 Text 3，非原题选项组）｜先问谁做决定：主动加入、主动撤出，还是别人没把你算进去。最后一项不能推出本人不愿参加。","words":[{"en":"opt into","pos":"phr.","zh":"主动选择加入"},{"en":"pull out of","pos":"phr.","zh":"从已参与的事情中撤出"},{"en":"be left out of","pos":"phr.","zh":"被遗漏；被排除在……之外"}]},
    {"id":"e2-extension-14","cat":"短语辨析","core":false,"level":"拓展","priority":2,"relatedGroupId":"e2-phr-25N","title":"经得住、支持与维护","tip":"同类拓展（关联2025 年新题型，非原题选项组）｜证据经得住审查用 hold up under；坚持自己的结论用 stand by；为别人的权益发声用 stand up for。","words":[{"en":"hold up under","pos":"phr.","zh":"经受得住（审查、压力等）"},{"en":"stand by","pos":"phr.","zh":"支持；坚持（原来的说法或决定）"},{"en":"stand up for","pos":"phr.","zh":"挺身维护（权益、他人等）"}]},
    {"id":"e2-extension-15","cat":"短语辨析","core":false,"level":"拓展","priority":2,"relatedGroupId":"e2-phr-25R1","title":"趋势：减弱、趋稳与反弹","tip":"同类拓展（关联2025 年阅读 Text 1，非原题选项组）｜增长率逐渐下降不代表总量下降。先看主语是总量还是增速，再区分减弱、趋稳和反弹。","words":[{"en":"taper off","pos":"phr.","zh":"逐渐减弱；逐渐减少"},{"en":"level out","pos":"phr.","zh":"趋于平稳"},{"en":"bounce back","pos":"phr.","zh":"受挫后恢复；反弹"}]},
  ]);
