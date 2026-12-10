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
const BASE_GROUPS = [...CURATED_GROUPS, ...LEGACY_GROUPS.map(g=>({...g,core:CORE_LEGACY_IDS.has(g.id)}))];
