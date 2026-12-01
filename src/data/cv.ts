import type { TechIconName } from '../components/TechIcon';

export type Locale = 'en' | 'ar';

export interface SocialLink {
  id: 'github' | 'linkedin' | 'email';
  label: string;
  handle: string;
  url?: string;
  comingSoon?: boolean;
}

export interface SystemFact {
  key: string;
  value: string;
}

export interface TechItem {
  name: string;
  icon: TechIconName;
  note?: string;
}

export interface TechGroup {
  category: string;
  items: TechItem[];
}

export interface TimelineRole {
  title: string;
  period: string;
  summary?: string;
  highlights: string[];
}

export interface TimelineOrganization {
  organization: string;
  subtitle?: string;
  roles: TimelineRole[];
}

export interface ProjectItem {
  name: string;
  summary: string;
  stack: string[];
  url?: string;
  repoUrl?: string;
}

export interface CertificationItem {
  name: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
}

export interface LanguageItem {
  name: string;
  level: string;
}

export interface ComingSoonNotice {
  statusLabel: string;
  title: string;
  description: string;
  upcomingTopics: string[];
}

export interface CVContent {
  meta: {
    pageTitle: string;
    pageDescription: string;
  };
  ui: {
    skipToContent: string;
    menuLabel: string;
    downloadCv: string;
    switchLangLabel: string;
    switchLangText: string;
    switchToLightLabel: string;
    switchToDarkLabel: string;
    exploreTechStack: string;
    backToTop: string;
    copyEmail: string;
    emailCopied: string;
    sections: {
      whoami: string;
      techStack: string;
      experience: string;
      education: string;
      projects: string;
      certifications: string;
      volunteering: string;
      languages: string;
      contact: string;
    };
    contactForm: {
      lead: string;
      sublead: string;
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      messageLabel: string;
      messagePlaceholder: string;
      submitLabel: string;
      helperNote: string;
    };
    projectLinks: {
      live: string;
      source: string;
    };
    credentialLink: string;
    copyright: string;
  };
  header: {
    name: string;
    subtitle: string;
    location: string;
    email: string;
    socials: SocialLink[];
  };
  whoami: {
    paragraphs: string[];
    facts: SystemFact[];
  };
  techStack: TechGroup[];
  experience: TimelineOrganization[];
  education: TimelineOrganization[];
  projects: ProjectItem[];
  projectsComingSoon?: ComingSoonNotice;
  certifications: CertificationItem[];
  certificationsComingSoon?: ComingSoonNotice;
  volunteering: TimelineOrganization[];
  languages: LanguageItem[];
}

