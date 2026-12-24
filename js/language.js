const translations = {
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      skills: 'Skills',
      services: 'Services',
      projects: 'Projects',
      education: 'Education',
      contact: 'Contact',
    },

    hero: {
      name: 'Khaled Mohamed Hob-allah',
      eyebrow: 'FULL-STACK WEB DEVELOPER',
      greeting: "Hi, I'm",
      rolePrefix: 'I Build',
      roleHighlight: 'Web Applications.',
      description:
        'Building modern web applications with a focus on clean architecture, maintainable code, and practical solutions. I focus on backend development using C# and ASP.NET Core, alongside modern frontend technologies to build complete web applications.',
      projectsButton: 'Explore My Projects',
      contactButton: 'Get In Touch',
      socialLabel: 'Find me on',
    },

    common: {
      frontend: 'Frontend',
      backend: 'Backend',
      database: 'DATABASE',
      databases: 'Databases',
      desktopUI: 'Desktop UI',
      businessLogic: 'Business Logic',
    },

    about: {
      eyebrow: 'GET TO KNOW ME',
      titlePrefix: 'About',
      titleHighlight: 'Me',
      subtitlePrefix: 'Turning Ideas Into',
      subtitleHighlight: 'Practical Solutions.',
      paragraph1:
        "I'm a Full-Stack Web Developer passionate about building modern, scalable, and maintainable web applications.",
      paragraph2:
        'I focus on developing backend solutions using C# and ASP.NET Core, while leveraging frontend technologies to create complete and user-friendly web experiences.',
      paragraph3:
        "I'm continuously improving my engineering skills through practical projects, exploring software architecture, and learning modern development practices.",
      approachLabel: 'MY DEVELOPMENT APPROACH',
      approachTitle: 'Full-Stack Development',
      approachDescription:
        'Building complete web applications by connecting modern user interfaces with reliable backend services and databases.',
    },

    skills: {
      eyebrow: 'MY TECHNICAL BACKGROUND',
      titlePrefix: 'Technical',
      titleHighlight: 'Skills',
      intro:
        'Technologies and engineering concepts I use to build complete, structured, and maintainable applications.',
      programming: 'Programming Languages',
      backend: 'Backend Development',
      frontend: 'Frontend Development',
      databases: 'Databases',
      engineering: 'Software Engineering',
      tools: 'Development Tools',
    },

    services: {
      eyebrow: 'WHAT I CAN DO',
      titlePrefix: 'My',
      titleHighlight: 'Services',
      intro:
        'Building complete software solutions that combine thoughtful user experiences, structured development, and reliable data management.',
      webTitle: 'Full-Stack Web Applications',
      webDescription:
        'Designing and developing complete web applications, integrating responsive user interfaces, backend services, and relational databases to deliver functional and maintainable solutions.',
      desktopTitle: 'Full-Stack Desktop Applications',
      desktopDescription:
        'Building complete desktop applications with user-friendly interfaces, structured business logic, and reliable database integration to support real-world business operations.',
    },

    projects: {
      eyebrow: 'MY RECENT WORK',
      titlePrefix: 'Featured',
      titleHighlight: 'Projects',
      intro:
        'A selection of practical projects that reflect my development skills and engineering approach.',
      screenshots: 'PROJECT SCREENSHOTS',
      type: 'Desktop Application',
      featured: 'FEATURED PROJECT',
      description:
        'A desktop application designed to manage gym operations, including member registration, membership management, payments, and attendance tracking. Built using a three-layer architecture (UI, BLL, DAL), with role-based access control and business rules to maintain data integrity and ensure reliable operations.',
      memberManagement: 'Member Management',
      membershipManagement: 'Membership Management',
      payments: 'Payments',
      attendance: 'Attendance Tracking',
      rbac: 'Role-Based Access Control',
      dataIntegrity: 'Data Integrity',
      technologies: 'TECHNOLOGIES USED',
      githubLink: 'View Project on GitHub',
    },

    education: {
      eyebrow: 'MY ACADEMIC BACKGROUND',
      title: 'Education',
      intro: 'My academic journey and educational background.',
      status: 'Currently Studying',
      period: 'Expected Graduation: 2029',
      faculty: 'Faculty of Artificial Intelligence',
      university: 'Kafrelsheikh University',
      description:
        'Pursuing an academic degree in Artificial Intelligence, building a foundation in computing and software-related disciplines.',
    },

    contact: {
      eyebrow: 'GET IN TOUCH',
      titlePrefix: "Let's Work",
      titleHighlight: 'Together',
      intro:
        "Have a project in mind or an opportunity to discuss? Feel free to reach out. I'm always open to discussing software development projects, professional opportunities, and meaningful collaborations.",
      messageTitle: "Let's start a conversation.",
      messageDescription:
        "Whether you have a question, a project idea, or a professional opportunity, I'd be happy to hear from you.",
      email: 'Email',
      phone: 'Phone',
      whatsapp: 'WhatsApp',
      whatsappValue: 'Message me directly',
      linkedinValue: 'Professional Profile',
      githubValue: 'Explore my repositories',
    },

    footer: {
      role: 'Full-Stack Web Developer',
      email: 'Email',
      rights: 'All rights reserved.',
      backToTop: 'Back to Top',
    },
  },

  ar: {
    nav: {
      home: 'الرئيسية',
      about: 'نبذة عني',
      skills: 'المهارات',
      services: 'الخدمات',
      projects: 'المشاريع',
      education: 'التعليم',
      contact: 'تواصل معي',
    },

    hero: {
      name: 'خالد محمد حب الله',
      eyebrow: 'مطور تطبيقات ويب متكاملة',
      greeting: 'مرحبًا، أنا',
      rolePrefix: 'أبني',
      roleHighlight: 'تطبيقات الويب.',
      description:
        'أعمل على بناء تطبيقات ويب حديثة مع التركيز على هندسة برمجية منظمة، وكود قابل للصيانة، وحلول عملية. أركز على تطوير الـ Backend باستخدام C# وASP.NET Core، إلى جانب تقنيات الـ Frontend الحديثة لبناء تطبيقات ويب متكاملة.',
      projectsButton: 'استكشف مشاريعي',
      contactButton: 'تواصل معي',
      socialLabel: 'تجدني على',
    },

    common: {
      frontend: 'الواجهة الأمامية',
      backend: 'الواجهة الخلفية',
      database: 'قواعد البيانات',
      databases: 'قواعد البيانات',
      desktopUI: 'واجهة تطبيقات سطح المكتب',
      businessLogic: 'منطق الأعمال',
    },

    about: {
      eyebrow: 'تعرّف عليّ',
      titlePrefix: 'نبذة',
      titleHighlight: 'عني',
      subtitlePrefix: 'تحويل الأفكار إلى',
      subtitleHighlight: 'حلول عملية.',
      paragraph1:
        'أنا مطور تطبيقات ويب متكاملة، شغوف ببناء تطبيقات ويب حديثة وقابلة للتطوير والصيانة.',
      paragraph2:
        'أركز على تطوير حلول الـ Backend باستخدام C# وASP.NET Core، مع توظيف تقنيات الـ Frontend لإنشاء تجارب ويب متكاملة وسهلة الاستخدام.',
      paragraph3:
        'أعمل باستمرار على تطوير مهاراتي الهندسية من خلال المشاريع العملية، واستكشاف هندسة البرمجيات، وتعلّم ممارسات التطوير الحديثة.',
      approachLabel: 'منهجي في التطوير',
      approachTitle: 'تطوير التطبيقات المتكاملة',
      approachDescription:
        'بناء تطبيقات ويب متكاملة من خلال ربط واجهات المستخدم الحديثة بخدمات Backend موثوقة وقواعد البيانات.',
    },

    skills: {
      eyebrow: 'خلفيتي التقنية',
      titlePrefix: 'المهارات',
      titleHighlight: 'التقنية',
      intro:
        'التقنيات والمفاهيم الهندسية التي أستخدمها لبناء تطبيقات متكاملة ومنظمة وقابلة للصيانة.',
      programming: 'لغات البرمجة',
      backend: 'تطوير الواجهة الخلفية',
      frontend: 'تطوير الواجهة الأمامية',
      databases: 'قواعد البيانات',
      engineering: 'هندسة البرمجيات',
      tools: 'أدوات التطوير',
    },

    services: {
      eyebrow: 'ما يمكنني تقديمه',
      titlePrefix: 'خدماتي',
      titleHighlight: '',
      intro:
        'بناء حلول برمجية متكاملة تجمع بين تجربة المستخدم الجيدة والتطوير المنظم والإدارة الموثوقة للبيانات.',
      webTitle: 'تطبيقات ويب متكاملة',
      webDescription:
        'تصميم وتطوير تطبيقات ويب متكاملة، من خلال ربط واجهات المستخدم المتجاوبة بخدمات Backend وقواعد البيانات العلائقية، لتقديم حلول عملية وقابلة للصيانة.',
      desktopTitle: 'تطبيقات سطح مكتب متكاملة',
      desktopDescription:
        'بناء تطبيقات سطح مكتب متكاملة تشمل واجهات مستخدم سهلة الاستخدام، ومنطق أعمال منظم، وتكاملًا موثوقًا مع قواعد البيانات لدعم العمليات الفعلية للأعمال.',
    },

    projects: {
      eyebrow: 'أحدث أعمالي',
      titlePrefix: 'مشاريعي',
      titleHighlight: 'المميزة',
      intro: 'مجموعة من المشاريع العملية التي تعكس مهاراتي في التطوير ومنهجي في بناء البرمجيات.',
      screenshots: 'صور المشروع',
      type: 'تطبيق سطح مكتب',
      featured: 'مشروع مميز',
      description:
        'تطبيق سطح مكتب مصمم لإدارة عمليات الجيم، بما يشمل تسجيل الأعضاء وإدارة الاشتراكات والمدفوعات ومتابعة الحضور. تم بناؤه باستخدام معمارية ثلاثية الطبقات (UI, BLL, DAL)، مع التحكم في صلاحيات المستخدمين وقواعد أعمال للحفاظ على سلامة البيانات وضمان موثوقية العمليات.',
      memberManagement: 'إدارة الأعضاء',
      membershipManagement: 'إدارة الاشتراكات',
      payments: 'المدفوعات',
      attendance: 'متابعة الحضور',
      rbac: 'التحكم في صلاحيات المستخدمين',
      dataIntegrity: 'سلامة البيانات',
      technologies: 'التقنيات المستخدمة',
      githubLink: 'عرض المشروع على GitHub',
    },

    education: {
      eyebrow: 'خلفيتي الأكاديمية',
      title: 'التعليم',
      intro: 'رحلتي الأكاديمية وخلفيتي التعليمية.',
      status: 'أدرس حاليًا',
      period: 'التخرج المتوقع: 2029',
      faculty: 'كلية الذكاء الاصطناعي',
      university: 'جامعة كفر الشيخ',
      description:
        'أدرس تخصص الذكاء الاصطناعي، وأبني أساسًا أكاديميًا في علوم الحاسب والتخصصات المرتبطة بالبرمجيات.',
    },

    contact: {
      eyebrow: 'تواصل معي',
      titlePrefix: 'لنعمل',
      titleHighlight: 'معًا',
      intro:
        'هل لديك مشروع ترغب في تنفيذه أو فرصة مهنية لمناقشتها؟ يسعدني التواصل معك. أنا منفتح دائمًا لمناقشة مشاريع تطوير البرمجيات والفرص المهنية والتعاون المثمر.',
      messageTitle: 'لنبدأ محادثة.',
      messageDescription: 'سواء كان لديك سؤال أو فكرة مشروع أو فرصة مهنية، يسعدني أن أسمع منك.',
      email: 'البريد الإلكتروني',
      phone: 'الهاتف',
      whatsapp: 'واتساب',
      whatsappValue: 'راسلني مباشرة',
      linkedinValue: 'الملف الشخصي',
      githubValue: 'استكشف مستودعات مشاريعي',
    },

    footer: {
      role: 'مطور تطبيقات ويب متكاملة',
      email: 'البريد الإلكتروني',
      rights: 'جميع الحقوق محفوظة.',
      backToTop: 'العودة للأعلى',
    },
  },
};

