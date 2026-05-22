const translations = {
  en: {
    navExplore: 'Explore',
    navNebuAi: 'Nebu AI',
    navAcademy: 'Academy',
    navAbout: 'About',
    navGetStarted: 'Get Started',
    title: 'Nebu AI — Smart Workspace',
    sidebarTitle: 'Meet Nebu AI',
    sidebarSubtitle: 'Ask. Build. Learn.',
    sidebarDesc: 'A clean assistant workspace for young makers, combining coding help, circuit guidance, and project feedback in one focused interface.',
    newChat: '＋ New Chat',
    side1: 'Nebu Design',
    side2: 'Code Helper',
    side3: 'Wiring Guide',
    side4: 'Project Ideas',
    upgradeTitle: 'Upgrade available',
    upgradeDesc: 'Unlock advanced AI workflows',
    q1: 'How can I help you build today?',
    suggTitle: 'Starter suggestions',
    s1: 'Generate code',
    s1d: 'Explain Arduino or Python step by step.',
    s2: 'Draw a circuit',
    s2d: 'Show wiring with clear component mapping.',
    s3: 'Plan a project',
    s3d: 'Turn an idea into a simple build checklist.',
    replyTitle: 'Great idea. Let\'s break it into 3 parts.',
    flowTitle: 'Project flow',
    f1: '1. Sensors',
    f1d: 'Use moisture, light, and temperature inputs.',
    f2: '2. Logic',
    f2d: 'Trigger alerts when the soil gets too dry.',
    f3: '3. Output',
    f3d: 'Show status on screen or LED indicators.',
    c1: 'Write code',
    c2: 'Explain wiring',
    c3: 'Suggest parts',
    c4: 'Summarize concept',
    input: 'Ask Nebu anything...',
    panel1: 'UI',
    panel2: 'Circuit',
    panel3: 'Code',
    card1: 'Nebu AI Workspace',
    card1s: 'Responsive preview',
    codeTitle: 'Assistant output',
    codeS: 'Live code',
    partTitle: 'Parts list',
    partS: '3 items',
    p1: 'Controller',
    p2: 'Sensor',
    p3: 'Indicator',
    p4: 'Power',
  },
  zh: {
    navExplore: '探索',
    navNebuAi: 'Nebu AI',
    navAcademy: '课程',
    navAbout: '关于',
    navGetStarted: '开始使用',
    title: 'Nebu AI — 智能工作台',
    sidebarTitle: '认识 Nebu AI',
    sidebarSubtitle: '提问 · 创造 · 学习',
    sidebarDesc: '这是一个面向年轻创客的清爽智能工作台，把代码辅助、电路指导和项目反馈整合在同一个专注界面中。',
    newChat: '＋ 新对话',
    side1: 'Nebu 设计',
    side2: '代码助手',
    side3: '接线指南',
    side4: '项目灵感',
    upgradeTitle: '可升级版本',
    upgradeDesc: '解锁更强的 AI 工作流',
    q1: '今天想做点什么？',
    suggTitle: '推荐你先试试',
    s1: '生成代码',
    s1d: '逐步讲解 Arduino 或 Python。',
    s2: '绘制电路',
    s2d: '清晰展示元件连接关系。',
    s3: '规划项目',
    s3d: '把想法变成简单的制作清单。',
    replyTitle: '好主意，我们把它拆成 3 部分。',
    flowTitle: '项目流程',
    f1: '1. 传感器',
    f1d: '使用湿度、光照和温度输入。',
    f2: '2. 逻辑判断',
    f2d: '当土壤过干时触发提醒。',
    f3: '3. 输出结果',
    f3d: '在屏幕或 LED 指示灯上显示状态。',
    c1: '写代码',
    c2: '讲接线',
    c3: '配元件',
    c4: '总结概念',
    input: '向 Nebu 提问...',
    panel1: '界面',
    panel2: '电路',
    panel3: '代码',
    card1: 'Nebu AI 工作台',
    card1s: '响应式预览',
    codeTitle: '助手输出',
    codeS: '实时代码',
    partTitle: '元件清单',
    partS: '3 项',
    p1: '控制器',
    p2: '传感器',
    p3: '指示器',
    p4: '电源',
  }
};

function applyLanguage(lang) {
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  localStorage.setItem('nebu-lang', lang);
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (translations[lang][key]) el.textContent = translations[lang][key];
  });
  const title = translations[lang].title;
  if (title) document.title = title;
  document.querySelectorAll('[data-lang]').forEach((btn) => {
    const active = btn.dataset.lang === lang;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
  document.querySelectorAll('[data-lang-target]').forEach((el) => {
    const key = el.dataset.i18n;
    if (translations[lang][key]) el.textContent = translations[lang][key];
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    if (translations[lang][key]) el.placeholder = translations[lang][key];
  });
}

document.addEventListener('DOMContentLoaded', () => {
  const saved = localStorage.getItem('nebu-lang') || 'en';
  applyLanguage(saved);
  document.querySelectorAll('[data-lang]').forEach((btn) => {
    btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
  });
});
