import { OFFICIAL_CONTACT_NOTE } from './seedHelpers';
import type { RawProfInput } from './seedImperialExpansionProfsA';

export const IMPERIAL_EXPANSION_PROFS_B: RawProfInput[] = [
  // 25. Tohoku - Information Sciences — Jun Suzuki (鈴木 潤)
  {
    id: 'prof-th-suzuki-jun',
    universitySlug: 'tohoku',
    majorId: 'maj-th-is',
    name: { zh: '铃木 润', ja: '鈴木 潤', en: 'Jun Suzuki' },
    title: { zh: '教授 · 信息科学研究科 / 数据驱动科学・AI 教育研究中心', ja: '教授（情報科学研究科・データ駆動科学AI教育研究センター）', en: 'Professor of Natural Language Processing & Machine Learning' },
    email: OFFICIAL_CONTACT_NOTE,
    labName: { zh: '铃木自然语言处理・大模型研究室（Tohoku NLP / FAI）', ja: '自然言語処理・基礎AI研究室（鈴木潤研究室）', en: 'Suzuki NLP & Foundation AI Laboratory (Tohoku NLP)' },
    building: { zh: '青叶山校区 信息科学研究科大楼', ja: '青葉山キャンパス 情報科学研究科棟', en: 'Aobayama Campus, GSIS Building' },
    researchFocus: {
      zh: '大规模语言模型（LLM-jp）、自然语言生成与推理、高效微调与知识编辑、日语/多语言基础模型',
      ja: '大規模言語モデル（LLM-jp）・自然言語生成と推論・知識編集・効率的学習アルゴリズム',
      en: 'Large Language Models (LLM-jp), Neural Language Generation, Knowledge Editing & Multilingual Foundation Models',
    },
    researchSummary: {
      zh: '铃木润教授是日本开源大模型联合体 LLM-jp 核心发起与领衔学者之一，执掌东北大学极具声望的 NLP/基础 AI 研究室，在 ACL / EMNLP / NAACL / NeurIPS 持续发表前沿成果。',
      ja: '日本のオープン大規模言語モデル開発プロジェクトLLM-jpの中核リーダー。大規模言語モデルの事前学習、推論能力向上、事実性・安全性研究で世界をリード。',
      en: 'Core leader of Japan’s open LLM-jp consortium and head of Tohoku’s Foundation AI & NLP lab, advancing LLM pre-training, reasoning, factuality, and efficient adaptation at ACL/EMNLP/NeurIPS.',
    },
    keywords: [
      { zh: '大语言模型', ja: '大規模言語モデル（LLM）', en: 'Large Language Models' },
      { zh: '自然语言处理', ja: '自然言語処理（NLP）', en: 'Natural Language Processing' },
      { zh: '高效学习与推理', ja: '推論・知識編集', en: 'Reasoning & Knowledge Editing' },
    ],
    acceptingMaster: true,
    acceptingPhd: true,
    englishSupervision: true,
    jlptRequirement: 'N2 / English OK',
    recentFundingJpyM: 205,
    labUrl: 'https://www.fai.cds.tohoku.ac.jp/',
    dataSourceLabel: { zh: '东北大 FAI/NLP 研究室官网 · researchmap · KAKEN', ja: '東北大FAI研究室公式HP・researchmap・KAKEN', en: 'TohokuU FAI Lab Official Site · researchmap · KAKEN' },
    subTeams: [
      {
        id: 'team-th-suz-1',
        name: { zh: '开源大模型预训练与推理组', ja: '大規模言語モデル事前学習・推論班', en: 'Open LLM Pre-Training & Reasoning Group' },
        focus: { zh: '多语言语料构建、测试时推理扩展与模型内部知识机制解析', ja: '多言語コーパス構築・推論スケーリング・内部表現解析', en: 'Multilingual Pre-Training, Test-Time Scaling & Mechanistic Interpretability' },
        leadName: 'Tohoku FAI LLM Group',
        members: [
          { name: '博士研究课题 A', role: 'd2', nat: 'CN', birthYear: 1998, birthplace: { zh: '江苏', ja: '中国・江蘇省', en: 'Jiangsu' }, almaMater: { zh: '重点理工高校', ja: '海外重点大学', en: 'Research Univ.' }, topic: { zh: '跨语言知识迁移中的大语言模型神经元表征解耦', ja: '多言語LLMにおける知識表現の内部構造解析', en: 'Disentangling Cross-Lingual Knowledge Neurons in LLMs' } },
          { name: '修士研究课题 A', role: 'm2', nat: 'JP', birthYear: 2001, birthplace: { zh: '宫城县', ja: '宮城県', en: 'Miyagi' }, almaMater: { zh: '东北大学', ja: '東北大学', en: 'Tohoku Univ.' }, topic: { zh: '面向长上下文数学与逻辑推理的强化微调策略', ja: '長文脈推論タスク向け強化学習ファインチューニング', en: 'RL Fine-Tuning for Long-Context Reasoning' } },
          { name: '准教授研究方向', role: 'associate_prof', nat: 'JP', birthYear: 1987, birthplace: { zh: '山形县', ja: '山形県', en: 'Yamagata' }, almaMater: { zh: '东北大学', ja: '東北大学', en: 'Tohoku Univ.' }, topic: { zh: '大模型预训练数据配比与词表压缩效率缩放律', ja: '事前学習データ配分とトークナイザ効率のスケーリング則', en: 'Data-Mixture & Tokenizer Scaling Laws for Open LLMs' } },
        ],
      },
      {
        id: 'team-th-suz-2',
        name: { zh: '事实一致性与可信语言生成组', ja: '事実性検証・信頼可能言語生成班', en: 'Factuality & Trustworthy Generation Group' },
        focus: { zh: '幻觉检测与抑制、知识实时更新编辑与多模态文档理解', ja: 'ハルシネーション抑制・知識編集・文書理解生成', en: 'Hallucination Mitigation, Knowledge Editing & Document QA' },
        leadName: 'Tohoku FAI Generation Group',
        members: [
          { name: '助教研究方向', role: 'assistant_prof', nat: 'JP', birthYear: 1991, birthplace: { zh: '福岛县', ja: '福島県', en: 'Fukushima' }, almaMater: { zh: '东北大学', ja: '東北大学', en: 'Tohoku Univ.' }, topic: { zh: '无副作用大语言模型持续知识编辑与遗忘控制', ja: '副作用を抑えたLLM継続知識編集アルゴリズム', en: 'Side-Effect-Free Continual Knowledge Editing in LLMs' } },
          { name: '修士研究课题 B', role: 'm1', nat: 'VN', birthYear: 2002, birthplace: { zh: '越南', ja: 'ベトナム', en: 'Vietnam' }, almaMater: { zh: '海外重点高校', ja: '海外重点大学', en: 'National Univ.' }, topic: { zh: '面向低资源亚洲语言的指令微调与检索增强生成', ja: '低資源アジア言語向けRAG・指示チューニング', en: 'Instruction Tuning & RAG for Low-Resource Asian Languages' } },
        ],
      },
    ],
  },

  // 26. Tohoku - Physics — Takafumi Sato (佐藤 宇史)
  {
    id: 'prof-th-sato-takafumi',
    universitySlug: 'tohoku',
    majorId: 'maj-th-phy',
    name: { zh: '佐藤 宇史', ja: '佐藤 宇史', en: 'Takafumi Sato' },
    title: { zh: '教授 · 理学研究科 物理学专攻 / 材料科学高等研究所（WPI-AIMR）', ja: '教授（理学研究科 物理学専攻・WPI-AIMR）', en: 'Professor of Condensed Matter Physics (Science & WPI-AIMR)' },
    email: OFFICIAL_CONTACT_NOTE,
    labName: { zh: '佐藤光电子固体物性研究室（ARPES Group）', ja: '光電子固体物性研究室（佐藤宇史研究室）', en: 'Photoemission Solid-State Physics Laboratory (Sato ARPES Lab)' },
    building: { zh: '青叶山校区 物理系研究楼 / WPI-AIMR', ja: '青葉山キャンパス 物理系研究棟・WPI-AIMR', en: 'Aobayama Campus, Physics Bldg. & WPI-AIMR' },
    researchFocus: {
      zh: '超高分辨角分辨光电子能谱（ARPES）、拓扑绝缘体/拓扑超导体、高温超导与二维原子层量子材料',
      ja: '超高分解能角度分解光電子分光（ARPES）・トポロジカル超伝導・高温超伝導体・原子層量子物質',
      en: 'High-Resolution ARPES, Topological Insulators & Superconductors, High-Tc Superconductivity & 2D Quantum Materials',
    },
    researchSummary: {
      zh: '佐藤宇史教授领衔世界顶级角分辨光电子能谱（ARPES）实验团队，依托仙台新一代同步辐射光源 NanoTerasu 与自研自旋分辨 ARPES 装置，直接观测拓扑量子材料电子能带结构，支持 GP-Spin 全英文项目。',
      ja: '世界最高水準の角度分解光電子分光（ARPES）装置と次世代放射光施設NanoTerasuを駆使し、トポロジカル物質や高温超伝導体の電子状態を直接可視化。GP-Spin英語課程対応。',
      en: 'Directs a world-leading ARPES group leveraging custom spin-resolved spectrometers and Sendai’s NanoTerasu synchrotron to directly map electronic bands of topological quantum materials.',
    },
    keywords: [
      { zh: '角分辨光电子能谱', ja: '角度分解光電子分光（ARPES）', en: 'ARPES Spectroscopy' },
      { zh: '拓扑量子材料', ja: 'トポロジカル量子物質', en: 'Topological Quantum Matter' },
      { zh: '超导与二维材料', ja: '超伝導・原子層物質', en: 'Superconductivity & 2D Materials' },
    ],
    acceptingMaster: true,
    acceptingPhd: true,
    englishSupervision: true,
    jlptRequirement: 'English Only OK (GP-Spin)',
    recentFundingJpyM: 215,
    labUrl: 'https://arpes.phys.tohoku.ac.jp/',
    dataSourceLabel: { zh: '东北大光电子固体物性研究室官网 · researchmap · KAKEN', ja: '東北大光電子固体物性研究室HP・researchmap・KAKEN', en: 'TohokuU ARPES Lab Official Site · researchmap · KAKEN' },
    subTeams: [
      {
        id: 'team-th-sat-1',
        name: { zh: '自旋分辨 ARPES 与拓扑超导组', ja: 'スピン分解ARPES・トポロジカル超伝導班', en: 'Spin-ARPES & Topological Superconductivity Group' },
        focus: { zh: '磁性拓扑绝缘体、外尔半金属自旋织构与马约拉纳态直接谱学探测', ja: '磁性トポロジカル絶縁体・ワイル半金属のスピン偏極電子構造', en: 'Spin Texture of Magnetic Topological Insulators & Weyl Semimetals' },
        leadName: 'Sato Spin-ARPES Group',
        members: [
          { name: '准教授研究方向', role: 'associate_prof', nat: 'JP', birthYear: 1984, birthplace: { zh: '宫城县', ja: '宮城県', en: 'Miyagi' }, almaMater: { zh: '东北大学', ja: '東北大学', en: 'Tohoku Univ.' }, topic: { zh: '微束 Nano-ARPES 探测笼目超导体电荷密度波能隙', ja: 'マイクロARPESによるカゴメ超伝導体の電子状態観測', en: 'Micro-ARPES Mapping of Kagome Superconductors' } },
          { name: '博士研究课题 A', role: 'd2', nat: 'CN', birthYear: 1998, birthplace: { zh: '安徽', ja: '中国・安徽省', en: 'Anhui' }, almaMater: { zh: '重点理工高校', ja: '海外重点大学', en: 'Research Univ.' }, topic: { zh: '分子束外延单层拓扑薄膜的原位自旋分辨能带调控', ja: 'MBE成長原子層薄膜のその場スピンARPES計測', en: 'In-Situ Spin-ARPES of MBE-Grown 2D Topological Films' } },
          { name: '博士后研究方向', role: 'postdoc', nat: 'IN', birthYear: 1993, birthplace: { zh: '印度', ja: 'インド', en: 'India' }, almaMater: { zh: '海外重点理工高校', ja: '海外重点大学', en: 'Tech Univ.' }, topic: { zh: '铁基超导体拓扑表面态超导能隙的高分辨激光 ARPES', ja: 'レーザーARPESによる鉄系超伝導トポロジカル表面状態解明', en: 'Laser-ARPES of Topological Surface States in Iron Superconductors' } },
        ],
      },
      {
        id: 'team-th-sat-2',
        name: { zh: 'NanoTerasu 同步辐射与原子层异质结组', ja: 'NanoTerasu放射光・原子層ヘテロ接合班', en: 'NanoTerasu Synchrotron & 2D Heterostructures Group' },
        focus: { zh: '次世代软 X 射线同步辐射电子态成像与转角莫尔二维超晶格', ja: '次世代放射光電子構造計測・ツイスト二次元超格子', en: 'Soft X-Ray Synchrotron Band Mapping & Twisted 2D Moire Lattices' },
        leadName: 'Sato Synchrotron ARPES Group',
        members: [
          { name: '修士研究课题 A', role: 'm2', nat: 'JP', birthYear: 2001, birthplace: { zh: '岩手县', ja: '岩手県', en: 'Iwate' }, almaMater: { zh: '东北大学', ja: '東北大学', en: 'Tohoku Univ.' }, topic: { zh: '时间分辨光电子能谱追踪光致拓扑相变超快动力学', ja: '時間分解ARPESによる光誘起相転移ダイナミクス', en: 'Time-Resolved ARPES of Photo-Induced Phase Transitions' } },
          { name: '修士研究课题 B', role: 'm1', nat: 'KR', birthYear: 2002, birthplace: { zh: '韩国', ja: '韓国', en: 'South Korea' }, almaMater: { zh: '海外重点高校', ja: '海外重点大学', en: 'Research Univ.' }, topic: { zh: '过渡金属硫族化合物异质结平带强关联效应观测', ja: '遷移金属ダイカルコゲナイドヘテロ接合のフラットバンド観測', en: 'Flat-Band Observation in TMD Van der Waals Heterostructures' } },
        ],
      },
    ],
  },

  // 27. Kyushu - Hydrogen Energy — Kohei Ito (伊藤 衡平)
  {
    id: 'prof-q-ito-kohei',
    universitySlug: 'kyushu',
    majorId: 'maj-q-energy',
    name: { zh: '伊藤 衡平', ja: '伊藤 衡平', en: 'Kohei Ito' },
    title: { zh: '教授 · 工学研究院 机械工学部门（燃料电池系统研究室）', ja: '教授（工学研究院 機械工学部門・燃料電池システム研究室）', en: 'Professor of Fuel Cell & Electrolyzer Thermal-Fluid Systems' },
    email: OFFICIAL_CONTACT_NOTE,
    labName: { zh: '伊藤燃料电池系统研究室（FCSL）', ja: '燃料電池システム研究室（伊藤衡平研究室 FCSL）', en: 'Fuel Cell System Laboratory (Kohei Ito Lab / FCSL)' },
    building: { zh: '伊都校区 西区4号馆 / 氢能研究楼', ja: '伊都キャンパス ウエスト4号館', en: 'Ito Campus, West Bldg. 4' },
    researchFocus: {
      zh: '质子交换膜燃料电池（PEFC）水热管理、PEM 高压水电解制氢两相流输运、燃料电池堆多物理场建模',
      ja: '固体高分子形燃料電池（PEFC）の水・熱輸送・PEM水電解二相流・マルチフィジックス解析',
      en: 'PEFC Water & Thermal Management, PEM Water Electrolysis Two-Phase Transport & Stack Modeling',
    },
    researchSummary: {
      zh: '伊藤衡平教授深耕燃料电池与水电解槽内部气液两相流、热质传递与原位可视化诊断，与佐佐木一成教授团队共同构成九州大学世界级氢能工程教研矩阵，接收全英文国际硕博生。',
      ja: 'PEFCおよびPEM水電解セル内部の気液二相流・水熱管理・その場可視化計測を先導。九州大学水素エネルギー研究の中核研究室として国際共同研究も活発。',
      en: 'Specializes in two-phase transport, water/thermal management, and in-situ diagnostics of PEFCs and PEM water electrolyzers within Kyushu University’s flagship hydrogen engineering cluster.',
    },
    keywords: [
      { zh: 'PEM水电解制氢', ja: 'PEM水電解水素製造', en: 'PEM Water Electrolysis' },
      { zh: '燃料电池水热管理', ja: 'PEFC水・熱管理', en: 'PEFC Thermal-Fluid Transport' },
      { zh: '多相流传质可视化', ja: '気液二相流可視化', en: 'Two-Phase Flow Diagnostics' },
    ],
    acceptingMaster: true,
    acceptingPhd: true,
    englishSupervision: true,
    jlptRequirement: 'English Only OK',
    recentFundingJpyM: 158,
    labUrl: 'https://www.mech.kyushu-u.ac.jp/~fcsl/',
    dataSourceLabel: { zh: '九大燃料电池系统研究室官网 · researchmap · KAKEN', ja: '九大燃料電池システム研究室HP・researchmap・KAKEN', en: 'KyushuU FCSL Official Site · researchmap · KAKEN' },
    subTeams: [
      {
        id: 'team-q-ito-1',
        name: { zh: '高压 PEM 水电解槽气泡动力学组', ja: '高圧PEM水電解・気泡輸送解析班', en: 'High-Pressure PEM Electrolyzer Group' },
        focus: { zh: '大电流密度下多孔传输层（PTL）氧气气泡脱离与过电位降低机制', ja: '高電流密度運転時の多孔質輸送層内気泡挙動・過電圧低減', en: 'Bubble Detachment in Porous Transport Layers Under High Current Density' },
        leadName: 'FCSL Electrolyzer Group',
        members: [
          { name: '博士研究课题 A', role: 'd2', nat: 'CN', birthYear: 1998, birthplace: { zh: '辽宁', ja: '中国・遼寧省', en: 'Liaoning' }, almaMater: { zh: '重点能源高校', ja: '海外重点工科大学', en: 'Energy Univ.' }, topic: { zh: '微尺度X射线成像解析 PEM 电解槽多孔层气液两相分布', ja: 'X線可視化によるPEM水電解PTL内気液分布計測', en: 'X-Ray Visualization of Two-Phase Flow in PEM Electrolyzers' } },
          { name: '修士研究课题 A', role: 'm2', nat: 'JP', birthYear: 2001, birthplace: { zh: '福冈县', ja: '福岡県', en: 'Fukuoka' }, almaMater: { zh: '九州大学', ja: '九州大学', en: 'Kyushu Univ.' }, topic: { zh: '波动性风光发电直连水电解槽的动态热响应控制', ja: '再エネ変動電源直結水電解セルの動的熱制御', en: 'Dynamic Thermal Control of Renewable-Coupled Electrolyzers' } },
          { name: '助教研究方向', role: 'assistant_prof', nat: 'JP', birthYear: 1990, birthplace: { zh: '长崎县', ja: '長崎県', en: 'Nagasaki' }, almaMater: { zh: '九州大学', ja: '九州大学', en: 'Kyushu Univ.' }, topic: { zh: '高差压水电解膜电极氢渗透抑制与安全运行边界', ja: '高差圧PEM水電解における水素クロスオーバー抑制', en: 'Hydrogen Crossover Mitigation in High-Pressure PEM Electrolyzers' } },
        ],
      },
      {
        id: 'team-q-ito-2',
        name: { zh: '车用大功率 PEFC 水热输运组', ja: '高出力PEFC水・熱マネジメント班', en: 'High-Power PEFC Water/Thermal Group' },
        focus: { zh: '重卡燃料电池冷启动防结冰、流场结构优化与电化学阻抗诊断', ja: '大型商用車向けPEFC低温起動・流路設計・インピーダンス診断', en: 'Heavy-Duty PEFC Cold-Start, Flow-Field Design & EIS Diagnostics' },
        leadName: 'FCSL PEFC Transport Group',
        members: [
          { name: '修士研究课题 B', role: 'm2', nat: 'ID', birthYear: 2001, birthplace: { zh: '印度尼西亚', ja: 'インドネシア', en: 'Indonesia' }, almaMater: { zh: '东南亚重点理工高校', ja: '東南アジア重点工科大学', en: 'Tech Univ.' }, topic: { zh: '三维交指流场双极板排水强化与压降多目标优化', ja: 'インターディジテイテッド流路の排水性・圧損最適化', en: 'Interdigitated Flow-Field Drainage & Pressure-Drop Optimization' } },
          { name: '修士研究课题 C', role: 'm1', nat: 'JP', birthYear: 2002, birthplace: { zh: '熊本县', ja: '熊本県', en: 'Kumamoto' }, almaMater: { zh: '九州大学', ja: '九州大学', en: 'Kyushu Univ.' }, topic: { zh: '低加湿工况质子膜局部含水量原位拉曼检测', ja: '低加湿運転時の電解質膜局所含水量その場計測', en: 'In-Situ Membrane Hydration Sensing Under Low Humidity' } },
        ],
      },
    ],
  },

  // 28. Kyushu - Design — Yoshito Ogata (尾方 義人)
  {
    id: 'prof-q-ogata',
    universitySlug: 'kyushu',
    majorId: 'maj-q-design',
    name: { zh: '尾方 义人', ja: '尾方 義人', en: 'Yoshito Ogata' },
    title: { zh: '教授 · 艺术工学研究院（未来共生设计・工业产品设计）', ja: '教授（芸術工学研究院 未来共生デザイン部門）', en: 'Professor of Product & Future Co-Creation Design' },
    email: OFFICIAL_CONTACT_NOTE,
    labName: { zh: '尾方产品设计・设计方法论研究室', ja: '尾方研究室（プロダクトデザイン・デザイン方法論）', en: 'Ogata Product Design & Design Methodology Laboratory' },
    building: { zh: '大桥校区 艺术工学部 3号馆', ja: '大橋キャンパス 芸術工学部3号館', en: 'Ohashi Campus, Faculty of Design Bldg. 3' },
    researchFocus: {
      zh: '工业产品设计、未来共生社会服务设计、传统工艺当代转化、原型迭代与产学共创设计方法论',
      ja: 'プロダクトデザイン・未来共生デザイン・伝統工芸の現代的展開・デザイン方法論',
      en: 'Industrial Product Design, Future Co-Creation Design, Contemporary Craft Transformation & Design Methodology',
    },
    researchSummary: {
      zh: '尾方义人教授执教于日本国立大学中独具特色的九州大学艺术工学府（原九州艺术工科大学），兼具一线工业设计实践与前沿设计研究，在产品设计、医疗福利器具与地域文化创新领域硕果累累。',
      ja: '国立大学随一の芸術工学拠点（大橋キャンパス）でプロダクトデザインとデザイン方法論を指導。医療・福祉機器、地域産業・伝統工芸の革新など実践的な産学連携プロジェクトを多数展開。',
      en: 'Leads product design and design methodology at Kyushu University’s renowned Ohashi Campus, uniting studio industrial design practice with medical, inclusive, and regional craft innovation.',
    },
    keywords: [
      { zh: '工业产品设计', ja: 'プロダクトデザイン', en: 'Industrial Product Design' },
      { zh: '未来共生设计', ja: '未来共生デザイン', en: 'Co-Creation Design' },
      { zh: '设计方法论', ja: 'デザイン方法論', en: 'Design Methodology' },
    ],
    acceptingMaster: true,
    acceptingPhd: true,
    englishSupervision: true,
    jlptRequirement: 'N2 / Design Int’l OK',
    recentFundingJpyM: 68,
    labUrl: 'https://ogata-design-office.jp/',
    dataSourceLabel: { zh: '尾方设计研究室官网 · researchmap · KAKEN', ja: '尾方デザイン研究室HP・researchmap・KAKEN', en: 'Ogata Design Lab Official Site · researchmap · KAKEN' },
    subTeams: [
      {
        id: 'team-q-oga-1',
        name: { zh: '人因产品与无障碍生活器具设计组', ja: 'インクルーシブ製品・生活道具デザイン班', en: 'Inclusive Product & Assistive Device Group' },
        focus: { zh: '老龄化社会居家医疗护理产品与无障碍日用品人因原型设计', ja: '高齢社会向け福祉・医療機器およびユニバーサルデザイン製品', en: 'Aging-Society Medical/Care Products & Universal Design Prototypes' },
        leadName: 'Ogata Product Studio',
        members: [
          { name: '博士研究课题 A', role: 'd2', nat: 'CN', birthYear: 1998, birthplace: { zh: '广东', ja: '中国・広東省', en: 'Guangdong' }, almaMater: { zh: '重点设计院校', ja: '海外重点デザイン大学', en: 'Design Univ.' }, topic: { zh: '面向失智长者居家照护的情感化多感官辅助器具设计', ja: '認知症高齢者ケア向け多感覚生活支援プロダクト研究', en: 'Multisensory Assistive Product Design for Dementia Care' } },
          { name: '修士研究课题 A', role: 'm2', nat: 'JP', birthYear: 2001, birthplace: { zh: '福冈县', ja: '福岡県', en: 'Fukuoka' }, almaMater: { zh: '九州大学', ja: '九州大学', en: 'Kyushu Univ.' }, topic: { zh: '模块化可维修家用电器生命周期循环设计方法', ja: '修理可能性と循環型社会を両立する家電設計手法', en: 'Modular Repairable Appliance Design for Circularity' } },
          { name: '博士研究课题 B', role: 'd1', nat: 'KR', birthYear: 1999, birthplace: { zh: '韩国', ja: '韓国', en: 'South Korea' }, almaMater: { zh: '海外设计院校', ja: '海外デザイン大学', en: 'Design Univ.' }, topic: { zh: '生成式 AI 辅助工业设计早期概念发散与人机评审流程', ja: '生成AIを活用したプロダクト初期構想・評価手法', en: 'Generative-AI-Assisted Early Concept Ideation in Product Design' } },
        ],
      },
      {
        id: 'team-q-oga-2',
        name: { zh: '地域工艺再生与未来社会共创组', ja: '地域工芸イノベーション・共創デザイン班', en: 'Regional Craft & Social Co-Creation Group' },
        focus: { zh: '九州陶瓷/竹木传统工艺与数字制造结合及地方品牌系统重塑', ja: '九州伝統工芸とデジタルファブリケーションの融合・地域共創', en: 'Fusing Kyushu Traditional Crafts with Digital Fabrication' },
        leadName: 'Ogata Craft & Co-Design Group',
        members: [
          { name: '修士研究课题 B', role: 'm2', nat: 'TW', birthYear: 2001, birthplace: { zh: '中国台湾', ja: '台湾', en: 'Taiwan' }, almaMater: { zh: '海外设计院校', ja: '海外デザイン大学', en: 'Design Univ.' }, topic: { zh: '参数化模具辅助传统陶瓷手工艺小批量定制设计体系', ja: 'デジタル型技術による伝統陶磁器の現代プロダクト展開', en: 'Parametric Molding for Contemporary Ceramic Craft' } },
          { name: '修士研究课题 C', role: 'm1', nat: 'JP', birthYear: 2002, birthplace: { zh: '佐贺县', ja: '佐賀県', en: 'Saga' }, almaMater: { zh: '九州大学', ja: '九州大学', en: 'Kyushu Univ.' }, topic: { zh: '参与式工作坊驱动乡村防灾应急工具包系统设计', ja: '住民参加型ワークショップによる地域防災ツール設計', en: 'Participatory Co-Design of Rural Disaster-Response Kits' } },
        ],
      },
    ],
  },

  // 29. Hokkaido - IST — Hidenori Kawamura (川村 秀憲)
  {
    id: 'prof-hu-kawamura',
    universitySlug: 'hokkaido',
    majorId: 'maj-hu-ist',
    name: { zh: '川村 秀宪', ja: '川村 秀憲', en: 'Hidenori Kawamura' },
    title: { zh: '教授 · 信息科学研究院（调和系工学研究室）', ja: '教授（情報科学研究院 調和系工学研究室）', en: 'Professor of Harmonious Systems Engineering & AI' },
    email: OFFICIAL_CONTACT_NOTE,
    labName: { zh: '川村调和系工学研究室（Harmo Lab）', ja: '調和系工学研究室（川村秀憲研究室）', en: 'Laboratory of Harmonious Systems Engineering (Kawamura Lab)' },
    building: { zh: '札幌校区 信息科学研究院大楼', ja: '札幌キャンパス 情報科学研究院棟', en: 'Sapporo Campus, IST Building' },
    researchFocus: {
      zh: '多智能体社会仿真、生成式AI与创意内容（AI俳句/对话）、智慧观光信息学与复杂系统优化',
      ja: 'マルチエージェント社会シミュレーション・生成AI（AI一茶くん等）・観光情報学・社会実装AI',
      en: 'Multi-Agent Social Simulation, Creative Generative AI, Smart Tourism Informatics & Complex Systems Optimization',
    },
    researchSummary: {
      zh: '川村秀宪教授领衔北海道大学知名的人工智能与复杂系统研究室（调和系工学），以「AI 一茶君」创意生成、北海道智慧观光大数据调度与多家大学衍生 AI 创业企业孵化享誉日本产学界。',
      ja: 'AI・マルチエージェント・観光情報学を軸に「AI一茶くん」や実社会データ最適化を展開。多数の北大発AIスタートアップ創出でも知られる実践的研究室。',
      en: 'Directs Hokkaido University’s Harmonious Systems Engineering Lab, celebrated for multi-agent social simulation, creative generative AI, smart tourism analytics, and university AI spin-offs.',
    },
    keywords: [
      { zh: '多智能体仿真', ja: 'マルチエージェント', en: 'Multi-Agent Systems' },
      { zh: '创意生成式AI', ja: '生成AI・創造支援', en: 'Creative Generative AI' },
      { zh: '智慧观光与社会AI', ja: '観光情報学・社会実装AI', en: 'Smart Tourism & Applied AI' },
    ],
    acceptingMaster: true,
    acceptingPhd: true,
    englishSupervision: true,
    jlptRequirement: 'N2 / English OK',
    recentFundingJpyM: 145,
    labUrl: 'https://harmo-lab.jp/',
    dataSourceLabel: { zh: '北大调和系工学研究室官网 · researchmap · KAKEN', ja: '北大調和系工学研究室公式HP・researchmap・KAKEN', en: 'HokkaidoU Harmo Lab Official Site · researchmap · KAKEN' },
    subTeams: [
      {
        id: 'team-hu-kaw-1',
        name: { zh: '多智能体社会与智慧交通观光组', ja: 'マルチエージェント・観光情報学班', en: 'Multi-Agent & Smart Tourism Group' },
        focus: { zh: '大规模人流移动模拟、冬季暴雪公共交通弹性调度与动态定价优化', ja: '人流シミュレーション・積雪期モビリティ最適化・観光動態解析', en: 'Crowd Mobility Simulation, Winter Transit Optimization & Tourism Analytics' },
        leadName: 'Harmo Lab Social AI Group',
        members: [
          { name: '准教授研究方向', role: 'associate_prof', nat: 'JP', birthYear: 1986, birthplace: { zh: '北海道', ja: '北海道', en: 'Hokkaido' }, almaMater: { zh: '北海道大学', ja: '北海道大学', en: 'Hokkaido Univ.' }, topic: { zh: '融合手机信令与气象数据的区域观光拥堵疏导仿真', ja: '人流・気象データ統合による広域観光分散シミュレーション', en: 'Mobility-Weather Coupled Simulation for Sustainable Tourism' } },
          { name: '博士研究课题 A', role: 'd2', nat: 'CN', birthYear: 1998, birthplace: { zh: '山东', ja: '中国・山東省', en: 'Shandong' }, almaMater: { zh: '重点理工高校', ja: '海外重点大学', en: 'Research Univ.' }, topic: { zh: '基于强化学习的雪国按需响应式公交动态路径规划', ja: '強化学習による積雪地域デマンド交通の最適配車', en: 'RL-Based On-Demand Transit Routing in Snowy Regions' } },
          { name: '修士研究课题 C', role: 'm1', nat: 'JP', birthYear: 2002, birthplace: { zh: '北海道带广市', ja: '北海道帯広市', en: 'Obihiro, Hokkaido' }, almaMater: { zh: '北海道大学', ja: '北海道大学', en: 'Hokkaido Univ.' }, topic: { zh: '分布式可再生能源社区微网的多智能体电力交易博弈', ja: '地域マイクログリッドにおけるマルチエージェント電力取引', en: 'Multi-Agent Energy Trading in Local Microgrids' } },
        ],
      },
      {
        id: 'team-hu-kaw-2',
        name: { zh: '生成式 AI 与人机协同创造组', ja: '生成AI・人機協創知能班', en: 'Creative Generative AI Group' },
        focus: { zh: '大语言模型文化审美评价、多智能体辩论协商与产业知识助手', ja: 'LLMによる文化・創作支援およびマルチエージェント対話', en: 'Cultural/Creative Evaluation with LLMs & Multi-Agent Dialogue' },
        leadName: 'Harmo Lab Generative AI Group',
        members: [
          { name: '修士研究课题 A', role: 'm2', nat: 'JP', birthYear: 2001, birthplace: { zh: '北海道札幌市', ja: '北海道札幌市', en: 'Sapporo, Hokkaido' }, almaMater: { zh: '北海道大学', ja: '北海道大学', en: 'Hokkaido Univ.' }, topic: { zh: '多智能体角色模拟驱动社会政策沙盘推演系统', ja: 'LLMエージェント群による社会合意形成シミュレーション', en: 'LLM Agent Societies for Policy Consensus Simulation' } },
          { name: '修士研究课题 B', role: 'm1', nat: 'CN', birthYear: 2002, birthplace: { zh: '江苏', ja: '中国・江蘇省', en: 'Jiangsu' }, almaMater: { zh: '重点理工高校', ja: '海外重点大学', en: 'Tech Univ.' }, topic: { zh: '垂直领域产业知识图谱增强的大模型可验证问答', ja: '産業知識グラフ統合型LLMによる高信頼意思決定支援', en: 'Knowledge-Graph-Grounded LLMs for Industrial Decisions' } },
        ],
      },
    ],
  },

  // 30. Hokkaido - Engineering (Architecture/Urban) — Tsuyoshi Setoguchi (瀬戸口 剛)
  {
    id: 'prof-hu-setoguchi',
    universitySlug: 'hokkaido',
    majorId: 'maj-hu-eng',
    name: { zh: '濑户口 刚', ja: '瀬戸口 剛', en: 'Tsuyoshi Setoguchi' },
    title: { zh: '教授 · 工学研究院 建筑都市空间设计部门（前工学部长）', ja: '教授（工学研究院 建築都市空間デザイン部門）', en: 'Professor of Urban & Regional Design (Cold-Region Cities)' },
    email: OFFICIAL_CONTACT_NOTE,
    labName: { zh: '濑户口都市地域设计研究室（UR-Design）', ja: '都市地域デザイン学研究室（瀬戸口研究室）', en: 'Urban and Regional Design Laboratory (Setoguchi Lab)' },
    building: { zh: '札幌校区 工学部建筑系研究楼', ja: '札幌キャンパス 工学部建築系研究棟', en: 'Sapporo Campus, Architecture & Urban Design Bldg.' },
    researchFocus: {
      zh: '积雪寒冷地紧凑型城市设计、风雪模拟与冬季宜居街区规划、人口缩减地区再生与低碳城市更新',
      ja: '積雪寒冷地コンパクトシティ・雪風環境シミュレーション・人口減少都市の再生デザイン',
      en: 'Cold-Region Compact City Design, Snow-Wind Urban Microclimate Simulation & Shrinking-City Regeneration',
    },
    researchSummary: {
      zh: '濑户口刚教授是国际积雪寒冷地区城市设计领域的权威专家，将风洞雪漂实验、数字城市模拟与社区参与规划深度结合，长期主导北海道及环北极圈城市中心更新与防灾宜居项目。',
      ja: '積雪寒冷地におけるコンパクトシティと冬季快適都市空間デザインの国際的権威。風雪シミュレーションと市民参加型まちづくりを融合し、国内外の都市再生を先導。',
      en: 'International authority on cold-region urban design, combining snow-drift microclimate simulations with participatory planning to revitalize shrinking and winter-climate cities.',
    },
    keywords: [
      { zh: '寒地城市设计', ja: '積雪寒冷地都市デザイン', en: 'Cold-Region Urban Design' },
      { zh: '紧凑城市再生', ja: 'コンパクトシティ再生', en: 'Compact City Regeneration' },
      { zh: '风雪微气候仿真', ja: '雪風環境シミュレーション', en: 'Snow-Wind Simulation' },
    ],
    acceptingMaster: true,
    acceptingPhd: true,
    englishSupervision: true,
    jlptRequirement: 'N2 / e3 English OK',
    recentFundingJpyM: 88,
    labUrl: 'https://www.eng.hokudai.ac.jp/labo/ur-design/',
    dataSourceLabel: { zh: '北大都市地域设计研究室官网 · researchmap · KAKEN', ja: '北大都市地域デザイン学研究室HP・researchmap・KAKEN', en: 'HokkaidoU UR-Design Official Site · researchmap · KAKEN' },
    subTeams: [
      {
        id: 'team-hu-set-1',
        name: { zh: '寒地微气候与冬季步行空间设计组', ja: '寒冷地微気候・冬季歩行空間班', en: 'Winter Microclimate & Walkable Streets Group' },
        focus: { zh: '高层建筑群吹雪积雪 CFD 仿真、地下街-地面联动与无障碍冬季街区', ja: '建物周囲の吹雪・吹き溜まり解析および冬季快適歩行空間', en: 'Snow-Drift CFD Around Urban Blocks & Winter Walkability' },
        leadName: 'UR-Design Winter City Group',
        members: [
          { name: '博士研究课题 A', role: 'd2', nat: 'CN', birthYear: 1998, birthplace: { zh: '黑龙江', ja: '中国・黒竜江省', en: 'Heilongjiang' }, almaMater: { zh: '重点建筑高校', ja: '海外重点建築大学', en: 'Architecture Univ.' }, topic: { zh: '札幌与哈尔滨高密度寒地中心城区风雪舒适度形态优化', ja: '日中の寒冷地高密度都心部における街区形態と雪風環境', en: 'Comparative Snow-Wind Morphology in Sapporo & Harbin' } },
          { name: '修士研究课题 A', role: 'm2', nat: 'JP', birthYear: 2001, birthplace: { zh: '北海道旭川市', ja: '北海道旭川市', en: 'Asahikawa, Hokkaido' }, almaMater: { zh: '北海道大学', ja: '北海道大学', en: 'Hokkaido Univ.' }, topic: { zh: '利用地热与融雪排水优化寒地公交枢纽广场空间', ja: '融雪インフラを活用した寒冷地駅前広場の空間再編', en: 'Station-Plaza Redesign with Geothermal Snow-Melting' } },
          { name: '助教研究方向', role: 'assistant_prof', nat: 'JP', birthYear: 1990, birthplace: { zh: '北海道札幌市', ja: '北海道札幌市', en: 'Sapporo, Hokkaido' }, almaMater: { zh: '北海道大学', ja: '北海道大学', en: 'Hokkaido Univ.' }, topic: { zh: '北欧与北海道寒冷城市冬季公共绿地微气候对比评估', ja: '北欧・北海道における冬季公共空間の微気候比較研究', en: 'Nordic vs. Hokkaido Winter Public-Space Microclimate Evaluation' } },
        ],
      },
      {
        id: 'team-hu-set-2',
        name: { zh: '人口缩减城市再生与低碳街区组', ja: '縮退都市再生・脱炭素まちづくり班', en: 'Shrinking-City & Low-Carbon District Group' },
        focus: { zh: '空置用地绿色基础设施重构、铁路站点 TOD 集约化与地域社区共创', ja: '空き地グリーンインフラ転換・駅周辺コンパクト化・地域協働', en: 'Vacant-Lot Green Infrastructure & Transit-Oriented Regeneration' },
        leadName: 'UR-Design Regeneration Group',
        members: [
          { name: '修士研究课题 B', role: 'm2', nat: 'ID', birthYear: 2001, birthplace: { zh: '印度尼西亚', ja: 'インドネシア', en: 'Indonesia' }, almaMater: { zh: '东南亚重点理工高校', ja: '東南アジア重点大学', en: 'Tech Univ.' }, topic: { zh: '灾害韧性与碳中和导向的地方中小城市集约化更新策略', ja: '防災レジリエンスと脱炭素を両立する地方都市再編', en: 'Disaster-Resilient & Net-Zero Town Center Revitalization' } },
          { name: '修士研究课题 C', role: 'm1', nat: 'JP', birthYear: 2002, birthplace: { zh: '北海道小樽市', ja: '北海道小樽市', en: 'Otaru, Hokkaido' }, almaMater: { zh: '北海道大学', ja: '北海道大学', en: 'Hokkaido Univ.' }, topic: { zh: '历史港湾仓库街区适应性再利用与季节观光平衡', ja: '歴史的港湾地区のリノベーションと居住・観光調和', en: 'Adaptive Reuse of Historic Port Districts' } },
        ],
      },
    ],
  },

  // 31. Osaka - Medicine / IFReC — Masaru Ishii (石井 優)
  {
    id: 'prof-ou-ishii-masaru',
    universitySlug: 'osaka',
    majorId: 'maj-ou-med',
    name: { zh: '石井 优', ja: '石井 優', en: 'Masaru Ishii' },
    title: { zh: '教授 · 医学系研究科 / 生命机能研究科 / IFReC（医学系研究科长）', ja: '教授（医学系研究科 免疫細胞生物学・IFReC）', en: 'Professor of Immunology & Cell Biology (Medicine & IFReC)' },
    email: OFFICIAL_CONTACT_NOTE,
    labName: { zh: '石井免疫细胞生物学研究室（生体动态成像）', ja: '免疫細胞生物学研究室（石井優研究室・IFReC）', en: 'Laboratory of Cellular Dynamics / Immunology & Cell Biology (Ishii Lab)' },
    building: { zh: '吹田校区 医学部基础研究楼 / IFReC 研究楼', ja: '吹田キャンパス 基礎研究棟・IFReC研究棟', en: 'Suita Campus, Basic Medical Research Bldg. & IFReC' },
    researchFocus: {
      zh: '活体双光子显微镜动态成像、骨免疫学（破骨细胞调控）、免疫细胞迁移与AI病理无标记光学诊断',
      ja: '生体二光子励起イメージング・骨免疫学・炎症性マクロファージ動態・AI無染色光病理診断',
      en: 'Intravital Two-Photon Microscopy, Osteoimmunology, Macrophage Dynamics & AI Label-Free Optical Pathology',
    },
    researchSummary: {
      zh: '石井优教授是国际活体双光子显微成像与骨免疫学领军科学家，率先实现活体骨髓与炎症组织中免疫细胞及破骨细胞实时可视化，并跨界结合非线性光学与 AI 开创快速无染色肿瘤诊断技术。',
      ja: '生体二光子励起イメージングの世界的パイオニア。生きた骨髄・炎症組織内での破骨細胞や免疫細胞の動態を可視化し、AI無染色光病理診断など医療実装も先導。',
      en: 'Global pioneer of intravital two-photon imaging and osteoimmunology, visualizing immune and osteoclast dynamics inside living bone marrow and pioneering AI-powered label-free optical pathology.',
    },
    keywords: [
      { zh: '活体双光子成像', ja: '生体二光子イメージング', en: 'Intravital Two-Photon Imaging' },
      { zh: '骨免疫学', ja: '骨免疫学', en: 'Osteoimmunology' },
      { zh: 'AI无染色光学病理', ja: 'AI無染色光病理', en: 'AI Optical Pathology' },
    ],
    acceptingMaster: true,
    acceptingPhd: true,
    englishSupervision: true,
    jlptRequirement: 'English Only OK',
    recentFundingJpyM: 235,
    labUrl: 'https://www.ifrec.osaka-u.ac.jp/jpn/laboratory/masaru_ishii/index.htm',
    dataSourceLabel: { zh: '大阪大学 IFReC 官网 · researchmap · KAKEN', ja: '大阪大学IFReC公式HP・researchmap・KAKEN', en: 'OsakaU IFReC Official Site · researchmap · KAKEN' },
    subTeams: [
      {
        id: 'team-ou-ish-1',
        name: { zh: '活体骨免疫与炎症微环境成像组', ja: '生体骨免疫・炎症動態イメージング班', en: 'Intravital Osteoimmunology Group' },
        focus: { zh: '类风湿关节炎/骨质疏松破骨细胞活体追踪与组织驻留巨噬细胞单细胞时空解析', ja: '関節炎・骨破壊のリアルタイム生体可視化と単一細胞空間解析', en: 'Real-Time Osteoclast Tracking & Spatial Single-Cell Analysis' },
        leadName: 'IFReC Cellular Dynamics Group',
        members: [
          { name: '准教授研究方向', role: 'associate_prof', nat: 'JP', birthYear: 1984, birthplace: { zh: '大阪府', ja: '大阪府', en: 'Osaka' }, almaMater: { zh: '大阪大学', ja: '大阪大学', en: 'Osaka Univ.' }, topic: { zh: '结合活体成像与空间转录组定位致病性纤维化巨噬细胞', ja: '生体イメージングと空間オミクスによる線維化マクロファージ解明', en: 'Spatial Transcriptomics of Fibrotic Macrophages via Live Imaging' } },
          { name: '博士研究课题 A', role: 'd2', nat: 'CN', birthYear: 1998, birthplace: { zh: '北京', ja: '中国・北京市', en: 'Beijing' }, almaMater: { zh: '重点医科高校', ja: '海外重点医科大学', en: 'Medical Univ.' }, topic: { zh: '破骨细胞融合裂变循环（osteomorph）表观调控机制', ja: '破骨細胞リサイクル機構の分子制御解析', en: 'Molecular Regulation of Osteoclast Recycling Dynamics' } },
          { name: '博士后研究方向', role: 'postdoc', nat: 'JP', birthYear: 1992, birthplace: { zh: '京都府', ja: '京都府', en: 'Kyoto' }, almaMater: { zh: '大阪大学', ja: '大阪大学', en: 'Osaka Univ.' }, topic: { zh: '肿瘤转移骨微环境免疫抑制细胞动态双光子活体追踪', ja: '骨転移微小環境における免疫抑制細胞の生体観察', en: 'Intravital Imaging of Immunosuppressive Cells in Bone Metastasis' } },
        ],
      },
      {
        id: 'team-ou-ish-2',
        name: { zh: '非线性光学与 AI 无染色病理组', ja: '非線形光学・AI無染色病理診断班', en: 'Nonlinear Optics & AI Pathology Group' },
        focus: { zh: '多光子自发荧光与二次谐波成像结合深度学习实现术中实时肿瘤切缘判别', ja: '非線形光学顕微鏡と深層学習による術中リアルタイム無染色診断', en: 'Multiphoton SHG Imaging + Deep Learning for Intraoperative Diagnosis' },
        leadName: 'Ishii Optical AI Group',
        members: [
          { name: '博士研究课题 B', role: 'd1', nat: 'JP', birthYear: 1999, birthplace: { zh: '兵库县', ja: '兵庫県', en: 'Hyogo' }, almaMater: { zh: '大阪大学', ja: '大阪大学', en: 'Osaka Univ.' }, topic: { zh: '免切片免染色肺腺癌多光子AI实时良恶性分级系统', ja: '非染色多光子画像を用いたAIリアルタイム癌診断', en: 'Real-Time AI Cancer Grading on Label-Free Multiphoton Images' } },
          { name: '修士研究课题 A', role: 'm2', nat: 'VN', birthYear: 2001, birthplace: { zh: '越南', ja: 'ベトナム', en: 'Vietnam' }, almaMater: { zh: '海外重点高校', ja: '海外重点大学', en: 'Research Univ.' }, topic: { zh: '三维活体免疫细胞迁移轨迹的图神经网络自动追踪', ja: '3次元生体免疫細胞軌跡の深層学習自動解析', en: '3D Graph-Network Tracking of Intravital Immune Cell Migration' } },
        ],
      },
    ],
  },

  // 32. Osaka - Engineering (Mechanical/Control) — Masato Ishikawa (石川 将人)
  {
    id: 'prof-ou-ishikawa-masato',
    universitySlug: 'osaka',
    majorId: 'maj-ou-eng',
    name: { zh: '石川 将人', ja: '石川 将人', en: 'Masato Ishikawa' },
    title: { zh: '教授 · 工学研究科 机械工学专攻（智能机械控制）', ja: '教授（工学研究科 機械工学専攻）', en: 'Professor of Mechanical Engineering & Nonlinear Control' },
    email: OFFICIAL_CONTACT_NOTE,
    labName: { zh: '石川研究室（非线性控制・仿生与非完整机器人）', ja: '石川研究室（非線形制御・バイオミメティックロボティクス）', en: 'Ishikawa Laboratory (Nonlinear Control & Biomimetic Robotics)' },
    building: { zh: '吹田校区 工学研究科 M1 栋', ja: '吹田キャンパス 工学研究科M1棟', en: 'Suita Campus, Engineering M1 Bldg.' },
    researchFocus: {
      zh: '几何非线性控制理论、非完整欠驱动机器人（蛇形/轮式/滚动机构）、仿生流体推进与软体执行器',
      ja: '幾何学的非線形制御理論・非ホロノミック移動ロボット・生物規範型推進・ソフトロボティクス',
      en: 'Geometric Nonlinear Control, Nonholonomic Underactuated Robots (Snake/Wheeled) & Biomimetic Propulsion',
    },
    researchSummary: {
      zh: '石川将人教授将优雅的微分几何控制理论与实体机器人机构设计深度融合，在蛇形机器人、非完整系统对称性控制及仿生游动/爬行机器人领域享有国际声誉，常在 IEEE T-RO / Automatica / ICRA 发表成果。',
      ja: '微分幾何学に基づく非線形制御理論と実機ロボット設計を融合。ヘビ型ロボット、非ホロノミック力学系、生物規範型移動ロボットの理論と実装で国際的に高い評価。',
      en: 'Unites differential-geometric nonlinear control with ingenious robotic mechanism design, renowned internationally for snake robots, nonholonomic locomotion, and biomimetic propulsion.',
    },
    keywords: [
      { zh: '几何非线性控制', ja: '幾何学的非線形制御', en: 'Geometric Nonlinear Control' },
      { zh: '仿生蛇形机器人', ja: '生物規範・ヘビ型ロボット', en: 'Biomimetic & Snake Robots' },
      { zh: '非完整欠驱动系统', ja: '非ホロノミック系', en: 'Nonholonomic Systems' },
    ],
    acceptingMaster: true,
    acceptingPhd: true,
    englishSupervision: true,
    jlptRequirement: 'N2 / English OK',
    recentFundingJpyM: 112,
    labUrl: 'https://ishikawa-lab.sakura.ne.jp/',
    dataSourceLabel: { zh: '阪大石川研究室官网 · researchmap · KAKEN', ja: '阪大石川研究室公式HP・researchmap・KAKEN', en: 'OsakaU Ishikawa Lab Official Site · researchmap · KAKEN' },
    subTeams: [
      {
        id: 'team-ou-isw-1',
        name: { zh: '非完整动力学与几何控制理论组', ja: '非ホロノミック力学・幾何制御理論班', en: 'Nonholonomic Mechanics & Geometric Control Group' },
        focus: { zh: '对称性约化、欠驱动多体机器人步态生成与能源最优运动规划', ja: '対称性簡約・劣駆動ロボットの歩容生成・エネルギー最適制御', en: 'Symmetry Reduction, Underactuated Gait Synthesis & Optimal Motion' },
        leadName: 'Ishikawa Control Theory Group',
        members: [
          { name: '博士研究课题 A', role: 'd2', nat: 'JP', birthYear: 1998, birthplace: { zh: '大阪府', ja: '大阪府', en: 'Osaka' }, almaMater: { zh: '大阪大学', ja: '大阪大学', en: 'Osaka Univ.' }, topic: { zh: '利用主纤维丛连接曲率优化狭窄管道蛇形机器人步态', ja: '幾何学的位相による狭隘配管内ヘビ型ロボット制御', en: 'Geometric-Phase Gait Control for Confined-Pipe Snake Robots' } },
          { name: '修士研究课题 A', role: 'm2', nat: 'CN', birthYear: 2001, birthplace: { zh: '四川', ja: '中国・四川省', en: 'Sichuan' }, almaMater: { zh: '重点理工高校', ja: '海外重点工科大学', en: 'Engineering Univ.' }, topic: { zh: '强耦合欠驱动轮腿机器人的模型预测几何控制', ja: '劣駆動車輪脚ロボットの幾何学的モデル予測制御', en: 'Geometric MPC for Underactuated Wheel-Legged Robots' } },
          { name: '修士研究课题 C', role: 'm1', nat: 'JP', birthYear: 2002, birthplace: { zh: '兵库县', ja: '兵庫県', en: 'Hyogo' }, almaMater: { zh: '大阪大学', ja: '大阪大学', en: 'Osaka Univ.' }, topic: { zh: '无滑移球形滚动机器人全向轨迹跟踪非线性控制', ja: '非ホロノミック球形ロボットの全方向軌道追従制御', en: 'Omnidirectional Nonlinear Tracking for Spherical Robots' } },
        ],
      },
      {
        id: 'team-ou-isw-2',
        name: { zh: '仿生柔体推进与灾害搜救机构组', ja: '生物規範推進・ソフトロボット班', en: 'Biomimetic Propulsion & Soft Mechanisms Group' },
        focus: { zh: '水陆两栖波动推进、软体爬行执行器与复杂瓦砾自适应移动', ja: '水陸両用波動推進・ソフトアクチュエータ・不整地移動機構', en: 'Amphibious Undulatory Propulsion & Soft Terrain-Adaptive Robots' },
        leadName: 'Ishikawa Biomimetic Group',
        members: [
          { name: '助教研究方向', role: 'assistant_prof', nat: 'JP', birthYear: 1991, birthplace: { zh: '京都府', ja: '京都府', en: 'Kyoto' }, almaMater: { zh: '大阪大学', ja: '大阪大学', en: 'Osaka Univ.' }, topic: { zh: '弹性脊柱被动动力学赋能高效仿鱼水下巡游机器人', ja: '受動弾性を活かした高効率魚型水中ロボット推進', en: 'Passive-Elasticity-Assisted Biomimetic Fish Propulsion' } },
          { name: '修士研究课题 B', role: 'm1', nat: 'TH', birthYear: 2002, birthplace: { zh: '泰国', ja: 'タイ', en: 'Thailand' }, almaMater: { zh: '东南亚重点理工高校', ja: '東南アジア重点工科大学', en: 'Tech Univ.' }, topic: { zh: '气动软体蠕动机器人的非线性变形状态估计', ja: '空圧ソフト蠕動ロボットの変形状態推定と制御', en: 'State Estimation for Pneumatic Soft Peristaltic Robots' } },
        ],
      },
    ],
  },

  // 33. Nagoya - Aerospace — Susumu Hara (原 進)
  {
    id: 'prof-nu-hara-susumu',
    universitySlug: 'nagoya',
    majorId: 'maj-nu-aero',
    name: { zh: '原 进', ja: '原 進', en: 'Susumu Hara' },
    title: { zh: '教授 · 工学研究科 航空宇宙工学专攻（控制系统工学）', ja: '教授（工学研究科 航空宇宙工学専攻）', en: 'Professor of Aerospace Control Systems Engineering' },
    email: OFFICIAL_CONTACT_NOTE,
    labName: { zh: '原研究室（航空航天控制系统工学 / Jupiter Lab）', ja: '制御システム工学研究グループ（原進研究室）', en: 'Control Systems Engineering Group (Susumu Hara Lab)' },
    building: { zh: '东山校区 工学部2号馆', ja: '東山キャンパス 工学部2号館', en: 'Higashiyama Campus, Eng. Bldg. 2' },
    researchFocus: {
      zh: '航空航天器鲁棒控制、大型柔性宇宙结构物振动抑制、人机共驾飞控/车控系统与精密机电伺服',
      ja: '航空宇宙機ロバスト制御・大型柔軟宇宙構造物の振動制御・人機協調制御・精密サーボ',
      en: 'Robust Aerospace Control, Flexible Space Structure Vibration Suppression, Human-Machine Co-Control & Precision Servo',
    },
    researchSummary: {
      zh: '原进教授执掌名古屋大学航空宇宙工学专攻控制系统工学研究组，在大型柔性卫星天线振动控制、无人机/eVTOL 抗扰飞控及人机协同操纵领域具有深厚理论与工程实绩。',
      ja: '名古屋大学航空宇宙工学専攻の制御システム工学グループを主宰。大型柔軟宇宙構造物の振動抑制、UAV/次世代航空機のロバスト飛行制御、人間機械協調系を研究。',
      en: 'Leads Nagoya University’s Aerospace Control Systems Group, advancing robust vibration suppression for large flexible space structures, UAV/eVTOL flight control, and human-in-the-loop control.',
    },
    keywords: [
      { zh: '航空航天控制', ja: '航空宇宙制御工学', en: 'Aerospace Control' },
      { zh: '柔性航天器减振', ja: '柔軟宇宙構造物振動制御', en: 'Space Structure Vibration' },
      { zh: '人机协同飞控', ja: '人間機械協調制御', en: 'Human-Machine Control' },
    ],
    acceptingMaster: true,
    acceptingPhd: true,
    englishSupervision: true,
    jlptRequirement: 'N2 / G30 English OK',
    recentFundingJpyM: 122,
    labUrl: 'https://jupiter.nuae.nagoya-u.ac.jp/',
    dataSourceLabel: { zh: '名大控制系统工学研究组官网 · researchmap · KAKEN', ja: '名大制御システム工学HP・researchmap・KAKEN', en: 'NagoyaU Control Systems Group Official Site · researchmap · KAKEN' },
    subTeams: [
      {
        id: 'team-nu-har-1',
        name: { zh: '柔性宇宙结构与卫星姿态控制组', ja: '柔軟宇宙構造物・衛星姿勢制御班', en: 'Flexible Space Structures & Attitude Control Group' },
        focus: { zh: '超大型空间太阳能电站/展开天线微振动抑制与姿轨耦合控制', ja: '大型展開アンテナ・宇宙構造物の高精度振動抑制制御', en: 'High-Precision Vibration Control of Deployable Space Structures' },
        leadName: 'Hara Space Control Group',
        members: [
          { name: '博士研究课题 A', role: 'd2', nat: 'JP', birthYear: 1998, birthplace: { zh: '爱知县', ja: '愛知県', en: 'Aichi' }, almaMater: { zh: '名古屋大学', ja: '名古屋大学', en: 'Nagoya Univ.' }, topic: { zh: '基于输入整形与 H∞ 鲁棒控制的柔性卫星快速机动', ja: '入力整形とロバスト制御による柔軟衛星高速姿勢変更', en: 'Input-Shaped H-Infinity Slewing of Flexible Satellites' } },
          { name: '修士研究课题 A', role: 'm2', nat: 'CN', birthYear: 2001, birthplace: { zh: '河北', ja: '中国・河北省', en: 'Hebei' }, almaMater: { zh: '重点航空航天高校', ja: '海外重点航空大学', en: 'Aerospace Univ.' }, topic: { zh: '空间机械臂捕获失控碎片时的碰撞柔顺阻抗控制', ja: '宇宙デブリ捕獲ロボットアームの衝突緩和制御', en: 'Impact-Mitigating Impedance Control for Debris Capture' } },
          { name: '助教研究方向', role: 'assistant_prof', nat: 'JP', birthYear: 1990, birthplace: { zh: '三重县', ja: '三重県', en: 'Mie' }, almaMater: { zh: '名古屋大学', ja: '名古屋大学', en: 'Nagoya Univ.' }, topic: { zh: '多颗微纳卫星编队飞行的分布式相对轨道与姿态协同控制', ja: '超小型衛星編隊飛行の分散相対軌道・姿勢制御', en: 'Distributed Formation Orbit & Attitude Control for Microsatellites' } },
        ],
      },
      {
        id: 'team-nu-har-2',
        name: { zh: '次世代飞行器抗扰与人机共控组', ja: '次世代航空機・人機協調制御班', en: 'Next-Gen Flight & Human-in-the-Loop Group' },
        focus: { zh: '城市空中交通（eVTOL）强阵风鲁棒控制与驾驶员触觉辅助操纵', ja: 'eVTOL・ドローン耐突風飛行制御および操縦支援システム', en: 'Gust-Robust eVTOL Control & Haptic Pilot Assistance' },
        leadName: 'Hara Flight Control Group',
        members: [
          { name: '修士研究课题 B', role: 'm2', nat: 'JP', birthYear: 2001, birthplace: { zh: '静冈县', ja: '静岡県', en: 'Shizuoka' }, almaMater: { zh: '名古屋大学', ja: '名古屋大学', en: 'Nagoya Univ.' }, topic: { zh: '倾转旋翼 eVTOL 过渡飞行阶段增益调度容错控制', ja: 'ティルトロータeVTOL遷移飛行のフォールトトレラント制御', en: 'Fault-Tolerant Transition Control for Tilt-Rotor eVTOLs' } },
          { name: '修士研究课题 C', role: 'm1', nat: 'IN', birthYear: 2002, birthplace: { zh: '印度', ja: 'インド', en: 'India' }, almaMater: { zh: '海外理工高校', ja: '海外工科大学', en: 'Tech Univ.' }, topic: { zh: '操作员延迟补偿的远程无人机共享控制架构', ja: '通信遅延補償型UAVシェアードコントロール設計', en: 'Delay-Compensated Shared Control for Teleoperated UAVs' } },
        ],
      },
    ],
  },

  // 34. Nagoya - Science (Chemistry / ITbM) — Shigehiro Yamaguchi (山口 茂弘)
  {
    id: 'prof-nu-yamaguchi',
    universitySlug: 'nagoya',
    majorId: 'maj-nu-sci',
    name: { zh: '山口 茂弘', ja: '山口 茂弘', en: 'Shigehiro Yamaguchi' },
    title: { zh: '教授 · 理学研究科 物质理学专攻化学系 / WPI-ITbM', ja: '教授（理学研究科 物質理学専攻化学系・WPI-ITbM）', en: 'Professor of Organic Chemistry (Science & WPI-ITbM)' },
    email: OFFICIAL_CONTACT_NOTE,
    labName: { zh: '山口机能有机化学研究室（有机反应化学）', ja: '有機反応化学研究室（山口茂弘研究室・ITbM）', en: 'Laboratory of Organic Reaction Chemistry (Yamaguchi Lab)' },
    building: { zh: '东山校区 理学南馆 / WPI-ITbM 研究楼', ja: '東山キャンパス 理学南館・WPI-ITbM棟', en: 'Higashiyama Campus, Science South Bldg. & WPI-ITbM' },
    researchFocus: {
      zh: '主族元素（硼・磷・硅）功能 π 共轭分子、超耐光近红外荧光生物成像探针、有机光电功能材料',
      ja: '典型元素（ホウ素・リン・ケイ素）π共役分子・超高耐光性蛍光バイオイメージングプローブ・有機光電子材料',
      en: 'Main-Group (B/P/Si) Functional Pi-Conjugated Molecules, Super-Photostable Fluorescent Bioimaging Probes & Organic Optoelectronics',
    },
    researchSummary: {
      zh: '山口茂弘教授是国际主族元素功能有机化学领军人物（名古屋大学 WPI-ITbM 核心 PI），创制出兼具极高耐光性与超分辨成像能力的磷/硼杂环荧光探针与有机光电材料，全面支持 G30 国际英语课程。',
      ja: '典型元素π共役分子化学の世界的リーダー（WPI-ITbM主任研究者）。ホウ素・リン導入による超高耐光性蛍光プローブや次世代有機光電子材料を創製。G30英語選抜対応。',
      en: 'World leader in main-group pi-conjugated organic chemistry and WPI-ITbM PI, creating super-photostable fluorescent bioimaging dyes and organic optoelectronic materials; full G30 English support.',
    },
    keywords: [
      { zh: '主族元素有机化学', ja: '典型元素有機化学', en: 'Main-Group Organic Chem' },
      { zh: '超分辨荧光探针', ja: '超解像蛍光プローブ', en: 'Super-Resolution Dyes' },
      { zh: 'π共轭光电材料', ja: 'π共役光電子材料', en: 'Pi-Conjugated Materials' },
    ],
    acceptingMaster: true,
    acceptingPhd: true,
    englishSupervision: true,
    jlptRequirement: 'English Only OK (G30)',
    recentFundingJpyM: 210,
    labUrl: 'https://orgreact.chem.nagoya-u.ac.jp/',
    dataSourceLabel: { zh: '名大有机反应化学研究室官网 · researchmap · KAKEN', ja: '名大有機反応化学研究室HP・researchmap・KAKEN', en: 'NagoyaU Yamaguchi Lab Official Site · researchmap · KAKEN' },
    subTeams: [
      {
        id: 'team-nu-yam-1',
        name: { zh: '主族元素功能 π 共轭分子组', ja: '典型元素π共役機能分子班', en: 'Main-Group Pi-Conjugated Materials Group' },
        focus: { zh: '硼/磷杂多环芳烃精密合成、电子传输有机半导体与热活化延迟荧光材料', ja: '含ホウ素・リン多環π共役分子設計と有機半導体・発光材料', en: 'Boron/Phosphorus-Doped Polycyclic Aromatics & Organic Emitters' },
        leadName: 'Yamaguchi Main-Group Pi Group',
        members: [
          { name: '准教授研究方向', role: 'associate_prof', nat: 'JP', birthYear: 1985, birthplace: { zh: '爱知县', ja: '愛知県', en: 'Aichi' }, almaMater: { zh: '名古屋大学', ja: '名古屋大学', en: 'Nagoya Univ.' }, topic: { zh: '平面化三芳基硼烷开壳自由基的近红外光热功能', ja: '平面固定ホウ素π共役系の近赤外光機能開拓', en: 'Near-Infrared Photofunctions of Planarized Triarylboranes' } },
          { name: '博士研究课题 A', role: 'd2', nat: 'CN', birthYear: 1998, birthplace: { zh: '江苏', ja: '中国・江蘇省', en: 'Jiangsu' }, almaMater: { zh: '重点化学高校', ja: '海外重点大学', en: 'Research Univ.' }, topic: { zh: '高电子迁移率磷氧桥联梯形共轭聚合物合成与器件表征', ja: 'ホスフィンオキシド架橋ラダーπ共役分子の半導体特性', en: 'Phosphine-Oxide-Bridged Ladder Pi-Systems for Semiconductors' } },
          { name: '修士研究课题 B', role: 'm1', nat: 'JP', birthYear: 2002, birthplace: { zh: '爱知县', ja: '愛知県', en: 'Aichi' }, almaMater: { zh: '名古屋大学', ja: '名古屋大学', en: 'Nagoya Univ.' }, topic: { zh: '含硅/硼窄谱带多重共振热活化延迟荧光发射体设计', ja: '含ホウ素多重共鳴TADF発光分子の精密合成', en: 'Boron-Doped Multi-Resonance TADF Emitters' } },
        ],
      },
      {
        id: 'team-nu-yam-2',
        name: { zh: '超耐光生物荧光成像探针组（ITbM）', ja: '超高耐光性蛍光バイオプローブ班', en: 'Super-Photostable Bioimaging Probes Group' },
        focus: { zh: '面向 STED 超分辨显微成像的抗漂白近红外染料与活体细胞器动态标记', ja: 'STED超解像顕微鏡対応の耐光性近赤外蛍光色素・生細胞イメージング', en: 'Photobleaching-Resistant NIR Dyes for STED Super-Resolution Imaging' },
        leadName: 'ITbM Bio-Probe Group',
        members: [
          { name: '博士研究课题 B', role: 'd3', nat: 'IN', birthYear: 1997, birthplace: { zh: '印度', ja: 'インド', en: 'India' }, almaMater: { zh: '海外重点理工高校', ja: '海外重点大学', en: 'Tech Univ.' }, topic: { zh: 'C-磷酰罗丹明衍生物实现线粒体嵴超分辨长时程活细胞追踪', ja: 'リン含有ローダミン色素によるミトコンドリア超解像長時間観察', en: 'Phosphorus-Rhodamine Dyes for Long-Term Mitochondrial STED' } },
          { name: '修士研究课题 A', role: 'm2', nat: 'JP', birthYear: 2001, birthplace: { zh: '岐阜县', ja: '岐阜県', en: 'Gifu' }, almaMater: { zh: '名古屋大学', ja: '名古屋大学', en: 'Nagoya Univ.' }, topic: { zh: '环境响应型近红外荧光探针用于活体脂滴极性定量成像', ja: '環境応答性近赤外蛍光プローブによる生細胞内極性計測', en: 'Environment-Sensitive NIR Probes for Live-Cell Polarity Mapping' } },
        ],
      },
    ],
  },
];
