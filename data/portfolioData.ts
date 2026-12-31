import replyAssistImg from '../assets/projects/reply-assist.jpg';
import mulaqqinImg from '../assets/projects/mulaqqin.jpg';
import almanaraImg from '../assets/projects/almanara.jpg';
import erpBookyImg from '../assets/projects/erp-booky.jpg';
import chemajetImg from '../assets/projects/chemajet.jpg';
import vaniillaaImg from '../assets/projects/vaniillaa.jpg';
import attendImg from '../assets/projects/attend.jpg';
import seragemImg from '../assets/projects/seragem.jpg';

export type Lang = 'en' | 'ar';
export type ProjectCategory = 'all' | 'ai' | 'erp' | 'web' | 'mobile';

export interface LocalizedText {
  en: string;
  ar: string;
}

export interface ProjectItem {
  id: string;
  title: LocalizedText;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: LocalizedText;
  year: string;
  role: LocalizedText;
  summary: LocalizedText;
  challenge: LocalizedText;
  solution: LocalizedText;
  highlights: { en: string[]; ar: string[] };
  tags: string[];
  image: string;
  liveUrl?: string;
  repoUrl?: string;
  youtubeUrl?: string;
}

export interface CapabilityGroup {
  title: LocalizedText;
  description: LocalizedText;
  skills: string[];
}

export interface ServicePlan {
  id: string;
  name: LocalizedText;
  badge?: LocalizedText;
  priceUsd: string;
  priceAed: string;
  timeline: LocalizedText;
  description: LocalizedText;
  features: { en: string[]; ar: string[] };
  featured?: boolean;
}

export const SITE_LINKS = {
  github: 'https://github.com/Abdulrahman-adil',
  linkedin: 'https://www.linkedin.com/in/abdelrahman-adel-9b31a6157/',
  youtube: 'https://www.youtube.com/@Abdulrahman_adil',
  youtubeCourse: 'https://youtube.com/playlist?list=PLEClDjPaVHp8',
  whatsapp: 'https://wa.me/971553472783',
  whatsappDisplay: '+971 55 347 2783',
  email: 'abdo.adel.dev@gmail.com',
  domain: 'https://abdulrahmanadel.com',
};

