// 自行编选的英二备考辨析词组；非官方完整大纲词表，非真题词频排名。
const RAW_GROUPS = `形近词|影响与结果|affect~v.~影响;effect~n.~影响；结果;effective~adj.~有效的;efficient~adj.~高效的|affect 是动词“影响”；effect 多作名词“结果”；effective 看效果，efficient 看效率。
形近词|经济的还是节约的|economic~adj.~经济的；经济学的;economical~adj.~节约的；经济实惠的;economy~n.~经济；节约;economics~n.~经济学|economic growth 是经济增长；an economical car 是省钱的车。
形近词|适应、采用与熟练|adapt~v.~适应；改编;adopt~v.~采用；收养;adept~adj.~熟练的|adapt to 适应；adopt a policy 采用政策；be adept at 擅长。
形近词|收入、结果与克服|income~n.~收入;outcome~n.~结果;overcome~v.~克服;become~v.~成为|income 是收入，outcome 是结果；overcome difficulties 表示克服困难。
形近词|雇主与雇员|employer~n.~雇主;employee~n.~雇员;employment~n.~就业；雇用;unemployment~n.~失业|雇主 employer 雇用雇员 employee；employment rate 为就业率。
形近词|个人与人员|personal~adj.~个人的；私人的;personnel~n.~全体人员；人事部门;personality~n.~个性；人格|personal information 是个人信息，personnel management 是人事管理。
形近词|价格、奖品与赞扬|price~n.~价格;prize~n.~奖品；奖项;praise~n./v.~赞扬|比较价格 price，赢得奖品 prize，给予赞扬 praise。
形近词|上升与提高|rise~v./n.~上升；增长;raise~v.~提高；筹集；抚养;arise~v.~出现；产生;arouse~v.~激起；唤起|rise 不及物；raise 后接宾语；problems arise，interest is aroused。
形近词|消费与假设|consume~v.~消耗；消费;consumer~n.~消费者;consumption~n.~消费；消耗;assume~v.~假定；承担|consumer spending 为消费支出；assume that 引出假设。
形近词|竞争与能力|compete~v.~竞争;competent~adj.~有能力的；胜任的;competition~n.~竞争；比赛;competitive~adj.~有竞争力的|compete with 与……竞争；be competent to do 有能力做。
形近词|职位与态度|position~n.~位置；职位；立场;positive~adj.~积极的；肯定的;possess~v.~拥有;possession~n.~拥有；财产|position 可指立场；positive attitude 为积极态度。
形近词|过程与进展|process~n./v.~过程；加工处理;progress~n./v.~进步；进展;proceed~v.~继续；进行;procedure~n.~程序；步骤|process 强调整个过程；procedure 强调规定步骤；make progress 取得进展。
形近词|合同与对比|contract~n./v.~合同；收缩;contrast~n./v.~对比；差异;contact~n./v.~联系；接触|sign a contract 签合同；in contrast 相比之下；keep in contact 保持联系。
形近词|原则与主要的|principle~n.~原则；原理;principal~adj./n.~主要的；校长|a basic principle 是基本原则；the principal reason 是主要原因。
形近词|获得、要求与询问|acquire~v.~获得；习得;require~v.~需要；要求;inquire~v.~询问；调查;inquiry~n.~询问；调查|acquire skills 习得技能；require attention 需要关注；inquire about 询问。
形近词|保证与投保|assure~v.~向……保证；使确信;ensure~v.~确保；保证;insure~v.~为……投保|assure sb. that 向某人保证；ensure safety 确保安全；insure a house 给房屋投保。
形近词|建议与设计|advice~n.~建议;advise~v.~建议;device~n.~装置；设备;devise~v.~设计；想出|advice 不可数，advise 是动词；devise a plan 设计方案。
形近词|视角与前景|perspective~n.~视角；观点;prospect~n.~前景；可能性;prospective~adj.~预期的；潜在的|from a different perspective 从不同视角；job prospects 就业前景。
形近词|态度、高度与才能|attitude~n.~态度;altitude~n.~海拔；高度;aptitude~n.~天资；才能|attitude towards 对……的态度；aptitude for 对……的天赋。
形近词|数量与质量|quantity~n.~数量;quality~n.~质量；品质;qualify~v.~使合格；取得资格;qualification~n.~资格；资历|quality 与 quantity 不要混；qualify for 有资格获得。
形近词|尊重与各自|respectful~adj.~表示尊敬的;respectable~adj.~值得尊敬的；体面的;respective~adj.~各自的;respectively~adv.~分别；各自|respectively 常用于按前述顺序一一对应的数据。
形近词|敏感与明智|sensitive~adj.~敏感的;sensible~adj.~明智的；合理的;sensory~adj.~感觉的；感官的|sensitive to 对……敏感；a sensible decision 是明智决定。
形近词|工业与勤奋|industrial~adj.~工业的;industrious~adj.~勤奋的;industry~n.~工业；行业|industrial development 工业发展；an industrious worker 勤奋的工人。
形近词|有价值与无价值|valuable~adj.~有价值的;invaluable~adj.~极有价值的;valueless~adj.~无价值的|invaluable 不是“无价值”，而是价值极高、难以估量。
形近词|连续与频繁|continuous~adj.~连续不断的;continual~adj.~反复发生的；频繁的;consistent~adj.~一贯的；一致的|continuous 强调不中断；continual 强调反复；consistent with 与……一致。
形近词|可观与体贴|considerable~adj.~相当大的;considerate~adj.~体贴的；考虑周到的;consideration~n.~考虑；体谅|considerable progress 显著进展；a considerate person 体贴的人。
形近词|可用与可靠|available~adj.~可获得的；有空的;accessible~adj.~可进入的；易理解的;reliable~adj.~可靠的|available 强调能得到；accessible 强调能接触、进入或理解。
形近词|支持与反对|support~v./n.~支持；支撑;suppose~v.~假设；认为;oppose~v.~反对;propose~v.~提议|be supposed to 应该；be opposed to 反对；propose a solution 提出方案。
形近词|补充与赞美|complement~n./v.~补足物；补足;compliment~n./v.~赞美；称赞;supplement~n./v.~补充物；增补|complement 强调相互补足；compliment 表示赞美；supplement 表示额外补充。
形近词|推断与暗示|imply~v.~暗示；意味着;infer~v.~推断；推论;refer~v.~提及；参考;prefer~v.~更喜欢|作者 imply 暗示，读者 infer 推断；refer to 提及；prefer A to B。
形近词|收据与接收人|receipt~n.~收据；收到;recipe~n.~食谱；方法;recipient~n.~接收者;reception~n.~接待；招待会|receipt 的 p 不发音；recipient 是收到东西的人。
形近词|资本与首都|capital~n./adj.~资本；首都；大写的;captain~n.~队长；船长;capacity~n.~容量；能力|capital investment 为资本投资；production capacity 为产能。
形近词|资产与断言|asset~n.~资产；有用的人或物;assert~v.~断言；主张;assess~v.~评估；评价;access~n./v.~使用权；获取|assess the value 评估价值；access to education 受教育的机会。
形近词|目标与反对|objective~n./adj.~目标；客观的;subjective~adj.~主观的;objection~n.~反对；异议;object~n./v.~物体；反对|objective 可作名词和形容词；object to doing 反对做某事。
形近词|预防、保护与保存|prevent~v.~阻止；预防;protect~v.~保护；防护;preserve~v.~保存；维护;reserve~v./n.~预订；储备|prevent sb. from doing；protect against；preserve traditions；reserve a seat。
形近词|分配与贡献|distribute~v.~分配；分发;contribute~v.~贡献；促成;attribute~v./n.~把……归因于；属性|contribute to 促成；attribute A to B 把 A 归因于 B。
形近词|减少与推导|reduce~v.~减少；降低;deduce~v.~推导；推断;produce~v.~生产；产生;reproduce~v.~复制；繁殖|reduce costs 降低成本；deduce from 从……推断。
形近词|转变与运输|transform~v.~改变形态；转变;transfer~v./n.~转移；调动;transport~v./n.~运输；交通;transmit~v.~传输；传播|transform 改变形态；transfer 改变地点或归属；transmit 传递信息。
形近词|采用与适当|appropriate~adj.~适当的；合适的;approximate~adj./v.~大约的；接近;appreciate~v.~欣赏；感激|appropriate for 适合；approximate number 约数；appreciate help 感谢帮助。
形近词|扩大与程度|extend~v.~延伸；延长;extent~n.~程度；范围;expand~v.~扩大；扩张;expense~n.~费用；开支|to some extent 在某种程度上；at the expense of 以……为代价。
形近词|健康与财富|health~n.~健康;wealth~n.~财富;welfare~n.~福利；幸福;well-being~n.~健康幸福；福祉|social welfare 社会福利；well-being 侧重总体身心状态和幸福。
形近词|意识与良心|conscious~adj.~有意识的；清醒的;conscience~n.~良心；道德心;conscientious~adj.~认真负责的|be conscious of 意识到；a conscientious employee 是尽责的雇员。
形近词|模拟与刺激|simulate~v.~模拟；模仿;stimulate~v.~刺激；促进;simulation~n.~模拟;stimulation~n.~刺激；激励|simulate a situation 模拟情境；stimulate demand 刺激需求。
形近词|移民与流动|immigrant~n.~移入者；入境移民;emigrant~n.~移出者；移居国外者;migrate~v.~迁移；移居|同一个人从迁入国看是 immigrant，从迁出国看是 emigrant。
形近词|分开与谨慎|discrete~adj.~分开的；离散的;discreet~adj.~谨慎的；审慎的;discretion~n.~自行决定权；谨慎|discrete 是相互独立；discreet 是言行谨慎。
近义词|增长：图表表达|increase~v./n.~增加；增长;grow~v.~增长；生长;expand~v.~扩大；扩张;surge~v./n.~激增；急升|surge 带有快速、大幅上升之意，不能替换所有 increase。
近义词|下降：图表表达|decline~v./n.~下降；衰退;decrease~v./n.~减少；降低;drop~v./n.~下降；跌落;plunge~v./n.~暴跌；骤降|plunge 表示陡降；decline 还可表示婉拒。
近义词|稳定与波动|remain stable~phr.~保持稳定;level off~phr.~趋于平稳;fluctuate~v.~波动；起伏;vary~v.~变化；不同|level off 常指经历变化后趋于稳定；fluctuate 是上下波动。
近义词|占比与比例|proportion~n.~比例；部分;percentage~n.~百分比;share~n.~份额；占比;ratio~n.~比率；比值|percentage 专指百分比；ratio 常用于 A 与 B 的比值。
近义词|重要与必要|significant~adj.~重要的；显著的;essential~adj.~必不可少的;crucial~adj.~至关重要的;necessary~adj.~必要的|significant 也可描述统计显著或变化明显；essential 强调不可缺少。
近义词|原因与因素|cause~n./v.~原因；导致;reason~n.~理由；原因;factor~n.~因素;element~n.~要素；成分|factor 是影响结果的因素，不一定是唯一原因；reason 常解释行为理由。
近义词|获得与实现|obtain~v.~获得；得到;gain~v./n.~获得；收益;achieve~v.~实现；取得;attain~v.~达到；获得|achieve a goal，gain experience，obtain information，attain a standard。
近义词|提高与促进|improve~v.~改善；提高;enhance~v.~增强；提升;promote~v.~促进；晋升;boost~v./n.~推动；提升|improve quality 改善质量；promote development 促进发展。
近义词|减少与缓解|alleviate~v.~缓解；减轻;relieve~v.~减轻；解除;reduce~v.~减少；降低;ease~v.~减轻；缓和|alleviate poverty 缓解贫困；relieve pressure 减轻压力。
近义词|工作与职业|job~n.~工作；职位;work~n./v.~工作；劳动;career~n.~职业生涯;occupation~n.~职业；占用|job 是具体岗位；career 是长期职业发展；work 作“工作”时通常不可数。
近义词|技能与能力|ability~n.~能力；本领;skill~n.~技能；技巧;competence~n.~胜任能力;potential~n./adj.~潜力；潜在的|skill 偏向习得的具体技能；potential 是尚未完全发挥的潜力。
近义词|工资与报酬|salary~n.~薪水；月薪;wage~n.~工资；工钱;income~n.~收入;reward~n./v.~报酬；奖励|income 范围最广，包括工资和其他收入；salary 通常为固定薪资。
近义词|企业与商业|company~n.~公司；陪伴;firm~n./adj.~公司；坚定的;enterprise~n.~企业；事业;business~n.~商业；业务|firm 可作形容词“坚定的”；business 也指业务或事务。
近义词|购买与花费|purchase~v./n.~购买；购置;spend~v.~花费；度过;cost~v./n.~花费；成本;afford~v.~负担得起|人 spend，物 cost；afford to do 表示有能力承担。
近义词|顾客与客户|customer~n.~顾客；消费者;client~n.~客户；委托人;consumer~n.~消费者;audience~n.~观众；受众|client 常用于专业服务客户；consumer 强调消费使用者。
近义词|教育与培训|education~n.~教育；培养;training~n.~训练；培训;instruction~n.~教学；指示;learning~n.~学习；学问|training 强调技能训练；instruction 也常以复数表示使用说明。
近义词|证据与数据|evidence~n.~证据；迹象;proof~n.~证明；证据;data~n.~数据；资料;information~n.~信息；消息|evidence 与 information 通常不可数；proof 强调足以证实的证明。
近义词|研究与调查|research~n./v.~研究；探究;survey~n./v.~调查；概述;investigate~v.~调查；研究;examine~v.~检查；考查|survey 常指问卷或总体调查；investigate 强调深入查明。
近义词|观点与论证|view~n./v.~观点；看待;opinion~n.~意见；看法;argument~n.~论证；争论;claim~n./v.~主张；声称|argument 不仅是争吵，也指支持观点的论证；claim 不保证已经证实。
近义词|表明与揭示|indicate~v.~表明；指示;demonstrate~v.~证明；展示;reveal~v.~揭示；透露;suggest~v.~建议；暗示|suggest 在研究结论里常表示“提示、表明”，语气比 prove 弱。
近义词|困难与障碍|difficulty~n.~困难；难题;obstacle~n.~障碍；阻碍;challenge~n./v.~挑战；质疑;barrier~n.~屏障；障碍|challenge 不一定是负面，也可能是发展机会；barrier to 后接名词或动名词。
近义词|环境与可持续|environment~n.~环境；周围状况;ecology~n.~生态；生态学;sustainable~adj.~可持续的;renewable~adj.~可再生的|renewable energy 可再生能源；sustainable development 可持续发展。
近义词|有益与有害|beneficial~adj.~有益的;favorable~adj.~有利的；赞同的;harmful~adj.~有害的;adverse~adj.~不利的；有害的|beneficial to 有益于；adverse effects 不良影响；favorable conditions 有利条件。
近义词|不足与缺陷|shortage~n.~短缺；不足;deficit~n.~赤字；不足;defect~n.~缺陷；瑕疵;drawback~n.~缺点；不利条件|shortage of resources 资源短缺；budget deficit 预算赤字；drawback 为不利之处。
近义词|选择与决定|choice~n.~选择；选择权;option~n.~选项；选择权;alternative~n./adj.~替代选择；可替代的;decision~n.~决定；决策|option 是可选方案；alternative 强调其他选择；decision 是作出的决定。
词族辨析|就业词族|employ~v.~雇用；使用;employment~n.~就业；雇用;employable~adj.~具备就业能力的;unemployed~adj.~失业的|同一词族中注意词性变化：employ → employment；un- 表示否定。
词族辨析|发展词族|develop~v.~发展；开发;development~n.~发展；开发;developing~adj.~发展中的;developed~adj.~发达的；已开发的|developing countries 发展中国家；developed countries 发达国家。
词族辨析|生产与效率|produce~v.~生产；产生;product~n.~产品；产物;production~n.~生产；产量;productivity~n.~生产率|production 是生产或产量，productivity 是单位投入对应的生产效率。
词族辨析|社会与社交|social~adj.~社会的；社交的;society~n.~社会；协会;sociable~adj.~合群的；好交际的;socialize~v.~交往；社交|social problems 是社会问题；sociable 形容人好交际。
词族辨析|技术与技巧|technology~n.~技术；工艺;technological~adj.~技术的；科技的;technique~n.~技巧；方法;technical~adj.~技术性的；专业的|technology 是技术体系；technique 是具体方法或技巧。
词族辨析|比较词族|compare~v.~比较；对比;comparison~n.~比较；对照;comparative~adj.~比较的；相对的;comparable~adj.~可比较的；类似的|comparative advantage 比较优势；comparable with 可与……比较。
词族辨析|竞争与合作|cooperate~v.~合作；协作;cooperation~n.~合作；协作;cooperative~adj.~合作的；配合的;corporate~adj.~公司的；企业的|corporate 不是 cooperate 的形容词；cooperative 才表示合作的。
词族辨析|依赖与独立|depend~v.~依赖；取决于;dependent~adj.~依赖的；取决于……的;independent~adj.~独立的；自主的;dependence~n.~依赖；依靠|depend on；be dependent on；be independent of。
词族辨析|创新与发明|innovate~v.~创新；革新;innovation~n.~创新；新方法;innovative~adj.~创新的；革新的;invention~n.~发明；发明物|innovation 重在改进或新方法，invention 重在创造新的事物。
词族辨析|否定前缀|legal~adj.~合法的；法律的;illegal~adj.~非法的;regular~adj.~定期的；规则的;irregular~adj.~不规则的；不定期的|il- 与 ir- 是否定前缀的形式变化；不要把 legal 一律译成“合法的”。
短语辨析|导致与源于|lead to~phr.~导致；通向;result in~phr.~导致；造成;result from~phr.~由……引起;give rise to~phr.~引起；导致|A results in B：A 导致 B；B results from A：B 源于 A。
短语辨析|占比与说明|account for~phr.~占……比例；解释;make up~phr.~组成；编造；弥补;amount to~phr.~总计；相当于;add up to~phr.~合计为|account for 既可表示占比，也可表示解释原因；图表里注意具体语境。
短语辨析|比较与对照|compared with~phr.~与……相比;in contrast to~phr.~与……形成对照;by contrast~phr.~相比之下;on the contrary~phr.~恰恰相反|on the contrary 用于反驳前一说法，并非通用的图表对比连接语。
短语辨析|因为、尽管与无论|due to~phr.~由于；因为;despite~prep.~尽管；不管;regardless of~phr.~不管；不顾;in spite of~phr.~尽管|这些表达后通常接名词或动名词；despite 后面不直接加 of。
短语辨析|关注与忽视|pay attention to~phr.~注意；关注;attach importance to~phr.~重视；认为……重要;take into account~phr.~考虑到；顾及;turn a blind eye to~phr.~对……视而不见|前三个并非完全同义：注意、重视、纳入考虑的侧重点不同。
短语辨析|适应与习惯|adapt to~phr.~适应；适合;adjust to~phr.~适应；调整以适合;be used to~phr.~习惯于;used to~phr.~过去常常|be used to 后接名词或动名词；used to 后接动词原形，表示过去习惯。
短语辨析|处理与解决|deal with~phr.~处理；涉及;cope with~phr.~应对；处理;address a problem~phr.~处理一个问题;work out~phr.~解决；算出；锻炼|address 作动词可表示“处理”，不只表示地址；cope with 强调应对困难。
短语辨析|最终与结束|in the end~phr.~最终；最后;at the end of~phr.~在……末尾;end up~phr.~最终处于；最终成为;by the end of~phr.~到……结束时为止|in the end 强调结果；at the end of 强调时间或空间端点。
短语辨析|提出与执行|put forward~phr.~提出；提议;carry out~phr.~执行；实施;bring about~phr.~导致；引起;come up with~phr.~想出；提出|put forward / come up with 提出方案；carry out 实施方案；bring about 带来变化。
短语辨析|增加到与增加了|increase to~phr.~增加到；达到;increase by~phr.~增加了；增幅为;range from~phr.~范围从……起;stand at~phr.~处于……水平；为|从20到30：increase to 30，increase by 10；从20%到30%增加10个百分点。
短语辨析|组成与构成|consist of~phr.~由……组成;be composed of~phr.~由……构成;consist in~phr.~在于；存在于;be made up of~phr.~由……组成|consist of 不用于被动；consist in 强调本质在于，不是组成。
短语辨析|支持与赞成|in favor of~phr.~赞成；支持;in terms of~phr.~就……而言；在……方面;in charge of~phr.~负责；主管;in light of~phr.~根据；鉴于|注意介词短语各自功能：态度、方面、职责、依据。
短语辨析|条件与让步|as long as~phr.~只要；长达;as far as~phr.~就……而言；远至;even if~phr.~即使；纵然;now that~phr.~既然；由于|as long as 引出条件；even if 引出假设让步；now that 引出已知原因。
短语辨析|不足与除外|apart from~phr.~除……之外；此外;other than~phr.~除了；不同于;rather than~phr.~而不是；而非;more than~phr.~超过；不仅仅|apart from 可表示排除或包括，需结合上下文；rather than 表示取舍。
短语辨析|观点与程度|in my view~phr.~在我看来;to some extent~phr.~在某种程度上;as a whole~phr.~作为一个整体；总体上;in particular~phr.~尤其；特别|这些表达可用于写作组织，但要服务于实际逻辑，不机械堆砌。`;
// Keep legacy IDs and word order intact: saved wrong-word keys use group ID + index.
const LEGACY_GROUPS = RAW_GROUPS.split('\n').filter(Boolean).map((line,i)=>{const [cat,title,raw,tip]=line.split('|');return {id:'e2-'+String(i+1).padStart(3,'0'),cat,title,tip,words:raw.split(';').map(s=>{const [en,pos,zh]=s.split('~');return {en,pos,zh}})}});
