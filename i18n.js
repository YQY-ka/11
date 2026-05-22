(function () {
  var STORAGE_KEY = "nebucraft-lang";

  var T = {
    en: {
      metaTitle: "NebuCraft — Create Today, Inspire Tomorrow",
      navExplore: "Explore",
      navNebuAi: "Nebu AI",
      navProjects: "Projects",
      navAcademy: "Academy",
      navAbout: "About",
      navGetStarted: "Get Started",
      langSwitch: "Language",
      menu: "Menu",
      heroBadge: "AI × Space × Maker Education",
      heroTitle: 'Create Today, <span class="gradient">Inspire</span> Tomorrow',
      heroDesc:
        "Empower the next generation of makers with hands-on STEM learning, AI-powered guidance, and space-inspired projects that turn curiosity into real-world skills.",
      heroCta1: "Start Creating",
      heroCta2: "Try Nebu AI",
      stat1: "Young Makers",
      stat2: "Projects Built",
      stat3: "Countries",
      stat4: "Courses",
      heroImgAlt: "Young maker exploring space technology with Nebu AI",
      trustedLabel: "TRUSTED BY EDUCATORS & INNOVATORS WORLDWIDE",
      projectsTitle: "What You Can Build",
      projectsLink: "Explore All Projects",
      scrollProjects: "Scroll projects",
      p1Title: "Robotics",
      p1Desc: "Build rovers, arms, and autonomous machines.",
      p1Alt: "Robotics rover project",
      p2Title: "Space Exploration",
      p2Desc: "Design rockets and mission simulations.",
      p2Alt: "Space exploration rocket",
      p3Title: "IoT & Smart Devices",
      p3Desc: "Connect sensors and build smart systems.",
      p3Alt: "IoT smart device",
      p4Title: "3D Design & Printing",
      p4Desc: "Model and print your own creations.",
      p4Alt: "3D printing project",
      p5Title: "Creative Coding",
      p5Desc: "Light, sound, and interactive art projects.",
      p5Alt: "Creative coding LED cube",
      nebuBadge: "Your AI Virtual Assistant",
      nebuTitle: 'Meet <span class="purple">Nebu AI</span>',
      nebuDesc:
        "Get instant help with code, wiring diagrams, and project ideas. Nebu AI guides young makers through every step — from first sketch to finished build.",
      f1Title: "AI Code Generator",
      f1Desc: "Write & debug faster",
      f2Title: "Circuit Wiring Guide",
      f2Desc: "Visual step-by-step",
      f3Title: "Project Ideas",
      f3Desc: "Curated for your level",
      f4Title: "Instant Summary",
      f4Desc: "Learn key concepts quickly",
      nebuCta: "Chat with Nebu AI",
      nebuUiAlt: "Nebu AI chat interface with circuit diagram",
      nebuRobotAlt: "Nebu AI robot mascot",
      academyTitle: "Learn. Build. Grow.",
      academyDesc: "Structured courses designed for classrooms, homeschool, and self-paced explorers.",
      academyCta: "Explore Academy",
      c1Title: "Arduino Basics",
      c1Lessons: "12 Lessons",
      c1Alt: "Arduino basics course",
      c2Title: "AI & Machine Learning",
      c2Lessons: "15 Lessons",
      c2Alt: "AI and machine learning course",
      c3Title: "Space Tech Projects",
      c3Lessons: "10 Lessons",
      c3Alt: "Space tech projects course",
      communityTitle: "Join a Global Community",
      communityDesc:
        "Connect with makers, educators, and innovators from around the world. Share projects, get feedback, and grow together.",
      communityCta: "Join Community",
      communityStat1: "Members",
      communityStat2: "Projects Shared",
      communityStat3: "Discussions",
      communityMapAlt: "Global community map",
      footerDesc: "Inspiring the next generation of makers through AI, space, and hands-on STEM education.",
      footerProducts: "Products",
      footerAcademy: "Academy",
      footerSupport: "Support",
      footerCompany: "Company",
      footerNebuAi: "Nebu AI",
      footerKits: "Maker Kits",
      footerTools: "Software Tools",
      footerAllCourses: "All Courses",
      footerPaths: "Learning Paths",
      footerSchools: "For Schools",
      footerHelp: "Help Center",
      footerCommunity: "Community",
      footerContact: "Contact Us",
      footerAbout: "About Us",
      footerCareers: "Careers",
      footerNews: "News",
      footerNewsletter: "Subscribe to our newsletter",
      footerEmailPlaceholder: "Your email",
      footerEmailAria: "Email",
      footerSubscribeAria: "Subscribe",
      footerCopyright: "© 2024 NebuCraft. All rights reserved.",
      footerPrivacy: "Privacy Policy",
      footerTerms: "Terms of Service",
    },
    zh: {
      metaTitle: "NebuCraft — 创造今日，启迪明天",
      navExplore: "探索",
      navNebuAi: "Nebu AI",
      navProjects: "项目",
      navAcademy: "课程",
      navAbout: "关于",
      navGetStarted: "立即开始",
      langSwitch: "语言切换",
      menu: "菜单",
      heroBadge: "AI × 航天 × 创客教育",
      heroTitle: '创造今日，<span class="gradient">启迪</span>明天',
      heroDesc:
        "以动手 STEM 学习、AI 智能辅导和航天主题项目，激发下一代创客的好奇心，并将热爱转化为真实技能。",
      heroCta1: "开始创作",
      heroCta2: "体验 Nebu AI",
      stat1: "年轻创作者",
      stat2: "完成项目",
      stat3: "覆盖国家",
      stat4: "精品课程",
      heroImgAlt: "青少年在 Nebu AI 陪伴下探索航天科技",
      trustedLabel: "全球教育者与创新者的信赖之选",
      projectsTitle: "你可以创造什么",
      projectsLink: "探索全部项目",
      scrollProjects: "滚动浏览项目",
      p1Title: "机器人",
      p1Desc: "打造漫游车、机械臂与自主系统。",
      p1Alt: "机器人漫游车项目",
      p2Title: "航天探索",
      p2Desc: "设计火箭与任务仿真。",
      p2Alt: "航天火箭项目",
      p3Title: "物联网与智能设备",
      p3Desc: "连接传感器，构建智能系统。",
      p3Alt: "物联网智能设备",
      p4Title: "3D 设计与打印",
      p4Desc: "建模并打印你的创意作品。",
      p4Alt: "3D 打印项目",
      p5Title: "创意编程",
      p5Desc: "光、声与互动艺术项目。",
      p5Alt: "创意编程 LED 立方体",
      nebuBadge: "你的 AI 虚拟助手",
      nebuTitle: '认识 <span class="purple">Nebu AI</span>',
      nebuDesc:
        "即时获得代码、接线图与项目灵感。Nebu AI 陪伴小创客从第一张草图到作品完成。",
      f1Title: "AI 代码生成",
      f1Desc: "更快编写与调试",
      f2Title: "电路接线指南",
      f2Desc: "可视化分步引导",
      f3Title: "项目灵感",
      f3Desc: "按水平精选推荐",
      f4Title: "即时知识摘要",
      f4Desc: "快速掌握核心概念",
      nebuCta: "与 Nebu AI 对话",
      nebuUiAlt: "Nebu AI 对话界面与电路图",
      nebuRobotAlt: "Nebu AI 机器人形象",
      academyTitle: "学 · 做 · 成长",
      academyDesc: "为课堂、在家学习与自主探索者设计的结构化课程。",
      academyCta: "探索课程",
      c1Title: "Arduino 入门",
      c1Lessons: "12 节课",
      c1Alt: "Arduino 入门课程",
      c2Title: "AI 与机器学习",
      c2Lessons: "15 节课",
      c2Alt: "AI 与机器学习课程",
      c3Title: "航天科技项目",
      c3Lessons: "10 节课",
      c3Alt: "航天科技项目课程",
      communityTitle: "加入全球创客社区",
      communityDesc: "与世界各地的创客、教育者和创新者连接，分享项目、获取反馈、共同成长。",
      communityCta: "加入社区",
      communityStat1: "成员",
      communityStat2: "分享项目",
      communityStat3: "讨论话题",
      communityMapAlt: "全球社区分布地图",
      footerDesc: "以 AI、航天与动手 STEM 教育，启迪下一代创客。",
      footerProducts: "产品",
      footerAcademy: "课程",
      footerSupport: "支持",
      footerCompany: "公司",
      footerNebuAi: "Nebu AI",
      footerKits: "创客套件",
      footerTools: "软件工具",
      footerAllCourses: "全部课程",
      footerPaths: "学习路径",
      footerSchools: "学校方案",
      footerHelp: "帮助中心",
      footerCommunity: "社区",
      footerContact: "联系我们",
      footerAbout: "关于我们",
      footerCareers: "加入我们",
      footerNews: "新闻动态",
      footerNewsletter: "订阅资讯邮件",
      footerEmailPlaceholder: "你的邮箱",
      footerEmailAria: "邮箱",
      footerSubscribeAria: "订阅",
      footerCopyright: "© 2024 NebuCraft. 保留所有权利。",
      footerPrivacy: "隐私政策",
      footerTerms: "服务条款",
    },
  };

  var currentLang = "en";

  function getStoredLang() {
    try {
      var s = localStorage.getItem(STORAGE_KEY);
      if (s === "en" || s === "zh") return s;
    } catch (e) {}
    return null;
  }

  function detectLang() {
    var stored = getStoredLang();
    if (stored) return stored;
    var nav = (navigator.language || "en").toLowerCase();
    return nav.indexOf("zh") === 0 ? "zh" : "en";
  }

  function formatCount(num, lang) {
    return lang === "zh" ? num.toLocaleString("zh-CN") : num.toLocaleString("en-US");
  }

  function applyLang(lang) {
    currentLang = lang;
    var dict = T[lang];
    if (!dict) return;

    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.title = dict.metaTitle;

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      var val = dict[key];
      if (val == null) return;
      if (el.getAttribute("data-i18n-html") != null) {
        el.innerHTML = val;
      } else {
        el.textContent = val;
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-placeholder");
      if (dict[key] != null) el.placeholder = dict[key];
    });

    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-aria");
      if (dict[key] != null) el.setAttribute("aria-label", dict[key]);
    });

    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-alt");
      if (dict[key] != null) el.alt = dict[key];
    });

    document.querySelectorAll("[data-count-value]").forEach(function (el) {
      if (el.dataset.countDone === "1") {
        var num = parseInt(el.getAttribute("data-count-value"), 10);
        var suffix = el.getAttribute("data-count-suffix") || "";
        el.textContent = formatCount(num, lang) + suffix;
      }
    });

    document.querySelectorAll(".lang-opt").forEach(function (btn) {
      var active = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {}
  }

  function initLangSwitch() {
    document.querySelectorAll(".lang-opt").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var lang = btn.getAttribute("data-lang");
        if (lang && lang !== currentLang) {
          applyLang(lang);
          var mobileNav = document.getElementById("mobileNav");
          if (mobileNav) mobileNav.classList.remove("open");
        }
      });
    });
  }

  window.NebuI18n = {
    getLang: function () {
      return currentLang;
    },
    setLang: applyLang,
    t: function (key) {
      return T[currentLang][key];
    },
  };

  applyLang(detectLang());
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initLangSwitch);
  } else {
    initLangSwitch();
  }
})();
