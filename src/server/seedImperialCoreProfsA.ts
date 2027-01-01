import type { LabMember, LocalizedText, MemberRole, NationalityCode, Professor } from '../shared/types';
import { NAT_LABELS } from './seedHelpers';
import { SEED_UNIVERSITIES } from './seedUniversities';

export interface RawCoreMember {
  name: string;
  role: MemberRole;
  nat: NationalityCode;
  birthYear: number;
  birthplace: LocalizedText;
  almaMater: LocalizedText;
  topic: LocalizedText;
}

export function buildCoreMembers(teamId: string, rows: RawCoreMember[]): LabMember[] {
  return rows.map((r, idx) => ({
    id: `${teamId}-m${idx + 1}`,
    subTeamId: teamId,
    name: r.name,
    role: r.role,
    nationalityCode: r.nat,
    nationality: NAT_LABELS[r.nat],
    birthYear: r.birthYear,
    birthplace: r.birthplace,
    almaMater: r.almaMater,
    researchTopic: r.topic,
  }));
}

export const OFFICIAL_CONTACT_NOTE = '研究室公式サイト参照 / Via Official Lab Page';

export function buildResearchmapUrl(uniNameJa: string, profNameJa: string): string {
  const cleanName = profNameJa.replace(/\s+/g, '');
  return `https://researchmap.jp/researchers?affiliation=${encodeURIComponent(uniNameJa)}&q=${encodeURIComponent(cleanName)}`;
}

export function buildKakenUrl(uniNameJa: string, profNameJa: string): string {
  return `https://kaken.nii.ac.jp/ja/search/?kw=${encodeURIComponent(`${uniNameJa} ${profNameJa}`)}`;
}

const U = Object.fromEntries(SEED_UNIVERSITIES.map((u) => [u.slug, u]));

