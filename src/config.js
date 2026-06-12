// Barcha shaxsiy ma'lumotlar shu yerda — boshqa fayllarga tegmasdan o'zgartiring.

export const config = {
  // GitHub username — repolar va statistika shu profildan olinadi
  githubUser: 'muk1mov13',

  name: 'Ilhom',
  role: 'AI bots </> automation developer',
  // H1'dagi gradient bilan ajratiladigan so'z (topilmasa oddiy ko'rinadi)
  roleHighlight: 'automation',
  tagline:
    'I build AI-powered Telegram bots, RAG chatbots, automation pipelines, and full-stack web & Flutter apps — from idea to deployment.',

  // Hero'dagi typewriter qatori uchun ixtisosliklar (tartib bilan aylanadi)
  typedRoles: ['Telegram bots', 'RAG chatbots', 'automation pipelines', 'Flutter apps'],

  // Projects bo'limida ko'rsatiladigan loyiha soni (projectDetails kalitlari tartibida).
  featuredCount: 5,

  yearsExperience: 5,

  // Deploy qilgandan keyin to'ldiring — build vaqtida OG meta uchun ishlatiladi (VITE_SITE_URL).
  siteUrl: '',

  links: {
    github: 'https://github.com/muk1mov13',
    telegram: 'https://t.me/muk1mov_13',
    upwork: 'https://www.upwork.com/freelancers/~01ed133ead91a03c34',
    email: 'mailto:muqimovilhom0770@gmail.com',
  },

  services: [
    {
      icon: 'bot',
      title: 'AI chatbots',
      description:
        'Telegram bots powered by GPT or Claude that answer from your own documents — FAQs, catalogs, manuals. Voice messages included.',
    },
    {
      icon: 'automation',
      title: 'Automation & scraping',
      description:
        'Workflow automation, data pipelines, and web scraping with AI-powered processing. Connect your tools and stop doing manual work.',
    },
    {
      icon: 'app',
      title: 'Web & mobile apps',
      description:
        'Full-stack web applications and Flutter mobile apps with Firebase. One developer for the whole product — bot, dashboard, and app.',
    },
  ],

  // Orbit seksiyasidagi texnologiyalar: 3 halqa — har birida 3 ta chip (9 ta jami).
  techStack: [
    'python',
    'javascript',
    'telegram api',
    'flutter',
    'firebase',
    'react',
    'node.js',
    'openai api',
    'java'
  ],

  // Kalitlar GitHub repo nomi bilan mos kelishi shart (Projects modal shu nom orqali bog'lanadi).
  projectDetails: {
    'fast-learn': {
      problem: 'Teaching "Technical Creativity" lacked structured, engaging, and offline-accessible digital tools.',
      solution:
        'Built a gamified offline mobile app based on a 4-stage didactic model featuring interactive modules, premium UI, and step-by-step progress gating.',
      result:
        "Successfully delivered as a Master's thesis product, providing automated grading and offline progress tracking.",
      stack: ['flutter', 'firebase', 'dart'],
    },
    'KPI-platform': {
      problem:
        'Higher education institutions needed an efficient way to track and evaluate faculty performance metrics.',
      solution:
        'Developed an automated web platform to calculate, monitor, and manage KPI indicators for professors and teachers.',
      result:
        'Streamlined the faculty evaluation process, replacing manual calculations with automated reporting and monitoring.',
      stack: ['react', 'python', 'fastapi', 'postgresql'],
    },
    madrasa: {
      problem: 'Islamic school needed a simple digital attendance and student records system.',
      solution: 'Developed a JavaScript web app for staff to manage classes and student data.',
      result: 'Replaced paper registers with a searchable digital dashboard.',
      stack: ['javascript', 'react', 'node.js'],
    },
    'life-planner': {
      problem: 'Users struggled to track habits and daily goals across devices.',
      solution: 'Shipped a React planner with Firebase auth, streak tracking, and mobile-friendly UI.',
      result: 'Live on Vercel with a complete habit-tracking flow from signup to daily check-ins.',
      stack: ['react', 'firebase', 'javascript'],
    },
    autoupgrade: {
      problem: 'Manual student grading and feedback took hours per class.',
      solution: 'Built an AI-assisted grading pipeline with rubric scoring and instant feedback.',
      result: 'Cut grading time by ~70% while keeping consistent evaluation standards.',
      stack: ['javascript', 'node.js', 'openai api'],
    },
  },

  testimonials: [
    {
      quote:
        'Ilhom delivered a working Telegram bot in under a week. Clear communication and solid code.',
      author: 'Freelance client',
      role: 'E-commerce owner',
    },
    {
      quote:
        'He understood the automation problem quickly and connected our tools without over-engineering.',
      author: 'Startup founder',
      role: 'SaaS project',
    },
  ],

  // Web3Forms access key — https://web3forms.com dan oling; bo'sh bo'lsa forma yashirin.
  contactForm: {
    accessKey: import.meta.env.VITE_CONTACT_FORM_KEY || '',
    endpoint: 'https://api.web3forms.com/submit',
  },

  // Hero'dagi bot demo suhbati
  botDemo: [
    { from: 'user', text: 'What is your refund policy?' },
    {
      from: 'bot',
      text: 'You can request a full refund within 14 days of purchase. After that, store credit is available for 30 days. (Source: policy.pdf, p. 3)',
    },
    { from: 'user', text: 'Can I ask by voice message?' },
    { from: 'bot', text: 'Yes — send a voice message and I will transcribe and answer it.' },
  ],
};