export const UI_COPY = {
  brand: { en: 'Abdulrahman', ar: 'عبدالرحمن' },
  nav: [
    { id: 'about', label: { en: 'About', ar: 'عني' } },
    { id: 'projects', label: { en: 'Projects', ar: 'المشاريع' } },
    { id: 'youtube', label: { en: 'YouTube', ar: 'القناة' } },
    { id: 'services', label: { en: 'Services', ar: 'الخدمات' } },
    { id: 'contact', label: { en: 'Contact', ar: 'تواصل' } },
  ],
  hero: {
    eyebrow: {
      en: 'SOFTWARE ENGINEER · FULL-STACK & AI · UAE',
      ar: 'مهندس برمجيات · FULL-STACK وذكاء اصطناعي · الإمارات',
    },
    titleStart: {
      en: 'Engineering software that ',
      ar: 'أبني برمجيات عملية ',
    },
    titleAccent: {
      en: 'scales with clarity.',
      ar: 'بجودة وتأثير حقيقي.',
    },
    description: {
      en: "I'm Abdulrahman Adel — a Software Engineer building production web platforms, ERP & accounting backends, native iOS apps, and practical AI applications. I also teach AI Engineering in Arabic on YouTube.",
      ar: 'أنا عبدالرحمن عادل — مهندس برمجيات متخصص في بناء تطبيقات الويب الاحترافية، أنظمة الـ ERP والمحاسبة، تطبيقات iOS، وحلول الذكاء الاصطناعي العملية، وأقدّم محتوى تعليمياً لهندسة الذكاء الاصطناعي باللغة العربية على يوتيوب.',
    },
    primaryCta: { en: 'Explore Selected Work', ar: 'استعرض المشاريع' },
    secondaryCta: { en: 'Start a Project', ar: 'ابدأ مشروعك' },
    portraitRole: { en: 'Abdulrahman Adel', ar: 'عبدالرحمن عادل' },
    portraitLoc: { en: 'Based in UAE · Working Globally', ar: 'مقيم في الإمارات · عمل عالمي' },
    metrics: [
      {
        value: { en: '.NET & React', ar: 'React & .NET' },
        label: { en: 'Full-Stack Core', ar: 'تطوير متكامل' },
      },
      {
        value: { en: 'AI & ERP', ar: 'ذكاء اصطناعي و ERP' },
        label: { en: 'Production Systems', ar: 'أنظمة أعمال حقيقية' },
      },
      {
        value: { en: 'EN / AR', ar: 'عربي / إنجليزي' },
        label: { en: 'Bilingual UX & RTL', ar: 'تجربة مستخدم ثنائية' },
      },
    ],
  },
  about: {
    kicker: { en: '01 / ABOUT & CAPABILITIES', ar: '٠١ / نبذة وقدرات' },
    title: {
      en: 'Bridging enterprise engineering with modern AI and thoughtful design.',
      ar: 'أجمع بين هندسة الأنظمة القوية، الذكاء الاصطناعي، والتصميم المدروس.',
    },
    paragraphs: {
      en: [
        'Over the past several years, I have engineered production software spanning enterprise .NET/C# backends, accounting and ERP platforms, bilingual corporate websites in the UAE, and native iOS applications.',
        'Today, my focus bridges dependable full-stack architecture with practical AI Engineering — helping businesses ship reliable digital products while sharing open, hands-on engineering knowledge in Arabic through my YouTube channel.',
      ],
      ar: [
        'على مدار سنوات من العمل الهندسي، طوّرت حلولاً برمجية حقيقية تشمل أنظمة خلفية متقدمة بـ .NET و C#، منصات محاسبة و ERP، مواقع شركات ثنائية اللغة في سوق الإمارات، وتطبيقات iOS أصلية.',
        'يركّز شغفي اليوم على الدمج بين هندسة البرمجيات المستقرة وتطبيقات الذكاء الاصطناعي العملية — لمساعدة الشركات وروّاد الأعمال على إطلاق منتجات رقمية يعتمد عليها، بجانب نشر المعرفة التقنية العملية بالعربية على قناتي في يوتيوب.',
      ],
    },
    principles: [
      {
        num: '01',
        text: {
          en: 'Architecture built for maintainability, clean APIs, and predictable scale.',
          ar: 'معمارية نظيفة قابلة للتوسع والصيانة بعيداً عن التعقيد غير المبرر.',
        },
      },
      {
        num: '02',
        text: {
          en: 'First-class bilingual Arabic RTL & English UX with obsessive attention to typography.',
          ar: 'تجربة مستخدم متقنة باللغتين العربية (RTL) والإنجليزية مع اهتمام دقيق بالتفاصيل.',
        },
      },
      {
        num: '03',
        text: {
          en: 'Practical AI integration focused on real workflow impact rather than hype.',
          ar: 'دمج عملي للذكاء الاصطناعي يخدم أهداف العمل الحقيقية ويختصر الوقت والتكلفة.',
        },
      },
    ],
  },
  projects: {
    kicker: { en: '02 / SELECTED WORK', ar: '٠٢ / مختارات من أعمالي' },
    title: {
      en: 'Real-world systems, products, and client platforms.',
      ar: 'أنظمة حقيقية، منتجات رقمية، ومنصات عملاء.',
    },
    subtitle: {
      en: 'Filter by domain or open any project to inspect the engineering problem, architecture, and key deliverables.',
      ar: 'تصفّح المشاريع حسب التخصص أو افتح أي مشروع لاستعراض التحدي الهندسي والحلول والمميزات.',
    },
    filters: [
      { id: 'all' as ProjectCategory, label: { en: 'All Work', ar: 'الكل' } },
      { id: 'ai' as ProjectCategory, label: { en: 'AI Engineering', ar: 'ذكاء اصطناعي' } },
      { id: 'erp' as ProjectCategory, label: { en: 'ERP & Systems', ar: 'أنظمة ERP' } },
      { id: 'web' as ProjectCategory, label: { en: 'Web & Commerce', ar: 'ويب ومتاجر' } },
      { id: 'mobile' as ProjectCategory, label: { en: 'Mobile iOS', ar: 'تطبيقات iOS' } },
    ],
    viewDetails: { en: 'Case Study', ar: 'تفاصيل المشروع' },
    modal: {
      challenge: { en: 'The Challenge', ar: 'التحدي' },
      solution: { en: 'Engineering Approach', ar: 'الحل الهندسي' },
      highlights: { en: 'Key Highlights', ar: 'أبرز المميزات' },
      liveDemo: { en: 'Visit Live Site', ar: 'زيارة الموقع' },
      sourceCode: { en: 'View on GitHub', ar: 'الكود على GitHub' },
      watchCourse: { en: 'Watch on YouTube', ar: 'شاهد على يوتيوب' },
    },
  },
  youtube: {
    kicker: { en: '03 / YOUTUBE & AI EDUCATION', ar: '٠٣ / القناة والمحتوى التقني' },
    title: {
      en: 'Teaching practical AI Engineering & real-world software in Arabic.',
      ar: 'أشارك خبرتي في هندسة الذكاء الاصطناعي وبناء الأنظمة باللغة العربية.',
    },
    subtitle: {
      en: 'From production LLM workflows and AI agents to ERP & accounting architecture — practical, code-first lessons on YouTube.',
      ar: 'من بناء تطبيقات ووكلاء الذكاء الاصطناعي (AI Agents) إلى تصميم أنظمة الـ ERP والمحاسبة — محتوى عملي بالكود خطوة بخطوة.',
    },
    featuredBadge: { en: 'FREE PRACTICAL COURSE', ar: 'كورس عملي مجاني' },
    featuredTitle: {
      en: 'AI Engineering for Beginners — Building Reply Assist',
      ar: 'هندسة الذكاء الاصطناعي للمبتدئين — بناء تطبيق Reply Assist',
    },
    featuredDesc: {
      en: 'An end-to-end Egyptian Arabic YouTube series where we build a real AI-powered customer support application from scratch using Node.js, TypeScript, OpenAI SDK, and OpenRouter — evolving from first API call to production patterns.',
      ar: 'سلسلة عملية متكاملة باللهجة المصرية نبني فيها تطبيق دعم عملاء ذكي من الصفر باستخدام Node.js و TypeScript و OpenAI SDK و OpenRouter — بدايةً من أول استدعاء للنموذج وحتى الجاهزية للإنتاج.',
    },
    watchPlaylist: { en: 'Watch Course Playlist', ar: 'شاهد قائمة الكورس' },
    visitChannel: { en: 'Visit YouTube Channel', ar: 'زيارة القناة على يوتيوب' },
    courseRepo: { en: 'Course Repo', ar: 'كود الكورس' },
    series: [
      {
        tag: '#ai_agents',
        title: { en: 'AI Agents & Practical LLM Workflows', ar: 'وكلاء الذكاء الاصطناعي وتدفقات الـ LLMs' },
        desc: {
          en: 'Bite-sized breakdowns and architectural demos on tool calling, model routing, and building reliable AI agents.',
          ar: 'شروحات مركّزة وتطبيقات عملية حول بناء وكلاء الذكاء الاصطناعي وربطهم بالأدوات والبيانات.',
        },
        url: 'https://www.youtube.com/@Abdulrahman_adil',
      },
      {
        tag: '#erp_accounting',
        title: { en: 'ERP & Accounting Systems Deep-Dives', ar: 'بناء أنظمة الـ ERP والمحاسبة' },
        desc: {
          en: 'Behind-the-scenes engineering logs covering multi-branch ledgers, accounting engines, and real business logic.',
          ar: 'توثيق هندسي لبناء أنظمة المحاسبة والـ ERP الحقيقية، القيود اليومية، وإدارة الفروع والمخزون.',
        },
        url: 'https://www.youtube.com/@Abdulrahman_adil',
      },
      {
        tag: '#fullstack_dev',
        title: { en: 'Modern Web, Maps & Real Integrations', ar: 'تطوير الويب الحديث والتكاملات البرمجية' },
        desc: {
          en: 'Practical guides on Google Maps APIs, full-stack TypeScript/.NET patterns, and shipping clean production UIs.',
          ar: 'تطبيقات عملية على Google Maps APIs وأفضل ممارسات Full-Stack لإطلاق منتجات سريعة وموثوقة.',
        },
        url: 'https://www.youtube.com/@Abdulrahman_adil',
      },
    ],
  },
  services: {
    kicker: { en: '04 / SERVICES & PACKAGES', ar: '٠٤ / الخدمات والباقات' },
    title: {
      en: 'Transparent engagement models for startups & businesses.',
      ar: 'باقات واضحة ومرنة للشركات وروّاد الأعمال.',
    },
    subtitle: {
      en: 'Whether you need a high-converting bilingual corporate website, an AI-powered product, or a full ERP platform.',
      ar: 'سواء كنت تحتاج موقعاً تعريفياً فاخراً ثنائي اللغة، منتجاً مدعوماً بالذكاء الاصطناعي، أو نظام أعمال متكامل.',
    },
    startPlan: { en: 'Inquire on WhatsApp', ar: 'اطلب الباقة عبر واتساب' },
  },
  contact: {
    kicker: { en: '05 / GET IN TOUCH', ar: '٠٥ / تواصل معي' },
    title: {
      en: "Let's build something remarkable together.",
      ar: 'خلّينا نبني مشروعك القادم بأعلى جودة.',
    },
    subtitle: {
      en: 'Available for select freelance engagements, technical consulting, and senior engineering roles in the UAE or remotely.',
      ar: 'متاح لمشاريع Freelance مختارة، الاستشارات التقنية، والفرص الهندسية في الإمارات أو عن بُعد.',
    },
    copyEmail: { en: 'Copy', ar: 'نسخ' },
    copied: { en: 'Copied', ar: 'تم النسخ' },
    openLink: { en: 'Open', ar: 'فتح' },
    form: {
      nameLabel: { en: 'Your Name', ar: 'الاسم' },
      namePlaceholder: { en: 'e.g. Ahmed Al Mansoori', ar: 'مثال: أحمد المنصوري' },
      emailLabel: { en: 'Email Address', ar: 'البريد الإلكتروني' },
      emailPlaceholder: { en: 'you@company.com', ar: 'name@company.com' },
      scopeLabel: { en: 'Project Type', ar: 'نوع المشروع' },
      scopes: [
        { value: 'web', label: { en: 'Corporate / Bilingual Website', ar: 'موقع شركة / ثنائي اللغة' } },
        { value: 'ai', label: { en: 'AI Application / Automation', ar: 'تطبيق ذكاء اصطناعي / أتمتة' } },
        { value: 'erp', label: { en: 'ERP / Custom Full-Stack System', ar: 'نظام ERP / منصة مخصصة' } },
        { value: 'mobile', label: { en: 'iOS / Mobile App', ar: 'تطبيق موبايل / iOS' } },
        { value: 'consulting', label: { en: 'Technical Consulting / Role', ar: 'استشارة تقنية / فرصة عمل' } },
      ],
      messageLabel: { en: 'Project Brief', ar: 'تفاصيل المشروع' },
      messagePlaceholder: {
        en: 'Tell me about your goals, timeline, or technical requirements...',
        ar: 'احكيلي باختصار عن فكرة المشروع، المدة المتوقعة، أو المتطلبات التقنية...',
      },
      sendWhatsapp: { en: 'Send via WhatsApp', ar: 'إرسال عبر واتساب' },
      sendEmail: { en: 'Send via Email', ar: 'إرسال عبر الإيميل' },
    },
  },
  footer: {
    rights: {
      en: 'Crafted by Abdulrahman Adel.',
      ar: 'صُمّم وطُوّر بواسطة عبدالرحمن عادل.',
    },
  },
};

