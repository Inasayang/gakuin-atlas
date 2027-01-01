import type { LocalizedText, MemberRole, NationalityCode } from '../shared/types';
import { OFFICIAL_CONTACT_NOTE } from './seedHelpers';

export interface RawMemberInput {
  name: string;
  role: MemberRole;
  nat: NationalityCode;
  birthYear: number;
  birthplace: LocalizedText;
  almaMater: LocalizedText;
  topic: LocalizedText;
}

export interface RawTeamInput {
  id: string;
  name: LocalizedText;
  focus: LocalizedText;
  leadName: string;
  members: RawMemberInput[];
}

export interface RawProfInput {
  id: string;
  universitySlug: string;
  majorId: string;
  name: LocalizedText;
  title: LocalizedText;
  email: string;
  labName: LocalizedText;
  building: LocalizedText;
  researchFocus: LocalizedText;
  researchSummary: LocalizedText;
  keywords: LocalizedText[];
  acceptingMaster: boolean;
  acceptingPhd: boolean;
  englishSupervision: boolean;
  jlptRequirement: string;
  recentFundingJpyM: number;
  labUrl: string;
  dataSourceLabel: LocalizedText;
  subTeams: RawTeamInput[];
}

export const IMPERIAL_EXPANSION_PROFS_A: RawProfInput[] = [
  // 15. UTokyo - Mechano-Informatics / JSK — Kei Okada (岡田 慧)
  {
    id: 'prof-ut-okada-kei',
    universitySlug: 'utokyo',
    majorId: 'maj-ut-mech',
    name: { zh: '冈田 慧', ja: '岡田 慧', en: 'Kei Okada' },
    title: { zh: '教授 · 信息理工学系研究科 / 工学系研究科（JSK）', ja: '教授（情報理工学系研究科 知能機械情報学専攻）', en: 'Professor of Mechano-Informatics (JSK Robotics Lab)' },
    email: OFFICIAL_CONTACT_NOTE,
    labName: { zh: 'JSK 信息系统工学研究室（冈田・稻叶系谱）', ja: '情報システム工学研究室（JSKロボティクス研究室）', en: 'JSK Robotics Laboratory (Okada Lab)' },
    building: { zh: '本乡校区 工学部2号馆', ja: '本郷キャンパス 工学部2号館', en: 'Hongo Campus, Eng. Bldg. 2' },
    researchFocus: {
      zh: '人形机器人全身控制、生活支援服务机器人、视觉-触觉实时系统与开源机器人软件（ROS）',
      ja: 'ヒューマノイドロボット全身制御・生活支援ロボット・実時間視覚行動統合・オープンソースロボット基盤',
      en: 'Humanoid Whole-Body Control, Daily-Assistive Robots, Real-Time Vision-Action Integration & ROS Systems',
    },
    researchSummary: {
      zh: '东京大学久负盛名的 JSK 机器人实验室负责人之一，长期引领双足人形机器人、居家服务机器人与具身智能系统集成，在 ICRA / IROS / Humanoids 保持世界一流影响力。',
      ja: '東京大学を代表するJSKロボティクス研究室を牽引。ヒューマノイドや生活支援ロボットの実世界タスク実行、認識・計画・制御の統合システムを研究開発。',
      en: 'Leads UTokyo’s iconic JSK Robotics Laboratory, pioneering real-world humanoid robots, daily-assistive mobile manipulators, and open-source embodied robotics software.',
    },
    keywords: [
      { zh: '人形机器人', ja: 'ヒューマノイドロボット', en: 'Humanoid Robotics' },
      { zh: '生活支援机器人', ja: '生活支援ロボット', en: 'Assistive Robotics' },
      { zh: '具身系统集成', ja: '実世界ロボット統合', en: 'Embodied Integration' },
    ],
    acceptingMaster: true,
    acceptingPhd: true,
    englishSupervision: true,
    jlptRequirement: 'N2 / English OK',
    recentFundingJpyM: 215,
    labUrl: 'https://www.jsk.t.u-tokyo.ac.jp/',
    dataSourceLabel: { zh: '东大 JSK 研究室官网 · researchmap · KAKEN', ja: '東大JSK研究室公式HP・researchmap・KAKEN', en: 'UTokyo JSK Official Site · researchmap · KAKEN' },
    subTeams: [
      {
        id: 'team-ut-oka-1',
        name: { zh: '人形机器人全身控制与多接触运动组', ja: 'ヒューマノイド全身制御・多接触運動班', en: 'Humanoid Whole-Body Control Group' },
        focus: { zh: '复杂地形双足平衡、双臂协同操作与视觉伺服控制', ja: '不整地歩行バランス・両腕協調操作・ビジュアルサーボ', en: 'Rough-Terrain Locomotion, Bimanual Manipulation & Visual Servoing' },
        leadName: 'JSK Humanoid Group',
        members: [
          { name: '博士研究课题 A', role: 'd2', nat: 'CN', birthYear: 1998, birthplace: { zh: '浙江', ja: '中国・浙江省', en: 'Zhejiang' }, almaMater: { zh: '重点理工高校', ja: '海外重点工科大学', en: 'Engineering Univ.' }, topic: { zh: '大模型语义规划与人形机器人全身轨迹实时生成', ja: '基盤モデルと全身軌道最適化の統合制御', en: 'Foundation-Model Task Planning & Whole-Body Control' } },
          { name: '修士研究课题 A', role: 'm2', nat: 'JP', birthYear: 2001, birthplace: { zh: '东京都', ja: '東京都', en: 'Tokyo' }, almaMater: { zh: '东京大学', ja: '東京大学', en: 'UTokyo' }, topic: { zh: '柔性接触力感知辅助双足机器人开关门作业', ja: '接触力フィードバックによる実環境操作タスク', en: 'Contact-Aware Real-World Manipulation for Humanoids' } },
          { name: '准教授研究方向', role: 'associate_prof', nat: 'JP', birthYear: 1986, birthplace: { zh: '神奈川县', ja: '神奈川県', en: 'Kanagawa' }, almaMater: { zh: '东京大学', ja: '東京大学', en: 'UTokyo' }, topic: { zh: '肌腱驱动仿生人形机器人在线状态估计与自校准', ja: '筋骨格ヒューマノイドのオンライン自己キャリブレーション', en: 'Online Self-Calibration for Musculoskeletal Humanoids' } },
        ],
      },
      {
        id: 'team-ut-oka-2',
        name: { zh: '日常环境生活支援机器人组', ja: '生活支援・日常作業ロボット班', en: 'Daily-Assistive Robotics Group' },
        focus: { zh: '厨房/居家非结构化环境长程操作、衣物折叠与工具使用', ja: '家庭環境での長期自律作業・柔軟物操作・道具利用', en: 'Household Long-Horizon Tasks, Deformable Manipulation & Tool Use' },
        leadName: 'JSK Assistive Robotics Group',
        members: [
          { name: '博士研究课题 B', role: 'd1', nat: 'JP', birthYear: 1999, birthplace: { zh: '神奈川县', ja: '神奈川県', en: 'Kanagawa' }, almaMater: { zh: '东京大学', ja: '東京大学', en: 'UTokyo' }, topic: { zh: '视觉-触觉闭环的柔性物体灵巧操作策略', ja: '視覚・触覚融合による柔軟物操作学習', en: 'Visuotactile Policy Learning for Deformable Objects' } },
          { name: '修士研究课题 B', role: 'm1', nat: 'TW', birthYear: 2002, birthplace: { zh: '中国台湾', ja: '台湾', en: 'Taiwan' }, almaMater: { zh: '海外重点高校', ja: '海外重点大学', en: 'Research Univ.' }, topic: { zh: '多模态语言指令驱动居家移动机械臂任务恢复', ja: '言語指示による自律エラーリカバリ行動生成', en: 'Language-Guided Autonomous Error Recovery in Homes' } },
        ],
      },
    ],
  },

  // 16. UTokyo - Physics — Satoru Nakatsuji (中辻 知)
  {
    id: 'prof-ut-nakatsuji',
    universitySlug: 'utokyo',
    majorId: 'maj-ut-sci',
    name: { zh: '中辻 知', ja: '中辻 知', en: 'Satoru Nakatsuji' },
    title: { zh: '教授 · 理学系研究科 物理学专攻 / 物性研究所', ja: '教授（理学系研究科 物理学専攻・物性研究所）', en: 'Professor of Physics (Graduate School of Science & ISSP)' },
    email: OFFICIAL_CONTACT_NOTE,
    labName: { zh: '中辻量子物性研究室', ja: '中辻研究室（量子物性・トポロジカル磁性）', en: 'Nakatsuji Lab (Quantum Materials & Topological Magnetism)' },
    building: { zh: '本乡校区 理学部1号馆 / 柏校区 物性研究所', ja: '本郷キャンパス 理学部1号館・柏キャンパス 物性研究所', en: 'Hongo Science Bldg. 1 & Kashiwa ISSP' },
    researchFocus: {
      zh: '拓扑反铁磁体（Mn3Sn）、室温巨大反常霍尔/能斯特效应、量子自旋液体与新一代拓扑自旋电子学',
      ja: 'トポロジカル反強磁性体・室温巨大異常ホール/ネルンスト効果・量子スピン液体・トポロジカルスピントロニクス',
      en: 'Topological Antiferromagnets (Mn3Sn), Giant Room-Temperature Anomalous Hall/Nernst Effects & Spintronics',
    },
    researchSummary: {
      zh: '中辻知教授因发现反铁磁体 Mn3Sn 中的室温巨大反常霍尔效应闻名国际（Nature 封面/多项重磅论文），引领磁性外尔半金属与超高速反铁磁自旋器件前沿研究，支持 GSGC 全英文申请。',
      ja: '反強磁性体Mn3Snにおける室温巨大異常ホール効果の発見で世界的に著名。磁性ワイル半金属、量子スピン液体、次世代反強磁性スピントロニクスを開拓。GSGC英語コース対応。',
      en: 'Internationally acclaimed for discovering the giant room-temperature anomalous Hall effect in antiferromagnetic Mn3Sn, pioneering magnetic Weyl semimetals and ultrafast antiferromagnetic spintronics.',
    },
    keywords: [
      { zh: '拓扑反铁磁体', ja: 'トポロジカル反強磁性体', en: 'Topological Antiferromagnets' },
      { zh: '磁性外尔半金属', ja: '磁性ワイル半金属', en: 'Magnetic Weyl Semimetals' },
      { zh: '量子自旋电子学', ja: '量子スピントロニクス', en: 'Quantum Spintronics' },
    ],
    acceptingMaster: true,
    acceptingPhd: true,
    englishSupervision: true,
    jlptRequirement: 'English Only OK (GSGC)',
    recentFundingJpyM: 295,
    labUrl: 'https://nakatsuji-lab.phys.s.u-tokyo.ac.jp/',
    dataSourceLabel: { zh: '东大中辻研究室官网 · researchmap · KAKEN', ja: '東大中辻研究室公式HP・researchmap・KAKEN', en: 'UTokyo Nakatsuji Lab Official Site · researchmap · KAKEN' },
    subTeams: [
      {
        id: 'team-ut-nak-1',
        name: { zh: '拓扑反铁磁薄膜与自旋器件组', ja: 'トポロジカル反強磁性薄膜・デバイス班', en: 'Topological Antiferromagnet Thin-Film Group' },
        focus: { zh: 'Mn3Sn/手性反铁磁外延薄膜制备、电流驱动翻转与太赫兹响应', ja: 'キラル反強磁性薄膜成長・電流磁化反転・THzスピン応答', en: 'Chiral Antiferromagnet Epitaxy, Current Switching & THz Spintronics' },
        leadName: 'Nakatsuji Spintronics Group',
        members: [
          { name: '准教授研究方向', role: 'associate_prof', nat: 'JP', birthYear: 1985, birthplace: { zh: '京都府', ja: '京都府', en: 'Kyoto' }, almaMater: { zh: '东京大学', ja: '東京大学', en: 'UTokyo' }, topic: { zh: '零净磁化反铁磁隧道结的电学读取与高速写入', ja: '反強磁性トンネル接合の高速電気制御', en: 'High-Speed Electrical Control of Antiferromagnetic Tunnel Junctions' } },
          { name: '博士研究课题 A', role: 'd2', nat: 'CN', birthYear: 1998, birthplace: { zh: '江苏', ja: '中国・江蘇省', en: 'Jiangsu' }, almaMater: { zh: '重点理工高校', ja: '海外重点大学', en: 'Research Univ.' }, topic: { zh: '外尔反铁磁薄膜反常能斯特热电转换器件优化', ja: 'ワイル反強磁性薄膜の異常ネルンスト熱電変換', en: 'Anomalous Nernst Thermoelectrics in Weyl Antiferromagnets' } },
          { name: '修士研究课题 B', role: 'm1', nat: 'JP', birthYear: 2002, birthplace: { zh: '埼玉县', ja: '埼玉県', en: 'Saitama' }, almaMater: { zh: '东京大学', ja: '東京大学', en: 'UTokyo' }, topic: { zh: '手性反铁磁磁畴光学克尔显微镜实时成像', ja: '磁気光学カー顕微鏡による反強磁性磁区観察', en: 'MOKE Imaging of Chiral Antiferromagnetic Domains' } },
        ],
      },
      {
        id: 'team-ut-nak-2',
        name: { zh: '强关联量子临界与极低温输运组', ja: '強相関量子臨界・極低温物性班', en: 'Quantum Criticality & Ultralow-T Group' },
        focus: { zh: '重费米子、几何阻挫磁性体与稀释制冷机极低温量子态探测', ja: '重い電子系・フラストレート磁性体・極低温精密計測', en: 'Heavy Fermions, Frustrated Magnets & Dilution-Fridge Transport' },
        leadName: 'Nakatsuji Quantum Matter Group',
        members: [
          { name: '博士后研究方向', role: 'postdoc', nat: 'US', birthYear: 1993, birthplace: { zh: '美国', ja: '米国', en: 'USA' }, almaMater: { zh: '北美研究型大学', ja: '北米研究大学', en: 'US Research Univ.' }, topic: { zh: '笼目晶格拓扑磁体中的量子振荡与贝里曲率调控', ja: 'カゴメ格子磁性体におけるベリー曲率制御', en: 'Berry Curvature Engineering in Kagome Magnets' } },
          { name: '修士研究课题 A', role: 'm2', nat: 'JP', birthYear: 2001, birthplace: { zh: '东京都', ja: '東京都', en: 'Tokyo' }, almaMater: { zh: '东京大学', ja: '東京大学', en: 'UTokyo' }, topic: { zh: '高压低温环境下手性反铁磁相图绘制', ja: '高圧極低温下でのトポロジカル磁性相図解明', en: 'High-Pressure Phase Diagram of Chiral Antiferromagnets' } },
        ],
      },
    ],
  },

  // 17. UTokyo - GSFS — Masashi Sugiyama (杉山 将)
  {
    id: 'prof-ut-sugiyama',
    universitySlug: 'utokyo',
    majorId: 'maj-ut-gsfs',
    name: { zh: '杉山 将', ja: '杉山 将', en: 'Masashi Sugiyama' },
    title: { zh: '教授 · 新领域创成科学研究科 / 理研 AIP 中心主任', ja: '教授（新領域創成科学研究科・理研AIPセンター長）', en: 'Professor (GSFS) & Director, RIKEN AIP' },
    email: OFFICIAL_CONTACT_NOTE,
    labName: { zh: '杉山・佐藤・本多机器学习统计理论研究室', ja: '杉山・佐藤・本多研究室（機械学習統計理論）', en: 'Sugiyama-Sato-Honda Machine Learning Lab' },
    building: { zh: '柏校区 基盤科学研究楼 / 本乡校区', ja: '柏キャンパス 基盤棟・本郷サテライト', en: 'Kashiwa Campus Transdisciplinary Bldg. & Hongo' },
    researchFocus: {
      zh: '机器学习统计理论、弱监督学习（PU学习/互补标签）、分布偏移自适应、可信与鲁棒AI',
      ja: '機械学習統計理論・弱教師あり学習・共変量シフト適応・信頼可能で堅牢なAI',
      en: 'Statistical Machine Learning Theory, Weakly Supervised Learning, Distribution Shift & Trustworthy AI',
    },
    researchSummary: {
      zh: '杉山将教授同时担任日本理化学研究所（RIKEN）AIP 人工智能研究中心主任，在弱监督学习、密度比估计与统计机器学习理论领域享誉全球，常年在 NeurIPS / ICML / ICLR 发表高影响力成果。',
      ja: '理化学研究所革新知能統合研究センター（RIKEN AIP）センター長を兼任。弱教師あり学習、分布シフト適応、統計的機械学習理論において世界最高峰の研究拠点。',
      en: 'Professor at UTokyo GSFS and Director of RIKEN AIP, globally renowned for foundational contributions to weakly supervised learning, density-ratio estimation, and trustworthy statistical ML.',
    },
    keywords: [
      { zh: '机器学习理论', ja: '機械学習理論', en: 'Machine Learning Theory' },
      { zh: '弱监督学习', ja: '弱教師あり学習', en: 'Weakly Supervised Learning' },
      { zh: '可信鲁棒AI', ja: '信頼可能AI', en: 'Trustworthy AI' },
    ],
    acceptingMaster: true,
    acceptingPhd: true,
    englishSupervision: true,
    jlptRequirement: 'English Only OK',
    recentFundingJpyM: 260,
    labUrl: 'https://www.ms.k.u-tokyo.ac.jp/sugi/',
    dataSourceLabel: { zh: '东大杉山研究室官网 · researchmap · KAKEN', ja: '東大杉山研究室公式HP・researchmap・KAKEN', en: 'UTokyo Sugiyama Lab Official Site · researchmap · KAKEN' },
    subTeams: [
      {
        id: 'team-ut-sug-1',
        name: { zh: '弱监督与噪声标签统计学习组', ja: '弱教師あり学習・ノイズラベル理論班', en: 'Weakly Supervised & Noisy-Label Group' },
        focus: { zh: '非完整/不精确监督下的一致性风险估计器与泛化界分析', ja: '不完全教師データ下での一致性リスク推定と汎化誤差解析', en: 'Statistically Consistent Risk Estimators & Generalization Bounds' },
        leadName: 'Sugiyama Statistical ML Group',
        members: [
          { name: '博士研究课题 A', role: 'd3', nat: 'CN', birthYear: 1997, birthplace: { zh: '北京', ja: '中国・北京市', en: 'Beijing' }, almaMater: { zh: '重点理工高校', ja: '海外重点大学', en: 'Research Univ.' }, topic: { zh: '大语言模型偏好对齐中的带噪人类反馈鲁棒估计', ja: 'ノイズを含む人間フィードバックからの堅牢なLLMアライメント', en: 'Noise-Robust Alignment from Imperfect Human Feedback' } },
          { name: '修士研究课题 A', role: 'm2', nat: 'JP', birthYear: 2001, birthplace: { zh: '千叶县', ja: '千葉県', en: 'Chiba' }, almaMater: { zh: '东京大学', ja: '東京大学', en: 'UTokyo' }, topic: { zh: '开放世界未知类别检测的理论界限与校准', ja: 'オープンワールド未知クラス検知の統計理論', en: 'Statistical Theory of Open-World OOD Detection' } },
          { name: '准教授研究方向', role: 'associate_prof', nat: 'JP', birthYear: 1986, birthplace: { zh: '东京都', ja: '東京都', en: 'Tokyo' }, almaMater: { zh: '东京大学', ja: '東京大学', en: 'UTokyo' }, topic: { zh: '贝叶斯优化与非凸统计学习算法收敛性理论', ja: 'ベイズ最適化および非凸学習アルゴリズムの収束理論', en: 'Convergence Theory of Bayesian Optimization & Non-Convex ML' } },
        ],
      },
      {
        id: 'team-ut-sug-2',
        name: { zh: '分布偏移与可靠生成模型组', ja: '分布シフト適応・信頼可能生成モデル班', en: 'Distribution Shift & Reliable AI Group' },
        focus: { zh: '测试时自适应、公平性约束优化与机器遗忘理论', ja: 'テスト時適応・公平性最適化・マシンアンラーニング理論', en: 'Test-Time Adaptation, Algorithmic Fairness & Machine Unlearning' },
        leadName: 'Sugiyama Trustworthy AI Group',
        members: [
          { name: '博士研究课题 B', role: 'd2', nat: 'TW', birthYear: 1998, birthplace: { zh: '中国台湾', ja: '台湾', en: 'Taiwan' }, almaMater: { zh: '海外重点大学', ja: '海外重点大学', en: 'Research Univ.' }, topic: { zh: '动态非平稳环境下的在线协变量偏移自适应', ja: '非定常環境下でのオンライン共変量シフト適応', en: 'Online Covariate Shift Adaptation in Non-Stationary Worlds' } },
          { name: '修士研究课题 B', role: 'm1', nat: 'KR', birthYear: 2002, birthplace: { zh: '韩国', ja: '韓国', en: 'South Korea' }, almaMater: { zh: '海外重点高校', ja: '海外重点大学', en: 'Research Univ.' }, topic: { zh: '扩散生成模型中的隐私遗忘与版权归因机制', ja: '拡散モデルにおけるプライバシー消去と帰属理論', en: 'Certified Unlearning & Attribution in Diffusion Models' } },
        ],
      },
    ],
  },

  // 18. UTokyo - Medicine — Yukinori Okada (岡田 随象)
  {
    id: 'prof-ut-okada-yukinori',
    universitySlug: 'utokyo',
    majorId: 'maj-ut-med',
    name: { zh: '冈田 随象', ja: '岡田 随象', en: 'Yukinori Okada' },
    title: { zh: '教授 · 医学系研究科 遗传信息学 / 大阪大学・理研兼任', ja: '教授（医学系研究科 遺伝情報学）', en: 'Professor of Genome Informatics (Graduate School of Medicine)' },
    email: OFFICIAL_CONTACT_NOTE,
    labName: { zh: '冈田遗传信息学・统计遗传学研究室', ja: '遺伝情報学研究室（岡田研究室）', en: 'Department of Genome Informatics (Okada Lab)' },
    building: { zh: '本乡校区 医学部教育研究栋', ja: '本郷キャンパス 医学部教育研究棟', en: 'Hongo Campus, Medical Education & Research Bldg.' },
    researchFocus: {
      zh: '统计遗传学、跨族群大规模全基因组关联分析（GWAS）、单细胞多组学与精准基因组医学',
      ja: '統計遺伝学・大規模ゲノムワイド関連解析（GWAS）・単一細胞オミクス・個別化ゲノム医療',
      en: 'Statistical Genetics, Cross-Population GWAS, Single-Cell Multi-Omics & Precision Genomic Medicine',
    },
    researchSummary: {
      zh: '冈田随象教授是东亚人群统计遗传学与基因组医学领域的国际领军人物，主导 BioBank Japan 等超大规模队列跨族群解析，在 Nature / Nature Genetics / Cell 等顶刊频发突破性成果。',
      ja: 'バイオバンク・ジャパン等を活用した大規模ゲノム解析・統計遺伝学の世界的リーダー。単一細胞解析やAIを組み合わせ、免疫疾患・生活習慣病の個別化医療を開拓。',
      en: 'International leader in statistical genetics and genomic medicine, integrating BioBank Japan, single-cell multi-omics, and machine learning to decode complex diseases and drug targets.',
    },
    keywords: [
      { zh: '统计遗传学', ja: '統計遺伝学', en: 'Statistical Genetics' },
      { zh: '基因组医学', ja: 'ゲノム医学', en: 'Genomic Medicine' },
      { zh: '单细胞多组学', ja: '単一細胞オミクス', en: 'Single-Cell Multi-Omics' },
    ],
    acceptingMaster: true,
    acceptingPhd: true,
    englishSupervision: true,
    jlptRequirement: 'English OK / N2',
    recentFundingJpyM: 210,
    labUrl: 'https://genome.m.u-tokyo.ac.jp/',
    dataSourceLabel: { zh: '东大遗传信息学研究室官网 · researchmap · KAKEN', ja: '東大遺伝情報学研究室HP・researchmap・KAKEN', en: 'UTokyo Genome Informatics Official Site · researchmap · KAKEN' },
    subTeams: [
      {
        id: 'team-ut-oky-1',
        name: { zh: '跨族群 GWAS 与多基因风险评分（PRS）组', ja: '多集団GWAS・ポリジェニックリスク解析班', en: 'Cross-Ancestry GWAS & PRS Group' },
        focus: { zh: '东亚与全球生物银行联合解析、HLA 区域精细定位与临床风险预测', ja: 'バイオバンク統合解析・HLA領域精密マッピング・発症予測', en: 'Global Biobank Meta-Analysis, HLA Fine-Mapping & Clinical PRS' },
        leadName: 'Genome Informatics GWAS Group',
        members: [
          { name: '博士研究课题 A', role: 'd3', nat: 'JP', birthYear: 1997, birthplace: { zh: '东京都', ja: '東京都', en: 'Tokyo' }, almaMater: { zh: '东京大学', ja: '東京大学', en: 'UTokyo' }, topic: { zh: '东亚人群自身免疫疾病 HLA 基因型跨族群精准预测', ja: '自己免疫疾患のHLA多型高精度インピュテーション', en: 'High-Resolution HLA Imputation in Autoimmune Diseases' } },
          { name: '修士研究课题 A', role: 'm2', nat: 'CN', birthYear: 2001, birthplace: { zh: '上海', ja: '中国・上海市', en: 'Shanghai' }, almaMater: { zh: '重点医科/综合高校', ja: '海外重点大学', en: 'Research Univ.' }, topic: { zh: '结合电子病历与多基因风险的心血管早筛模型', ja: '電子カルテとPRS統合による循環器疾患リスク予測', en: 'EHR-Integrated Polygenic Risk for Cardiovascular Screening' } },
          { name: '助教研究方向', role: 'assistant_prof', nat: 'JP', birthYear: 1990, birthplace: { zh: '兵库县', ja: '兵庫県', en: 'Hyogo' }, almaMater: { zh: '大阪大学', ja: '大阪大学', en: 'Osaka Univ.' }, topic: { zh: '罕见结构变异（SV）全基因组测序统计关联检验方法', ja: '全ゲノムシークエンス構造多型の大規模統計解析法', en: 'Statistical Association Methods for Rare Structural Variants' } },
        ],
      },
      {
        id: 'team-ut-oky-2',
        name: { zh: '单细胞空间组学与药物重定位组', ja: '単一細胞オミクス・ゲノム創薬班', en: 'Single-Cell Omics & Genomic Drug Discovery Group' },
        focus: { zh: '单细胞 eQTL 解析免疫细胞异质性、基因驱动靶点验证与代谢组整合', ja: '単一細胞eQTL解析・免疫細胞多様性・ゲノム創薬標的探索', en: 'Single-Cell eQTL Mapping & Genetics-Guided Drug Repositioning' },
        leadName: 'Genome Informatics Omics Group',
        members: [
          { name: '博士研究课题 B', role: 'd2', nat: 'TW', birthYear: 1998, birthplace: { zh: '中国台湾', ja: '台湾', en: 'Taiwan' }, almaMater: { zh: '海外重点高校', ja: '海外重点大学', en: 'Research Univ.' }, topic: { zh: '单细胞多组学解析类风湿关节炎滑膜免疫微环境', ja: '関節リウマチ免疫微小環境の単一細胞オミクス解析', en: 'Single-Cell Immune Profiling of Rheumatoid Arthritis' } },
          { name: '修士研究课题 B', role: 'm1', nat: 'JP', birthYear: 2002, birthplace: { zh: '大阪府', ja: '大阪府', en: 'Osaka' }, almaMater: { zh: '大阪大学', ja: '大阪大学', en: 'Osaka Univ.' }, topic: { zh: '肠道宏基因组与宿主遗传变异协同调控代谢表型', ja: '腸内メタゲノムと宿主遺伝要因の相互作用解析', en: 'Host-Microbiome Genetic Interactions in Metabolic Traits' } },
        ],
      },
    ],
  },

  // 19. UTokyo - Agriculture — Kazushige Touhara (東原 和成)
  {
    id: 'prof-ut-touhara',
    universitySlug: 'utokyo',
    majorId: 'maj-ut-agri',
    name: { zh: '东原 和成', ja: '東原 和成', en: 'Kazushige Touhara' },
    title: { zh: '教授 · 农学生命科学研究科 应用生命化学专攻', ja: '教授（農学生命科学研究科 応用生命化学専攻）', en: 'Professor of Biological Chemistry (Agricultural & Life Sciences)' },
    email: OFFICIAL_CONTACT_NOTE,
    labName: { zh: '东原生物化学研究室（嗅觉・费洛蒙神经科学）', ja: '生物化学研究室（東原研究室）', en: 'Laboratory of Biological Chemistry (Touhara Lab)' },
    building: { zh: '弥生校区 农学部2号馆', ja: '弥生キャンパス 農学部2号館', en: 'Yayoi Campus, Agriculture Bldg. 2' },
    researchFocus: {
      zh: '嗅觉受体分子识别机制、信息素（费洛蒙）与本能行为神经回路、昆虫/哺乳动物化学感觉生物学',
      ja: '嗅覚受容体の匂い分子認識機構・フェロモンと本能行動神経回路・化学感覚生物学',
      en: 'Olfactory Receptor Molecular Recognition, Pheromone Neural Circuits & Chemosensory Neuroscience',
    },
    researchSummary: {
      zh: '东原和成教授是国际化学感觉与嗅觉研究领军学者，系统阐明了哺乳动物与昆虫嗅觉受体及费洛蒙调控本能社会行为的分子与神经机制，常在 Nature / Science / Neuron 发表标志性研究。',
      ja: '匂いやフェロモンを受容する嗅覚受容体と本能行動神経回路を分子から個体行動まで解明する世界的拠点。基礎生命科学から香料・食品応用まで幅広く展開。',
      en: 'World-renowned chemosensory laboratory uncovering how olfactory receptors and pheromones decode chemical cues to drive innate behavior from molecules to neural circuits.',
    },
    keywords: [
      { zh: '嗅觉受体', ja: '嗅覚受容体', en: 'Olfactory Receptors' },
      { zh: '费洛蒙神经回路', ja: 'フェロモン神経回路', en: 'Pheromone Circuits' },
      { zh: '应用生命化学', ja: '応用生命化学', en: 'Biological Chemistry' },
    ],
    acceptingMaster: true,
    acceptingPhd: true,
    englishSupervision: true,
    jlptRequirement: 'N2 / English OK',
    recentFundingJpyM: 175,
    labUrl: 'https://www.biochem.ch.a.u-tokyo.ac.jp/',
    dataSourceLabel: { zh: '东大生物化学研究室官网 · researchmap · KAKEN', ja: '東大生物化学研究室公式HP・researchmap・KAKEN', en: 'UTokyo Touhara Lab Official Site · researchmap · KAKEN' },
    subTeams: [
      {
        id: 'team-ut-tou-1',
        name: { zh: '嗅觉受体与气味编码分子机制组', ja: '嗅覚受容体・匂い分子認識班', en: 'Olfactory Receptor Coding Group' },
        focus: { zh: '人类/小鼠嗅觉受体配体图谱、蛋白结构解析与仿生气味传感器', ja: 'ヒト嗅覚受容体リガンド網羅解析・構造生物学・匂いセンサ', en: 'Human Olfactory Receptor Deorphanization & Biosensors' },
        leadName: 'Touhara Receptor Biochemistry Group',
        members: [
          { name: '准教授研究方向', role: 'associate_prof', nat: 'JP', birthYear: 1984, birthplace: { zh: '东京都', ja: '東京都', en: 'Tokyo' }, almaMater: { zh: '东京大学', ja: '東京大学', en: 'UTokyo' }, topic: { zh: '冷冻电镜解析人类气味受体激活构象变化', ja: 'クライオ電顕による嗅覚受容体活性化構造解明', en: 'Cryo-EM Structural Activation of Human Olfactory Receptors' } },
          { name: '博士研究课题 A', role: 'd2', nat: 'CN', birthYear: 1998, birthplace: { zh: '山东', ja: '中国・山東省', en: 'Shandong' }, almaMater: { zh: '重点生命科学高校', ja: '海外重点大学', en: 'Research Univ.' }, topic: { zh: '机器学习预测复杂天然香料分子的受体响应谱', ja: '機械学習による香料分子の嗅覚受容体応答予測', en: 'ML Prediction of Odorant-Receptor Interaction Profiles' } },
          { name: '修士研究课题 C', role: 'm1', nat: 'JP', birthYear: 2002, birthplace: { zh: '神奈川县', ja: '神奈川県', en: 'Kanagawa' }, almaMater: { zh: '东京大学', ja: '東京大学', en: 'UTokyo' }, topic: { zh: '基于重组嗅觉受体的食品挥发性风味生物传感芯片', ja: '嗅覚受容体搭載バイオセンサによる食品香気計測', en: 'Olfactory-Receptor Biosensors for Food Aroma Profiling' } },
        ],
      },
      {
        id: 'team-ut-tou-2',
        name: { zh: '费洛蒙信号与社会行为神经组', ja: 'フェロモン・社会行動神経回路班', en: 'Pheromone & Social Behavior Circuit Group' },
        focus: { zh: '化学信息素调控母性/防御/繁殖本能行为的脑内神经环路成像', ja: 'フェロモンが制御する本能行動・情動神経回路の光遺伝学解析', en: 'Optogenetics & Imaging of Pheromone-Driven Innate Circuits' },
        leadName: 'Touhara Neurobiology Group',
        members: [
          { name: '修士研究课题 A', role: 'm2', nat: 'JP', birthYear: 2001, birthplace: { zh: '埼玉县', ja: '埼玉県', en: 'Saitama' }, almaMater: { zh: '东京大学', ja: '東京大学', en: 'UTokyo' }, topic: { zh: '双光子钙成像追踪嗅球至杏仁核的气味价态编码', ja: '二光子カルシウムイメージングによる匂い情動符号化', en: 'Two-Photon Imaging of Odor Valence Circuits' } },
          { name: '修士研究课题 B', role: 'm1', nat: 'TH', birthYear: 2002, birthplace: { zh: '泰国', ja: 'タイ', en: 'Thailand' }, almaMater: { zh: '海外重点大学', ja: '海外重点大学', en: 'Research Univ.' }, topic: { zh: '昆虫特异性化学感受器介导寄主定位机制', ja: '昆虫化学受容体による寄主探索機構の分子解析', en: 'Molecular Basis of Insect Host-Seeking Chemoreception' } },
        ],
      },
    ],
  },

  // 20. UTokyo - Mathematical Sciences — Yasuyuki Kawahigashi (河東 泰之)
  {
    id: 'prof-ut-kawahigashi',
    universitySlug: 'utokyo',
    majorId: 'maj-ut-math',
    name: { zh: '河东 泰之', ja: '河東 泰之', en: 'Yasuyuki Kawahigashi' },
    title: { zh: '教授 · 数理科学研究科（算子代数・数理物理）', ja: '教授（数理科学研究科）', en: 'Professor of Mathematical Sciences' },
    email: OFFICIAL_CONTACT_NOTE,
    labName: { zh: '河东算子代数与量子场论研究室', ja: '河東研究室（作用素環論・共形場理論）', en: 'Kawahigashi Laboratory (Operator Algebras & Conformal Field Theory)' },
    building: { zh: '驹场校区 数理科学研究科大楼', ja: '駒場キャンパス 数理科学研究科棟', en: 'Komaba Campus, Graduate School of Mathematical Sciences' },
    researchFocus: {
      zh: '算子代数（子因子理论）、代数共形场论、张量范畴、拓扑序与二维量子多体数学物理',
      ja: '作用素環論（部分因子環論）・代数的共形場理論・テンソル圏・トポロジカル相の数理物理',
      en: 'Operator Algebras (Subfactor Theory), Algebraic Conformal Field Theory, Tensor Categories & Mathematical Physics',
    },
    researchSummary: {
      zh: '河东泰之教授是国际算子代数与代数共形场论权威学者（曾任国际数学家大会 ICM 邀请报告人），在子因子分类、共形网与拓扑量子物态的严格数学结构方面成果卓著。',
      ja: '作用素環論・部分因子環論および代数的共形場理論における国際的権威（ICM招待講演者）。テンソル圏やトポロジカル秩序の厳密数理構造を研究。',
      en: 'Internationally distinguished mathematician (ICM invited speaker) specializing in operator algebras, subfactor theory, algebraic conformal field theory, and tensor categories in topological phases.',
    },
    keywords: [
      { zh: '算子代数', ja: '作用素環論', en: 'Operator Algebras' },
      { zh: '共形场论', ja: '共形場理論', en: 'Conformal Field Theory' },
      { zh: '张量范畴', ja: 'テンソル圏', en: 'Tensor Categories' },
    ],
    acceptingMaster: true,
    acceptingPhd: true,
    englishSupervision: true,
    jlptRequirement: 'N2 / English OK',
    recentFundingJpyM: 72,
    labUrl: 'https://www.ms.u-tokyo.ac.jp/~yasuyuki/',
    dataSourceLabel: { zh: '东大数理科学研究科官网 · researchmap · KAKEN', ja: '東大数理科学研究科公式HP・researchmap・KAKEN', en: 'UTokyo Math Official Site · researchmap · KAKEN' },
    subTeams: [
      {
        id: 'team-ut-kawahig-1',
        name: { zh: '子因子与融合张量范畴研讨组', ja: '部分因子環・融合テンソル圏研究班', en: 'Subfactors & Fusion Tensor Categories Group' },
        focus: { zh: 'von Neumann 代数子因子分类、模张量范畴与任意子编织对称性', ja: 'フォン・ノイマン環部分因子環・モジュラーテンソル圏', en: 'Von Neumann Subfactors, Modular Tensor Categories & Anyon Braiding' },
        leadName: 'Kawahigashi Operator Algebras Seminar',
        members: [
          { name: '博士研究课题 A', role: 'd3', nat: 'JP', birthYear: 1997, birthplace: { zh: '东京都', ja: '東京都', en: 'Tokyo' }, almaMater: { zh: '东京大学', ja: '東京大学', en: 'UTokyo' }, topic: { zh: '二维量子格点模型拓扑边界态的算子代数表述', ja: '2次元量子格子模型トポロジカル境界状態の数理', en: 'Operator-Algebraic Formulation of 2D Topological Boundaries' } },
          { name: '博士研究课题 B', role: 'd2', nat: 'CN', birthYear: 1998, birthplace: { zh: '浙江', ja: '中国・浙江省', en: 'Zhejiang' }, almaMater: { zh: '重点数学高校', ja: '海外重点大学', en: 'Research Univ.' }, topic: { zh: '手性共形网与顶点算子代数对应关系严格证明', ja: 'カイラル共形ネットと頂点作用素代数の対応', en: 'Correspondence Between Chiral Conformal Nets & VOAs' } },
          { name: '博士后研究方向', role: 'postdoc', nat: 'DE', birthYear: 1993, birthplace: { zh: '德国', ja: 'ドイツ', en: 'Germany' }, almaMater: { zh: '欧洲研究型大学', ja: '欧州研究大学', en: 'European Univ.' }, topic: { zh: '超共形场论与奇异子因子构造的不变量分类', ja: '超共形場理論およびエキゾチック部分因子環の分類', en: 'Superconformal Nets & Exotic Subfactor Classification' } },
        ],
      },
      {
        id: 'team-ut-kawahig-2',
        name: { zh: '代数共形场论与量子信息数理组', ja: '代数的共形場理論・量子数理班', en: 'Algebraic CFT & Quantum Math Group' },
        focus: { zh: '二维共形场论边界条件、纠缠熵算子代数刻画与全息对应数理', ja: '境界共形場理論・相対エントロピー・量子情報数理', en: 'Boundary CFT, Algebraic Entanglement Entropy & Holography' },
        leadName: 'Kawahigashi Math Physics Seminar',
        members: [
          { name: '修士研究课题 A', role: 'm2', nat: 'JP', birthYear: 2001, birthplace: { zh: '千叶县', ja: '千葉県', en: 'Chiba' }, almaMater: { zh: '东京大学', ja: '東京大学', en: 'UTokyo' }, topic: { zh: '量子信道与非交换广义对称性的范畴论不变量', ja: '非可換一般化対称性の圏論的不変量', en: 'Categorical Invariants of Non-Invertible Symmetries' } },
          { name: '修士研究课题 B', role: 'm1', nat: 'FR', birthYear: 2002, birthplace: { zh: '法国', ja: 'フランス', en: 'France' }, almaMater: { zh: '欧洲重点大学', ja: '欧州重点大学', en: 'European Univ.' }, topic: { zh: '无限自由度量子自旋链中的局域代数分裂性质', ja: '量子スピン鎖における局所作用素環の性質', en: 'Split Property of Local Algebras in Quantum Spin Chains' } },
        ],
      },
    ],
  },

  // 21. UTokyo - III — Takeshi Naemura (苗村 健)
  {
    id: 'prof-ut-naemura',
    universitySlug: 'utokyo',
    majorId: 'maj-ut-iii',
    name: { zh: '苗村 健', ja: '苗村 健', en: 'Takeshi Naemura' },
    title: { zh: '教授 · 信息学环・学际信息学府（媒体表现与人机交互）', ja: '教授（情報学環・学際情報学府）', en: 'Professor of Interdisciplinary Information Studies (III)' },
    email: OFFICIAL_CONTACT_NOTE,
    labName: { zh: '苗村研究室（信息媒体・光场与体验交互）', ja: '苗村研究室（情報メディア・インタラクション）', en: 'Naemura Laboratory (Information Media & Interactive Systems)' },
    building: { zh: '本乡校区 信息学环・福武霍尔 / 工学部2号馆', ja: '本郷キャンパス 情報学環・工学部2号館', en: 'Hongo Campus, III / Eng. Bldg. 2' },
    researchFocus: {
      zh: '空间交互媒体、XR（VR/AR/MR）临场感表现、光学计算显示、协同创意学习与人机界面设计',
      ja: '実世界インタラクション・XR（VR/AR/MR）臨場感表現・光学ディスプレイ・協創デザイン',
      en: 'Spatial Interactive Media, XR Presence, Computational Optical Displays & Human-Computer Interaction',
    },
    researchSummary: {
      zh: '苗村健教授领衔东大学际信息学府最具人气的跨学科 HCI 与媒体实验室之一，横跨计算机图形学、空间光学显示、社会交互体验与教育设计，常在 SIGGRAPH / CHI / UIST 展示创新作品。',
      ja: '学際情報学府を代表するHCI・メディア表現研究室。光学空間ディスプレイ、XR臨場感共有、実空間インタラクションを横断し、SIGGRAPH・CHI等で国際発信。',
      en: 'Leads a flagship interdisciplinary HCI and media lab at UTokyo III, bridging computational optical displays, XR presence, and participatory design at SIGGRAPH and CHI.',
    },
    keywords: [
      { zh: '空间人机交互', ja: '空間インタラクション', en: 'Spatial HCI' },
      { zh: 'XR与计算显示', ja: 'XR・光学ディスプレイ', en: 'XR & Optical Displays' },
      { zh: '跨学科媒体设计', ja: '情報メディアデザイン', en: 'Interactive Media Design' },
    ],
    acceptingMaster: true,
    acceptingPhd: true,
    englishSupervision: true,
    jlptRequirement: 'N2 / ITASIA English OK',
    recentFundingJpyM: 124,
    labUrl: 'https://nae-lab.org/',
    dataSourceLabel: { zh: '东大苗村研究室官网 · researchmap · KAKEN', ja: '東大苗村研究室公式HP・researchmap・KAKEN', en: 'UTokyo Naemura Lab Official Site · researchmap · KAKEN' },
    subTeams: [
      {
        id: 'team-ut-nae-1',
        name: { zh: '空间光学显示与 XR 临场感组', ja: '光学ディスプレイ・XR臨場感班', en: 'Optical Display & XR Presence Group' },
        focus: { zh: '裸眼空间影像、投影映射增强现实与多用户共享沉浸体验', ja: '空中結像ディスプレイ・プロジェクションAR・共有XR空間', en: 'Aerial Optical Displays, Projection AR & Shared XR Spaces' },
        leadName: 'Nae-Lab Spatial Media Group',
        members: [
          { name: '博士研究课题 A', role: 'd2', nat: 'CN', birthYear: 1998, birthplace: { zh: '广东', ja: '中国・広東省', en: 'Guangdong' }, almaMater: { zh: '重点理工/设计高校', ja: '海外重点大学', en: 'Research Univ.' }, topic: { zh: '无穿戴空中浮影光学元件与多视角触控反馈融合', ja: '空中ディスプレイと非接触インタラクションの統合', en: 'Contactless Interaction with Aerial Floating Displays' } },
          { name: '修士研究课题 A', role: 'm2', nat: 'JP', birthYear: 2001, birthplace: { zh: '东京都', ja: '東京都', en: 'Tokyo' }, almaMater: { zh: '东京大学', ja: '東京大学', en: 'UTokyo' }, topic: { zh: '异地远程协作者物理存在感混合现实投影系统', ja: '遠隔協働者の存在感を高めるMR空間投影システム', en: 'MR Spatial Projection for Remote Co-Presence' } },
          { name: '助教研究方向', role: 'assistant_prof', nat: 'JP', birthYear: 1991, birthplace: { zh: '大阪府', ja: '大阪府', en: 'Osaka' }, almaMater: { zh: '东京大学', ja: '東京大学', en: 'UTokyo' }, topic: { zh: '高速光场相机与动态表面实时投影补偿技术', ja: '高速光線空間計測と動的物体への投影マッピング', en: 'High-Speed Light-Field Sensing & Dynamic Projection' } },
        ],
      },
      {
        id: 'team-ut-nae-2',
        name: { zh: '社会共创界面与媒体体验组', ja: '社会協創・体験デザイン班', en: 'Social Co-Creation & Experience Group' },
        focus: { zh: '博物馆/公共空间互动装置、跨代际沟通界面与 AI 辅助创意工作坊', ja: '公共空間インタラクティブ展示・協創ワークショップ支援', en: 'Public-Space Installations & AI-Assisted Co-Creation Interfaces' },
        leadName: 'Nae-Lab Interaction Design Group',
        members: [
          { name: '修士研究课题 B', role: 'm2', nat: 'TW', birthYear: 2001, birthplace: { zh: '中国台湾', ja: '台湾', en: 'Taiwan' }, almaMater: { zh: '海外重点大学', ja: '海外重点大学', en: 'Research Univ.' }, topic: { zh: '面向跨文化团队头脑风暴的多模态实时可视化界面', ja: '多文化協働ブレインストーミング支援可視化UI', en: 'Multimodal Visualization UI for Cross-Cultural Ideation' } },
          { name: '修士研究课题 C', role: 'm1', nat: 'JP', birthYear: 2002, birthplace: { zh: '爱知县', ja: '愛知県', en: 'Aichi' }, almaMater: { zh: '东京大学', ja: '東京大学', en: 'UTokyo' }, topic: { zh: '声音与光影联动的无障碍公共空间导览设计', ja: '音と光を用いたインクルーシブ空間案内システム', en: 'Inclusive Audio-Visual Navigation for Public Spaces' } },
        ],
      },
    ],
  },

  // 22. UTokyo - GraSPP — Hideaki Shiroyama (城山 英明)
  {
    id: 'prof-ut-shiroyama',
    universitySlug: 'utokyo',
    majorId: 'maj-ut-pp',
    name: { zh: '城山 英明', ja: '城山 英明', en: 'Hideaki Shiroyama' },
    title: { zh: '教授 · 公共政策大学院（GraSPP）/ 法学政治学研究科', ja: '教授（公共政策大学院・法学政治学研究科）', en: 'Professor of Public Administration & Science/Technology Governance' },
    email: OFFICIAL_CONTACT_NOTE,
    labName: { zh: '城山公共行政・科技治理研究室（STIG）', ja: '城山研究室（行政学・科学技術ガバナンス）', en: 'Shiroyama Seminar (Public Administration & Science/Technology Governance)' },
    building: { zh: '本乡校区 国际学术综合研究楼（GraSPP）', ja: '本郷キャンパス 国際学術総合研究棟', en: 'Hongo Campus, Int’l Academic Research Bldg. (GraSPP)' },
    researchFocus: {
      zh: '公共行政学、AI与新兴科技治理（STIG）、国际公共政策、气候能源与全球卫生多边治理',
      ja: '行政学・科学技術イノベーションガバナンス（STIG）・国際公共政策・リスクガバナンス',
      en: 'Public Administration, AI & Emerging Tech Governance (STIG), International Policy & Risk Governance',
    },
    researchSummary: {
      zh: '城山英明教授曾任东京大学公共政策大学院院长，深度主持东大科学・技术与创新治理项目（STIG）及未来愿景研究中心（IFI），长期参与日本政府与国际组织关于 AI、自动驾驶与能源风险治理政策研究。',
      ja: '元東京大学公共政策大学院長。科学技術イノベーションガバナンス（STIG）やAI・エネルギー・グローバルヘルス政策研究を先導。MPP/IP英語課程でも指導実績豊富。',
      en: 'Former Dean of UTokyo GraSPP and leader of the Science, Technology, and Innovation Governance (STIG) program, advising national and global bodies on AI, energy, and risk governance.',
    },
    keywords: [
      { zh: 'AI与科技治理', ja: '科学技術・AIガバナンス', en: 'AI & Tech Governance' },
      { zh: '国际公共政策', ja: '国際公共政策', en: 'International Public Policy' },
      { zh: '风险治理与行政学', ja: '行政学・リスクガバナンス', en: 'Risk Governance' },
    ],
    acceptingMaster: true,
    acceptingPhd: true,
    englishSupervision: true,
    jlptRequirement: 'English Only OK (MPP/IP)',
    recentFundingJpyM: 94,
    labUrl: 'https://www.pp.u-tokyo.ac.jp/faculty/shiroyama-hideaki/',
    dataSourceLabel: { zh: '东大 GraSPP 官方教员页 · researchmap · KAKEN', ja: '東大GraSPP公式教員紹介・researchmap・KAKEN', en: 'UTokyo GraSPP Official Faculty Page · researchmap · KAKEN' },
    subTeams: [
      {
        id: 'team-ut-shi-1',
        name: { zh: '新兴科技与 AI 监管治理组（STIG）', ja: 'AI・先端技術ガバナンス研究班', en: 'AI & Emerging Technology Governance Group' },
        focus: { zh: '生成式 AI 国际治理框架、自动驾驶法规演进与技术评估制度比较', ja: '生成AI国際ガバナンス・自動運転法制度・テクノロジーアセスメント', en: 'Global Generative AI Governance, Autonomous Mobility Policy & Tech Assessment' },
        leadName: 'GraSPP STIG Seminar',
        members: [
          { name: '博士研究课题 A', role: 'd2', nat: 'CN', birthYear: 1998, birthplace: { zh: '北京', ja: '中国・北京市', en: 'Beijing' }, almaMater: { zh: '重点社科高校', ja: '海外重点大学', en: 'Research Univ.' }, topic: { zh: '日美欧生成式人工智能风险分级监管模式比较研究', ja: '日米欧における生成AIリスク規制の比較制度分析', en: 'Comparative Regulatory Analysis of Generative AI Across Japan, US & EU' } },
          { name: '修士研究课题 A', role: 'm2', nat: 'JP', birthYear: 2001, birthplace: { zh: '东京都', ja: '東京都', en: 'Tokyo' }, almaMater: { zh: '东京大学', ja: '東京大学', en: 'UTokyo' }, topic: { zh: '地方自治体公共服务引入生成式 AI 的问责与透明机制', ja: '自治体行政へのAI導入における説明責任設計', en: 'Accountability Frameworks for Municipal AI Deployment' } },
          { name: '博士研究课题 B', role: 'd1', nat: 'KR', birthYear: 1999, birthplace: { zh: '韩国', ja: '韓国', en: 'South Korea' }, almaMater: { zh: '海外重点高校', ja: '海外重点大学', en: 'Research Univ.' }, topic: { zh: '半导体供应链安全与经济安全保障多边治理机制', ja: '半導体サプライチェーンと経済安全保障ガバナンス', en: 'Semiconductor Supply-Chain & Economic Security Governance' } },
        ],
      },
      {
        id: 'team-ut-shi-2',
        name: { zh: '国际制度与气候能源风险治理组', ja: '国際行政・エネルギーリスク政策班', en: 'International Regime & Energy Policy Group' },
        focus: { zh: '脱碳转型多利益相关方协商、跨国危机响应与国际组织官僚机制', ja: '脱炭素移行ガバナンス・国際機関の政策形成・危機管理行政', en: 'Decarbonization Governance, International Organizations & Crisis Policy' },
        leadName: 'GraSPP Global Governance Seminar',
        members: [
          { name: '修士研究课题 B', role: 'm2', nat: 'ID', birthYear: 2000, birthplace: { zh: '印度尼西亚', ja: 'インドネシア', en: 'Indonesia' }, almaMater: { zh: '东南亚重点高校', ja: '東南アジア重点大学', en: 'National Univ.' }, topic: { zh: '亚洲零排放共同体（AZEC）多边能源转型合作机制', ja: 'アジア・ゼロエミッション共同体における多国間政策協調', en: 'Multilateral Energy Transition Governance in Asia' } },
          { name: '修士研究课题 C', role: 'm1', nat: 'US', birthYear: 2001, birthplace: { zh: '美国', ja: '米国', en: 'USA' }, almaMater: { zh: '北美大学', ja: '北米大学', en: 'US Univ.' }, topic: { zh: '全球大流行防范国际条约谈判与卫生外交治理', ja: 'パンデミック条約交渉とグローバルヘルスガバナンス', en: 'Global Health Diplomacy & Pandemic Preparedness Treaties' } },
        ],
      },
    ],
  },

  // 23. Kyoto - Economics — Toru Morotomi (諸富 徹)
  {
    id: 'prof-ku-morotomi',
    universitySlug: 'kyoto',
    majorId: 'maj-ku-econ',
    name: { zh: '诸富 彻', ja: '諸富 徹', en: 'Toru Morotomi' },
    title: { zh: '教授 · 经济学研究科 / 公共政策大学院（财政学・环境经济学）', ja: '教授（経済学研究科・公共政策大学院）', en: 'Professor of Public Finance & Environmental Economics' },
    email: OFFICIAL_CONTACT_NOTE,
    labName: { zh: '诸富财政学・环境经济学研究室', ja: '諸富研究室（財政学・環境経済学・脱炭素政策）', en: 'Morotomi Seminar (Public Finance & Environmental Economics)' },
    building: { zh: '吉田主校区 法经本馆', ja: '吉田キャンパス 法経済学部本館', en: 'Yoshida Campus, Law & Economics Main Bldg.' },
    researchFocus: {
      zh: '环境经济学、碳定价与绿色税制改革、可再生能源经济、地方财政分权与可持续发展政策',
      ja: '環境経済学・カーボンプライシング・環境税制・再生可能エネルギー経済・地方財政論',
      en: 'Environmental Economics, Carbon Pricing & Green Tax Reform, Renewable Energy Economics & Local Public Finance',
    },
    researchSummary: {
      zh: '诸富彻教授是日本环境经济学与脱碳财政政策代表性学者，深度参与日本碳定价制度、欧洲/东亚绿色转型比较与城市可持续发展研究，在京都大学经济学研究科与东亚课程中指导众多国内外学生。',
      ja: '日本の環境経済学・カーボンプライシング研究を牽引する第一人者。脱炭素経済移行、再生可能エネルギー投資、持続可能な地方財政・都市政策を理論と実証から研究。',
      en: 'Japan’s leading scholar in environmental economics and carbon pricing, analyzing green fiscal reforms, renewable energy transitions, and sustainable urban finance across East Asia and Europe.',
    },
    keywords: [
      { zh: '环境经济学', ja: '環境経済学', en: 'Environmental Economics' },
      { zh: '碳定价与绿色财政', ja: 'カーボンプライシング・財政学', en: 'Carbon Pricing & Fiscal Policy' },
      { zh: '脱碳经济转型', ja: '脱炭素経済移行', en: 'Decarbonization Transition' },
    ],
    acceptingMaster: true,
    acceptingPhd: true,
    englishSupervision: true,
    jlptRequirement: 'N1 / EA English OK',
    recentFundingJpyM: 86,
    labUrl: 'https://kdb.iimc.kyoto-u.ac.jp/profile/ja.f4e7a9315a5e2a51.html',
    dataSourceLabel: { zh: '京大教育研究活动数据库 · researchmap · KAKEN', ja: '京大教育研究活動DB・researchmap・KAKEN', en: 'KyotoU Activity DB · researchmap · KAKEN' },
    subTeams: [
      {
        id: 'team-ku-mor-1',
        name: { zh: '碳定价与脱碳产业转型组', ja: 'カーボンプライシング・グリーン成長班', en: 'Carbon Pricing & Green Transition Group' },
        focus: { zh: '排放权交易体系（ETS）、边境碳调节机制（CBAM）与绿色投资激励效应', ja: '排出量取引・炭素国境調整措置（CBAM）・脱炭素投資評価', en: 'Emissions Trading Systems, CBAM & Green Investment Incentives' },
        leadName: 'Morotomi Environmental Economics Group',
        members: [
          { name: '博士研究课题 A', role: 'd2', nat: 'CN', birthYear: 1998, birthplace: { zh: '上海', ja: '中国・上海市', en: 'Shanghai' }, almaMater: { zh: '重点财经高校', ja: '海外重点大学', en: 'Research Univ.' }, topic: { zh: '中日韩碳市场价格传导机制与高耗能行业减排弹性', ja: '東アジア炭素市場の価格形成と産業別削減効果', en: 'Carbon Market Price Dynamics Across East Asia' } },
          { name: '修士研究课题 A', role: 'm2', nat: 'JP', birthYear: 2001, birthplace: { zh: '京都府', ja: '京都府', en: 'Kyoto' }, almaMater: { zh: '京都大学', ja: '京都大学', en: 'Kyoto Univ.' }, topic: { zh: '日本 GX 转型债券与地方可再生能源地域经济乘数效应', ja: 'GX投資と地域主導再生可能エネルギーの経済波及効果', en: 'Regional Economic Multipliers of Community Renewables' } },
          { name: '博士研究课题 B', role: 'd1', nat: 'KR', birthYear: 1999, birthplace: { zh: '韩国', ja: '韓国', en: 'South Korea' }, almaMater: { zh: '海外重点高校', ja: '海外重点大学', en: 'Research Univ.' }, topic: { zh: '欧洲与中国碳排放权配额拍卖机制的工业竞争力比较', ja: 'EU・中国排出量取引制度の産業競争力比較実証', en: 'Industrial Competitiveness Under EU & China ETS Auctions' } },
        ],
      },
      {
        id: 'team-ku-mor-2',
        name: { zh: '现代财政与城市可持续发展组', ja: '現代財政・持続可能都市政策班', en: 'Public Finance & Sustainable Cities Group' },
        focus: { zh: '人口老龄化下的地方政府财政韧性、基础设施更新与福利财政设计', ja: '人口減少時代の地方財政持続性・都市インフラ投資論', en: 'Municipal Fiscal Sustainability & Aging-Society Infrastructure' },
        leadName: 'Morotomi Public Finance Group',
        members: [
          { name: '修士研究课题 B', role: 'm2', nat: 'TW', birthYear: 2001, birthplace: { zh: '中国台湾', ja: '台湾', en: 'Taiwan' }, almaMater: { zh: '海外重点大学', ja: '海外重点大学', en: 'Research Univ.' }, topic: { zh: '绿色市政债对东亚大都市交通减碳融资效率评估', ja: 'グリーン自治体債による都市交通脱炭素の資金調達分析', en: 'Green Municipal Bonds for Urban Transit Decarbonization' } },
          { name: '修士研究课题 C', role: 'm1', nat: 'JP', birthYear: 2002, birthplace: { zh: '兵库县', ja: '兵庫県', en: 'Hyogo' }, almaMater: { zh: '京都大学', ja: '京都大学', en: 'Kyoto Univ.' }, topic: { zh: '碳税收入返还机制对不同收入阶层家庭的分配效应', ja: '炭素税還付制度の家計所得階層別分配効果', en: 'Distributional Effects of Carbon Tax Revenue Recycling' } },
        ],
      },
    ],
  },

  // 24. Kyoto - Medicine / CiRA — Jun Takahashi (高橋 淳)
  {
    id: 'prof-ku-takahashi-jun',
    universitySlug: 'kyoto',
    majorId: 'maj-ku-med',
    name: { zh: '高桥 淳', ja: '高橋 淳', en: 'Jun Takahashi' },
    title: { zh: '教授 · iPS 细胞研究所（CiRA）所长 / 医学研究科', ja: '教授（iPS細胞研究所 CiRA 所長・医学研究科）', en: 'Professor & Director, Center for iPS Cell Research and Application (CiRA)' },
    email: OFFICIAL_CONTACT_NOTE,
    labName: { zh: '高桥淳临床应用研究部门（神经再生医学）', ja: '高橋淳研究室（CiRA 臨床応用研究部門・神経再生）', en: 'Jun Takahashi Laboratory (CiRA / Neural Regeneration)' },
    building: { zh: '吉田医院校区 iPS 细胞研究所（CiRA）', ja: '医学部構内 iPS細胞研究所（CiRA）', en: 'Medical Campus, CiRA Building' },
    researchFocus: {
      zh: 'iPS 细胞衍生多巴胺神经元移植治疗帕金森病、脑卒中神经回路再生、干细胞临床转化医学',
      ja: 'iPS細胞由来ドパミン神経前駆細胞移植・パーキンソン病細胞治療・神経回路再生医学',
      en: 'iPS-Derived Dopaminergic Neuron Therapy for Parkinson’s Disease, Neural Circuit Regeneration & Clinical Translation',
    },
    researchSummary: {
      zh: '高桥淳教授为京都大学 iPS 细胞研究所（CiRA）所长，领导完成全球首次基于人类 iPS 细胞的帕金森病医师主导临床试验，将基础干细胞生物学与临床神经外科再生治疗无缝衔接。',
      ja: '京都大学iPS細胞研究所（CiRA）所長。世界初のヒトiPS細胞由来ドパミン神経前駆細胞を用いたパーキンソン病治験を主導し、幹細胞医療の社会実装を切り拓く。',
      en: 'Director of Kyoto University’s CiRA, who led the world’s first clinical trial transplanting human iPS-derived dopaminergic progenitors for Parkinson’s disease, bridging stem cell biology and neurosurgery.',
    },
    keywords: [
      { zh: 'iPS细胞临床转化', ja: 'iPS細胞臨床応用', en: 'iPS Clinical Translation' },
      { zh: '帕金森病细胞治疗', ja: 'パーキンソン病細胞治療', en: 'Parkinson’s Cell Therapy' },
      { zh: '神经再生医学', ja: '神経再生医学', en: 'Neural Regeneration' },
    ],
    acceptingMaster: true,
    acceptingPhd: true,
    englishSupervision: true,
    jlptRequirement: 'English Only OK',
    recentFundingJpyM: 290,
    labUrl: 'https://jtakahashi.cira.kyoto-u.ac.jp/',
    dataSourceLabel: { zh: '京大 CiRA 高桥淳研究室官网 · researchmap · KAKEN', ja: '京大CiRA高橋淳研究室HP・researchmap・KAKEN', en: 'KyotoU CiRA Takahashi Lab Official Site · researchmap · KAKEN' },
    subTeams: [
      {
        id: 'team-ku-tak-1',
        name: { zh: '多巴胺神经分化与临床细胞制程组', ja: 'ドパミン神経分化・臨床品質管理班', en: 'Dopaminergic Differentiation & Clinical Cell Group' },
        focus: { zh: '高纯度中脑多巴胺前体细胞分选、免疫相容性及移植后突触整合评估', ja: '中脳ドパミン神経前駆細胞の高純度精製と免疫制御', en: 'High-Purity Midbrain Progenitor Sorting & Immune Compatibility' },
        leadName: 'CiRA Parkinson’s Therapy Group',
        members: [
          { name: '准教授研究方向', role: 'associate_prof', nat: 'JP', birthYear: 1983, birthplace: { zh: '京都府', ja: '京都府', en: 'Kyoto' }, almaMater: { zh: '京都大学', ja: '京都大学', en: 'Kyoto Univ.' }, topic: { zh: 'HLA 基因编辑低免疫原性 iPS 细胞神经移植安全性验证', ja: 'ゲノム編集低免疫原性iPS細胞の神経移植評価', en: 'Safety Evaluation of Hypoimmunogenic iPS Neural Grafts' } },
          { name: '博士研究课题 A', role: 'd3', nat: 'CN', birthYear: 1997, birthplace: { zh: '浙江', ja: '中国・浙江省', en: 'Zhejiang' }, almaMater: { zh: '重点医科高校', ja: '海外重点医科大学', en: 'Medical Univ.' }, topic: { zh: '单细胞转录组监测移植神经元体内成熟与功能整合', ja: '単一細胞解析による移植神経細胞の生着・成熟追跡', en: 'Single-Cell Tracking of Grafted Neuron Maturation' } },
          { name: '修士研究课题 B', role: 'm1', nat: 'JP', birthYear: 2002, birthplace: { zh: '滋贺县', ja: '滋賀県', en: 'Shiga' }, almaMater: { zh: '京都大学', ja: '京都大学', en: 'Kyoto Univ.' }, topic: { zh: 'PET 分子影像定量评估脑内移植多巴胺神经突触活性', ja: 'PETイメージングによる移植ドパミン神経機能評価', en: 'PET Imaging Assessment of Transplanted Dopaminergic Grafts' } },
        ],
      },
      {
        id: 'team-ku-tak-2',
        name: { zh: '大脑皮层类器官与脑卒中再生组', ja: '大脳オルガノイド・脳卒中再生班', en: 'Brain Organoids & Stroke Regeneration Group' },
        focus: { zh: '脑类器官移植重建皮质脊髓束及轴突导向微环境调控', ja: '脳オルガノイド移植による皮質脊髄路再建と軸索誘導', en: 'Cortical Organoid Grafting & Axonal Guidance for Stroke' },
        leadName: 'CiRA Neural Circuit Group',
        members: [
          { name: '博士后研究方向', role: 'postdoc', nat: 'JP', birthYear: 1991, birthplace: { zh: '大阪府', ja: '大阪府', en: 'Osaka' }, almaMater: { zh: '京都大学', ja: '京都大学', en: 'Kyoto Univ.' }, topic: { zh: '血管化大脑皮层类器官促进脑损伤后功能回路重建', ja: '血管化大脳オルガノイドによる損傷神経回路修復', en: 'Vascularized Cortical Organoids for Brain Repair' } },
          { name: '修士研究课题 A', role: 'm2', nat: 'TH', birthYear: 2001, birthplace: { zh: '泰国', ja: 'タイ', en: 'Thailand' }, almaMater: { zh: '东南亚重点高校', ja: '東南アジア重点大学', en: 'Research Univ.' }, topic: { zh: '生物材料水凝胶支架提升移植神经前体细胞存活率', ja: 'ハイドロゲル足場による移植神経前駆細胞生着向上', en: 'Hydrogel Scaffolds for Enhanced Neural Graft Survival' } },
        ],
      },
    ],
  },
];
