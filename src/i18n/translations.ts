import type { FieldCategory, Locale, MemberRole, OwnershipType, UniversityTier } from '../shared/types';

export interface UIStrings {
  brand: string;
  nav: {
    universities: string;
    map: string;
    majors: string;
    professors: string;
    compare: string;
  };
  theme: {
    toDark: string;
    toLight: string;
  };
  furigana: {
    label: string;
    shortLabel: string;
    turnOn: string;
    turnOff: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    ctaExplore: string;
    ctaMap: string;
    ctaLabs: string;
    metricUniversities: string;
    metricGradStudents: string;
    metricAvgRatio: string;
    metricLabsMembers: string;
  };
  filters: {
    searchUniversitiesPlaceholder: string;
    searchMajorsPlaceholder: string;
    searchProfessorsPlaceholder: string;
    allRegions: string;
    allOwnership: string;
    allUniversities: string;
    allFields: string;
    allNationalities: string;
    englishOnly: string;
    acceptingOnly: string;
    sortLabel: string;
    sortTier: string;
    sortFounded: string;
    sortRatioAsc: string;
    sortRatioDesc: string;
    sortStudentsDesc: string;
    sortIntlDesc: string;
    resetFilters: string;
    resultsCount: (n: number) => string;
    prevPage: string;
    nextPage: string;
    pageInfo: (page: number, totalPages: number) => string;
    loadMore: (remaining: number) => string;
  };
  university: {
    founded: string;
    gradStudents: string;
    master: string;
    doctoral: string;
    applicants: string;
    admitted: string;
    acceptanceRatio: string;
    admissionRate: string;
    intlShare: string;
    tuition: string;
    theRank: string;
    usNewsRank: string;
    csRank: string;
    qsRank: string;
    unranked: string;
    majorsCount: string;
    professorsCount: string;
    nationalityDistribution: string;
    examTracks: string;
    threeYearTrend: string;
    viewDetail: string;
    addCompare: string;
    inCompare: string;
    backToDirectory: string;
    affiliatedMajors: string;
    affiliatedProfessors: string;
    annualApplicantsAdmitted: string;
    officialScaleSummary: (gradSchools: number, majors: number, faculty: number) => string;
    indexedSampleSummary: (majors: number, labs: number) => string;
    fullFacultyDirectory: string;
    coverageNote: (indexedMajors: number, totalMajors: number, indexedLabs: number, totalFaculty: number) => string;
    majorsCoverageBadge: (indexed: number, total: number) => string;
    labsCoverageBadge: (indexed: number, faculty: number) => string;
    noCuratedLabsNote: (facultyCount: number) => string;
  };
  major: {
    graduateSchool: string;
    majorName: string;
    headcount: string;
    quota: string;
    applicantsAdmitted: string;
    ratio: string;
    intlShare: string;
    englishTrack: string;
    yes: string;
    japaneseTrack: string;
    examNotes: string;
    nationalityMix: string;
    viewUniversity: string;
  };
  professor: {
    researchFocus: string;
    subTeamsCount: (n: number) => string;
    membersCount: (n: number) => string;
    intlCount: (n: number, pct: number) => string;
    englishOk: string;
    acceptingMaster: string;
    acceptingPhd: string;
    jlpt: string;
    funding: string;
    inspectLab: string;
    backToLabs: string;
    closeInspector: string;
    subTeamsTitle: string;
    subTeamsShort: string;
    totalMembersLabel: string;
    teamLead: string;
    teamFocus: string;
    memberRoster: string;
    colName: string;
    colRole: string;
    colNationality: string;
    colBirth: string;
    colAlmaMater: string;
    colTopic: string;
    labNationalityStats: string;
    labBirthYearStats: string;
    avgBirthYear: string;
    allTeams: string;
    building: string;
    email: string;
  };
  compare: {
    title: string;
    subtitle: string;
    emptyTitle: string;
    emptyDesc: string;
    browseUniversities: string;
    browseProfessors: string;
    universitiesSection: string;
    professorsSection: string;
    remove: string;
    clearAll: string;
    maxLimitNotice: string;
  };
  competition: {
    high: string;
    medium: string;
    moderate: string;
  };
  states: {
    loading: string;
    errorTitle: string;
    retry: string;
    emptyTitle: string;
    emptyDesc: string;
  };
  footer: {
    note: string;
    scope: string;
    sourcesHeading: string;
    disclaimer: string;
  };
  sources: {
    officialSite: string;
    officialLogo: string;
    admissionsPortal: string;
    officialStats: string;
    departmentSite: string;
    admissionGuide: string;
    labPortal: string;
    researchmap: string;
    kaken: string;
    dataSourcePrefix: string;
    updatedPrefix: string;
    labSourceDisclaimer: string;
  };
  map: {
    eyebrow: string;
    title: string;
    subtitle: string;
    modeLabel: string;
    modeAll: string;
    modeUniversity: string;
    modeGraduate: string;
    badgeUniversity: string;
    badgeGraduate: string;
    badgeBoth: string;
    searchPlaceholder: string;
    visibleCount: (shown: number, total: number) => string;
    legendTitle: string;
    legendUniversityDesc: string;
    legendGraduateDesc: string;
    zoomHint: string;
    resetView: string;
    directoryTitle: string;
    backToList: string;
    openFullDossier: string;
    openInGoogleMaps: string;
    campusCoords: string;
    gradSchoolsSection: string;
    labsSection: string;
    selectPrompt: string;
    loadErrorTitle: string;
    loadErrorDesc: string;
    missingKeyTitle: string;
    missingKeyDesc: string;
  };
  fields: Record<FieldCategory, string>;
  roles: Record<MemberRole, string>;
  tiers: Record<UniversityTier | 'all', string>;
  ownership: Record<OwnershipType, string>;
}