export const CAPABILITIES: CapabilityGroup[] = [
  {
    title: { en: 'Frontend & Bilingual UX', ar: 'الواجهات وتجربة المستخدم' },
    description: {
      en: 'Fast, responsive web applications engineered for crisp Arabic RTL and English interfaces.',
      ar: 'تطبيقات ويب سريعة ومتجاوبة مصممة بدقة للغتين العربية (RTL) والإنجليزية.',
    },
    skills: ['React 19', 'TypeScript', 'Angular', 'Next.js / Vite', 'HTML5 & CSS3', 'RTL Design'],
  },
  {
    title: { en: 'Backend, .NET & ERP Systems', ar: 'الأنظمة الخلفية و .NET و ERP' },
    description: {
      en: 'Scalable APIs, accounting ledgers, inventory engines, and secure enterprise databases.',
      ar: 'واجهات برمجية قوية، أنظمة محاسبة ومخزون، وقواعد بيانات موثوقة للأعمال.',
    },
    skills: ['C# & .NET', 'ASP.NET Core', 'SQL Server & LINQ', 'Node.js', 'REST APIs', 'ERP Architecture'],
  },
  {
    title: { en: 'AI Engineering & Agents', ar: 'هندسة الذكاء الاصطناعي' },
    description: {
      en: 'Production LLM integrations, multi-model routing, structured outputs, and autonomous workflows.',
      ar: 'دمج نماذج اللغات الكبيرة، توجيه النماذج، وبناء وكلاء ذكاء اصطناعي عمليين.',
    },
    skills: ['OpenAI SDK', 'OpenRouter', 'AI Agents', 'Prompt Systems', 'RAG & Search', 'Tool Calling'],
  },
  {
    title: { en: 'Native iOS, Design & CMS', ar: 'تطبيقات iOS والتصميم' },
    description: {
      en: 'Native Apple experiences with SwiftUI alongside UI prototyping and tailored CMS solutions.',
      ar: 'تطبيقات آيفون أصلية بـ SwiftUI بجانب تصميم الواجهات وحلول إدارة المحتوى.',
    },
    skills: ['SwiftUI', 'AVFoundation', 'Figma', 'WordPress', 'SEO & Performance', 'Git & CI'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'reply-assist',
    title: { en: 'Reply Assist', ar: 'Reply Assist — مساعد دعم العملاء بالذكاء الاصطناعي' },
    category: 'ai',
    categoryLabel: { en: 'AI Engineering', ar: 'ذكاء اصطناعي' },
    year: '2026',
    role: { en: 'Creator & Course Instructor', ar: 'المؤسس ومقدّم الكورس' },
    summary: {
      en: 'Production-oriented AI customer support assistant built step-by-step for the free Arabic "AI Engineering for Beginners" YouTube course.',
      ar: 'تطبيق دعم عملاء عملي مدعوم بالذكاء الاصطناعي، طُوّر خطوة بخطوة ضمن كورس "هندسة الذكاء الاصطناعي للمبتدئين" المجاني على يوتيوب.',
    },
    challenge: {
      en: 'Most AI tutorials stop at trivial prompt demos without showing developers how to structure reliable TypeScript services, route models cleanly, and handle production edge cases.',
      ar: 'أغلب شروحات الذكاء الاصطناعي تتوقف عند أمثلة بسيطة دون توضيح كيفية بناء خدمة إنتاجية منظمة بـ TypeScript وإدارة النماذج باحترافية.',
    },
    solution: {
      en: 'Architected an incrementally evolving Node.js + TypeScript application using the OpenAI SDK and OpenRouter, turning real customer-support reply workflows into teachable, production-grade patterns.',
      ar: 'صمّمت تطبيقاً متدرج البناء بـ Node.js و TypeScript باستخدام OpenAI SDK و OpenRouter لتحويل سيناريوهات الرد على العملاء إلى معمارية واضحة وقابلة للتشغيل الفعلي.',
    },
    highlights: {
      en: [
        'Multi-provider LLM routing via OpenRouter & OpenAI SDK',
        'Strictly typed TypeScript service architecture',
        'Open-source companion codebase for the Arabic YouTube series',
      ],
      ar: [
        'توجيه مرن بين نماذج الذكاء الاصطناعي عبر OpenRouter و OpenAI SDK',
        'كود منظّم بالكامل باستخدام TypeScript و Node.js',
        'مشروع مفتوح المصدر مرافق لسلسلة تعليمية مجانية بالعربية على يوتيوب',
      ],
    },
    tags: ['TypeScript', 'Node.js', 'OpenAI SDK', 'OpenRouter', 'AI Engineering'],
    image: replyAssistImg,
    repoUrl: 'https://github.com/Abdulrahman-adil/reply-assist',
    youtubeUrl: 'https://youtube.com/playlist?list=PLEClDjPaVHp8',
  },
  {
    id: 'mulaqqin',
    title: { en: 'Mulaqqin (ملقّن)', ar: 'تطبيق ملقّن — Teleprompter عربي لـ iOS' },
    category: 'mobile',
    categoryLabel: { en: 'Native iOS', ar: 'تطبيق iOS أصلي' },
    year: '2026',
    role: { en: 'iOS Engineer & Product Designer', ar: 'مهندس iOS ومصمم المنتج' },
    summary: {
      en: 'Native SwiftUI & AVFoundation Arabic teleprompter app for iPhone, crafted specifically for Arabic video creators and educators.',
      ar: 'تطبيق ملقّن (Teleprompter) أصلي للآيفون مبني بـ SwiftUI و AVFoundation، صُمّم خصيصاً لصنّاع المحتوى العرب لتسجيل الفيديو بسلاسة.',
    },
    challenge: {
      en: 'Mainstream teleprompter apps treat Arabic RTL typography as an afterthought, causing awkward line breaks, eye-line drift away from the lens, and clunky recording controls.',
      ar: 'معظم تطبيقات الملقّن العالمية لا تدعم اللغة العربية (RTL) بالشكل المثالي، مما يسبب مشاكل في تنسيق النصوص وتشتيت نظر المتحدث بعيداً عن عدسة الكاميرا.',
    },
    solution: {
      en: 'Built a native iPhone experience combining direct AVFoundation camera capture with smooth, lens-aligned Arabic script scrolling, customizable pace, and distraction-free dark studio UI.',
      ar: 'طوّرت تطبيقاً أصلياً للآيفون يدمج التسجيل المباشر عبر AVFoundation مع تمرير فائق السلاسة للنصوص العربية محاذٍ للعدسة وتحكم دقيق في السرعة والخط.',
    },
    highlights: {
      en: [
        '100% native SwiftUI interface with RTL-first Arabic typography',
        'Real-time camera capture & recording powered by AVFoundation',
        'Adjustable scroll speed, font scale, and lens-proximity overlay',
      ],
      ar: [
        'واجهة SwiftUI أصلية بالكامل مصممة خصيصاً للنصوص العربية RTL',
        'تسجيل فيديو مباشر عالي الجودة عبر AVFoundation',
        'تحكم فوري في سرعة التمرير وحجم الخط وتمركز النص قرب العدسة',
      ],
    },
    tags: ['SwiftUI', 'AVFoundation', 'iOS', 'Arabic RTL UX'],
    image: mulaqqinImg,
  },
  {
    id: 'almanara-accounting',
    title: { en: 'Almanara Elite — Accounting & Financial', ar: 'المنارة إيليت — للمحاسبة والتدقيق المالي' },
    category: 'web',
    categoryLabel: { en: 'Corporate Web', ar: 'مواقع شركات' },
    year: '2026',
    role: { en: 'Lead Frontend & UX Engineer', ar: 'مهندس واجهات وتجربة مستخدم' },
    summary: {
      en: 'Executive bilingual (AR/EN) web presence for Almanara Financial & Accounting in the UAE, focused on institutional trust and client inquiries.',
      ar: 'منصة ويب احترافية ثنائية اللغة (عربي/إنجليزي) لشركة المنارة للخدمات المالية والمحاسبة والتدقيق في الإمارات.',
    },
    challenge: {
      en: 'Financial and auditing firms in the UAE require an authoritative digital identity that communicates regulatory credibility equally well in Arabic and English.',
      ar: 'شركات المحاسبة والتدقيق في الإمارات تحتاج حضوراً رقمياً يعكس الثقة والمصداقية المؤسسية بنفس القوة باللغتين العربية والإنجليزية.',
    },
    solution: {
      en: 'Delivered a structured, fast-loading React & TypeScript platform presenting audit, bookkeeping, and advisory services with clear conversion pathways and responsive layouts.',
      ar: 'بنيت موقعاً سريعاً ومنظّماً بـ React و TypeScript يعرض خدمات التدقيق ومسك الدفاتر والاستشارات المالية بوضوح مع مسارات تواصل مباشرة.',
    },
    highlights: {
      en: [
        'Full Arabic & English bilingual architecture for the UAE market',
        'Executive visual hierarchy built for accounting & advisory credibility',
        'Deployed live in production with responsive mobile-first optimization',
      ],
      ar: [
        'دعم كامل للغتين العربية والإنجليزية بما يلائم السوق الإماراتي',
        'تصميم مؤسسي راقٍ يبرز خدمات التدقيق والمحاسبة بوضوح',
        'أداء عالٍ وتجربة متجاوبة ممتازة على الجوال وسطح المكتب',
      ],
    },
    tags: ['React', 'TypeScript', 'Bilingual AR/EN', 'UAE Financial'],
    image: almanaraImg,
    liveUrl: 'https://almanara-accounting.vercel.app',
    repoUrl: 'https://github.com/Abdulrahman-adil/Almanara-Accounting',
  },
  {
    id: 'erp-booky',
    title: { en: 'ERP-Booky — Enterprise Backend', ar: 'ERP-Booky — نظام ERP ومحاسبة متكامل' },
    category: 'erp',
    categoryLabel: { en: 'ERP & Accounting', ar: 'أنظمة ERP ومحاسبة' },
    year: '2026',
    role: { en: 'Backend & Systems Architect', ar: 'مهندس أنظمة خلفية' },
    summary: {
      en: 'Modular ERP and bookkeeping backend architecture engineered for multi-branch accounting, invoicing, inventory tracking, and role permissions.',
      ar: 'بنية خلفية متكاملة لنظام ERP ومسك الدفاتر تدعم القيود المحاسبية، الفواتير، إدارة المخزون، وتعدد الفروع والصلاحيات.',
    },
    challenge: {
      en: 'Growing businesses often outgrow spreadsheets and disjointed tools, needing strict accounting integrity alongside flexible operational workflows.',
      ar: 'الشركات النامية تحتاج نظاماً يضمن دقة القيود المحاسبية وترابط المخزون والمبيعات دون تعقيد يعيق فرق التشغيل اليومية.',
    },
    solution: {
      en: 'Designed a clean, modular backend core separating accounting ledgers, inventory movements, and user authorization with auditable transactional APIs.',
      ar: 'صممت معمارية Backend معيارية تفصل بين محرك المحاسبة، حركات المخزون، وصلاحيات المستخدمين مع واجهات برمجية قابلة للتدقيق والتوسع.',
    },
    highlights: {
      en: [
        'Double-entry accounting & financial ledger data modeling',
        'Multi-branch inventory, invoicing, and role-based access control',
        'Clean API boundaries built for web and mobile client integration',
      ],
      ar: [
        'نمذجة دقيقة للقيود المحاسبية ودفتر الأستاذ العام',
        'إدارة متعددة الفروع للمخزون والفواتير مع نظام صلاحيات محكم',
        'واجهات API نظيفة جاهزة للربط مع تطبيقات الويب والموبايل',
      ],
    },
    tags: ['.NET / C#', 'SQL', 'ERP Systems', 'Accounting', 'REST API'],
    image: erpBookyImg,
    youtubeUrl: 'https://www.youtube.com/@Abdulrahman_adil',
  },
  {
    id: 'chemajet',
    title: { en: 'ChemaJet — Corporate & Product Portal', ar: 'ChemaJet — بوابة الكيماويات والزيوت الطبيعية' },
    category: 'web',
    categoryLabel: { en: 'Bilingual Web', ar: 'مواقع شركات' },
    year: '2025',
    role: { en: 'Full-Stack Web Developer', ar: 'مطور ويب متكامل' },
    summary: {
      en: 'Bilingual corporate website and structured product catalog for ChemaJet, specializing in chemical supplies, essential oils, and natural extracts.',
      ar: 'موقع شركات وكتالوج منتجات ثنائي اللغة لشركة ChemaJet المتخصصة في المستلزمات الكيميائية والزيوت العطرية والمستخلصات الطبيعية.',
    },
    challenge: {
      en: 'B2B industrial suppliers need a refined digital catalog where buyers can quickly inspect product lines and request quotes across Arabic and English.',
      ar: 'شركات التوريد الصناعي B2B تحتاج واجهة أنيقة تسهّل على العملاء استعراض خطوط المنتجات وطلب عروض الأسعار بالعربية والإنجليزية.',
    },
    solution: {
      en: 'Developed a modern TypeScript + React corporate platform with smooth language switching, clear product categorization, and direct B2B inquiry flows.',
      ar: 'طوّرت منصة حديثة بـ React و TypeScript بتبديل فوري بين اللغتين وتصنيف واضح للمنتجات مع قنوات طلب عروض أسعار مباشرة.',
    },
    highlights: {
      en: [
        'Seamless EN/AR bilingual catalog with RTL layout fidelity',
        'Clean product showcase tailored for B2B industrial buyers',
        'Modern component architecture migrated from legacy SCSS to React/TS',
      ],
      ar: [
        'كتالوج ثنائي اللغة بدعم RTL متقن وسلس',
        'عرض منظم للمنتجات والمستخلصات موجه لعملاء B2B',
        'بنية React و TypeScript حديثة وسريعة التحميل',
      ],
    },
    tags: ['React', 'TypeScript', 'B2B Catalog', 'Bilingual AR/EN'],
    image: chemajetImg,
    repoUrl: 'https://github.com/Abdulrahman-adil/chemaJet',
  },
  {
    id: 'vaniillaa',
    title: { en: 'Vaniillaa — E-Commerce Storefront', ar: 'Vaniillaa — متجر إلكتروني عصري' },
    category: 'web',
    categoryLabel: { en: 'E-Commerce', ar: 'تجارة إلكترونية' },
    year: '2025',
    role: { en: 'Frontend & E-Commerce Developer', ar: 'مطور واجهات ومتاجر' },
    summary: {
      en: 'Modern, responsive e-commerce storefront crafted for smooth product browsing, elevated brand storytelling, and mobile-first checkout.',
      ar: 'متجر إلكتروني عصري مصمّم لتجربة تسوق سلسة، إبراز هوية العلامة التجارية، وتصفح سريع ومريح على الهواتف.',
    },
    challenge: {
      en: 'Delivering a visual-first online shopping experience that maintains fast load speed and intuitive navigation on mobile connections.',
      ar: 'تقديم تجربة تسوق بصرية راقية تحافظ في الوقت نفسه على سرعة التحميل وسهولة التصفح والشراء عبر الهاتف.',
    },
    solution: {
      en: 'Engineered a refined storefront layout with clear product grids, uncluttered visual hierarchy, and responsive breakpoints tailored for high mobile conversion.',
      ar: 'نفّذت تصميماً متوازناً للمتجر مع شبكات عرض واضحة للمنتجات وتجربة متجاوبة تسهّل الوصول والطلب السريع.',
    },
    highlights: {
      en: [
        'Live production e-commerce storefront at vaniillaa.com',
        'Mobile-first product discovery and responsive shopping layout',
        'Clean brand aesthetic focused on product photography and clarity',
      ],
      ar: [
        'متجر فعلي منشور ويعمل على vaniillaa.com',
        'تجربة تسوق متجاوبة ومصممة أولاً لمستخدمي الهواتف',
        'تصميم نظيف يبرز المنتجات ويحسّن معدل التحويل',
      ],
    },
    tags: ['E-Commerce', 'HTML5', 'CSS3', 'JavaScript', 'Responsive UI'],
    image: vaniillaaImg,
    liveUrl: 'https://vaniillaa.com/',
  },
  {
    id: 'attend',
    title: { en: 'Attend — Workforce Attendance System', ar: 'Attend — نظام إدارة الحضور والانصراف' },
    category: 'erp',
    categoryLabel: { en: 'Workforce System', ar: 'أنظمة أعمال' },
    year: '2026',
    role: { en: 'Full-Stack Software Engineer', ar: 'مهندس برمجيات Full-Stack' },
    summary: {
      en: 'Dedicated attendance and shift-monitoring system designed to simplify employee check-ins, daily oversight, and operational reporting.',
      ar: 'نظام مخصص لإدارة حضور وانصراف الفرق والورديات لتسهيل المتابعة اليومية واستخراج تقارير الموارد البشرية بدقة.',
    },
    challenge: {
      en: 'Manual attendance logs create payroll errors and leave managers without real-time visibility into shift coverage.',
      ar: 'سجلات الحضور اليدوية تتسبب في أخطاء الرواتب وتمنع الإدارة من رؤية تغطية الورديات بشكل لحظي.',
    },
    solution: {
      en: 'Built a centralized attendance workflow tracking check-in/out logs, shift rules, and structured HR summaries in a clean interface.',
      ar: 'طوّرت نظاماً مركزياً لتسجيل الحضور والانصراف وقواعد الورديات مع تقارير واضحة وسهلة المراجعة للإدارة.',
    },
    highlights: {
      en: [
        'Structured check-in/check-out & shift tracking engine',
        'Clear operational summaries for HR and branch managers',
        'Designed for reliability and straightforward daily team adoption',
      ],
      ar: [
        'تتبع منظم لأوقات الحضور والانصراف والورديات',
        'تقارير واضحة لمديري الفروع والموارد البشرية',
        'واجهة مباشرة وسهلة الاستخدام اليومي لفرق العمل',
      ],
    },
    tags: ['Full-Stack', 'HR & Shifts', 'System Design', 'Enterprise'],
    image: attendImg,
  },
  {
    id: 'sera-gem',
    title: { en: 'Sera Gem — Wellness Clinic', ar: 'مركز سيرا جيم — موقع عيادة وعلاج طبيعي' },
    category: 'web',
    categoryLabel: { en: 'Arabic Web', ar: 'مواقع عربية' },
    year: '2025',
    role: { en: 'Web Designer & Developer', ar: 'مصمم ومطور ويب' },
    summary: {
      en: 'Calm, welcoming Arabic RTL website for Sera Gem clinic presenting wellness and therapeutic services with direct booking channels.',
      ar: 'موقع عربي هادئ ومنظّم لمركز سيرا جيم يعرض الخدمات العلاجية والصحية بوضوح مع قنوات حجز وتواصل فورية.',
    },
    challenge: {
      en: 'Healthcare and wellness visitors look for immediate reassurance, clear treatment descriptions, and effortless mobile appointment contact.',
      ar: 'زوار المراكز العلاجية يبحثون عن الثقة والراحة البصرية، شرح واضح للخدمات، وطريقة سريعة لحجز المواعيد من الهاتف.',
    },
    solution: {
      en: 'Crafted an accessible, RTL-native Arabic web layout with serene visual tone, structured service sections, and lightweight performance.',
      ar: 'صممت واجهة عربية RTL هادئة ومتوازنة تعرض الخدمات والمعلومات الأساسية بأسلوب مبسّط وسرعة تحميل ممتازة.',
    },
    highlights: {
      en: [
        'Native Arabic RTL typography and serene clinic visual language',
        'Lightweight, fast-loading responsive layout across mobile devices',
        'Direct appointment inquiry and service clarity',
      ],
      ar: [
        'تصميم عربي أصيل (RTL) بطابع مريح ومناسب للقطاع العلاجي',
        'أداء خفيف وسريع على جميع الهواتف الذكية',
        'عرض منظم للخدمات وتسهيل حجز المواعيد والتواصل',
      ],
    },
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Arabic RTL'],
    image: seragemImg,
    repoUrl: 'https://github.com/Abdulrahman-adil/sera-gem',
  },
];

export const SERVICE_PLANS: ServicePlan[] = [
  {
    id: 'launch',
    name: { en: 'Launch', ar: 'باقة الانطلاق' },
    priceUsd: '$1,500',
    priceAed: '5,500 AED',
    timeline: { en: '7–10 days delivery', ar: 'تسليم خلال 7–10 أيام' },
    description: {
      en: 'Ideal for founders, clinics, and companies needing a sharp, fast, bilingual presence.',
      ar: 'مثالية للشركات والعيادات وروّاد الأعمال الباحثين عن موقع سريع واحترافي ثنائي اللغة.',
    },
    features: {
      en: [
        '3–5 custom editorial pages (AR / EN)',
        'Responsive mobile-first design & clean typography',
        'Modern React / TypeScript codebase',
        'Technical SEO & performance optimization',
        'WhatsApp & lead capture integration',
        '14-day post-launch support',
      ],
      ar: [
        '3 إلى 5 صفحات مصممة خصيصاً (عربي / إنجليزي)',
        'تصميم متجاوب سريع ومثالي للهواتف',
        'كود حديث ونظيف بـ React و TypeScript',
        'تهيئة أساسية لمحركات البحث (SEO) وسرعة التحميل',
        'ربط مباشر مع واتساب ونماذج التواصل',
        'دعم فني لمدة 14 يوماً بعد الإطلاق',
      ],
    },
  },
  {
    id: 'growth',
    name: { en: 'Growth', ar: 'باقة النمو' },
    badge: { en: 'Most Popular', ar: 'الأكثر طلباً' },
    priceUsd: '$5,000',
    priceAed: '18,500 AED',
    timeline: { en: '2–4 weeks delivery', ar: 'تسليم خلال 2–4 أسابيع' },
    description: {
      en: 'For growing brands and teams needing CMS, custom interactions, or practical AI features.',
      ar: 'للشركات النامية التي تحتاج نظام إدارة محتوى، تجربة تفاعلية متقدمة، أو ميزات ذكاء اصطناعي.',
    },
    featured: true,
    features: {
      en: [
        '6–12 custom pages & bespoke UI system',
        'Bilingual CMS / blog or product catalog',
        'AI assistant or workflow automation integration',
        'Advanced SEO, analytics & conversion tracking',
        'Custom animations & high-craft micro-interactions',
        '30-day priority support & handover session',
      ],
      ar: [
        '6 إلى 12 صفحة مع نظام تصميم مخصص بالكامل',
        'لوحة إدارة محتوى / مدونة أو كتالوج منتجات ثنائي اللغة',
        'دمج مساعد ذكاء اصطناعي أو أتمتة ذكية للردود والعمليات',
        'تحسين متقدم للـ SEO وربط أدوات التحليلات',
        'حركات تفاعلية ناعمة وتجربة مستخدم فاخرة',
        'دعم فني ذو أولوية لمدة 30 يوماً مع جلسة تسليم',
      ],
    },
  },
  {
    id: 'enterprise',
    name: { en: 'Enterprise & Custom', ar: 'الأنظمة والمشاريع الكبرى' },
    priceUsd: '$12,000+',
    priceAed: '44,000+ AED',
    timeline: { en: 'Custom roadmap', ar: 'خطة زمنية مخصصة' },
    description: {
      en: 'End-to-end ERP platforms, full-stack SaaS products, AI agents, or native iOS applications.',
      ar: 'منصات ERP ومحاسبة، تطبيقات SaaS متكاملة، وكلاء ذكاء اصطناعي، أو تطبيقات iOS أصلية.',
    },
    features: {
      en: [
        'Full-stack architecture (.NET / Node.js / SQL)',
        'Role-based dashboards, auth & multi-branch logic',
        'Production AI engineering & API integrations',
        'Native iOS app development (SwiftUI) if required',
        'Security hardening, testing & deployment pipeline',
        'Extended maintenance & team training options',
      ],
      ar: [
        'بناء متكامل للواجهات والأنظمة الخلفية (.NET / Node.js / SQL)',
        'لوحات تحكم، صلاحيات مستخدمين، ودعم تعدد الفروع',
        'هندسة ذكاء اصطناعي وتكاملات API متقدمة للإنتاج',
        'إمكانية تطوير تطبيق iOS أصلي بـ SwiftUI حسب الحاجة',
        'أمان عالٍ، اختبارات، وتجهيز كامل للنشر السحابي',
        'خيارات صيانة شهرية وتدريب لفريق العمل',
      ],
    },
  },
];