export const IMPERIAL_CORE_PROFS_A: Professor[] = [
  // 1. UTokyo - CS — Tatsuya Harada (原田 達也)
  {
    id: 'prof-ut-harada',
    universityId: U.utokyo.id,
    universitySlug: 'utokyo',
    universityName: U.utokyo.name,
    majorId: 'maj-ut-cs',
    majorName: { zh: '计算机科学专攻', ja: 'コンピュータ科学専攻', en: 'Computer Science' },
    graduateSchool: { zh: '信息理工学系研究科', ja: '情報理工学系研究科', en: 'Graduate School of IST' },
    fieldCategory: 'cs_ai',
    name: { zh: '原田 达也', ja: '原田 達也', en: 'Tatsuya Harada' },
    title: { zh: '教授 · 信息理工学系研究科 / 先端研', ja: '教授（情報理工学系研究科・先端研）', en: 'Professor (IST & RCAST)' },
    email: OFFICIAL_CONTACT_NOTE,
    labName: { zh: '原田机器智能研究室（MIL）', ja: '原田・黒瀬・椋田研究室（機械知能研究室 MIL）', en: 'Machine Intelligence Laboratory (Harada Lab / MIL)' },
    building: { zh: '本乡校区 工学部2号馆 / 驹场II 先端研', ja: '本郷キャンパス 工学部2号館・駒場II 先端研', en: 'Hongo Campus Eng. Bldg. 2 & Komaba II RCAST' },
    researchFocus: {
      zh: '视觉-语言多模态基础模型、三维场景理解、生成模型与智能机器人',
      ja: '視覚言語マルチモーダル基盤モデル・3次元シーン理解・生成モデル・知能ロボット',
      en: 'Vision-Language Foundation Models, 3D Scene Understanding, Generative Models & Intelligent Robotics',
    },
    researchSummary: {
      zh: '东京大学机器智能研究室（MIL）由原田达也教授领衔，聚焦大规模视觉语言理解、生成式三维视觉及真实世界机器人交互，在 CVPR / ICCV / NeurIPS / ICLR 持续高产。',
      ja: '東京大学機械知能研究室（MIL）を主宰。大規模視覚言語モデル、3次元視覚、生成モデルおよび実世界ロボット知能を研究し、CVPR/NeurIPS等で多数の成果を発表。',
      en: 'Leads the Machine Intelligence Laboratory (MIL) at UTokyo, pioneering multimodal vision-language foundation models, 3D generative vision, and embodied robotics.',
    },
    keywords: [
      { zh: '多模态视觉语言', ja: '視覚言語モデル', en: 'Vision-Language Models' },
      { zh: '三维计算机视觉', ja: '3次元コンピュータビジョン', en: '3D Computer Vision' },
      { zh: '智能机器人', ja: '知能ロボティクス', en: 'Intelligent Robotics' },
    ],
    acceptingMaster: true,
    acceptingPhd: true,
    englishSupervision: true,
    jlptRequirement: 'N2 / English OK',
    recentFundingJpyM: 210,
    labUrl: 'https://www.mi.t.u-tokyo.ac.jp/',
    researchmapUrl: buildResearchmapUrl(U.utokyo.name.ja, '原田 達也'),
    kakenUrl: buildKakenUrl(U.utokyo.name.ja, '原田 達也'),
    dataSourceLabel: { zh: '东大 MIL 研究室官网 · researchmap · KAKEN', ja: '東大MIL研究室公式HP・researchmap・KAKEN', en: 'UTokyo MIL Official Site · researchmap · KAKEN' },
    subTeams: [
      {
        id: 'team-ut-har-1',
        professorId: 'prof-ut-harada',
        name: { zh: '三维视觉与生成建模方向', ja: '3次元視覚・生成モデル研究班', en: '3D Vision & Generative Modeling Track' },
        focus: { zh: '开放世界三维重建、神经表示与可控视觉生成', ja: 'オープンワールド3次元復元・3D表現学習・制御可能画像生成', en: 'Open-World 3D Reconstruction & Controllable Generative Vision' },
        leadName: 'MIL 3D Vision Group',
        members: buildCoreMembers('team-ut-har-1', [
          { name: '准教授研究方向', role: 'associate_prof', nat: 'JP', birthYear: 1986, birthplace: { zh: '东京都', ja: '東京都', en: 'Tokyo' }, almaMater: { zh: '东京大学', ja: '東京大学', en: 'UTokyo' }, topic: { zh: '多视角三维几何表征与物理一致性生成', ja: '多視点3次元幾何表現と物理整合生成', en: 'Multi-View 3D Geometry & Physically Consistent Generation' } },
          { name: '博士研究课题 A', role: 'd3', nat: 'CN', birthYear: 1997, birthplace: { zh: '江苏', ja: '中国・江蘇省', en: 'Jiangsu' }, almaMater: { zh: '重点理工高校', ja: '海外重点大学', en: 'Research Univ.' }, topic: { zh: '面向动态场景的实时三维高斯重建', ja: '動的シーン向けリアルタイム3D表現学習', en: 'Real-Time Dynamic 3D Scene Representation' } },
          { name: '修士研究课题 A', role: 'm2', nat: 'CN', birthYear: 2001, birthplace: { zh: '上海', ja: '中国・上海市', en: 'Shanghai' }, almaMater: { zh: '重点理工高校', ja: '海外重点大学', en: 'Research Univ.' }, topic: { zh: '少样本跨视角室内语义重建', ja: '少数視点からの室内3次元意味復元', en: 'Few-View Indoor Semantic 3D Reconstruction' } },
          { name: '修士研究课题 B', role: 'm1', nat: 'JP', birthYear: 2002, birthplace: { zh: '神奈川县', ja: '神奈川県', en: 'Kanagawa' }, almaMater: { zh: '东京大学', ja: '東京大学', en: 'UTokyo' }, topic: { zh: '扩散先验辅助三维物体编辑', ja: '拡散事前分布による3次元物体編集', en: 'Diffusion-Guided 3D Object Editing' } },
          { name: '博士研究课题 B', role: 'd1', nat: 'DE', birthYear: 1999, birthplace: { zh: '德国', ja: 'ドイツ', en: 'Germany' }, almaMater: { zh: '欧洲理工高校', ja: '欧州工科大学', en: 'European Tech Univ.' }, topic: { zh: '神经隐式场与可微分物理仿真', ja: '陰関数表現と微分可能物理シミュレーション', en: 'Neural Implicit Fields & Differentiable Physics' } },
        ]),
      },
      {
        id: 'team-ut-har-2',
        professorId: 'prof-ut-harada',
        name: { zh: '视觉语言与具身机器人方向', ja: '視覚言語・知能ロボット研究班', en: 'Vision-Language & Embodied Robotics Track' },
        focus: { zh: '多模态视觉语言大模型、开放词汇导航与操作规划', ja: 'マルチモーダル視覚言語モデル・ロボット行動計画・操作学習', en: 'Multimodal VLMs, Open-Vocabulary Navigation & Manipulation' },
        leadName: 'MIL Robotics & VLM Group',
        members: buildCoreMembers('team-ut-har-2', [
          { name: '博士后研究课题', role: 'postdoc', nat: 'KR', birthYear: 1993, birthplace: { zh: '韩国', ja: '韓国', en: 'South Korea' }, almaMater: { zh: '韩国理工名校', ja: '韓国理工系大学', en: 'Korean Tech Univ.' }, topic: { zh: '视觉语言动作（VLA）长程家务技能迁移', ja: '視覚言語行動モデルによる長距離タスク計画', en: 'Long-Horizon Vision-Language-Action Skill Transfer' } },
          { name: '博士研究课题 C', role: 'd2', nat: 'CN', birthYear: 1998, birthplace: { zh: '广东', ja: '中国・広東省', en: 'Guangdong' }, almaMater: { zh: '重点理工高校', ja: '海外重点大学', en: 'Research Univ.' }, topic: { zh: '视触觉融合柔性物体精细操作', ja: '視触覚融合による柔軟物操作学習', en: 'Visuotactile Manipulation of Deformable Objects' } },
          { name: '修士研究课题 C', role: 'm2', nat: 'JP', birthYear: 2001, birthplace: { zh: '千叶县', ja: '千葉県', en: 'Chiba' }, almaMater: { zh: '东京大学', ja: '東京大学', en: 'UTokyo' }, topic: { zh: '人类示范视频到机器人策略迁移', ja: '人間動作動画からのロボット方策転移', en: 'Human Video-to-Robot Policy Transfer' } },
          { name: '修士研究课题 D', role: 'm1', nat: 'TW', birthYear: 2002, birthplace: { zh: '中国台湾', ja: '台湾', en: 'Taiwan' }, almaMater: { zh: '台湾重点高校', ja: '台湾主要大学', en: 'Taiwan Univ.' }, topic: { zh: '多模态指令纠错与安全约束强化学习', ja: '言語指示フィードバック付き安全強化学習', en: 'Language-Guided Safe Reinforcement Learning' } },
        ]),
      },
      {
        id: 'team-ut-har-3',
        professorId: 'prof-ut-harada',
        name: { zh: '持续学习与高效表征方向', ja: '継続学習・高効率表現学習班', en: 'Continual & Efficient Representation Track' },
        focus: { zh: '数据高效预训练、跨领域自适应与低算力推理部署', ja: 'データ効率事前学習・ドメイン適応・軽量推論最適化', en: 'Data-Efficient Pretraining & Lightweight Inference' },
        leadName: 'MIL Efficient AI Group',
        members: buildCoreMembers('team-ut-har-3', [
          { name: '助教研究课题', role: 'assistant_prof', nat: 'JP', birthYear: 1991, birthplace: { zh: '长野县', ja: '長野県', en: 'Nagano' }, almaMater: { zh: '东京大学', ja: '東京大学', en: 'UTokyo' }, topic: { zh: '开放世界增量学习与灾难性遗忘抑制', ja: 'オープンワールド継続学習と破滅的忘却抑制', en: 'Open-World Continual Learning & Forgetting Mitigation' } },
          { name: '博士研究课题 D', role: 'd2', nat: 'IN', birthYear: 1998, birthplace: { zh: '印度', ja: 'インド', en: 'India' }, almaMater: { zh: '印度理工学院', ja: 'IIT', en: 'IIT' }, topic: { zh: '视觉编码器动态令牌剪枝与蒸馏', ja: '視覚エンコーダの動的トークン剪定と蒸留', en: 'Dynamic Token Pruning & Distillation' } },
          { name: '研究生研究课题', role: 'research_student', nat: 'CN', birthYear: 2002, birthplace: { zh: '北京', ja: '中国・北京市', en: 'Beijing' }, almaMater: { zh: '重点理工高校', ja: '海外重点大学', en: 'Research Univ.' }, topic: { zh: '多模态测试时域自适应机制', ja: 'マルチモーダルテスト時ドメイン適応', en: 'Multimodal Test-Time Domain Adaptation' } },
        ]),
      },
    ],
  },

  // 2. UTokyo - Economics — Daiji Kawaguchi (川口 大司)
  {
    id: 'prof-ut-kawaguchi',
    universityId: U.utokyo.id,
    universitySlug: 'utokyo',
    universityName: U.utokyo.name,
    majorId: 'maj-ut-econ',
    majorName: { zh: '经济学・数量金融专攻', ja: '経済専攻・ファイナンス', en: 'Economics & Quantitative Finance' },
    graduateSchool: { zh: '经济学研究科', ja: '経済学研究科', en: 'Graduate School of Economics' },
    fieldCategory: 'economics',
    name: { zh: '川口 大司', ja: '川口 大司', en: 'Daiji Kawaguchi' },
    title: { zh: '教授 · 经济学研究科 / 公共政策大学院', ja: '教授（経済学研究科・公共政策大学院）', en: 'Professor of Economics & Public Policy' },
    email: OFFICIAL_CONTACT_NOTE,
    labName: { zh: '川口劳动经济学与实证计量研究组', ja: '川口大司 労働経済学・実証計量研究グループ', en: 'Kawaguchi Labor & Empirical Econometrics Group' },
    building: { zh: '本乡校区 经济学研究科学术交流栋', ja: '本郷キャンパス 経済学研究科棟', en: 'Hongo Campus, Economics Research Bldg.' },
    researchFocus: {
      zh: '劳动经济学、应用微观计量、最低工资与人工智能对劳动力市场影响',
      ja: '労働経済学・応用ミクロ計量経済学・賃金構造・AIと雇用政策評価',
      en: 'Labor Economics, Applied Microeconometrics, Wage Dynamics & AI-Driven Labor Policy',
    },
    researchSummary: {
      zh: '川口大司教授是日本实证劳动经济学代表学者，长期结合政府微观统计数据与因果推断计量方法研究日本及东亚就业制度、人力资本与技术变革冲击，广泛接收日语及 UTIP 英文硕博生。',
      ja: '日本の実証労働経済学を代表する研究者。公的ミクロデータと因果推論手法を用い、雇用制度・最低賃金・技術革新が労働市場に与える影響を実証分析。',
      en: 'Leading empirical labor economist at UTokyo combining administrative micro-data with causal econometrics to evaluate labor institutions and technological change.',
    },
    keywords: [
      { zh: '劳动经济学', ja: '労働経済学', en: 'Labor Economics' },
      { zh: '因果推断计量', ja: '応用ミクロ計量', en: 'Applied Microeconometrics' },
      { zh: '就业与政策评估', ja: '雇用政策評価', en: 'Policy Evaluation' },
    ],
    acceptingMaster: true,
    acceptingPhd: true,
    englishSupervision: true,
    jlptRequirement: 'N1 / UTIP English',
    recentFundingJpyM: 72,
    labUrl: 'https://sites.google.com/site/daijikawaguchi/',
    researchmapUrl: buildResearchmapUrl(U.utokyo.name.ja, '川口 大司'),
    kakenUrl: buildKakenUrl(U.utokyo.name.ja, '川口 大司'),
    dataSourceLabel: { zh: '川口大司教授官方主页 · researchmap · KAKEN', ja: '川口大司教授公式HP・researchmap・KAKEN', en: 'Prof. Daiji Kawaguchi Official Site · researchmap · KAKEN' },
    subTeams: [
      {
        id: 'team-ut-kaw-1',
        professorId: 'prof-ut-kawaguchi',
        name: { zh: '因果计量与劳动政策评估方向', ja: '因果推論・労働政策評価班', en: 'Causal Inference & Labor Policy Track' },
        focus: { zh: '双重差分估计、最低工资政策冲击与老龄化就业制度实证', ja: 'DID推定・最低賃金政策・高齢化雇用制度の実証分析', en: 'DiD Estimators, Minimum Wage & Aging Workforce Policy' },
        leadName: 'Empirical Labor Policy Seminar',
        members: buildCoreMembers('team-ut-kaw-1', [
          { name: '博士研究课题 A', role: 'd3', nat: 'CN', birthYear: 1997, birthplace: { zh: '浙江', ja: '中国・浙江省', en: 'Zhejiang' }, almaMater: { zh: '重点综合大学', ja: '海外主要大学', en: 'Research Univ.' }, topic: { zh: '少子老龄化下日本延退政策对企业生产率影响', ja: '少子高齢化下の継続雇用制度と企業生産性', en: 'Delayed Retirement Policy & Firm Productivity in Japan' } },
          { name: '修士研究课题 A', role: 'm2', nat: 'JP', birthYear: 2000, birthplace: { zh: '兵库县', ja: '兵庫県', en: 'Hyogo' }, almaMater: { zh: '东京大学', ja: '東京大学', en: 'UTokyo' }, topic: { zh: '最低工资调整对区域服务业自动化投资的影响', ja: '最低賃金引上げとサービス業自動化投資', en: 'Minimum Wage Shocks & Service Automation' } },
          { name: '修士研究课题 B', role: 'm1', nat: 'TW', birthYear: 2002, birthplace: { zh: '中国台湾', ja: '台湾', en: 'Taiwan' }, almaMater: { zh: '台湾重点高校', ja: '台湾主要大学', en: 'Taiwan Univ.' }, topic: { zh: '远程办公普及对性别工资差距的长期效应', ja: 'リモートワーク普及と男女賃金格差の実証分析', en: 'Remote Work Adoption & Gender Wage Gaps' } },
        ]),
      },
      {
        id: 'team-ut-kaw-2',
        professorId: 'prof-ut-kawaguchi',
        name: { zh: '技术变革与人力资本方向', ja: '技術革新・人的資本分析班', en: 'Technological Change & Human Capital Track' },
        focus: { zh: '生成式 AI 岗位任务替代效应、教育回报率与企业培训', ja: '生成AIのタスク代替・教育収益率・企業内訓練の実証', en: 'Generative AI Task Exposure & Returns to Education' },
        leadName: 'Human Capital & Technology Seminar',
        members: buildCoreMembers('team-ut-kaw-2', [
          { name: '博士后研究课题', role: 'postdoc', nat: 'US', birthYear: 1994, birthplace: { zh: '美国', ja: 'アメリカ', en: 'USA' }, almaMater: { zh: '北美研究型大学', ja: '米国研究大学', en: 'US Research Univ.' }, topic: { zh: '工业机器人与AI导入对日本制造业岗位重构影响', ja: 'ロボット・AI導入と日本製造業の雇用再配分', en: 'Robotics & AI Adoption in Japanese Manufacturing Jobs' } },
          { name: '修士研究课题 C', role: 'm2', nat: 'CN', birthYear: 2001, birthplace: { zh: '四川', ja: '中国・四川省', en: 'Sichuan' }, almaMater: { zh: '重点财经高校', ja: '海外主要大学', en: 'Research Univ.' }, topic: { zh: '高度人才签证放宽对高技能劳动力供给的影响', ja: '高度人材受入政策と専門職労働市場分析', en: 'Skilled Immigration Policy & High-Skill Labor Supply' } },
          { name: '修士研究课题 D', role: 'm1', nat: 'JP', birthYear: 2002, birthplace: { zh: '东京都', ja: '東京都', en: 'Tokyo' }, almaMater: { zh: '东京大学', ja: '東京大学', en: 'UTokyo' }, topic: { zh: '高校学科配置与毕业生长期收入轨迹', ja: '大学専攻選択と長期所得プロファイル分析', en: 'University Major Choice & Long-Run Earnings' } },
        ]),
      },
    ],
  },

  // 3. Kyoto - Informatics — Hisashi Kashima (鹿島 久嗣)
  {
    id: 'prof-ku-kashima',
    universityId: U.kyoto.id,
    universitySlug: 'kyoto',
    universityName: U.kyoto.name,
    majorId: 'maj-ku-inf',
    majorName: { zh: '智能信息学专攻', ja: '知能情報学コース', en: 'Intelligence Science & Technology' },
    graduateSchool: { zh: '情报学研究科', ja: '情報学研究科', en: 'Graduate School of Informatics' },
    fieldCategory: 'cs_ai',
    name: { zh: '鹿岛 久嗣', ja: '鹿島 久嗣', en: 'Hisashi Kashima' },
    title: { zh: '教授 · 情报学研究科', ja: '教授（情報学研究科・集合知システム分野）', en: 'Professor of Informatics' },
    email: OFFICIAL_CONTACT_NOTE,
    labName: { zh: '鹿岛・竹内研究室（集合智能与机器学习）', ja: '鹿島・竹内研究室（集合知システム・応用機械学習分野）', en: 'Kashima & Takeuchi Lab (Collective Intelligence & Applied ML)' },
    building: { zh: '吉田本校区 综合研究7号馆', ja: '吉田キャンパス 総合研究7号館', en: 'Yoshida Campus, Research Bldg. 7' },
    researchFocus: {
      zh: '机器学习理论、人机协同集合智能（Human-in-the-Loop）、图结构数据挖掘',
      ja: '機械学習理論・ヒューマンインザループ集合知・グラフデータマイニング',
      en: 'Machine Learning Theory, Human-in-the-Loop Collective Intelligence & Graph Data Mining',
    },
    researchSummary: {
      zh: '京都大学情报学研究科核心机器学习实验室（鹿岛・竹内研究室），深耕弱监督学习、人机协同决策及图/分子结构挖掘，长期在 NeurIPS / ICML / KDD 发表高水平成果。',
      ja: '京大情報学研究科の中核的機械学習研究室。人間とAIの協働（集合知システム）、グラフ・構造データ解析、弱教師あり学習を推進。',
      en: 'Core KyotoU Informatics ML lab advancing human-in-the-loop collective intelligence, graph/structured data mining, and weakly supervised learning.',
    },
    keywords: [
      { zh: '机器学习', ja: '機械学習', en: 'Machine Learning' },
      { zh: '人机协同集合智能', ja: '集合知・Human-in-the-Loop', en: 'Human-in-the-Loop AI' },
      { zh: '图结构挖掘', ja: 'グラフデータ解析', en: 'Graph Data Mining' },
    ],
    acceptingMaster: true,
    acceptingPhd: true,
    englishSupervision: true,
    jlptRequirement: 'None (AAO Required)',
    recentFundingJpyM: 148,
    labUrl: 'https://www.ml.ist.i.kyoto-u.ac.jp/',
    researchmapUrl: buildResearchmapUrl(U.kyoto.name.ja, '鹿島 久嗣'),
    kakenUrl: buildKakenUrl(U.kyoto.name.ja, '鹿島 久嗣'),
    dataSourceLabel: { zh: '京大鹿岛・竹内研究室官网 · researchmap · KAKEN', ja: '京大鹿島・竹内研究室HP・researchmap・KAKEN', en: 'KyotoU Kashima Lab Official Site · researchmap · KAKEN' },
    subTeams: [
      {
        id: 'team-ku-kas-1',
        professorId: 'prof-ku-kashima',
        name: { zh: '人机协同与集合智能方向', ja: '集合知・ヒューマンインザループ班', en: 'Collective Intelligence & Human-in-the-Loop Track' },
        focus: { zh: '众包标注质量推断、大模型人类反馈对齐与协作决策系统', ja: 'クラウドソーシング品質推定・人間フィードバック学習・協調意思決定', en: 'Crowdsourcing Inference, Human Feedback Alignment & Collaborative AI' },
        leadName: 'Collective Intelligence Group',
        members: buildCoreMembers('team-ku-kas-1', [
          { name: '准教授研究课题', role: 'associate_prof', nat: 'JP', birthYear: 1986, birthplace: { zh: '京都府', ja: '京都府', en: 'Kyoto' }, almaMater: { zh: '京都大学', ja: '京都大学', en: 'Kyoto Univ.' }, topic: { zh: '不确定性感知的人机任务动态委派框架', ja: '不確実性を考慮した人機協調タスク配分', en: 'Uncertainty-Aware Human-AI Task Delegation' } },
          { name: '博士研究课题 A', role: 'd2', nat: 'CN', birthYear: 1999, birthplace: { zh: '山东', ja: '中国・山東省', en: 'Shandong' }, almaMater: { zh: '重点理工高校', ja: '海外重点大学', en: 'Research Univ.' }, topic: { zh: '多标注者偏见校正与可靠偏好聚合', ja: '複数アノテータのバイアス補正と選好集約', en: 'Multi-Annotator Bias Correction & Preference Aggregation' } },
          { name: '博士后研究课题', role: 'postdoc', nat: 'FR', birthYear: 1994, birthplace: { zh: '法国', ja: 'フランス', en: 'France' }, almaMater: { zh: '欧洲研究型大学', ja: '欧州研究大学', en: 'European Univ.' }, topic: { zh: '分布偏移下的主动学习查询策略', ja: '分布シフト下での能動学習クエリ設計', en: 'Active Learning Query Strategies under Shift' } },
          { name: '修士研究课题 A', role: 'm1', nat: 'JP', birthYear: 2002, birthplace: { zh: '大阪府', ja: '大阪府', en: 'Osaka' }, almaMater: { zh: '京都大学', ja: '京都大学', en: 'Kyoto Univ.' }, topic: { zh: '专家知识引导的弱监督分类模型', ja: '専門家知識を統合した弱教師あり学習', en: 'Expert-Guided Weakly Supervised Learning' } },
        ]),
      },
      {
        id: 'team-ku-kas-2',
        professorId: 'prof-ku-kashima',
        name: { zh: '图结构与科学数据挖掘方向', ja: 'グラフ・構造データマイニング班', en: 'Graph & Structured Data Mining Track' },
        focus: { zh: '图神经网络表达能力、分子图性质预测与时空异常检测', ja: 'グラフニューラルネット・分子グラフ解析・時空間異常検知', en: 'Graph Neural Networks, Molecular Graphs & Spatiotemporal Analytics' },
        leadName: 'Graph & Structured ML Group',
        members: buildCoreMembers('team-ku-kas-2', [
          { name: '博士研究课题 B', role: 'd3', nat: 'CN', birthYear: 1997, birthplace: { zh: '湖北', ja: '中国・湖北省', en: 'Hubei' }, almaMater: { zh: '重点综合大学', ja: '海外主要大学', en: 'Research Univ.' }, topic: { zh: '异质图核与可扩展图表示学习', ja: '異種グラフカーネルとスケーラブル表現学習', en: 'Heterogeneous Graph Kernels & Scalable Representation' } },
          { name: '修士研究课题 B', role: 'm2', nat: 'KR', birthYear: 2000, birthplace: { zh: '韩国', ja: '韓国', en: 'South Korea' }, almaMater: { zh: '韩国重点高校', ja: '韓国主要大学', en: 'Korean Univ.' }, topic: { zh: '分子图生成模型用于候选药物筛选', ja: '分子グラフ生成モデルによる創薬候補探索', en: 'Molecular Graph Generation for Drug Discovery' } },
          { name: '修士研究课题 C', role: 'm2', nat: 'JP', birthYear: 2001, birthplace: { zh: '滋贺县', ja: '滋賀県', en: 'Shiga' }, almaMater: { zh: '京都大学', ja: '京都大学', en: 'Kyoto Univ.' }, topic: { zh: '因果表征学习与反事实图推理', ja: '因果表現学習と反事実グラフ推論', en: 'Causal Representation & Counterfactual Graph Inference' } },
          { name: '修士研究课题 D', role: 'm1', nat: 'CN', birthYear: 2002, birthplace: { zh: '陕西', ja: '中国・陝西省', en: 'Shaanxi' }, almaMater: { zh: '重点理工高校', ja: '海外重点大学', en: 'Research Univ.' }, topic: { zh: '时序社交与交通网络联合预测', ja: '時系列グラフネットワークの統合予測', en: 'Temporal Graph Forecasting for Mobility Networks' } },
        ]),
      },
    ],
  },

  // 4. Kyoto - Engineering / Electronic Science — Susumu Noda (野田 進)
  {
    id: 'prof-ku-noda',
    universityId: U.kyoto.id,
    universitySlug: 'kyoto',
    universityName: U.kyoto.name,
    majorId: 'maj-ku-ee',
    majorName: { zh: '电气电子工学专攻', ja: '電気工学・電子工学専攻', en: 'Electrical & Electronic Engineering' },
    graduateSchool: { zh: '工学研究科', ja: '工学研究科', en: 'Graduate School of Engineering' },
    fieldCategory: 'engineering',
    name: { zh: '野田 进', ja: '野田 進', en: 'Susumu Noda' },
    title: { zh: '特别教授 · 高等研究院 / 工学研究科', ja: '特別教授（高等研究院・工学研究科 電子工学専攻）', en: 'Distinguished Professor (KUIAS & Engineering)' },
    email: OFFICIAL_CONTACT_NOTE,
    labName: { zh: '野田研究室（量子光工学・光子晶体激光器）', ja: '京都大学 高等研究院・工学研究科 野田研究室（量子光工学）', en: 'Noda Laboratory (Quantum Optoelectronics & PCSEL)' },
    building: { zh: '桂校区 光子晶体卓越研究栋 / A1栋', ja: '桂キャンパス フォトニック結晶卓越研究棟・A1棟', en: 'Katsura Campus, Photonics Excellence Bldg. & A1' },
    researchFocus: {
      zh: '光子晶体面发射激光器（PCSEL）、纳米光子操控与激光雷达/光加工应用',
      ja: 'フォトニック結晶面発光レーザー（PCSEL）・ナノ光制御・次世代LiDAR/スマート製造',
      en: 'Photonic-Crystal Surface-Emitting Lasers (PCSEL), Nanophotonics & LiDAR/Smart Manufacturing',
    },
    researchSummary: {
      zh: '野田进特别教授是光子晶体面发射激光器（PCSEL）的世界奠基者之一，依托桂校区洁净室微纳加工平台实现高亮度单模半导体激光器突破，多次在 Nature / Nature Photonics 发表成果。',
      ja: 'フォトニック結晶面発光レーザー（PCSEL）の世界的開拓者。桂キャンパスの最先端クリーンルームを擁し、高出力・高輝度半導体レーザー研究でNature誌等に多数の成果を発表。',
      en: 'World pioneer of Photonic-Crystal Surface-Emitting Lasers (PCSELs) with landmark Nature & Nature Photonics breakthroughs at Katsura Campus.',
    },
    keywords: [
      { zh: '光子晶体激光器', ja: 'フォトニック結晶レーザー', en: 'PCSEL Lasers' },
      { zh: '量子光工学', ja: '量子光工学', en: 'Quantum Optoelectronics' },
      { zh: '纳米光子器件', ja: 'ナノフォトニクス', en: 'Nanophotonics' },
    ],
    acceptingMaster: true,
    acceptingPhd: true,
    englishSupervision: true,
    jlptRequirement: 'N2 / English OK',
    recentFundingJpyM: 280,
    labUrl: 'https://qoe.kuias.kyoto-u.ac.jp/',
    researchmapUrl: buildResearchmapUrl(U.kyoto.name.ja, '野田 進'),
    kakenUrl: buildKakenUrl(U.kyoto.name.ja, '野田 進'),
    dataSourceLabel: { zh: '京大高等研究院野田研究室官网 · researchmap · KAKEN', ja: '京大高等研究院野田研究室HP・researchmap・KAKEN', en: 'KyotoU KUIAS Noda Lab Official Site · researchmap · KAKEN' },
    subTeams: [
      {
        id: 'team-ku-nod-1',
        professorId: 'prof-ku-noda',
        name: { zh: '高亮度 PCSEL 激光器器件方向', ja: '高出力PCSEL素子・微細加工班', en: 'High-Brightness PCSEL & Nanofabrication Track' },
        focus: { zh: '双重晶格光子晶体谐振腔设计、外延生长与百瓦级连续波输出', ja: '二重格子フォトニック結晶設計・結晶成長・超高輝度連続発振', en: 'Double-Lattice Photonic Crystal Design & High-Power CW Operation' },
        leadName: 'PCSEL Device Fabrication Group',
        members: buildCoreMembers('team-ku-nod-1', [
          { name: '助教研究课题', role: 'assistant_prof', nat: 'JP', birthYear: 1990, birthplace: { zh: '奈良县', ja: '奈良県', en: 'Nara' }, almaMater: { zh: '京都大学', ja: '京都大学', en: 'Kyoto Univ.' }, topic: { zh: '大面积单模光子晶体激光器热管理优化', ja: '大面積単一モードPCSELの熱設計最適化', en: 'Thermal Design for Large-Area Single-Mode PCSELs' } },
          { name: '博士研究课题 A', role: 'd2', nat: 'CN', birthYear: 1998, birthplace: { zh: '福建', ja: '中国・福建省', en: 'Fujian' }, almaMater: { zh: '重点理工高校', ja: '海外重点大学', en: 'Research Univ.' }, topic: { zh: '非对称晶格光束偏转二维固态扫描芯片', ja: '非対称格子による2次元電子ビーム走査レーザー', en: '2D Solid-State Beam-Steering PCSEL Chips' } },
          { name: '修士研究课题 A', role: 'm2', nat: 'ID', birthYear: 2000, birthplace: { zh: '印尼', ja: 'インドネシア', en: 'Indonesia' }, almaMater: { zh: '东南亚理工高校', ja: '東南アジア工科大学', en: 'Tech Univ.' }, topic: { zh: '短波红外波段高Q值纳米光学微腔', ja: '短波長赤外帯高Q値ナノ光共振器作製', en: 'High-Q Nanocavities in SWIR Wavelengths' } },
        ]),
      },
      {
        id: 'team-ku-nod-2',
        professorId: 'prof-ku-noda',
        name: { zh: '光子晶体与智能传感系统方向', ja: 'フォトニック結晶・LiDAR応用班', en: 'Photonic Crystal & Smart Sensing Systems Track' },
        focus: { zh: '无机械扫描固态激光雷达、空间光通信与热辐射光谱控制', ja: '非機械走査LiDAR・空間光通信・熱輻射スペクトル制御', en: 'Non-Mechanical LiDAR, Free-Space Optics & Thermal Emission Control' },
        leadName: 'Photonic Systems & LiDAR Group',
        members: buildCoreMembers('team-ku-nod-2', [
          { name: '博士研究课题 B', role: 'd3', nat: 'TW', birthYear: 1997, birthplace: { zh: '中国台湾', ja: '台湾', en: 'Taiwan' }, almaMater: { zh: '台湾重点高校', ja: '台湾主要大学', en: 'Taiwan Univ.' }, topic: { zh: '面向自动驾驶的高分辨芯片级激光雷达发射阵列', ja: '自動運転向け高解像度PCSEL-LiDARアレイ', en: 'High-Resolution PCSEL-LiDAR Emitter Arrays' } },
          { name: '修士研究课题 B', role: 'm1', nat: 'JP', birthYear: 2002, birthplace: { zh: '爱媛县', ja: '愛媛県', en: 'Ehime' }, almaMater: { zh: '京都大学', ja: '京都大学', en: 'Kyoto Univ.' }, topic: { zh: '光子晶体超表面窄带热光伏发射器', ja: 'フォトニック結晶狭帯域熱光起電力エミッタ', en: 'Narrowband Photonic-Crystal TPV Emitters' } },
          { name: '修士研究课题 C', role: 'm1', nat: 'CN', birthYear: 2002, birthplace: { zh: '江苏', ja: '中国・江蘇省', en: 'Jiangsu' }, almaMater: { zh: '重点理工高校', ja: '海外重点大学', en: 'Research Univ.' }, topic: { zh: '逆向设计拓扑光子波导耦合结构', ja: '逆設計によるトポロジカル光導波路結合器', en: 'Inverse-Designed Topological Photonic Couplers' } },
        ]),
      },
    ],
  },

  // 5. Tohoku - Engineering / Materials Science — Hitoshi Takamura (髙村 仁)
  {
    id: 'prof-th-takamura',
    universityId: U.tohoku.id,
    universitySlug: 'tohoku',
    universityName: U.tohoku.name,
    majorId: 'maj-th-mat',
    majorName: { zh: '材料系统与量子功能材料', ja: '材料システム工学専攻', en: 'Materials Science & Engineering' },
    graduateSchool: { zh: '工学研究科', ja: '工学研究科', en: 'Graduate School of Engineering' },
    fieldCategory: 'engineering',
    name: { zh: '高村 仁', ja: '髙村 仁', en: 'Hitoshi Takamura' },
    title: { zh: '教授 · 工学研究科 材料科学综合学科', ja: '教授（工学研究科・エネルギー情報材料学分野）', en: 'Professor of Materials Science' },
    email: OFFICIAL_CONTACT_NOTE,
    labName: { zh: '高村研究室（能源信息材料学・固态离子学）', ja: '髙村研究室（エネルギー情報材料学分野）', en: 'Takamura Lab (Energy & Information Materials)' },
    building: { zh: '青叶山校区 材料科学系研究栋', ja: '青葉山キャンパス マテリアル・開発系研究棟', en: 'Aobayama Campus, Materials Science Bldg.' },
    researchFocus: {
      zh: '全固态电池电解质、质子传导陶瓷、固体氧化物燃料电池（SOFC）与氢能源材料',
      ja: '全固体電池固体電解質・プロトン伝導性セラミックス・SOFC・水素製造貯蔵材料',
      en: 'All-Solid-State Battery Electrolytes, Proton-Conducting Ceramics, SOFC & Hydrogen Materials',
    },
    researchSummary: {
      zh: '高村仁教授领衔东北大学工学研究科能源信息材料学研究室，立足全球领先的东北大材料科学集群，围绕碳中和氢能制储、固态离子导体与全固态电池开展研究，支持 IMAC-G 全英文申请。',
      ja: '東北大学工学研究科マテリアル系の代表的拠点。水素エネルギー社会に向けた固体酸化物形燃料電池・プロトン伝導性セラミックス・全固体電池材料を開発。IMAC-G英語コース対応。',
      en: 'Leads Tohoku University’s Energy & Information Materials lab, developing functional ceramics, proton conductors, and solid-state electrolytes; recruits via IMAC-G.',
    },
    keywords: [
      { zh: '全固态电池材料', ja: '全固体電池材料', en: 'Solid-State Batteries' },
      { zh: '功能陶瓷与燃料电池', ja: '機能性セラミックス・SOFC', en: 'Functional Ceramics & SOFC' },
      { zh: '氢能材料', ja: '水素エネルギー材料', en: 'Hydrogen Materials' },
    ],
    acceptingMaster: true,
    acceptingPhd: true,
    englishSupervision: true,
    jlptRequirement: 'English Only OK (IMAC-G)',
    recentFundingJpyM: 225,
    labUrl: 'https://ceram.material.tohoku.ac.jp/takamuraken/',
    researchmapUrl: buildResearchmapUrl(U.tohoku.name.ja, '髙村 仁'),
    kakenUrl: buildKakenUrl(U.tohoku.name.ja, '髙村 仁'),
    dataSourceLabel: { zh: '东北大学高村研究室官网 · researchmap · KAKEN', ja: '東北大髙村研究室公式HP・researchmap・KAKEN', en: 'TohokuU Takamura Lab Official Site · researchmap · KAKEN' },
    subTeams: [
      {
        id: 'team-th-tak-1',
        professorId: 'prof-th-takamura',
        name: { zh: '质子导体与氢能陶瓷方向', ja: 'プロトン伝導体・水素分離膜班', en: 'Proton Conductors & Hydrogen Ceramic Membranes Track' },
        focus: { zh: '钙钛矿型质子传导陶瓷、高温水蒸气电解（SOEC）与制氢分离膜', ja: 'ペロブスカイト型プロトン伝導体・SOEC水電解・水素分離膜設計', en: 'Perovskite Proton Conductors, SOEC Electrolysis & H2 Membranes' },
        leadName: 'Solid-State Ionics Group',
        members: buildCoreMembers('team-th-tak-1', [
          { name: '准教授研究课题', role: 'associate_prof', nat: 'JP', birthYear: 1985, birthplace: { zh: '宫城县', ja: '宮城県', en: 'Miyagi' }, almaMater: { zh: '东北大学', ja: '東北大学', en: 'Tohoku Univ.' }, topic: { zh: '中低温质子陶瓷燃料电池阴极反应动力学', ja: '中低温プロトンセラミック燃料電池電極解析', en: 'Electrode Kinetics in Protonic Ceramic Fuel Cells' } },
          { name: '博士研究课题 A', role: 'd3', nat: 'VN', birthYear: 1996, birthplace: { zh: '越南', ja: 'ベトナム', en: 'Vietnam' }, almaMater: { zh: '东南亚理工高校', ja: '東南アジア工科大学', en: 'Tech Univ.' }, topic: { zh: '高化学稳定性混合质子-电子传导透氢膜', ja: '高耐久性混合プロトン電子伝導水素透過膜', en: 'Chemically Stable Mixed Proton-Electron H2 Membranes' } },
          { name: '博士研究课题 B', role: 'd1', nat: 'CN', birthYear: 2000, birthplace: { zh: '辽宁', ja: '中国・遼寧省', en: 'Liaoning' }, almaMater: { zh: '重点理工高校', ja: '海外重点大学', en: 'Research Univ.' }, topic: { zh: '氨燃料直接发电固体氧化物电池阳极设计', ja: '直接アンモニアSOFC向けアノード触媒設計', en: 'Direct-Ammonia SOFC Anode Design' } },
          { name: '修士研究课题 A', role: 'm2', nat: 'JP', birthYear: 2001, birthplace: { zh: '福岛县', ja: '福島県', en: 'Fukushima' }, almaMater: { zh: '东北大学', ja: '東北大学', en: 'Tohoku Univ.' }, topic: { zh: '高温电化学阻抗谱原位表征氧空位迁移', ja: '高温その場インピーダンスによる酸素空孔解析', en: 'In-Situ High-Temp EIS of Oxygen Vacancy Transport' } },
        ]),
      },
      {
        id: 'team-th-tak-2',
        professorId: 'prof-th-takamura',
        name: { zh: '全固态电池与材料信息学方向', ja: '全固体電池・計算材料探索班', en: 'All-Solid-State Battery & Materials Informatics Track' },
        focus: { zh: '新型复合氢化物/氧化物固态电解质探索与第一性原理离子扩散模拟', ja: '錯体水素化物・酸化物固体電解質開発・第一原理拡散計算', en: 'Complex Hydride/Oxide Solid Electrolytes & DFT Diffusion Modeling' },
        leadName: 'Solid Electrolyte & MI Group',
        members: buildCoreMembers('team-th-tak-2', [
          { name: '博士后研究课题', role: 'postdoc', nat: 'IN', birthYear: 1994, birthplace: { zh: '印度', ja: 'インド', en: 'India' }, almaMater: { zh: '印度理工学院', ja: 'IIT', en: 'IIT' }, topic: { zh: '高离子电导率石榴石型固态电解质晶界调控', ja: 'ガーネット型固体電解質の粒界抵抗低減', en: 'Grain-Boundary Engineering of Garnet Solid Electrolytes' } },
          { name: '修士研究课题 B', role: 'm2', nat: 'CN', birthYear: 2001, birthplace: { zh: '安徽', ja: '中国・安徽省', en: 'Anhui' }, almaMater: { zh: '重点理工高校', ja: '海外重点大学', en: 'Research Univ.' }, topic: { zh: '机器学习势函数加速锂离子超离子导体筛选', ja: '機械学習ポテンシャルによる超イオン伝導体探索', en: 'ML-Potential Screening of Superionic Li Conductors' } },
          { name: '修士研究课题 C', role: 'm1', nat: 'ID', birthYear: 2001, birthplace: { zh: '印尼', ja: 'インドネシア', en: 'Indonesia' }, almaMater: { zh: '东南亚综合大学', ja: '東南アジア総合大学', en: 'Research Univ.' }, topic: { zh: '低温烧结正极-固态电解质界面缓冲层', ja: '低温焼結による正極・固体電解質界面制御', en: 'Low-Temp Sintered Cathode-Electrolyte Interlayers' } },
        ]),
      },
    ],
  },

  // 6. Tohoku - Information Sciences / NLP — Kentaro Inui (乾 健太郎)
  {
    id: 'prof-th-inui',
    universityId: U.tohoku.id,
    universitySlug: 'tohoku',
    universityName: U.tohoku.name,
    majorId: 'maj-th-is',
    majorName: { zh: '系统信息科学・自然语言处理', ja: 'システム情報科学専攻', en: 'System Information Sciences & NLP' },
    graduateSchool: { zh: '信息科学研究科', ja: '情報科学研究科', en: 'Graduate School of Information Sciences' },
    fieldCategory: 'cs_ai',
    name: { zh: '乾 健太郎', ja: '乾 健太郎', en: 'Kentaro Inui' },
    title: { zh: '教授 · 信息科学研究科 / 言語AI研究センター', ja: '教授（情報科学研究科・言語AI研究センター）', en: 'Professor of NLP (GSIS & Lang-AI Center)' },
    email: OFFICIAL_CONTACT_NOTE,
    labName: { zh: '东北大学自然语言处理研究组（Tohoku NLP）', ja: '東北大学 自然言語処理研究グループ（乾・坂口研究室）', en: 'Tohoku NLP Group (Inui & Sakaguchi Lab)' },
    building: { zh: '青叶山校区 信息科学研究科栋', ja: '青葉山キャンパス 情報科学研究科棟', en: 'Aobayama Campus, GSIS Bldg.' },
    researchFocus: {
      zh: '自然语言理解与常识推理、事实核查、可信大语言模型与人类社会对话AI',
      ja: '自然言語理解・常識推論・事実検証・信頼性大規模言語モデル',
      en: 'Natural Language Understanding, Commonsense Reasoning, Fact Verification & Trustworthy LLMs',
    },
    researchSummary: {
      zh: '乾健太郎教授是日本自然语言处理领域领军人物、东北大学语言AI研究核心奠基者，长期在 ACL / EMNLP / NAACL 发表顶会论文并推动多语言大模型安全对齐研究。',
      ja: '日本の自然言語処理研究を牽引する第一人者。常識推論、事実性検証、大規模言語モデルの安全性と説明可能性においてACL/EMNLP等で世界的水準の成果を創出。',
      en: 'Flagship leader of Japanese NLP at Tohoku University, spearheading breakthroughs in commonsense reasoning, fact-checking, and trustworthy LLM alignment.',
    },
    keywords: [
      { zh: '自然语言处理', ja: '自然言語処理', en: 'Natural Language Processing' },
      { zh: '常识推理与事实核查', ja: '常識推論・事実検証', en: 'Commonsense & Fact-Checking' },
      { zh: '可信大模型', ja: '信頼性LLM', en: 'Trustworthy LLMs' },
    ],
    acceptingMaster: true,
    acceptingPhd: true,
    englishSupervision: true,
    jlptRequirement: 'N2 / English OK',
    recentFundingJpyM: 175,
    labUrl: 'https://kentaro-inui.github.io/',
    researchmapUrl: buildResearchmapUrl(U.tohoku.name.ja, '乾 健太郎'),
    kakenUrl: buildKakenUrl(U.tohoku.name.ja, '乾 健太郎'),
    dataSourceLabel: { zh: '乾健太郎教授官方主页 · researchmap · KAKEN', ja: '乾健太郎教授公式HP・researchmap・KAKEN', en: 'Prof. Kentaro Inui Official Site · researchmap · KAKEN' },
    subTeams: [
      {
        id: 'team-th-inu-1',
        professorId: 'prof-th-inui',
        name: { zh: '常识推理与语言对齐方向', ja: '常識推論・言語アライメント班', en: 'Commonsense Reasoning & Alignment Track' },
        focus: { zh: '多语言价值观与文化语境对齐、隐含常识推断与可控文本生成', ja: '多言語文化文脈アライメント・暗黙常識推論・制御可能生成', en: 'Cross-Cultural Value Alignment & Implicit Commonsense Reasoning' },
        leadName: 'Reasoning & Alignment Group',
        members: buildCoreMembers('team-th-inu-1', [
          { name: '助教研究课题', role: 'assistant_prof', nat: 'JP', birthYear: 1991, birthplace: { zh: '北海道', ja: '北海道', en: 'Hokkaido' }, almaMater: { zh: '东北大学', ja: '東北大学', en: 'Tohoku Univ.' }, topic: { zh: '日语社会规范与语用偏见评测基准', ja: '日本語社会規範・語用バイアス評価ベンチマーク', en: 'Japanese Pragmatic Norms & Social Bias Benchmarks' } },
          { name: '博士研究课题 A', role: 'd2', nat: 'CN', birthYear: 1998, birthplace: { zh: '河南', ja: '中国・河南省', en: 'Henan' }, almaMater: { zh: '重点理工高校', ja: '海外重点大学', en: 'Research Univ.' }, topic: { zh: '跨语言知识迁移与持续预训练表征分析', ja: '言語横断知識転移と継続事前学習の内部解析', en: 'Cross-Lingual Knowledge Transfer in Continual Pretraining' } },
          { name: '修士研究课题 A', role: 'm2', nat: 'VN', birthYear: 2001, birthplace: { zh: '越南', ja: 'ベトナム', en: 'Vietnam' }, almaMater: { zh: '东南亚重点高校', ja: '東南アジア主要大学', en: 'Research Univ.' }, topic: { zh: '低资源亚洲语言检索增强推理框架', ja: '低資源アジア言語向け検索拡張推論（RAG）', en: 'RAG Reasoning for Low-Resource Asian Languages' } },
        ]),
      },
      {
        id: 'team-th-inu-2',
        professorId: 'prof-th-inui',
        name: { zh: '事实核查与幻觉审计方向', ja: '事実検証・ハルシネーション監査班', en: 'Fact Verification & Hallucination Audit Track' },
        focus: { zh: '细粒度证据溯源、长思维链忠实度验证与科学声明核查', ja: '細粒度根拠抽出・推論忠実性検証・科学的主張ファクトチェック', en: 'Fine-Grained Attribution, Reasoning Faithfulness & Claim Verification' },
        leadName: 'Factuality & Verification Group',
        members: buildCoreMembers('team-th-inu-2', [
          { name: '博士研究课题 B', role: 'd3', nat: 'CN', birthYear: 1997, birthplace: { zh: '湖南', ja: '中国・湖南省', en: 'Hunan' }, almaMater: { zh: '重点综合大学', ja: '海外主要大学', en: 'Research Univ.' }, topic: { zh: '基于内部表征探针的大模型幻觉早期预警', ja: '内部表現プローブによるハルシネーション早期検知', en: 'Internal-State Probing for Early Hallucination Detection' } },
          { name: '修士研究课题 B', role: 'm1', nat: 'JP', birthYear: 2002, birthplace: { zh: '岩手县', ja: '岩手県', en: 'Iwate' }, almaMater: { zh: '东北大学', ja: '東北大学', en: 'Tohoku Univ.' }, topic: { zh: '学术论文引用一致性自动审校代理', ja: '学術論文引用整合性の自動検証エージェント', en: 'Citation Faithfulness Verification Agents' } },
          { name: '研究生研究课题', role: 'research_student', nat: 'CN', birthYear: 2002, birthplace: { zh: '天津', ja: '中国・天津市', en: 'Tianjin' }, almaMater: { zh: '重点综合大学', ja: '海外主要大学', en: 'Research Univ.' }, topic: { zh: '长对话记忆冲突消解与事实更新', ja: '長期対話における記憶矛盾解消と知識更新', en: 'Memory Conflict Resolution & Knowledge Editing' } },
        ]),
      },
    ],
  },

  // 7. Osaka - IST / Computer Science — Shinji Kusumoto (楠本 真二)
  {
    id: 'prof-ou-kusumoto',
    universityId: U.osaka.id,
    universitySlug: 'osaka',
    universityName: U.osaka.name,
    majorId: 'maj-ou-ist',
    majorName: { zh: '计算机科学与智能系统', ja: 'コンピュータサイエンス専攻', en: 'Computer Science & Intelligent Systems' },
    graduateSchool: { zh: '信息科学研究科', ja: '情報科学研究科', en: 'Graduate School of IST' },
    fieldCategory: 'cs_ai',
    name: { zh: '楠本 真二', ja: '楠本 真二', en: 'Shinji Kusumoto' },
    title: { zh: '教授 · 信息科学研究科 计算机科学专攻', ja: '教授（情報科学研究科 コンピュータサイエンス専攻）', en: 'Professor of Computer Science (Software Engineering)' },
    email: OFFICIAL_CONTACT_NOTE,
    labName: { zh: '楠本研究室（软件设计学讲座 SDL）', ja: '楠本研究室（ソフトウェア設計学講座 SDL）', en: 'Kusumoto Software Design Laboratory (SDL)' },
    building: { zh: '吹田校区 信息科学研究科A栋', ja: '吹田キャンパス 情報科学研究科A棟', en: 'Suita Campus, IST Bldg. A' },
    researchFocus: {
      zh: '软件工程、自动程序修复（APR）、软件测试与代码仓库挖掘（MSR）',
      ja: 'ソフトウェア工学・自動プログラム修正・ソフトウェアテスト・開発履歴分析',
      en: 'Software Engineering, Automated Program Repair, Software Testing & Mining Software Repositories',
    },
    researchSummary: {
      zh: '楠本真二教授领导大阪大学信息科学研究科计算机科学专攻软件设计学讲座（SDL），在自动程序修复、代码克隆检测及 AI 辅助软件质量保障领域享誉国际。',
      ja: '大阪大学大学院情報科学研究科コンピュータサイエンス専攻にてソフトウェア設計学講座を主宰。自動プログラム修正、テスト自動化、開発履歴解析で国際的に高い実績を持つ。',
      en: 'Directs the Software Design Laboratory (SDL) in Osaka University’s Dept. of Computer Science, renowned globally for automated program repair, software testing, and repository mining.',
    },
    keywords: [
      { zh: '软件工程', ja: 'ソフトウェア工学', en: 'Software Engineering' },
      { zh: '自动程序修复', ja: '自動プログラム修正', en: 'Automated Program Repair' },
      { zh: '代码分析与测试', ja: 'コード解析・テスト', en: 'Program Analysis & Testing' },
    ],
    acceptingMaster: true,
    acceptingPhd: true,
    englishSupervision: true,
    jlptRequirement: 'N2 / English OK',
    recentFundingJpyM: 124,
    labUrl: 'https://sdl.ist.osaka-u.ac.jp/',
    researchmapUrl: buildResearchmapUrl(U.osaka.name.ja, '楠本 真二'),
    kakenUrl: buildKakenUrl(U.osaka.name.ja, '楠本 真二'),
    dataSourceLabel: { zh: '大阪大学楠本研究室（SDL）官网 · researchmap · KAKEN', ja: '阪大楠本研究室（SDL）公式HP・researchmap・KAKEN', en: 'OsakaU Kusumoto Lab (SDL) · researchmap · KAKEN' },
    subTeams: [
      {
        id: 'team-ou-kus-1',
        professorId: 'prof-ou-kusumoto',
        name: { zh: '自动程序修复与缺陷定位方向', ja: '自動プログラム修正・欠陥限局班', en: 'Automated Program Repair & Fault Localization Track' },
        focus: { zh: '结合程序分析与代码大模型的补丁自动生成与安全漏洞修复', ja: '静的解析とLLMを融合した自動パッチ生成・脆弱性修正', en: 'Hybrid Static-Analysis & LLM Patch Generation' },
        leadName: 'SDL Program Repair Group',
        members: buildCoreMembers('team-ou-kus-1', [
          { name: '助教研究课题', role: 'assistant_prof', nat: 'JP', birthYear: 1991, birthplace: { zh: '大阪府', ja: '大阪府', en: 'Osaka' }, almaMater: { zh: '大阪大学', ja: '大阪大学', en: 'The Univ. of Osaka' }, topic: { zh: '历史提交模式驱动的多块代码自动修复', ja: '変更履歴パターンに基づく自動バグ修正手法', en: 'History-Guided Multi-Hunk Program Repair' } },
          { name: '博士研究课题 A', role: 'd2', nat: 'CN', birthYear: 1998, birthplace: { zh: '重庆', ja: '中国・重慶市', en: 'Chongqing' }, almaMater: { zh: '重点理工高校', ja: '海外重点大学', en: 'Research Univ.' }, topic: { zh: '代码大模型补丁过拟合检测与语义验证', ja: 'LLM生成パッチの過学習検知と形式的検証', en: 'Detecting Overfitting in LLM-Generated Patches' } },
          { name: '修士研究课题 A', role: 'm2', nat: 'VN', birthYear: 2000, birthplace: { zh: '越南', ja: 'ベトナム', en: 'Vietnam' }, almaMater: { zh: '东南亚理工高校', ja: '東南アジア工科大学', en: 'Tech Univ.' }, topic: { zh: '开源生态供应链依赖漏洞影响范围分析', ja: 'OSSサプライチェーン脆弱性波及範囲の静的解析', en: 'Static Impact Analysis of OSS Vulnerabilities' } },
        ]),
      },
      {
        id: 'team-ou-kus-2',
        professorId: 'prof-ou-kusumoto',
        name: { zh: '软件测试与仓库挖掘方向', ja: 'ソフトウェアテスト・リポジトリマイニング班', en: 'Software Testing & Repository Mining Track' },
        focus: { zh: '代码克隆演化追踪、自动单元测试生成与技术债务量化评估', ja: 'コードクローン追跡・自動テスト生成・技術的負債定量化', en: 'Code Clone Evolution & Automated Test Generation' },
        leadName: 'SDL MSR & Testing Group',
        members: buildCoreMembers('team-ou-kus-2', [
          { name: '博士研究课题 B', role: 'd3', nat: 'JP', birthYear: 1997, birthplace: { zh: '京都府', ja: '京都府', en: 'Kyoto' }, almaMater: { zh: '大阪大学', ja: '大阪大学', en: 'The Univ. of Osaka' }, topic: { zh: '大规模代码库语义级代码克隆实时检测', ja: '大規模コードベースの意味的クローン高速検出', en: 'Scalable Semantic Code Clone Detection' } },
          { name: '修士研究课题 B', role: 'm2', nat: 'CN', birthYear: 2001, birthplace: { zh: '福建', ja: '中国・福建省', en: 'Fujian' }, almaMater: { zh: '重点综合大学', ja: '海外主要大学', en: 'Research Univ.' }, topic: { zh: '基于变异测试的神经网络软件可靠性评测', ja: 'ミューテーションテストによるAIソフトウェア品質評価', en: 'Mutation Testing for ML-Enabled Software' } },
          { name: '修士研究课题 C', role: 'm1', nat: 'KR', birthYear: 2002, birthplace: { zh: '韩国', ja: '韓国', en: 'South Korea' }, almaMater: { zh: '韩国理工高校', ja: '韓国理工系大学', en: 'Korean Tech Univ.' }, topic: { zh: 'Pull Request 代码审查意见自动质量分类', ja: 'コードレビューコメントの自動品質分析', en: 'Automated Quality Classification of Code Reviews' } },
        ]),
      },
    ],
  },
];