export const TRANSLATIONS: Record<Locale, UIStrings> = {
  zh: {
    brand: 'Gakuin Atlas',
    nav: {
      universities: '院校检索',
      map: '日本地图',
      majors: '专业与报录比',
      professors: '导师与研究室',
      compare: '对比工作台',
    },
    theme: {
      toDark: '切换至深色模式',
      toLight: '切换至浅色模式',
    },
    furigana: {
      label: '振假名',
      shortLabel: '振假名',
      turnOn: '开启日语振假名',
      turnOff: '关闭日语振假名',
    },
    hero: {
      eyebrow: '全日本大学院情报档案 · 文部科学省（MEXT）全 670 所有大学院高校完整收录',
      title: '精准检索全日本 670 所大学院梯队、报录比与导师团队全貌',
      subtitle:
        '完整收录全日本所有开设大学院的 670 所国立（85所）、公立（90所）与私立及专门职大学（495所）。从旧帝大、早庆、MARCH 到全国地方国公立、先端大学院大学与私立研究科，一站检索报录比、官方定员与研究团队档案。',
      ctaExplore: '检索全部 670 所高校',
      ctaMap: '全日本地图视图',
      ctaLabs: '浏览导师与团队',
      metricUniversities: '覆盖全日本有大学院高校',
      metricGradStudents: '在籍大学院生总规模',
      metricAvgRatio: '全国平均参考报录比',
      metricLabsMembers: '深度解析导师 / 团队成员',
    },
    filters: {
      searchUniversitiesPlaceholder: '搜索任意日本大学名称、城市或地区（如：东京大学、奈良先端、筑波、早稻田、冲绳）...',
      searchMajorsPlaceholder: '搜索研究科、专业名称、大学（如：计算机、建筑、经济学、医学）...',
      searchProfessorsPlaceholder: '搜索导师姓名、研究方向、子团队、成员出生地或国籍...',
      allRegions: '全部地区',
      allOwnership: '全部性质',
      allUniversities: '全部 670 所高校',
      allFields: '全部学科领域',
      allNationalities: '全部成员国籍',
      englishOnly: '支持英文授课/指导',
      acceptingOnly: '开放招生中',
      sortLabel: '排序方式',
      sortTier: '按院校梯队',
      sortFounded: '按创校年份',
      sortRatioAsc: '报录比从低到高',
      sortRatioDesc: '报录比从高到低',
      sortStudentsDesc: '在籍人数从高到低',
      sortIntlDesc: '留学生占比从高到低',
      resetFilters: '重置筛选',
      resultsCount: (n) => `共检索到 ${n} 条记录`,
      prevPage: '上一页',
      nextPage: '下一页',
      pageInfo: (page, totalPages) => `第 ${page} / ${totalPages} 页`,
      loadMore: (remaining) => `加载更多（剩余 ${remaining} 所）`,
    },
    university: {
      founded: '创校',
      gradStudents: '在籍大学院生',
      master: '修士',
      doctoral: '博士',
      applicants: '年度志願者',
      admitted: '年度合格者',
      acceptanceRatio: '综合报录比',
      admissionRate: '录取率',
      intlShare: '留学生占比',
      tuition: '参考学费/年',
      theRank: 'THE 泰晤士世界排名',
      usNewsRank: 'U.S. News 世界排名',
      csRank: 'CSRankings',
      qsRank: 'QS 世界排名',
      unranked: '未上榜',
      majorsCount: '收录专攻',
      professorsCount: '收录研究室',
      nationalityDistribution: '大学院生国籍构成',
      examTracks: '主要入学考核通道',
      threeYearTrend: '近三年报录比趋势（2024–2026）',
      viewDetail: '查看院校与专业详情',
      addCompare: '加入对比',
      inCompare: '已加入对比',
      backToDirectory: '返回院校检索列表',
      affiliatedMajors: '重点研究科与专攻报录比',
      affiliatedProfessors: '本校精录导师与研究团队',
      annualApplicantsAdmitted: '报考 / 合格人数',
      officialScaleSummary: (gs, m, f) => `全校规模：${gs} 研究科 · ${m} 专攻 · 约 ${f.toLocaleString()} 名教员`,
      indexedSampleSummary: (m, l) => `本站精录详档：${m} 代表专攻 · ${l} 深度研究室`,
      fullFacultyDirectory: '官方全校教员目录 (researchmap)',
      coverageNote: (im, tm, il, tf) =>
        `以下展示本站深度结构化的 ${im} 个代表性专攻（全校共约 ${tm} 个专攻）与 ${il} 个详录研究团队（全校大学院教员约 ${tf.toLocaleString()} 名）。检索全校所有研究室请使用右侧官方目录入口。`,
      majorsCoverageBadge: (i, t) => `精录 ${i} / 全校约 ${t} 专攻`,
      labsCoverageBadge: (i, f) => `精录 ${i} 团队 / 全校约 ${f.toLocaleString()} 教员`,
      noCuratedLabsNote: (facultyCount) =>
        `该校预计拥有约 ${facultyCount.toLocaleString()} 位大学院相关教研人员，暂未收录站内研究室小组样例。您可直接通过下方官方 researchmap 教员名录或学校官网检索全部导师与研究室。`,
    },
    major: {
      graduateSchool: '所属研究科',
      majorName: '专业 / 专攻',
      headcount: '在籍人数',
      quota: '募集定员',
      applicantsAdmitted: '报考 / 合格',
      ratio: '报录比',
      intlShare: '国际生占比',
      englishTrack: '英文通道',
      yes: '支持英文项目',
      japaneseTrack: '日语主修',
      examNotes: '考核形式备注',
      nationalityMix: '专业国籍分布',
      viewUniversity: '进入院校',
    },
    professor: {
      researchFocus: '核心研究方向',
      subTeamsCount: (n) => `${n} 个研究子团队`,
      membersCount: (n) => `共 ${n} 名成员`,
      intlCount: (n, pct) => `国际成员 ${n} 人 (${pct}%)`,
      englishOk: '支持全英文指导',
      acceptingMaster: '招收修士',
      acceptingPhd: '招收博士',
      jlpt: '语言要求',
      funding: '近三年科研经费',
      inspectLab: '展开团队与成员档案',
      backToLabs: '返回导师检索',
      closeInspector: '关闭档案视图',
      subTeamsTitle: '下属研究团队架构',
      subTeamsShort: '研究子团队',
      totalMembersLabel: '团队总人数',
      teamLead: '小组负责人',
      teamFocus: '子方向聚焦',
      memberRoster: '团队成员详细名录（国籍 · 出生 · 出身校）',
      colName: '成员姓名',
      colRole: '身份/学年',
      colNationality: '国籍',
      colBirth: '出生年份与出生地',
      colAlmaMater: '出身大学',
      colTopic: '当前研究课题',
      labNationalityStats: '研究室成员国籍分布',
      labBirthYearStats: '成员出生年份分布',
      avgBirthYear: '成员平均出生年份',
      allTeams: '全部团队成员',
      building: '研究室位置',
      email: '联系邮箱',
    },
    compare: {
      title: '院校与研究室横向对比',
      subtitle: '将最多 3 所院校或 3 个导师研究室并排对照，直观评估报录比、招生规模、国籍生态与团队结构。',
      emptyTitle: '尚未添加对比对象',
      emptyDesc: '请在“院校检索”或“导师与研究室”页面点击“加入对比”，即可在此并排分析关键指标。',
      browseUniversities: '去选择日本院校',
      browseProfessors: '去选择导师研究室',
      universitiesSection: '院校关键指标对比',
      professorsSection: '导师与研究室团队对比',
      remove: '移除',
      clearAll: '清空对比列表',
      maxLimitNotice: '每类最多同时对比 3 项，请先移除一项再添加。',
    },
    competition: {
      high: '高竞争',
      medium: '中等竞争',
      moderate: '相对温和',
    },
    states: {
      loading: '正在加载日本大学院数据...',
      errorTitle: '数据获取失败，请检查服务连接后重试',
      retry: '重新加载',
      emptyTitle: '未找到符合当前筛选条件的记录',
      emptyDesc: '尝试放宽报录比限制、切换梯队/学科领域或清空关键词。',
    },
    footer: {
      note: 'Gakuin Atlas · 学院图鉴 — 全日本 670 所大学院招生与研究室结构化情报平台',
      scope: '当前完整收录日本文部科学省（MEXT）令和7年度全部 670 所设大学院高校：国立 85 所 / 公立 90 所 / 私立及专门职 495 所',
      sourcesHeading: '权威公开数据来源与官方检索入口',
      disclaimer: '注：全国院校清单与研究科/专攻定员依据文部科学省（MEXT）令和7年度全国大学一览、各大学官方统计年鉴及 JASSO 公开数据整理；具体报考日程与募集定员请以各研究科官网最新《募集要项》为准。',
    },
    sources: {
      officialSite: '大学官网',
      officialLogo: '官方校徽',
      admissionsPortal: '大学院入试',
      officialStats: '公式统计来源',
      departmentSite: '研究科官网',
      admissionGuide: '募集要项',
      labPortal: '研究科/研究室入口',
      researchmap: 'researchmap 档案',
      kaken: 'KAKEN 科研课题',
      dataSourcePrefix: '数据来源',
      updatedPrefix: '统计周期',
      labSourceDisclaimer: '研究方向与团队架构参考公开研究科页面、researchmap 及 KAKEN 课题记录整理；成员样本明细用于展示团队构成特征，套磁前请通过官网核实最新在籍与招生情况。',
    },
    map: {
      eyebrow: '全日本 670 所高校与大学院地理分布图 · 实时交互定位',
      title: '从全日本地图俯瞰全部 670 所有大学院大学坐标亮点',
      subtitle:
        '完整标绘北海道至冲绳 47 个都道府县全部 670 所设大学院高校主校区与研究科集群。支持按梯队、国立/公立/私立性质与地域一键筛选，自由切换“大学亮点 / 大学院亮点”视图。',
      modeLabel: '地图亮点模式',
      modeAll: '大学 + 大学院',
      modeUniversity: '大学坐标亮点',
      modeGraduate: '大学院 / 研究科亮点',
      badgeUniversity: '大学',
      badgeGraduate: '大学院',
      badgeBoth: '大学・大学院',
      searchPlaceholder: '定位大学、城市或地区（如：东京大学、京都、早稻田）...',
      visibleCount: (shown, total) => `地图显示 ${shown} / ${total} 处亮点`,
      legendTitle: '亮点图例与梯队色标',
      legendUniversityDesc: '实心光点 = 大学主校区（颜色对应院校梯队）',
      legendGraduateDesc: '双环脉冲 = 大学院规模与报录比热点',
      zoomHint: '放大至城市圈可自动展开各校名称标牌',
      resetView: '回到全日本',
      directoryTitle: '地图坐标目录（点击快速飞抵）',
      backToList: '返回坐标列表',
      openFullDossier: '进入完整院校与大学院详情',
      openInGoogleMaps: '在 Google 地图中打开',
      campusCoords: '主校区经纬度',
      gradSchoolsSection: '该校大学院重点专攻',
      labsSection: '该校收录导师与研究室',
      selectPrompt: '点击地图上任意亮点或下方院校，即可查看该校大学与大学院档案',
      loadErrorTitle: '地图加载失败',
      loadErrorDesc: '无法连接地图服务，请检查网络或 API 密钥配置后刷新重试。',
      missingKeyTitle: '尚未配置地图密钥',
      missingKeyDesc: '请先在项目环境变量中配置 Google Maps API 密钥后查看实时地图。',
    },
    fields: {
      cs_ai: '信息与人工智能',
      engineering: '工学与机械材料',
      science: '基础理学与数学',
      economics: '经济与金融计量',
      medicine_bio: '医学与生命农学',
      humanities: '设计与人文社科',
    },
    roles: {
      associate_prof: '准教授',
      assistant_prof: '助教',
      postdoc: '博士后 (PD)',
      d3: '博士三年级 (D3)',
      d2: '博士二年级 (D2)',
      d1: '博士一年级 (D1)',
      m2: '修士二年级 (M2)',
      m1: '修士一年级 (M1)',
      research_student: '研究生 (旁听预科)',
    },
    tiers: {
      all: '全部梯队',
      teidai: '旧帝大',
      top_national: '一工神・上位国公立',
      sokeijori: '早庆上理',
      kankandoritsu: '关关同立',
      march: 'MARCH',
      regional_national: '5S・地方国立',
      seiseimeigaku: '成成明学・四工大',
      nittokomasen: '日东驹专・产近甲龙',
      national_other: '其他国立・大学院大',
      public_uni: '公立大学',
      private_uni: '其他私立・专门职',
    },
    ownership: {
      national: '国立',
      public: '公立',
      private: '私立',
    },
  },
  ja: {
    brand: 'Gakuin Atlas',
    nav: {
      universities: '大学検索',
      map: '全国マップ',
      majors: '専攻・倍率',
      professors: '教員・研究室',
      compare: '比較ボード',
    },
    theme: {
      toDark: 'ダークモードに切替',
      toLight: 'ライトモードに切替',
    },
    furigana: {
      label: 'ふりがな',
      shortLabel: 'かな',
      turnOn: 'ふりがな表示をオンにする',
      turnOff: 'ふりがな表示をオフにする',
    },
    hero: {
      eyebrow: '日本全国大学院アーカイブ・文部科学省 令和7年度 全670大学院設置大学網羅',
      title: '日本全国 670 大学の大学院・倍率・専攻・指導教員を立体的に検索',
      subtitle:
        '文部科学省「令和7年度全国大学一覧」に基づき、大学院を設置する全国の国立85校・公立90校・私立495校（計670校）を完全収録。旧帝大・早慶・MARCHから先端大学院大学・地方国公立・専門職大学院まで横断検索できます。',
      ctaExplore: '全国 670 大学を検索',
      ctaMap: '日本全国マップで見る',
      ctaLabs: '指導教員・研究室を見る',
      metricUniversities: '収録大学院設置大学数',
      metricGradStudents: '大学院在籍学生総数',
      metricAvgRatio: '全国平均参考倍率',
      metricLabsMembers: '収録研究室 / メンバー数',
    },
    filters: {
      searchUniversitiesPlaceholder: '大学名・都市・地域で検索（例：東京大学、奈良先端、筑波、早稲田、沖縄）...',
      searchMajorsPlaceholder: '研究科・専攻・大学名で検索（例：コンピュータ、建築、経済、医学）...',
      searchProfessorsPlaceholder: '教員名・研究キーワード・研究班・メンバー出身地で検索...',
      allRegions: '全地域',
      allOwnership: '全設置区分',
      allUniversities: '全 670 大学',
      allFields: '全研究分野',
      allNationalities: '全国籍',
      englishOnly: '英語指導・英語コース対応',
      acceptingOnly: '学生募集中',
      sortLabel: '並び替え',
      sortTier: '大学群・梯隊順',
      sortFounded: '創立年順',
      sortRatioAsc: '倍率が低い順',
      sortRatioDesc: '倍率が高い順',
      sortStudentsDesc: '大学院生数が多い順',
      sortIntlDesc: '留学生比率が高い順',
      resetFilters: '条件をリセット',
      resultsCount: (n) => `${n} 件のデータが該当`,
      prevPage: '前のページ',
      nextPage: '次のページ',
      pageInfo: (page, totalPages) => `${page} / ${totalPages} ページ`,
      loadMore: (remaining) => `さらに表示（残り ${remaining} 校）`,
    },
    university: {
      founded: '創立',
      gradStudents: '大学院在籍者数',
      master: '修士課程',
      doctoral: '博士課程',
      applicants: '年間志願者数',
      admitted: '年間合格者数',
      acceptanceRatio: '実質倍率',
      admissionRate: '合格率',
      intlShare: '留学生比率',
      tuition: '年間授業料目安',
      theRank: 'THE世界順位',
      usNewsRank: 'U.S. News世界順位',
      csRank: 'CSRankings',
      qsRank: 'QS世界順位',
      unranked: 'ランク外',
      majorsCount: '収録専攻',
      professorsCount: '収録研究室',
      nationalityDistribution: '大学院生 国籍構成',
      examTracks: '主な入試区分',
      threeYearTrend: '直近3年間の倍率推移（2024–2026）',
      viewDetail: '大学・専攻詳細を見る',
      addCompare: '比較に追加',
      inCompare: '比較リスト済',
      backToDirectory: '大学一覧へ戻る',
      affiliatedMajors: '主要研究科・専攻の倍率データ',
      affiliatedProfessors: '精選収録の指導教員・研究室',
      annualApplicantsAdmitted: '志願者 / 合格者',
      officialScaleSummary: (gs, m, f) => `公式規模：${gs} 研究科・${m} 専攻・教員約 ${f.toLocaleString()} 名`,
      indexedSampleSummary: (m, l) => `詳細サンプル収録：${m} 専攻・${l} 研究室`,
      fullFacultyDirectory: '公式全教員・研究室一覧 (researchmap)',
      coverageNote: (im, tm, il, tf) =>
        `本ページでは主要 ${im} 専攻（全学約 ${tm} 専攻）およびメンバー詳細付き ${il} 研究室（大学院担当教員約 ${tf.toLocaleString()} 名）を厳選収録しています。全研究室の網羅検索は公式一覧をご利用ください。`,
      majorsCoverageBadge: (i, t) => `厳選収録 ${i} / 全学約 ${t} 専攻`,
      labsCoverageBadge: (i, f) => `厳選収録 ${i} 研究室 / 全学教員約 ${f.toLocaleString()} 名`,
      noCuratedLabsNote: (facultyCount) =>
        `同大学には約 ${facultyCount.toLocaleString()} 名規模の大学院担当教員が在籍しています（詳細研究室サンプルは順次収録中）。下の公式 researchmap 教員一覧または大学公式HPより全指導教員を検索できます。`,
    },
    major: {
      graduateSchool: '研究科',
      majorName: '専攻・コース',
      headcount: '在籍者数',
      quota: '募集人員',
      applicantsAdmitted: '志願 / 合格',
      ratio: '倍率',
      intlShare: '留学生比率',
      englishTrack: '英語コース',
      yes: '英語入試あり',
      japaneseTrack: '日本語主体',
      examNotes: '試験概要',
      nationalityMix: '国籍構成',
      viewUniversity: '大学ページ',
    },
    professor: {
      researchFocus: '主な研究テーマ',
      subTeamsCount: (n) => `${n} 研究班`,
      membersCount: (n) => `計 ${n} 名在籍`,
      intlCount: (n, pct) => `留学生 ${n} 名 (${pct}%)`,
      englishOk: '英語指導対応',
      acceptingMaster: '修士受入可',
      acceptingPhd: '博士受入可',
      jlpt: '語学要件',
      funding: '直近研究費規模',
      inspectLab: '研究班・メンバー詳細を見る',
      backToLabs: '研究室一覧へ戻る',
      closeInspector: '詳細を閉じる',
      subTeamsTitle: '配下研究チーム・班構成',
      subTeamsShort: '研究班数',
      totalMembersLabel: '総在籍人数',
      teamLead: '班リーダー',
      teamFocus: '研究領域',
      memberRoster: '在籍メンバー名簿（国籍・生年・出身地・出身校）',
      colName: '氏名',
      colRole: '職位・学年',
      colNationality: '国籍',
      colBirth: '生年・出身地',
      colAlmaMater: '出身大学',
      colTopic: '研究課題',
      labNationalityStats: '研究室メンバー国籍構成',
      labBirthYearStats: 'メンバー生年分布',
      avgBirthYear: '平均生年',
      allTeams: '全研究班メンバー',
      building: '所在地',
      email: '連絡先メール',
    },
    compare: {
      title: '大学・研究室 横断比較',
      subtitle: '最大3大学・3研究室を並べて、倍率・在籍規模・国際性・研究班体制を比較検討できます。',
      emptyTitle: '比較対象がまだ選択されていません',
      emptyDesc: '「大学検索」または「教員・研究室」画面から「比較に追加」をクリックしてください。',
      browseUniversities: '収録大学一覧を見る',
      browseProfessors: '指導教員一覧を見る',
      universitiesSection: '大学別データ比較',
      professorsSection: '指導教員・研究室体制比較',
      remove: '削除',
      clearAll: 'すべてクリア',
      maxLimitNotice: '各カテゴリ最大3件まで比較できます。',
    },
    competition: {
      high: '高倍率',
      medium: '標準倍率',
      moderate: '比較的穏やか',
    },
    states: {
      loading: '日本の大学院データを読み込み中...',
      errorTitle: 'データの取得に失敗しました',
      retry: '再試行',
      emptyTitle: '条件に一致するデータが見つかりません',
      emptyDesc: '検索語を変更するか、フィルターをリセットしてお試しください。',
    },
    footer: {
      note: 'Gakuin Atlas · 大学院アトラス — 日本全国670大学院入試・研究室データベース',
      scope: '文部科学省 令和7年度全国大学一覧に基づき全670校を網羅：国立85校 / 公立90校 / 私立・専門職495校',
      sourcesHeading: '公的データ出典・公式リンク一覧',
      disclaimer: '※大学・研究科一覧は文部科学省「令和7年度全国大学一覧」、各大学公表統計・JASSO調査を基に整理しています。最新の出願要件は必ず各研究科公式募集要項をご確認ください。',
    },
    sources: {
      officialSite: '大学公式HP',
      officialLogo: '公式ロゴ',
      admissionsPortal: '大学院入試情報',
      officialStats: '公式統計データ',
      departmentSite: '研究科HP',
      admissionGuide: '募集要項',
      labPortal: '研究科・研究室HP',
      researchmap: 'researchmap',
      kaken: 'KAKEN研究課題',
      dataSourcePrefix: 'データ出典',
      updatedPrefix: '集計時点',
      labSourceDisclaimer: '研究テーマ・研究班構成は各研究科公開情報・researchmap・KAKENデータベースを参照して整理しています。最新の受入可否は必ず公式ページよりご確認ください。',
    },
    map: {
      eyebrow: '日本全国 670 大学・大学院ジオロケーションマップ',
      title: '日本全国マップから全 670 大学院設置大学の拠点を探索',
      subtitle:
        '北海道から沖縄まで全国47都道府県・全670校のメインキャンパスと大学院研究科を光点マーカーで可視化。大学群・設置区分（国立／公立／私立）・地域で自在に絞り込めます。',
      modeLabel: 'マーカー表示モード',
      modeAll: '大学 + 大学院',
      modeUniversity: '大学スポット',
      modeGraduate: '大学院・研究科スポット',
      badgeUniversity: '大学',
      badgeGraduate: '大学院',
      badgeBoth: '大学・大学院',
      searchPlaceholder: '大学名・都市でマップ検索（例：東京大学、京都、早稲田）...',
      visibleCount: (shown, total) => `${shown} / ${total} 拠点を表示中`,
      legendTitle: 'マーカー凡例・大学群カラー',
      legendUniversityDesc: '発光ポイント = 大学メインキャンパス（大学群別カラー）',
      legendGraduateDesc: '二重リング = 大学院在籍規模・入試倍率スポット',
      zoomHint: '都市圏へズームすると大学名ラベルが自動表示されます',
      resetView: '日本全体へ戻す',
      directoryTitle: '収録キャンパス一覧（クリックで移動）',
      backToList: '拠点一覧へ戻る',
      openFullDossier: '大学・大学院の詳細ページを開く',
      openInGoogleMaps: 'Google マップで開く',
      campusCoords: 'キャンパス緯度・経度',
      gradSchoolsSection: '主要研究科・専攻',
      labsSection: '収録指導教員・研究室',
      selectPrompt: 'マップ上の光点または一覧から大学を選択すると詳細が表示されます',
      loadErrorTitle: 'マップを読み込めませんでした',
      loadErrorDesc: 'ネットワーク接続または API キー設定をご確認のうえ再読み込みしてください。',
      missingKeyTitle: 'マップ API キーが未設定です',
      missingKeyDesc: 'Google Maps API キーを設定するとインタラクティブ地図が表示されます。',
    },
    fields: {
      cs_ai: '情報科学・AI',
      engineering: '工学・材料・機械',
      science: '理学・数理',
      economics: '経済・ファイナンス',
      medicine_bio: '医学・生命・農学',
      humanities: 'デザイン・人文社会',
    },
    roles: {
      associate_prof: '准教授',
      assistant_prof: '助教',
      postdoc: '特任研究員 (PD)',
      d3: '博士3年 (D3)',
      d2: '博士2年 (D2)',
      d1: '博士1年 (D1)',
      m2: '修士2年 (M2)',
      m1: '修士1年 (M1)',
      research_student: '研究生',
    },
    tiers: {
      all: '全大学群',
      teidai: '旧帝大',
      top_national: '一工神・上位国公立',
      sokeijori: '早慶上理',
      kankandoritsu: '関関同立',
      march: 'MARCH',
      regional_national: '5S・地方国立',
      seiseimeigaku: '成成明学・四工大',
      nittokomasen: '日東駒専・産近甲龍',
      national_other: 'その他国立・大学院大',
      public_uni: '公立大学',
      private_uni: 'その他私立・専門職',
    },
    ownership: {
      national: '国立',
      public: '公立',
      private: '私立',
    },
  },
  en: {
    brand: 'Gakuin Atlas',
    nav: {
      universities: 'Universities',
      map: 'Japan Map',
      majors: 'Majors & Ratios',
      professors: 'Professors & Labs',
      compare: 'Compare',
    },
    theme: {
      toDark: 'Switch to dark mode',
      toLight: 'Switch to light mode',
    },
    furigana: {
      label: 'Furigana',
      shortLabel: 'Kana',
      turnOn: 'Turn on Japanese furigana',
      turnOff: 'Turn off Japanese furigana',
    },
    hero: {
      eyebrow: 'All-Japan Graduate Admissions Archive · Complete 670 MEXT Graduate Universities',
      title: 'Explore All 670 Japanese Graduate Schools, Ratios & Research Teams',
      subtitle:
        'Complete nationwide coverage of all 670 MEXT-accredited Japanese universities with active graduate schools—85 National, 90 Public, and 495 Private & Professional institutions—spanning Hokkaido to Okinawa.',
      ctaExplore: 'Search All 670 Universities',
      ctaMap: 'Explore Japan Map',
      ctaLabs: 'Inspect Professors & Labs',
      metricUniversities: 'Graduate Universities',
      metricGradStudents: 'Total Grad Enrollment',
      metricAvgRatio: 'Mean Reference Ratio',
      metricLabsMembers: 'Profiled Labs / Members',
    },
    filters: {
      searchUniversitiesPlaceholder: 'Search any Japanese university, city, or region (e.g. UTokyo, NAIST, Tsukuba, OIST)...',
      searchMajorsPlaceholder: 'Search graduate school, major, or university (e.g. CS, Architecture, Medicine)...',
      searchProfessorsPlaceholder: 'Search professor, topic, sub-team, member origin or nationality...',
      allRegions: 'All Regions',
      allOwnership: 'All Types',
      allUniversities: 'All 670 Universities',
      allFields: 'All Disciplines',
      allNationalities: 'All Nationalities',
      englishOnly: 'English Track / Supervision',
      acceptingOnly: 'Actively Recruiting',
      sortLabel: 'Sort by',
      sortTier: 'By University Tier',
      sortFounded: 'Founded Year',
      sortRatioAsc: 'Lowest Ratio First',
      sortRatioDesc: 'Highest Ratio First',
      sortStudentsDesc: 'Largest Enrollment',
      sortIntlDesc: 'Highest Intl. Share',
      resetFilters: 'Reset Filters',
      resultsCount: (n) => `${n} results found`,
      prevPage: 'Previous',
      nextPage: 'Next',
      pageInfo: (page, totalPages) => `Page ${page} / ${totalPages}`,
      loadMore: (remaining) => `Load more (${remaining} remaining)`,
    },
    university: {
      founded: 'Est.',
      gradStudents: 'Grad Enrollment',
      master: 'Master’s',
      doctoral: 'Doctoral',
      applicants: 'Applicants / yr',
      admitted: 'Admitted / yr',
      acceptanceRatio: 'Acceptance Ratio',
      admissionRate: 'Admit Rate',
      intlShare: 'Intl. Share',
      tuition: 'Annual Tuition',
      theRank: 'THE World Rank',
      usNewsRank: 'U.S. News Global',
      csRank: 'CSRankings',
      qsRank: 'QS World Rank',
      unranked: 'Unranked',
      majorsCount: 'Indexed Majors',
      professorsCount: 'Indexed Labs',
      nationalityDistribution: 'Graduate Student Nationality Breakdown',
      examTracks: 'Primary Admission Tracks',
      threeYearTrend: '3-Year Acceptance Ratio Trend (2024–2026)',
      viewDetail: 'Inspect University & Majors',
      addCompare: 'Compare',
      inCompare: 'In Compare',
      backToDirectory: 'Back to Universities',
      affiliatedMajors: 'Graduate Schools & Department Ratios',
      affiliatedProfessors: 'Profiled Professors & Research Teams',
      annualApplicantsAdmitted: 'Applicants / Admitted',
      officialScaleSummary: (gs, m, f) => `Official Scale: ${gs} Grad Schools · ${m} Majors · ~${f.toLocaleString()} Faculty`,
      indexedSampleSummary: (m, l) => `Detailed Dossiers: ${m} Majors · ${l} Labs`,
      fullFacultyDirectory: 'Full Faculty Directory (researchmap)',
      coverageNote: (im, tm, il, tf) =>
        `Showing ${im} profiled representative majors (out of ~${tm} university-wide) and ${il} deep lab rosters (out of ~${tf.toLocaleString()} graduate faculty). Use the official directory link to browse all faculty.`,
      majorsCoverageBadge: (i, t) => `${i} profiled / ~${t} total`,
      labsCoverageBadge: (i, f) => `${i} labs profiled / ~${f.toLocaleString()} faculty`,
      noCuratedLabsNote: (facultyCount) =>
        `This institution has an estimated ~${facultyCount.toLocaleString()} graduate-affiliated researchers. Use the official researchmap faculty directory or admissions portal below to browse all advisors and labs directly.`,
    },
    major: {
      graduateSchool: 'Graduate School',
      majorName: 'Department / Major',
      headcount: 'Enrolled',
      quota: 'Annual Quota',
      applicantsAdmitted: 'Applied / Admitted',
      ratio: 'Ratio',
      intlShare: 'Intl. %',
      englishTrack: 'English Track',
      yes: 'English Track',
      japaneseTrack: 'Japanese Main',
      examNotes: 'Exam Format',
      nationalityMix: 'Nationality Mix',
      viewUniversity: 'University',
    },
    professor: {
      researchFocus: 'Research Focus',
      subTeamsCount: (n) => `${n} Sub-Teams`,
      membersCount: (n) => `${n} Members`,
      intlCount: (n, pct) => `${n} Intl. (${pct}%)`,
      englishOk: 'English Supervision',
      acceptingMaster: 'Master Open',
      acceptingPhd: 'PhD Open',
      jlpt: 'Language Req.',
      funding: '3-Yr Grant Funding',
      inspectLab: 'Inspect Teams & Roster',
      backToLabs: 'Back to Labs',
      closeInspector: 'Close Dossier',
      subTeamsTitle: 'Research Sub-Team Architecture',
      subTeamsShort: 'Sub-Teams',
      totalMembersLabel: 'Total Members',
      teamLead: 'Group Lead',
      teamFocus: 'Sub-Team Focus',
      memberRoster: 'Lab Member Roster (Nationality · Birth Year & Origin)',
      colName: 'Member',
      colRole: 'Role',
      colNationality: 'Nationality',
      colBirth: 'Birth Year & Origin',
      colAlmaMater: 'Alma Mater',
      colTopic: 'Research Topic',
      labNationalityStats: 'Lab Nationality Distribution',
      labBirthYearStats: 'Member Birth-Year Spread',
      avgBirthYear: 'Mean Birth Year',
      allTeams: 'All Sub-Teams',
      building: 'Location',
      email: 'Email',
    },
    compare: {
      title: 'Side-by-Side Comparison Workbench',
      subtitle: 'Compare up to 3 Japanese Universities or 3 Professor Laboratories across ratios, headcount, nationality share, and team structure.',
      emptyTitle: 'No items pinned for comparison',
      emptyDesc: 'Pin universities or professor labs using the "Compare" button to benchmark them side by side.',
      browseUniversities: 'Browse Universities',
      browseProfessors: 'Browse Professors & Labs',
      universitiesSection: 'Universities Comparison',
      professorsSection: 'Professors & Lab Teams Comparison',
      remove: 'Remove',
      clearAll: 'Clear All',
      maxLimitNotice: 'Maximum 3 items per category. Remove one before adding another.',
    },
    competition: {
      high: 'Highly Selective',
      medium: 'Selective',
      moderate: 'Moderate',
    },
    states: {
      loading: 'Loading Japanese graduate school records...',
      errorTitle: 'Unable to load admissions data',
      retry: 'Retry',
      emptyTitle: 'No matching records found',
      emptyDesc: 'Try widening your filters or clearing the search term.',
    },
    footer: {
      note: 'Gakuin Atlas · All-Japan Graduate Admissions, Campus Map & Lab Intelligence (670 Universities)',
      scope: 'Complete MEXT FY2025 Coverage: 85 National / 90 Public / 495 Private & Professional Graduate Universities across all 47 prefectures',
      sourcesHeading: 'Official Data Sources & Institutional Portals',
      disclaimer: 'Note: Nationwide university listings and graduate school quotas are sourced from the MEXT FY2025 National University Directory, official university fact books, and JASSO reports. Always verify final deadlines against each graduate school’s official Admission Guidelines.',
    },
    sources: {
      officialSite: 'Official Site',
      officialLogo: 'Official Logo',
      admissionsPortal: 'Grad Admissions',
      officialStats: 'Fact Book / Stats',
      departmentSite: 'School Website',
      admissionGuide: 'Exam Guidelines',
      labPortal: 'Faculty / Lab Portal',
      researchmap: 'researchmap',
      kaken: 'KAKEN Grants',
      dataSourcePrefix: 'Source',
      updatedPrefix: 'Cycle',
      labSourceDisclaimer: 'Research themes and team structures reference public graduate school directories, researchmap, and KAKEN grant records. Member rosters reflect representative lab demographics; confirm current openings via official links before contacting faculty.',
    },
    map: {
      eyebrow: 'Interactive All-Japan Campus & Graduate School Atlas',
      title: 'Explore All 670 Graduate Universities Across Japan',
      subtitle:
        'Every luminous beacon pinpoints one of Japan’s 670 MEXT-accredited universities with graduate schools across all 47 prefectures. Filter by tier, ownership (National / Public / Private), or region, and toggle between University and Graduate School layers.',
      modeLabel: 'Beacon Layer',
      modeAll: 'Univ. + Grad School',
      modeUniversity: 'University Beacons',
      modeGraduate: 'Graduate School Hubs',
      badgeUniversity: 'Univ',
      badgeGraduate: 'Grad School',
      badgeBoth: 'Univ · Grad',
      searchPlaceholder: 'Locate university, city, or region (e.g. UTokyo, Kyoto, Waseda)...',
      visibleCount: (shown, total) => `Showing ${shown} / ${total} beacons`,
      legendTitle: 'Beacon Legend & Tier Colors',
      legendUniversityDesc: 'Luminous dot = University Main Campus (colored by tier)',
      legendGraduateDesc: 'Dual pulse ring = Graduate School scale & admission ratio',
      zoomHint: 'Zoom into metro areas to reveal campus labels automatically',
      resetView: 'Reset to Japan',
      directoryTitle: 'Campus Coordinates Directory (Click to Fly)',
      backToList: 'Back to Campus List',
      openFullDossier: 'Open Full University & Graduate Dossier',
      openInGoogleMaps: 'Open in Google Maps',
      campusCoords: 'Campus Coordinates',
      gradSchoolsSection: 'Indexed Graduate Departments',
      labsSection: 'Indexed Professors & Labs',
      selectPrompt: 'Click any luminous beacon on the map or pick a campus below to inspect its graduate schools',
      loadErrorTitle: 'Unable to load map',
      loadErrorDesc: 'Please verify your network connection or API key configuration and reload.',
      missingKeyTitle: 'Map API key not configured',
      missingKeyDesc: 'Configure VITE_GOOGLE_MAPS_API_KEY in your environment to enable the live Japan map.',
    },
    fields: {
      cs_ai: 'CS & AI',
      engineering: 'Engineering & Materials',
      science: 'Natural Sciences & Math',
      economics: 'Economics & Finance',
      medicine_bio: 'Medicine & Bioscience',
      humanities: 'Design & Humanities',
    },
    roles: {
      associate_prof: 'Assoc. Prof.',
      assistant_prof: 'Assist. Prof.',
      postdoc: 'Postdoc (PD)',
      d3: 'PhD Year 3 (D3)',
      d2: 'PhD Year 2 (D2)',
      d1: 'PhD Year 1 (D1)',
      m2: 'Master Year 2 (M2)',
      m1: 'Master Year 1 (M1)',
      research_student: 'Research Student',
    },
    tiers: {
      all: 'All Tiers',
      teidai: 'Former Imperial',
      top_national: 'Top National / Public',
      sokeijori: 'Sokeijori',
      kankandoritsu: 'Kankandoritsu',
      march: 'MARCH',
      regional_national: '5S / Regional National',
      seiseimeigaku: 'Seiseimeigaku & 4-Tech',
      nittokomasen: 'Nittokomasen / Sankinkoryu',
      national_other: 'Other National & Grad Univ.',
      public_uni: 'Public Universities',
      private_uni: 'Other Private & Prof.',
    },
    ownership: {
      national: 'National',
      public: 'Public',
      private: 'Private',
    },
  },
};