export const cvData: Record<Locale, CVContent> = {
  en: {
    meta: {
      pageTitle: 'Turki Al-Bariqi · Portfolio & CV',
      pageDescription:
        'Portfolio and CV of Turki Al-Bariqi, Computer Science student at Shaqra University focused on Linux, cloud servers, open-source software, and AI workflow automation.',
    },
    ui: {
      skipToContent: 'Skip to main content',
      menuLabel: 'Menu',
      downloadCv: 'Download CV',
      switchLangLabel: 'Switch language to Arabic',
      switchLangText: 'عربي',
      switchToLightLabel: 'Switch to light mode',
      switchToDarkLabel: 'Switch to dark mode',
      exploreTechStack: 'Explore tech stack',
      backToTop: 'Back to top',
      copyEmail: 'Copy email',
      emailCopied: 'Copied',
      sections: {
        whoami: 'Whoami',
        techStack: 'Tech Stack',
        experience: 'Experience',
        education: 'Education',
        projects: 'Projects',
        certifications: 'Certifications',
        volunteering: 'Volunteering',
        languages: 'Languages',
        contact: 'Get in Touch',
      },
      contactForm: {
        lead: 'Have a question, an open-source idea, or want to collaborate on automation and cloud tooling?',
        sublead: 'Drop a quick message below or reach out directly via email.',
        nameLabel: 'Name',
        namePlaceholder: 'Your name',
        emailLabel: 'Email',
        emailPlaceholder: 'you@example.com',
        messageLabel: 'Message',
        messagePlaceholder: 'Tell me about your project or question...',
        submitLabel: 'Open in Mail App',
        helperNote: 'Opens your default email client pre-filled with your message.',
      },
      projectLinks: {
        live: 'Live',
        source: 'Source',
      },
      credentialLink: 'Verify credential',
      copyright: '© 2026 Turki Al-Bariqi',
    },
    header: {
      name: 'Turki Al-Bariqi',
      subtitle: 'Computer Science Student · Linux & Cloud Systems',
      location: 'Shaqra, Saudi Arabia',
      email: 'turkic222@gmail.com',
      socials: [
        {
          id: 'github',
          label: 'GitHub',
          handle: 'github.com/Turki-Albarqi-yuwi',
          url: 'https://github.com/Turki-Albarqi-yuwi',
        },
        {
          id: 'linkedin',
          label: 'LinkedIn (Coming soon)',
          handle: 'Coming soon',
          comingSoon: true,
        },
        {
          id: 'email',
          label: 'Email',
          handle: 'turkic222@gmail.com',
          url: 'mailto:turkic222@gmail.com',
        },
      ],
    },
    whoami: {
      paragraphs: [
        'Computer Science student at Shaqra University with five years of daily Linux experience and a deep curiosity for servers, cloud infrastructure, and practical automation. I care about clean terminal workflows, reliable scripts, and open-source software that gives people real control over their machines.',
        'I actively integrate modern AI agent harnesses into my engineering and daily routines to turn repetitive tasks into fast, repeatable systems. Outside of code and servers, I bring structured risk discipline to technical trading with Pine Script and unwind to rock and metal music.',
      ],
      facts: [
        { key: 'university', value: 'Shaqra University (CS)' },
        { key: 'daily_os', value: 'Linux (5+ years)' },
        { key: 'focus', value: 'Cloud, Automation & AI' },
      ],
    },
    techStack: [
      {
        category: 'Programming Languages',
        items: [
          { name: 'Python', icon: 'python' },
          { name: 'Go', icon: 'go' },
          { name: 'TypeScript', icon: 'typescript' },
          { name: 'Bash', icon: 'bash' },
          { name: 'Pine Script', icon: 'pinescript' },
        ],
      },
      {
        category: 'Databases',
        items: [
          { name: 'PostgreSQL', icon: 'postgresql' },
          { name: 'MySQL', icon: 'mysql' },
        ],
      },
      {
        category: 'AI & Agent Harnesses',
        items: [
          { name: 'Antigravity', icon: 'antigravity' },
          { name: 'T3 Code', icon: 't3code' },
          { name: 'OpenCode', icon: 'opencode' },
          { name: 'Kimi', icon: 'kimi' },
          { name: 'Pi Agent', icon: 'piagent' },
        ],
      },
      {
        category: 'Systems & Cloud',
        items: [
          { name: 'Linux', icon: 'linux', note: '5+ yrs' },
          { name: 'Server Administration', icon: 'server' },
          { name: 'Cloud Infrastructure', icon: 'cloud' },
          { name: 'Open-Source Ecosystem', icon: 'opensource' },
        ],
      },
      {
        category: 'Development & Deployment',
        items: [
          { name: 'Git', icon: 'git' },
          { name: 'GitHub', icon: 'github' },
          { name: 'Lazygit', icon: 'lazygit' },
          { name: 'CLI Tooling', icon: 'terminal' },
        ],
      },
    ],
    experience: [
      {
        organization: 'Open-Source Community',
        subtitle: 'Independent & Collaborative Repositories',
        roles: [
          {
            title: 'Open-Source Contributor',
            period: '2025 to Present · 1.5 years',
            highlights: [
              'Contributed code fixes, shell automation scripts, and documentation improvements across open-source developer repositories via Git and GitHub pull requests.',
              'Built reusable CLI utilities in Python, Bash, and Go to streamline environment bootstrapping, repository maintenance, and everyday Linux workflows.',
              'Collaborated with maintainers on clear issue reproduction, clean commit histories, and terminal-first review practices using Lazygit.',
            ],
          },
        ],
      },
      {
        organization: 'Self-Directed Trading & Automation',
        subtitle: 'Technical Analysis & Strategy Scripting',
        roles: [
          {
            title: 'Independent Technical Trader & Pine Script Builder',
            period: '2025 to Present · 1 year',
            highlights: [
              'Designed, tested, and refined custom indicators and rule-based trading strategies in Pine Script with structured historical backtesting.',
              'Maintained systematic risk rules, execution logs, and post-trade evaluations to measure consistency across market conditions.',
              'Automated market alerts and data-tracking routines using Python scripts and relational databases to minimize manual chart monitoring.',
            ],
          },
        ],
      },
      {
        organization: 'Linux & Cloud Infrastructure',
        subtitle: 'Personal Homelab & Self-Hosted Servers',
        roles: [
          {
            title: 'Linux Systems & Automation Practitioner',
            period: '2021 to Present · 5 years',
            highlights: [
              'Administered daily-driver Linux installations and remote cloud servers covering SSH hardening, service management, package workflows, and automated backups.',
              'Scripted repeatable Bash and Python setups for PostgreSQL, MySQL, and development environments across machines.',
              'Integrated AI coding harnesses (Antigravity, T3 Code, OpenCode, Kimi) into local engineering pipelines to accelerate debugging, research, and delivery.',
            ],
          },
        ],
      },
    ],
    education: [
      {
        organization: 'Shaqra University',
        subtitle: 'Shaqra, Saudi Arabia',
        roles: [
          {
            title: 'Bachelor of Science in Computer Science',
            period: 'In Progress',
            highlights: [
              'Focused on Operating Systems, Database Management Systems (PostgreSQL & MySQL), Computer Networks, Software Engineering, and Algorithms.',
              'Translates computer science foundations directly into real Linux server administration, relational modeling, and automated tooling.',
            ],
          },
        ],
      },
    ],
    projects: [],
    projectsComingSoon: {
      statusLabel: 'COMING SOON',
      title: 'Curated projects will be added here soon',
      description:
        'I am currently organizing, documenting, and polishing my favorite repositories so each project ships with clean architecture notes, benchmarks, and direct source links.',
      upcomingTopics: [
        'Linux & Bash automation utilities',
        'Cloud & server management tooling',
        'AI agent workflows & helpers',
        'Pine Script indicators & strategies',
      ],
    },
    certifications: [],
    certificationsComingSoon: {
      statusLabel: 'COMING SOON',
      title: 'Verified certifications will be added here soon',
      description:
        'Technical credentials covering Linux systems, cloud fundamentals, databases, and software engineering are being compiled and will appear here with direct verification links.',
      upcomingTopics: [
        'Linux & server administration',
        'Cloud infrastructure & networking',
        'PostgreSQL & MySQL engineering',
      ],
    },
    volunteering: [
      {
        organization: 'Eda\'a Tech Team',
        subtitle: 'Technical Community & Knowledge Sharing',
        roles: [
          {
            title: 'Technical Contributor & Active Team Member',
            period: '2024 to Present · 2.5 years',
            highlights: [
              'Contributed consistently for two and a half years to Eda\'a Tech Team initiatives aimed at practical technical education and community growth.',
              'Guided peers and newcomers through Linux installation, Git workflows, open-source participation, and everyday troubleshooting.',
              'Supported collaborative planning and technical content reviews to keep resources accurate, clear, and actionable.',
            ],
          },
        ],
      },
    ],
    languages: [
      { name: 'Arabic', level: 'Native' },
      { name: 'English', level: 'Professional working proficiency' },
    ],
  },

  ar: {
    meta: {
      pageTitle: 'تركي البارقي · الملف الشخصي والسيرة الذاتية',
      pageDescription:
        'الملف الشخصي والسيرة الذاتية لتركي البارقي، طالب علوم حاسب بجامعة شقراء ومهتم بأنظمة لينكس والسيرفرات والسحابة والبرمجيات مفتوحة المصدر وأتمتة العمل بالذكاء الاصطناعي.',
    },
    ui: {
      skipToContent: 'الانتقال إلى المحتوى الرئيسي',
      menuLabel: 'القائمة',
      downloadCv: 'تحميل CV',
      switchLangLabel: 'تبديل اللغة إلى الإنجليزية',
      switchLangText: 'EN',
      switchToLightLabel: 'التبديل إلى الوضع الفاتح',
      switchToDarkLabel: 'التبديل إلى الوضع الداكن',
      exploreTechStack: 'استعرض التقنيات',
      backToTop: 'العودة للأعلى',
      copyEmail: 'نسخ البريد',
      emailCopied: 'تم النسخ',
      sections: {
        whoami: 'من أنا',
        techStack: 'التقنيات',
        experience: 'الخبرات',
        education: 'التعليم',
        projects: 'المشاريع',
        certifications: 'الشهادات',
        volunteering: 'العمل التطوعي',
        languages: 'اللغات',
        contact: 'تواصل معي',
      },
      contactForm: {
        lead: 'عندك سؤال، فكرة لمشروع مفتوح المصدر، أو حاب نتعاون في الأتمتة والسيرفرات؟',
        sublead: 'اكتب رسالتك هنا أو تواصل معي مباشرة عبر البريد الإلكتروني.',
        nameLabel: 'الاسم',
        namePlaceholder: 'اسمك الكريم',
        emailLabel: 'البريد الإلكتروني',
        emailPlaceholder: 'you@example.com',
        messageLabel: 'الرسالة',
        messagePlaceholder: 'اكتب تفاصيل مشروعك أو استفسارك...',
        submitLabel: 'فتح في تطبيق البريد',
        helperNote: 'يفتح تطبيق البريد الافتراضي لديك برسالتك جاهزة للإرسال.',
      },
      projectLinks: {
        live: 'معاينة',
        source: 'الكود المصدري',
      },
      credentialLink: 'التحقق من الشهادة',
      copyright: '© 2026 تركي البارقي',
    },
    header: {
      name: 'تركي البارقي',
      subtitle: 'طالب علوم حاسب · أنظمة لينكس والسحابة',
      location: 'شقراء، المملكة العربية السعودية',
      email: 'turkic222@gmail.com',
      socials: [
        {
          id: 'github',
          label: 'GitHub',
          handle: 'github.com/Turki-Albarqi-yuwi',
          url: 'https://github.com/Turki-Albarqi-yuwi',
        },
        {
          id: 'linkedin',
          label: 'LinkedIn (قريباً)',
          handle: 'قريباً',
          comingSoon: true,
        },
        {
          id: 'email',
          label: 'البريد الإلكتروني',
          handle: 'turkic222@gmail.com',
          url: 'mailto:turkic222@gmail.com',
        },
      ],
    },
    whoami: {
      paragraphs: [
        'طالب علوم حاسب بجامعة شقراء بخبرة يومية تمتد لخمس سنوات في أنظمة لينكس، وشغف كبير بإدارة السيرفرات والبنية السحابية والأتمتة العملية. أؤمن بقوة البرمجيات مفتوحة المصدر وأدوات سطر الأوامر وبناء سكربتات نظيفة تختصر الوقت وتلغي التكرار.',
        'أدمج بيئات ووكلاء الذكاء الاصطناعي الحديثة في سير عملي اليومي لتسريع التطوير والبحث. وبعيداً عن السيرفرات والكود، أمارس التداول التقني بانضباط ومنهجية عبر Pine Script، وأستمتع بموسيقى الروك والميتال.',
      ],
      facts: [
        { key: 'الجامعة', value: 'جامعة شقراء (علوم حاسب)' },
        { key: 'النظام', value: 'لينكس (5+ سنوات)' },
        { key: 'الاهتمام', value: 'السحابة، الأتمتة والـ AI' },
      ],
    },
    techStack: [
      {
        category: 'لغات البرمجة',
        items: [
          { name: 'Python', icon: 'python' },
          { name: 'Go', icon: 'go' },
          { name: 'TypeScript', icon: 'typescript' },
          { name: 'Bash', icon: 'bash' },
          { name: 'Pine Script', icon: 'pinescript' },
        ],
      },
      {
        category: 'قواعد البيانات',
        items: [
          { name: 'PostgreSQL', icon: 'postgresql' },
          { name: 'MySQL', icon: 'mysql' },
        ],
      },
      {
        category: 'الذكاء الاصطناعي وبيئات الوكلاء',
        items: [
          { name: 'Antigravity', icon: 'antigravity' },
          { name: 'T3 Code', icon: 't3code' },
          { name: 'OpenCode', icon: 'opencode' },
          { name: 'Kimi', icon: 'kimi' },
          { name: 'Pi Agent', icon: 'piagent' },
        ],
      },
      {
        category: 'الأنظمة والسحابة',
        items: [
          { name: 'Linux', icon: 'linux', note: '5+ سنوات' },
          { name: 'إدارة السيرفرات', icon: 'server' },
          { name: 'الحوسبة السحابية', icon: 'cloud' },
          { name: 'البرمجيات مفتوحة المصدر', icon: 'opensource' },
        ],
      },
      {
        category: 'أدوات التطوير والنشر',
        items: [
          { name: 'Git', icon: 'git' },
          { name: 'GitHub', icon: 'github' },
          { name: 'Lazygit', icon: 'lazygit' },
          { name: 'أدوات الطرفية', icon: 'terminal' },
        ],
      },
    ],
    experience: [
      {
        organization: 'مجتمع المصادر المفتوحة',
        subtitle: 'مستودعات تقنية ومشاريع مجتمعية',
        roles: [
          {
            title: 'مساهم في البرمجيات مفتوحة المصدر',
            period: '2025 حتى الآن · سنة ونصف',
            highlights: [
              'المساهمة في إصلاح الأخطاء، كتابة سكربتات الأتمتة، وتحسين التوثيق عبر Git و GitHub.',
              'بناء أدوات سطر أوامر خفيفة بلغات Python و Bash و Go لتسهيل إعداد البيئات وإدارة مهام لينكس اليومية.',
              'التعاون مع المطورين في توثيق المشكلات ومراجعة التعديلات باستخدام Lazygit وأدوات الطرفية.',
            ],
          },
        ],
      },
      {
        organization: 'التداول التقني والأتمتة',
        subtitle: 'التحليل الفني وبناء الاستراتيجيات',
        roles: [
          {
            title: 'متداول مستقل ومطور سكربتات Pine Script',
            period: '2025 حتى الآن · سنة واحدة',
            highlights: [
              'تصميم وتطوير مؤشرات واستراتيجيات تداول مبنية على قواعد واضحة بلغة Pine Script مع اختبار تاريخي منظم.',
              'تطبيق إدارة مخاطر منضبطة ومراجعة دورية للأداء لقياس ثبات الاستراتيجيات.',
              'أتمتة تنبيهات السوق وتتبع البيانات عبر Python وقواعد البيانات لتقليل المتابعة اليدوية.',
            ],
          },
        ],
      },
      {
        organization: 'أنظمة لينكس والبنية السحابية',
        subtitle: 'خوادم شخصية وبيئات سحابية',
        roles: [
          {
            title: 'ممارس لأنظمة لينكس والأتمتة',
            period: '2021 حتى الآن · 5 سنوات',
            highlights: [
              'إدارة وتخصيص بيئات لينكس اليومية والخوادم السحابية بما يشمل تأمين SSH وإدارة الخدمات والنسخ الاحتياطي التلقائي.',
              'كتابة سكربتات Bash و Python لتجهيز قواعد البيانات (PostgreSQL و MySQL) وأدوات التطوير بسرعة واتساق.',
              'توظيف بيئات الذكاء الاصطناعي (Antigravity و T3 Code و OpenCode و Kimi) لتسريع البحث وحل المشكلات وبناء الأنظمة.',
            ],
          },
        ],
      },
    ],
    education: [
      {
        organization: 'جامعة شقراء',
        subtitle: 'شقراء، المملكة العربية السعودية',
        roles: [
          {
            title: 'بكالوريوس علوم الحاسب',
            period: 'قيد الدراسة',
            highlights: [
              'التركيز الأكاديمي على أنظمة التشغيل، إدارة قواعد البيانات (PostgreSQL و MySQL)، الشبكات، هندسة البرمجيات، والخوارزميات.',
              'تطبيق المفاهيم الأكاديمية عملياً في إدارة خوادم لينكس، تصميم قواعد البيانات، وبناء حلول الأتمتة.',
            ],
          },
        ],
      },
    ],
    projects: [],
    projectsComingSoon: {
      statusLabel: 'قريباً',
      title: 'سيتم إضافة المشاريع المختارة قريباً',
      description:
        'أعمل حالياً على تنظيم وتوثيق أبرز مشاريعي لتظهر هنا بشكل احترافي مع شرح البنية التقنية وروابط المستودعات المباشرة.',
      upcomingTopics: [
        'سكربتات وأدوات أتمتة لينكس و Bash',
        'أدوات إدارة السيرفرات والسحابة',
        'سير عمل وأدوات الذكاء الاصطناعي',
        'مؤشرات واستراتيجيات Pine Script',
      ],
    },
    certifications: [],
    certificationsComingSoon: {
      statusLabel: 'قريباً',
      title: 'سيتم إضافة الشهادات الموثّقة قريباً',
      description:
        'جاري جمع وترتيب الشهادات التقنية في أنظمة لينكس، البنية السحابية، وقواعد البيانات لتظهر هنا مع روابط التحقق المباشرة.',
      upcomingTopics: [
        'إدارة أنظمة لينكس والسيرفرات',
        'أساسيات السحابة والشبكات',
        'هندسة قواعد البيانات PostgreSQL و MySQL',
      ],
    },
    volunteering: [
      {
        organization: 'فريق إضاءة التقنية',
        subtitle: 'مبادرات مجتمعية ونشر المعرفة التقنية',
        roles: [
          {
            title: 'مساهم تقني وعضو فاعل في الفريق',
            period: '2024 حتى الآن · سنتان ونصف',
            highlights: [
              'المساهمة المستمرة لأكثر من سنتين ونصف في مبادرات فريق إضاءة التقنية لتبسيط المعرفة التقنية ونشرها.',
              'مساعدة الأعضاء والمهتمين في تثبيت واستخدام لينكس وأدوات Git والمساهمة في المصادر المفتوحة.',
              'المشاركة في مراجعة المحتوى التقني والتنسيق الجماعي لضمان جودة وفائدة الموارد المقدمة.',
            ],
          },
        ],
      },
    ],
    languages: [
      { name: 'العربية', level: 'اللغة الأم' },
      { name: 'الإنجليزية', level: 'إجادة مهنية للعمل والدراسة' },
    ],
  },
};