const languageToggle = document.querySelector('.navbar__language');

const LANGUAGE_STORAGE_KEY = 'portfolio-language';

function getTranslation(key, language) {
  return key.split('.').reduce((value, part) => {
    return value?.[part];
  }, translations[language]);
}

function applyLanguage(language) {
  const selectedLanguage = translations[language] ? language : 'en';

  document.documentElement.lang = selectedLanguage;
  document.documentElement.dir = selectedLanguage === 'ar' ? 'rtl' : 'ltr';

  document.querySelectorAll('[data-i18n]').forEach((element) => {
    const key = element.dataset.i18n;
    const translatedText = getTranslation(key, selectedLanguage);

    if (typeof translatedText === 'string') {
      element.textContent = translatedText;
    }
  });

  updateLanguageButton(selectedLanguage);
}

function updateLanguageButton(language) {
  if (!languageToggle) return;

  languageToggle.textContent = language === 'en' ? 'AR' : 'EN';

  languageToggle.setAttribute(
    'aria-label',
    language === 'en' ? 'Switch to Arabic' : 'Switch to English'
  );
}

// Restore saved language or use English by default
const savedLanguage = localStorage.getItem(LANGUAGE_STORAGE_KEY);
const initialLanguage = savedLanguage === 'ar' ? 'ar' : 'en';

applyLanguage(initialLanguage);

// Toggle language
if (languageToggle) {
  languageToggle.addEventListener('click', () => {
    const currentLanguage = document.documentElement.lang;
    const newLanguage = currentLanguage === 'en' ? 'ar' : 'en';

    applyLanguage(newLanguage);
    localStorage.setItem(LANGUAGE_STORAGE_KEY, newLanguage);
  });
}
