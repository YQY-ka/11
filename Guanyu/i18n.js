const translations = {
  en: {
    navExplore: 'Explore',
    navNebuAi: 'Nebu AI',
    navAcademy: 'Academy',
    navAbout: 'About',
    navGetStarted: 'Get Started',
    heroEyebrow: 'About NebuCraft',
    heroTitle: 'We exist to inspire the next generation of creators.',
    heroDesc:
      'NebuCraft is an AI + STEM creative education platform that empowers young minds to imagine, build, and shape the future.',
    heroCta: 'Watch Our Story',
    heroCaption: 'Creators + AI + Future Learning',
    story1Title: 'Technology is everywhere',
    story1Desc: 'We help learners understand the systems behind the tools that shape their world.',
    story2Title: 'Imagination has no limits',
    story2Desc: 'Every idea deserves a path from concept to prototype, with support at each step.',
    story3Title: 'The future needs creators',
    story3Desc: 'We give young builders the confidence and tools to shape what comes next.',
    beliefsKicker: 'Our Core Beliefs',
    beliefsTitle: 'What We Believe',
    belief1Title: 'Creation over memorization',
    belief1Desc: 'We learn best by building real projects, solving real problems, and reflecting on the process.',
    belief2Title: 'AI as a creative partner',
    belief2Desc: 'AI should amplify human curiosity, help unblock ideas, and make learning more personal.',
    belief3Title: 'STEM with imagination',
    belief3Desc: 'We combine science, engineering, and art to unlock meaningful possibilities.',
    visionKicker: 'The Future We Imagine',
    visionTitle: 'A world where every child can bring their ideas to life.',
    vision1: 'Accessible tools for all',
    vision2: 'Global learning community',
    vision3: 'Empowering young innovators',
    visionCta: 'Explore Our Vision',
    studioKicker: 'Inside Our Studio',
    studioTitle: 'Where ideas become prototypes',
    studioCta: 'Meet the Team',
    teamKicker: 'Meet The Team',
    teamTitle: 'The people shaping NebuCraft',
    team1Role: 'Founder & CEO',
    team2Role: 'Chief Product Officer',
    team3Role: 'Head of Curriculum',
    team4Role: 'AI Lead',
    team5Role: 'Design Lead',
    team6Role: 'Hardware Lead',
    communityKicker: 'Join Our Mission',
    communityTitle: 'Together, we can inspire more young creators.',
    communityCta: 'Join the Community',
    stat1: 'Young Creators',
    stat2: 'Countries',
    stat3: 'Schools & Partners',
    stat4: 'Projects Created',
  },
  zh: {
    navExplore: '探索',
    navNebuAi: 'Nebu AI',
    navAcademy: '课程',
    navAbout: '关于',
    navGetStarted: '开始使用',
    heroEyebrow: '关于 NebuCraft',
    heroTitle: '我们致力于启发下一代创造者。',
    heroDesc: 'NebuCraft 是一个 AI + STEM 创意教育平台，帮助年轻学习者去想象、动手构建，并塑造未来。',
    heroCta: '了解我们的故事',
    heroCaption: '创造者 + AI + 未来学习',
    story1Title: '科技无处不在',
    story1Desc: '我们帮助学习者理解塑造世界的工具背后的系统。',
    story2Title: '想象力没有边界',
    story2Desc: '每一个想法都值得拥有从概念到原型的路径，并在每一步得到支持。',
    story3Title: '未来需要创造者',
    story3Desc: '我们赋予年轻创作者信心与工具，去塑造接下来会发生的事情。',
    beliefsKicker: '我们的核心信念',
    beliefsTitle: '我们的理念',
    belief1Title: '创造胜于死记硬背',
    belief1Desc: '我们通过真实项目、真实问题和过程反思来获得最好的学习效果。',
    belief2Title: '让 AI 成为创造伙伴',
    belief2Desc: 'AI 应当放大人的好奇心，帮助打通思路，并让学习更个性化。',
    belief3Title: '带着想象力做 STEM',
    belief3Desc: '我们把科学、工程和艺术结合起来，释放真正有意义的可能性。',
    visionKicker: '我们想象的未来',
    visionTitle: '一个让每个孩子都能把想法变成现实的世界。',
    vision1: '人人可用的工具',
    vision2: '全球学习社区',
    vision3: '赋能年轻创新者',
    visionCta: '探索我们的愿景',
    studioKicker: '走进我们的工作室',
    studioTitle: '让点子变成原型的地方',
    studioCta: '认识团队',
    teamKicker: '团队成员',
    teamTitle: '塑造 NebuCraft 的人们',
    team1Role: '创始人兼 CEO',
    team2Role: '首席产品官',
    team3Role: '课程负责人',
    team4Role: 'AI 负责人',
    team5Role: '设计负责人',
    team6Role: '硬件负责人',
    communityKicker: '加入我们的使命',
    communityTitle: '一起启发更多年轻创造者。',
    communityCta: '加入社区',
    stat1: '年轻创造者',
    stat2: '国家',
    stat3: '学校与合作伙伴',
    stat4: '已创建项目',
  },
};

const langSwitch = document.getElementById('langSwitch');
const buttons = document.querySelectorAll('.lang-opt');

function applyLang(lang) {
  const dict = translations[lang];
  if (!dict) return;
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) el.textContent = dict[key];
  });
  const heroTitle = document.querySelector('[data-i18n-html="heroTitle"]');
  if (heroTitle) {
    heroTitle.innerHTML = dict.heroTitle;
  }
  const title = document.querySelector('title');
  if (title) title.textContent = lang === 'zh' ? '关于 NebuCraft' : 'About NebuCraft';
  buttons.forEach((btn) => {
    const active = btn.dataset.lang === lang;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
  localStorage.setItem('guanyu-lang', lang);
}

langSwitch?.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-lang]');
  if (!btn) return;
  applyLang(btn.dataset.lang);
});

const saved = localStorage.getItem('guanyu-lang') || 'en';
applyLang(saved);
