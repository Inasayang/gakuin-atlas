import type { FieldCategory, LocalizedText, Major, NationalityCode } from '../shared/types';
import { makeNats } from './seedHelpers';
import { LOWER_TIER_UNIVERSITIES } from './seedLowerTierUniversities';

const LU = Object.fromEntries(LOWER_TIER_UNIVERSITIES.map((u) => [u.slug, u]));

type Row = [
  id: string,
  uniSlug: string,
  gs: [string, string, string],
  name: [string, string, string],
  field: FieldCategory,
  headcount: number,
  quota: number,
  applicants: number,
  admitted: number,
  enProg: boolean,
  note: [string, string, string],
  nats: [NationalityCode, number][],
  departmentUrl?: string,
];

const L = (a: [string, string, string]): LocalizedText => ({ zh: a[0], ja: a[1], en: a[2] });

const ROWS: Row[] = [
  ['maj-nit-cs', 'nitech', ['工学研究科', '工学研究科', 'Grad. School of Engineering'], ['信息工学与人工智能系统', '情報工学専攻', 'Computer Science & AI Systems'], 'cs_ai', 265, 78, 174, 82, true, ['数学+情报笔试+TOEIC+口试', '数学・情報専門筆記＋TOEIC＋口述', 'Math/CS Written + TOEIC + Oral'], [['JP', 216], ['CN', 32], ['VN', 7], ['OTHER', 10]], 'https://www.nitech.ac.jp/edu/'],
  ['maj-nit-mat', 'nitech', ['工学研究科', '工学研究科', 'Grad. School of Engineering'], ['生命应用化学与先进陶瓷材料', '生命・応用化学専攻', 'Applied Chemistry & Ceramics'], 'engineering', 310, 96, 168, 100, true, ['化学材料笔试+英语成绩', '化学系専門筆記＋英語スコア', 'Chemistry Written + English'], [['JP', 268], ['CN', 24], ['ID', 8], ['OTHER', 10]], 'https://www.nitech.ac.jp/edu/'],
  ['maj-kit-arch', 'kit', ['工艺科学研究科', '工芸科学研究科', 'Grad. School of Sci. & Tech.'], ['建筑学与工业设计科学', '建築学・デザイン学専攻', 'Architecture & Design Science'], 'humanities', 245, 74, 162, 78, true, ['作品集+建筑设计论述+面试', 'ポートフォリオ＋専門試験＋口述', 'Portfolio + Design Exam + Oral'], [['JP', 194], ['CN', 34], ['TH', 7], ['OTHER', 10]], 'https://www.d-lab.kit.ac.jp/'],
  ['maj-kit-inf', 'kit', ['工艺科学研究科', '工芸科学研究科', 'Grad. School of Sci. & Tech.'], ['信息工学与高分子纤维材料', '情報工学・繊維学専攻', 'Informatics & Fiber Materials'], 'cs_ai', 260, 80, 158, 84, true, ['数学+专业基础+TOEIC/TOEFL', '数学・専門基礎＋英語スコア', 'Math/Major Written + English'], [['JP', 220], ['CN', 24], ['VN', 7], ['OTHER', 9]], 'https://www.kit.ac.jp/edu_index/'],
  ['maj-kyt-cs', 'kyutech', ['信息工学府', '情報工学府', 'Grad. School of CS & Systems Eng.'], ['信息创成与人工智能工学', '情報創成工学専攻', 'Computer Science & Systems Eng.'], 'cs_ai', 340, 104, 204, 108, true, ['夏季一般入试或全英文信息硕士', '一般入試または英語学位コース', 'General Exam or English Master'], [['JP', 274], ['CN', 36], ['VN', 14], ['ID', 8], ['OTHER', 8]], 'https://www.iizuka.kyutech.ac.jp/'],
  ['maj-kyt-space', 'kyutech', ['工学府', '工学府', 'Grad. School of Engineering'], ['航天卫星与脑型生命体工学', '宇宙システム・生命体工学専攻', 'Space Systems & Brain-Inspired Eng.'], 'engineering', 290, 88, 164, 92, true, ['全英文卫星项目/一般工学选拔', '英語衛星選抜・一般入試', 'English Space Track / General'], [['JP', 226], ['CN', 26], ['ID', 14], ['IN', 10], ['OTHER', 14]], 'https://www.tobata.kyutech.ac.jp/'],
  ['maj-sau-se', 'saitama', ['理工学研究科', '理工学研究科', 'Grad. School of Sci. & Eng.'], ['数理电子信息与智能系统', '数理電子情報専攻', 'Math, Electronics & Informatics'], 'cs_ai', 290, 86, 184, 90, true, ['一般笔试+TOEIC/英语国际课程', '一般入試（筆記＋TOEIC）・英語選抜', 'General Exam + TOEIC / English'], [['JP', 226], ['CN', 42], ['VN', 10], ['OTHER', 12]], 'https://www.saitama-u.ac.jp/rikogaku/'],
  ['maj-sau-econ', 'saitama', ['人文社会科学研究科', '人文社会科学研究科', 'Grad. School of Humanities & Soc.'], ['经济经营与国际公共政策', '経済経営専攻', 'Economics & Public Policy'], 'economics', 225, 68, 158, 72, false, ['专业笔试+研究计划书+面试', '専門筆記＋研究計画書＋口述試問', 'Major Written + Proposal + Oral'], [['JP', 152], ['CN', 52], ['VN', 9], ['OTHER', 12]], 'https://hss.saitama-u.ac.jp/'],
  ['maj-niu-sci', 'niigata', ['自然科学研究科', '自然科学研究科', 'Grad. School of Sci. & Tech.'], ['电气信息与先进材料科学', '電気情報・材料生産システム専攻', 'Electrical/IT & Materials Eng.'], 'engineering', 340, 108, 196, 112, true, ['一般入试或外国人特别选拔', '一般入試・外国人留学生特別選抜', 'General or International Track'], [['JP', 284], ['CN', 36], ['VN', 9], ['OTHER', 11]], 'https://www.gs.niigata-u.ac.jp/'],
  ['maj-niu-med', 'niigata', ['医齿保健学研究科（原医齿学综合）', '医歯保健学研究科（旧・医歯学総合）', 'Grad. School of Med. & Health Sci.'], ['脑神经科学与转化医学', '医科学・脳神経科学専攻', 'Neuroscience & Translational Med.'], 'medicine_bio', 265, 82, 144, 84, true, ['生命科学/英语+脑研究所面试', '英語＋専門口述（脳研究所連携）', 'English + Neuroscience Oral'], [['JP', 216], ['CN', 30], ['ID', 8], ['OTHER', 11]], 'https://www.med.niigata-u.ac.jp/'],
  ['maj-shz-inf', 'shizuoka', ['综合科学技术研究科', '総合科学技術研究科', 'Grad. School of Integrated Sci.'], ['信息学与智能视觉工程', '情報学専攻', 'Informatics & Visual Computing'], 'cs_ai', 280, 86, 168, 90, true, ['一般入试或ABP全英文信息硕士', '一般入試・ABP英語コース', 'General or ABP English Track'], [['JP', 228], ['CN', 30], ['VN', 10], ['OTHER', 12]], 'https://www.inf.shizuoka.ac.jp/'],
  ['maj-shz-opt', 'shizuoka', ['综合科学技术研究科', '総合科学技術研究科', 'Grad. School of Integrated Sci.'], ['光电医工学与精密机械', '工学専攻（光電・機械）', 'Photonics & Precision Engineering'], 'engineering', 350, 108, 194, 112, true, ['数学+专业笔试+TOEIC/TOEFL', '数学・専門筆記＋英語スコア', 'Math/Major Written + English'], [['JP', 298], ['CN', 28], ['IN', 10], ['OTHER', 14]], 'https://www.eng.shizuoka.ac.jp/'],
  ['maj-shn-fib', 'shinshu', ['总合理工学研究科', '総合理工学研究科', 'Grad. School of Sci. & Tech.'], ['前沿纤维与纳米碳能源材料', '繊維学・ナノカーボン工学専攻', 'Fiber & Nanocarbon Engineering'], 'engineering', 330, 102, 186, 106, true, ['一般选拔/国际英语材料项目', '一般選抜・国際英語プログラム', 'General or International Track'], [['JP', 274], ['CN', 34], ['VN', 10], ['OTHER', 12]], 'https://www.shinshu-u.ac.jp/faculty/textiles/'],
  ['maj-shn-cs', 'shinshu', ['总合理工学研究科', '総合理工学研究科', 'Grad. School of Sci. & Tech.'], ['信息数理与智能电子系统', '工学専攻（電子情報システム）', 'Information Math & Electronics'], 'cs_ai', 295, 92, 174, 96, true, ['数学+计算机基础+英语成绩', '数学・情報基礎＋TOEIC/TOEFL', 'Math/CS Written + English'], [['JP', 246], ['CN', 30], ['ID', 8], ['OTHER', 11]], 'https://www.shinshu-u.ac.jp/graduate/scienceandtechnology/'],
  ['maj-sgu-ds', 'shiga', ['数据科学研究科', 'データサイエンス研究科', 'Grad. School of Data Science'], ['数据科学与商业智能统计', 'データサイエンス専攻', 'Data Science & Statistical AI'], 'cs_ai', 145, 44, 108, 48, true, ['统计/线代笔试+研究计划+面试', '統計・数理筆記＋研究計画＋口述', 'Stats/Math Exam + Proposal + Oral'], [['JP', 112], ['CN', 24], ['VN', 4], ['OTHER', 5]], 'https://www.ds.shiga-u.ac.jp/'],
  ['maj-sgu-econ', 'shiga', ['经济学研究科', '経済学研究科', 'Grad. School of Economics'], ['经济经营与区域金融分析', '経済学・経営学専攻', 'Economics & Regional Finance'], 'economics', 130, 40, 88, 42, false, ['经济学/经营学笔试+口试', '専門筆記＋研究計画書口述試問', 'Economics/Business Written + Oral'], [['JP', 96], ['CN', 26], ['KR', 4], ['OTHER', 4]], 'https://www.econ.shiga-u.ac.jp/'],
  ['maj-kmu-semi', 'kumamoto', ['自然科学教育部', '自然科学教育部', 'Grad. School of Sci. & Tech.'], ['半导体电子与信息电气工学', '情報電気・半導体デバイス専攻', 'Semiconductor Electronics & IT'], 'engineering', 340, 102, 198, 106, true, ['IJEP全英文理工课程/一般选拔', 'IJEP英語プログラム・一般選抜', 'IJEP English Track or General'], [['JP', 262], ['CN', 42], ['ID', 14], ['VN', 10], ['OTHER', 12]], 'https://www.fast.kumamoto-u.ac.jp/gsst/'],
  ['maj-kmu-med', 'kumamoto', ['医学/药学教育部', '医学・薬学教育部', 'Grad. School of Med. & Pharm.'], ['前沿生命医学与创药科学', '医科学・薬科学専攻', 'Frontier Medical & Pharm. Science'], 'medicine_bio', 280, 84, 152, 88, true, ['英语成绩+生命科学面试审查', '英語外部試験＋専門口述審査', 'English Score + Bioscience Oral'], [['JP', 216], ['CN', 36], ['TH', 10], ['ID', 8], ['OTHER', 10]], 'https://www.medphas.kumamoto-u.ac.jp/'],
  ['maj-ngu-tmgh', 'nagasaki', ['热带医学・全球健康研究科', '熱帯医学・グローバルヘルス研究科', 'School of Tropical Med. & Global Health'], ['全球健康、流行病学与热带医学', 'グローバルヘルス専攻（英語課程）', 'Global Health & Tropical Medicine'], 'medicine_bio', 155, 48, 104, 52, true, ['全英文书类+IELTS/TOEFL+线上面试', '英語書類審査＋オンライン面接', 'English Screening + Online Oral'], [['JP', 78], ['CN', 24], ['VN', 14], ['ID', 12], ['OTHER', 27]], 'https://www.tmgh.nagasaki-u.ac.jp/'],
  ['maj-ngu-ds', 'nagasaki', ['综合生产科学研究科', '総合生産科学研究科', 'Grad. School of Integrated Sci.'], ['信息数据科学与海洋环境工学', '情報データ科学・環境科学専攻', 'Info. Data & Marine Environment'], 'cs_ai', 265, 82, 152, 86, true, ['一般选拔/留学生特别选拔', '一般選抜・外国人留学生特別選抜', 'General or International Track'], [['JP', 218], ['CN', 28], ['VN', 9], ['OTHER', 10]], 'https://www.ist.nagasaki-u.ac.jp/'],
  ['maj-ske-st', 'seikei', ['理工学研究科', '理工学研究科', 'Grad. School of Sci. & Tech.'], ['理工学专攻（信息・机械・材料）', '理工学専攻（情報・機械・物質）', 'CS, Mechanical & Materials Science'], 'cs_ai', 215, 68, 138, 72, false, ['秋季/春季一般入试（专业+英语+口试）', '秋期・春期一般入試（専門＋英語）', 'Fall/Spring Exam + English + Oral'], [['JP', 184], ['CN', 22], ['KR', 4], ['OTHER', 5]], 'https://www.seikei.ac.jp/university/rikou/department/graduate/'],
  ['maj-ske-econ', 'seikei', ['经济经营研究科', '経済経営研究科', 'Grad. School of Econ. & Mgmt.'], ['现代经济学与企业经营管理', '経済経営専攻', 'Economics & Corporate Management'], 'economics', 110, 34, 78, 36, false, ['研究计划书+专业论述+导师面试', '研究計画書＋専門小論文＋面接', 'Proposal + Essay + Interview'], [['JP', 78], ['CN', 24], ['TW', 4], ['OTHER', 4]], 'https://www.seikei.ac.jp/university/keizai/department/graduate/'],
  ['maj-sjo-lit', 'seijo', ['文学研究科', '文学研究科', 'Grad. School of Arts & Lit.'], ['美学美术史、民俗文化与媒体传播', '美学美術史・日本常民文化専攻', 'Aesthetics, Art History & Folklore'], 'humanities', 135, 40, 94, 42, false, ['专业论述+外语+研究计划口试', '専門論文＋外国語＋研究計画口述', 'Major Essay + Language + Oral'], [['JP', 102], ['CN', 24], ['TW', 4], ['OTHER', 5]], 'https://www.seijo.ac.jp/graduate/falit-grad-school/'],
  ['maj-sjo-econ', 'seijo', ['经济学研究科', '経済学研究科', 'Grad. School of Economics'], ['应用经济学与金融产业研究', '経済学専攻', 'Applied Economics & Finance'], 'economics', 72, 22, 52, 24, false, ['经济学笔试+研究计划书面试', '経済学筆記＋研究計画面接', 'Economics Written + Proposal Oral'], [['JP', 52], ['CN', 15], ['KR', 3], ['OTHER', 2]], 'https://www.seijo.ac.jp/graduate/faeco-grad-school/'],
  ['maj-mgu-is', 'meijigakuin', ['国际学研究科', '国際学研究科', 'Grad. School of Int. Studies'], ['国际关系、全球和平与多文化社会', '国際学専攻（英語・日本語併設）', 'International Studies & Peace'], 'humanities', 120, 38, 92, 40, true, ['英语或日语论述+研究计划+面试', '英語または日本語論文＋口述試問', 'EN/JP Essay + Proposal + Oral'], [['JP', 82], ['CN', 24], ['KR', 5], ['OTHER', 9]], 'https://www.meijigakuin.ac.jp/academics/graduate/international/'],
  ['maj-mgu-psy', 'meijigakuin', ['心理学研究科', '心理学研究科', 'Grad. School of Psychology'], ['临床心理学与教育发展心理', '心理学専攻（臨床心理コース）', 'Clinical & Developmental Psych.'], 'humanities', 115, 34, 98, 36, false, ['心理学笔试+英语+临床面试', '心理学専門筆記＋英語＋面接', 'Psychology Written + English + Oral'], [['JP', 96], ['CN', 13], ['TW', 3], ['OTHER', 3]], 'https://www.meijigakuin.ac.jp/academics/graduate/psychology/'],
  ['maj-dku-lang', 'dokkyo', ['外国语学研究科', '外国語学研究科', 'Grad. School of Foreign Lang.'], ['应用语言学、日语教育与欧美文化', '英語学・ドイツ語学・日本語教育専攻', 'Applied Linguistics & JP Ed.'], 'humanities', 115, 36, 78, 38, true, ['语言学论述+外语+研究计划口试', '専門論文＋外国語＋研究計画口述', 'Linguistics Essay + Language + Oral'], [['JP', 84], ['CN', 22], ['KR', 4], ['OTHER', 5]], 'https://www.dokkyo.ac.jp/graduateschool/foreign_languages/'],
  ['maj-dku-econ', 'dokkyo', ['经济学研究科', '経済学研究科', 'Grad. School of Economics'], ['国际经济与企业经营政策', '経済学・経営学専攻', 'Int. Economics & Business Policy'], 'economics', 78, 24, 54, 26, false, ['研究计划书+专业笔试+口试', '研究計画書＋専門筆記＋面接', 'Proposal + Econ Written + Oral'], [['JP', 54], ['CN', 18], ['VN', 3], ['OTHER', 3]], 'https://www.dokkyo.ac.jp/graduateschool/economics/'],
  ['maj-kgu-lit', 'kokugakuin', ['文学研究科', '文学研究科', 'Grad. School of Letters'], ['日本文学、东亚史学与文化遗产考古', '日本文学・史学・神道学専攻', 'Japanese Lit., History & Archaeology'], 'humanities', 235, 70, 168, 74, false, ['文献解读笔试+专业论文+口述', '専門筆記・史料読解＋口述試問', 'Textual Analysis Exam + Oral'], [['JP', 198], ['CN', 26], ['TW', 5], ['OTHER', 6]], 'https://www.kokugakuin.ac.jp/education/fd/graduate/gsol'],
  ['maj-kgu-econ', 'kokugakuin', ['经济学/法学研究科', '経済学・法学研究科', 'Grad. School of Econ. & Law'], ['日本经济史、财政金融与民商法', '経済学・法学専攻', 'Economic History, Finance & Law'], 'economics', 110, 34, 78, 36, false, ['专业论述+外语/N1+面试', '専門論文＋外国語＋口述試問', 'Major Essay + Language + Oral'], [['JP', 84], ['CN', 19], ['KR', 4], ['OTHER', 3]], 'https://www.kokugakuin.ac.jp/education/fd/graduate/gsoe'],
  ['maj-msu-econ', 'musashi', ['经济学研究科', '経済学研究科', 'Grad. School of Economics'], ['现代金融、企业会计与经济分析', '経済学・経営学専攻', 'Finance, Accounting & Economics'], 'economics', 88, 28, 62, 30, false, ['小论文/专业笔试+导师一对一面试', '専門筆記＋研究計画口述試問', 'Major Written + Seminar Oral'], [['JP', 60], ['CN', 22], ['KR', 3], ['OTHER', 3]], 'https://www.musashi.ac.jp/graduate/economics/'],
  ['maj-msu-hum', 'musashi', ['人文科学研究科', '人文科学研究科', 'Grad. School of Humanities'], ['社会媒体学与欧亚比较文化', '社会学・欧米文化・日本文化専攻', 'Media Sociology & Culture'], 'humanities', 85, 26, 58, 28, false, ['研究计划书+专业论述+面试', '研究計画書＋専門論文＋面接', 'Proposal + Essay + Interview'], [['JP', 64], ['CN', 14], ['TW', 4], ['OTHER', 3]], 'https://www.musashi.ac.jp/graduate/humanities/'],
  ['maj-sit-cs', 'shibaura', ['理工学研究科', '理工学研究科', 'Grad. School of Eng. & Sci.'], ['电气电子信息与人工智能工学', '電気電子情報工学専攻', 'EE & Computer Science'], 'cs_ai', 420, 132, 292, 138, true, ['一般入试或Global Course全英文通道', '一般入試または英語Global Course', 'General or Global English Track'], [['JP', 332], ['CN', 48], ['VN', 16], ['ID', 12], ['OTHER', 12]], 'https://www.shibaura-it.ac.jp/faculty/graduate/'],
  ['maj-sit-arch', 'shibaura', ['理工学研究科', '理工学研究科', 'Grad. School of Eng. & Sci.'], ['建设建筑工学与机器人机械系统', '建設工学・機械制御システム専攻', 'Architecture & Robotics Systems'], 'engineering', 490, 152, 318, 158, true, ['建筑作品集/机械专业笔试+英语', '専門筆記・作品審査＋英語スコア', 'Major Exam / Portfolio + English'], [['JP', 402], ['CN', 46], ['ID', 16], ['TH', 12], ['OTHER', 14]], 'https://www.shibaura-it.ac.jp/faculty/graduate/'],
  ['maj-tcu-arch', 'tcu', ['总合理工学研究科', '総合理工学研究科', 'Grad. School of Integrative Sci.'], ['建筑都市设计与氢能源机械工学', '建築都市デザイン・機械専攻', 'Architecture & Hydrogen Mech.'], 'engineering', 290, 92, 174, 96, false, ['秋季/春季一般入试（专业/作品集+口试）', '秋期・春期一般入試（専門＋口述）', 'Fall/Spring Exam/Portfolio + Oral'], [['JP', 258], ['CN', 22], ['VN', 5], ['OTHER', 5]], 'https://www.tcu.ac.jp/academics/graduate/scienceandengineering/'],
  ['maj-tcu-inf', 'tcu', ['环境信息/总合理工学研究科', '環境情報学・情報専攻', 'Environmental & Info. Studies'], ['信息媒体与智慧城市数据工程', '情報専攻・環境情報学専攻', 'Info. Media & Smart City Data'], 'cs_ai', 245, 78, 154, 82, false, ['信息专业笔试+TOEIC+研究计划口试', '情報専門筆記＋TOEIC＋面接', 'CS Written + TOEIC + Oral'], [['JP', 212], ['CN', 23], ['TW', 5], ['OTHER', 5]], 'https://www.tcu.ac.jp/academics/graduate/environment/'],
  ['maj-tdu-cs', 'dendai', ['未来科学研究科', '未来科学研究科', 'Grad. School of Future Life'], ['信息媒体与网络安全系统', '情報メディア学・ロボティクス専攻', 'Info. Media, Security & Robotics'], 'cs_ai', 320, 102, 196, 106, false, ['数学+情报基础+TOEIC+面试', '数学・情報基礎筆記＋TOEIC＋面接', 'Math/CS Written + TOEIC + Oral'], [['JP', 278], ['CN', 28], ['VN', 7], ['OTHER', 7]], 'https://www.dendai.ac.jp/about/graduate/mirai_kagaku/'],
  ['maj-tdu-ee', 'dendai', ['工学研究科', '工学研究科', 'Grad. School of Engineering'], ['电气电子系统与智能控制工学', '電気電子工学・機械工学専攻', 'Electrical & Intelligent Control'], 'engineering', 310, 98, 178, 102, false, ['电路/电磁/控制笔试+英语成绩', '電気・機械専門筆記＋英語スコア', 'EE/Mech Written + English'], [['JP', 276], ['CN', 22], ['VN', 6], ['OTHER', 6]], 'https://www.dendai.ac.jp/about/graduate/kougaku/'],
  ['maj-kog-arch', 'kogakuin', ['工学研究科', '工学研究科', 'Grad. School of Engineering'], ['建筑学与都市抗震结构设计', '建築学専攻', 'Architecture & Seismic Design'], 'engineering', 235, 76, 152, 80, false, ['建筑笔试/作品集+新宿校区面试', '建築専門筆記・作品集＋口述', 'Architecture Exam/Portfolio + Oral'], [['JP', 204], ['CN', 22], ['TW', 4], ['OTHER', 5]], 'https://www.kogakuin.ac.jp/faculty/graduate_school/index.html'],
  ['maj-kog-cs', 'kogakuin', ['工学研究科', '工学研究科', 'Grad. School of Engineering'], ['信息学与智能交互计算', '情報学専攻', 'Informatics & Interactive Computing'], 'cs_ai', 215, 68, 142, 72, false, ['情报基础+数学+TOEIC+口试', '情報基礎・数学＋TOEIC＋面接', 'CS/Math Written + TOEIC + Oral'], [['JP', 184], ['CN', 21], ['VN', 5], ['OTHER', 5]], 'https://www.kogakuin.ac.jp/faculty/informatics/index.html'],
  ['maj-nhu-art', 'nihon', ['艺术学研究科（日艺）', '芸術学研究科', 'Grad. School of Art (Nichigei)'], ['映像艺术、视觉设计与造型美术', '映像芸術・造形芸術・デザイン専攻', 'Film, Visual Design & Fine Arts'], 'humanities', 240, 74, 204, 78, false, ['作品集/映像作品+研究计划+面试', 'ポートフォリオ・作品＋研究計画＋面接', 'Portfolio/Reel + Proposal + Oral'], [['JP', 162], ['CN', 62], ['KR', 6], ['TW', 5], ['OTHER', 5]], 'https://www.art.nihon-u.ac.jp/graduate/'],
  ['maj-nhu-st', 'nihon', ['理工学研究科', '理工学研究科', 'Grad. School of Sci. & Tech.'], ['建筑、航空宇宙与精密信息工学', '建築学・航空宇宙・精密情報専攻', 'Architecture, Aerospace & IT'], 'engineering', 720, 220, 448, 230, false, ['秋季/春季一般入试与留学生选拔', '秋期・春期一般入試・留学生選抜', 'Fall/Spring General / Intl. Exam'], [['JP', 612], ['CN', 78], ['VN', 12], ['OTHER', 18]], 'https://www.cst.nihon-u.ac.jp/'],
  ['maj-tyu-iniad', 'toyo', ['信息连携学研究科（INIAD）', '情報連携学研究科（INIAD）', 'Grad. School of INIAD'], ['计算机网络、AI与物联网创新', '情報連携学専攻（AI・IoT・CS）', 'AI, IoT & Computer Science'], 'cs_ai', 195, 62, 148, 66, true, ['CS基础审查+英语/日语研究计划答辩', 'CS基礎・研究計画＋口述（英語可）', 'CS Exam + EN/JP Oral Defense'], [['JP', 128], ['CN', 46], ['VN', 8], ['OTHER', 13]], 'https://www.iniad.org/academics/graduate/'],
  ['maj-tyu-econ', 'toyo', ['经济学/国际观光学研究科', '経済学・国際観光学研究科', 'Grad. School of Econ. & Tourism'], ['国际经济、公私合作与观光政策', '経済学・国際観光学専攻', 'Int. Economics & Tourism Policy'], 'economics', 235, 74, 168, 78, true, ['一般入试或全英文PPP/观光课程', '一般入試・英語学位コース', 'General or English PPP/Tourism'], [['JP', 156], ['CN', 56], ['KR', 8], ['OTHER', 15]], 'https://www.toyo.ac.jp/academics/gs/'],
  ['maj-kmz-hum', 'komazawa', ['人文科学研究科', '人文科学研究科', 'Grad. School of Humanities'], ['临床心理学、都市地理与社会学', '心理学・地理学・社会学専攻', 'Clinical Psych., Geography & Soc.'], 'humanities', 155, 48, 112, 50, false, ['专业笔试+外语+研究计划口试', '専門筆記＋外国語＋研究計画面接', 'Major Written + Language + Oral'], [['JP', 124], ['CN', 24], ['TW', 3], ['OTHER', 4]], 'https://www.komazawa-u.ac.jp/academics/graduate/humanities/'],
  ['maj-kmz-com', 'komazawa', ['商学/经济学研究科', '商学・経済学研究科', 'Grad. School of Commerce & Econ.'], ['现代商学、会计学与流通经营', '商学・経済学専攻', 'Commerce, Accounting & Business'], 'economics', 110, 34, 76, 36, false, ['商学/经济学笔试+留学生面试', '専門筆記＋外国人留学生口述試問', 'Business Written + Intl. Oral'], [['JP', 76], ['CN', 26], ['KR', 4], ['OTHER', 4]], 'https://www.komazawa-u.ac.jp/academics/graduate/commerce/'],
  ['maj-sns-econ', 'senshu', ['经济学/商学研究科', '経済学・商学研究科', 'Grad. School of Econ. & Commerce'], ['公共经济、企业财务与会计实务', '経済学・商学・会計学専攻', 'Public Econ., Finance & Accounting'], 'economics', 185, 58, 132, 62, false, ['专业论述+研究计划+神田面试', '専門論文＋研究計画＋口述（神田）', 'Major Essay + Proposal + Oral'], [['JP', 132], ['CN', 42], ['KR', 5], ['OTHER', 6]], 'https://www.senshu-u.ac.jp/education/graduate/'],
  ['maj-sns-net', 'senshu', ['文学/社会知性开发课程', '文学・ネットワーク情報課程', 'Humanities & Network Info.'], ['社会信息、媒体传播与心理学', '社会学・心理学・情報文化専攻', 'Social Info., Media & Psychology'], 'humanities', 120, 38, 84, 40, false, ['秋季/春季一般入试与留学生选拔', '秋期・春期一般入試・留学生選抜', 'Fall/Spring General / Intl. Track'], [['JP', 92], ['CN', 22], ['VN', 3], ['OTHER', 3]], 'https://www.senshu-u.ac.jp/education/graduate/'],
  ['maj-ksu-cs', 'kyotosangyo', ['前沿信息学研究科', '先端情報学研究科', 'Grad. School of Frontier Informatics'], ['人工智能、网络计算与信息安全', '先端情報学専攻', 'AI, Network Computing & Security'], 'cs_ai', 145, 46, 96, 48, false, ['情报基础笔试+TOEIC+研究计划口试', '情報基礎筆記＋TOEIC＋面接', 'CS Written + TOEIC + Oral'], [['JP', 118], ['CN', 20], ['VN', 3], ['OTHER', 4]], 'https://www.kyoto-su.ac.jp/faculty/ise/'],
  ['maj-ksu-sci', 'kyotosangyo', ['理学/生命科学研究科', '理学・生命科学研究科', 'Grad. School of Sci. & Life Sci.'], ['天体物理学与前沿分子生命科学', '物理学（宇宙物理）・生命科学専攻', 'Astrophysics & Molecular Biology'], 'science', 140, 44, 84, 46, false, ['物理/生命科学笔试+英语+口试', '専門筆記＋英語＋口頭試問', 'Science Written + English + Oral'], [['JP', 120], ['CN', 14], ['KR', 3], ['OTHER', 3]], 'https://www.kyoto-su.ac.jp/faculty/sc/'],
  ['maj-knd-st', 'kindai', ['总合理工学研究科', '総合理工学研究科', 'Grad. School of Sci. & Eng.'], ['电子信息、智能机械与能源材料', 'エレクトロニクス・メカニックス専攻', 'Electronics, Robotics & Materials'], 'engineering', 460, 146, 298, 152, true, ['秋季/春季一般入试与留学生选拔', '秋期・春期一般入試・留学生選抜', 'Fall/Spring General / Intl. Track'], [['JP', 392], ['CN', 46], ['VN', 10], ['OTHER', 12]], 'https://www.kindai.ac.jp/science-engineering/'],
  ['maj-knd-agr', 'kindai', ['农学研究科', '農学研究科', 'Grad. School of Agriculture'], ['水产养殖生物与食品营养生命科学', '水産学・応用生命化学専攻', 'Aquaculture & Food Bioscience'], 'medicine_bio', 255, 80, 162, 84, true, ['农学/生命科学笔试+英语+面试', '専門筆記＋英語＋面接（奈良）', 'Bioscience Written + English + Oral'], [['JP', 214], ['CN', 26], ['ID', 7], ['OTHER', 8]], 'https://www.kindai.ac.jp/agriculture/'],
  ['maj-kon-first', 'konan', ['前沿科学研究科（FIRST）', 'フロンティアサイエンス研究科', 'Grad. School of FIRST'], ['生命化学与纳米生物器件', '生命化学専攻', 'Nanobiochemistry & Bio-Devices'], 'science', 115, 36, 68, 38, false, ['化学/生物基础+英语+研究计划面试', '専門筆記＋英語＋口述試問', 'Chem/Bio Exam + English + Oral'], [['JP', 102], ['CN', 9], ['KR', 2], ['OTHER', 2]], 'https://www.konan-u.ac.jp/faculty/first/'],
  ['maj-kon-cs', 'konan', ['自然科学研究科', '自然科学研究科', 'Grad. School of Natural Science'], ['智能信息科学与应用数理', '知能情報学専攻', 'Intelligence & Informatics'], 'cs_ai', 130, 42, 82, 44, false, ['情报基础笔试+TOEIC+面试', '情報専門筆記＋TOEIC＋面接', 'CS Written + TOEIC + Oral'], [['JP', 108], ['CN', 16], ['TW', 3], ['OTHER', 3]], 'https://www.konan-u.ac.jp/faculty/ii/'],
  ['maj-ryu-st', 'ryukoku', ['先端理工学研究科', '先端理工学研究科', 'Grad. School of Advanced Sci.'], ['数理信息、电子与环境生态工学', '数理・情報科学・電子情報通信課程', 'Math Informatics & Electronics'], 'cs_ai', 235, 76, 148, 80, false, ['秋季/春季一般入试（濑田校区）', '秋期・春期一般入試（瀬田）', 'Fall/Spring Exam (Seta Campus)'], [['JP', 194], ['CN', 30], ['VN', 5], ['OTHER', 6]], 'https://www.rikou.ryukoku.ac.jp/'],
  ['maj-ryu-lit', 'ryukoku', ['文学/政策学研究科', '文学・政策学研究科', 'Grad. School of Letters & Policy'], ['佛教学、东亚史与地域公共政策', '仏教学・東洋史学・政策学専攻', 'Buddhist Studies, History & Policy'], 'humanities', 225, 68, 154, 72, false, ['文献/政策论文笔试+研究计划口试', '専門筆記・研究計画＋口述試問', 'Textual/Policy Essay + Oral'], [['JP', 166], ['CN', 44], ['TW', 7], ['OTHER', 8]], 'https://www.let.ryukoku.ac.jp/'],
];

export const LOWER_TIER_MAJORS: Major[] = ROWS.map(
  ([id, uniSlug, gs, name, field, headcount, quota, applicants, admitted, enProg, note, nats, departmentUrl]) => {
    const uni = LU[uniSlug];
    const jp = nats.find(([c]) => c === 'JP')?.[1] ?? 0;
    const intlPct = Math.round(((headcount - jp) / headcount) * 1000) / 10;
    return {
      id,
      universityId: uni.id,
      universitySlug: uni.slug,
      universityName: uni.name,
      graduateSchool: L(gs),
      name: L(name),
      fieldCategory: field,
      headcount,
      quota,
      applicants,
      admitted,
      acceptanceRatio: Math.round((applicants / admitted) * 100) / 100,
      internationalPct: intlPct,
      englishProgram: enProg,
      departmentUrl: departmentUrl ?? uni.officialUrl,
      admissionGuideUrl: uni.admissionsUrl,
      dataSourceLabel: {
        zh: `${uni.name.zh}大学院公式入试统计`,
        ja: `${uni.name.ja}大学院 公式入試統計`,
        en: `${uni.name.en} Graduate Admissions Statistics`,
      },
      examNote: L(note),
      nationalities: makeNats(nats),
    };
  }
);
