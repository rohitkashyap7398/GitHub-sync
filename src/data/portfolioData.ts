export interface CapabilityItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  focusTitle: string;
  focusDescription: string;
  deliverables: string[];
  coreStack: string[];
}

export interface TechItem {
  name: string;
  domain: 'Frontend' | 'Backend' | 'Design & Motion' | 'Tools & Platforms' | 'AI & Integrations';
  summary: string;
  shortCode: string;
  tint: string;
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  bullets: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  year: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: 'Full Stack' | 'AI & Data' | 'Creative 3D' | 'Mobile & UI';
  stackLabel: string;
  description: string;
  architecture: string;
  highlights: string[];
  technologies: string[];
  repoUrl: string;
  liveUrl?: string;
}

export interface ShowreelMediaItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  type: 'video' | 'image';
  src: string;
  caption: string;
}

export interface GalleryItem {
  id: string;
  index: string;
  label: string;
  caption: string;
  src: string;
  alt: string;
}

export interface AiMarketSegment {
  id: string;
  label: string;
  shortLabel: string;
  share: number;
  highlightColor: string;
  takeaway: string;
}

export const PORTFOLIO_ASSETS = {
  showreelBust: '/src/assets/images/showreel_sculptural_bust_1797075047556.jpg',
  showreelTopology: '/src/assets/images/showreel_neural_topology_1797075047575.jpg',
  readmeMotionVideo: '/assets/aistudio/20261212-1115-56.9839316_57af4cbd.mp4',
  designReferenceVideo: '/assets/aistudio/20261212-1136-42.9123889_a4631e8b.mp4',
};

export const PROFILE_META = {
  name: 'Rohit Kashyap',
  handle: '@rohitkashyap7398',
  location: 'Lucknow, IN',
  currentOrg: 'Sheryians Pvt. Ltd. (Remote)',
  availability: 'Available · Full-Time',
  roles: ['UI/UX Designer', 'Full Stack Engineer', 'MERN & Gen AI Builder'],
  bio: 'B.Tech CSE graduate building scalable, production-ready MERN apps with polished UX.',
  idCode: 'ID · 7398 · OPEN TO WORK',
  stats: [
    { label: 'Public Repositories', value: '56', detail: 'GitHub · Active since 2024' },
    { label: 'Core Domains', value: '05', detail: 'MERN · UI/UX · Gen AI · 3D' },
    { label: 'Tools & Frameworks', value: '43', detail: 'Full-Stack, ML & Cloud Ecosystem' },
    { label: 'Building Since', value: 'Jan 2024', detail: 'Full-Time & Remote Ready' },
  ],
  links: {
    linkedin: 'https://linkedin.com/in/rohit-kashyap73',
    linkedinLabel: 'in/rohit-kashyap73',
    github: 'https://github.com/rohitkashyap7398',
    githubLabel: '@rohitkashyap7398',
    portfolio: 'https://cool-dango-ca326e.netlify.app',
    portfolioLabel: 'cool-dango-ca326e.netlify.app',
    email: 'rohitkashyap7398@gmail.com',
  },
};

export const CAPABILITIES: CapabilityItem[] = [
  {
    id: 'mern',
    index: '01',
    title: 'Full Stack (MERN)',
    subtitle: 'React, Node, Express, MongoDB, REST APIs',
    focusTitle: 'Production MERN Architecture',
    focusDescription:
      'End-to-end web applications engineered with modular React interfaces, resilient Node/Express services, and indexed MongoDB schemas built for scale.',
    deliverables: [
      'Modular REST API design with structured validation & error boundaries',
      'Role-based access control, JWT sessions, and protected client routing',
      'Optimized state management and responsive component systems',
    ],
    coreStack: ['React.js', 'Next.js', 'Node.js', 'Express.js', 'MongoDB'],
  },
  {
    id: 'uiux',
    index: '02',
    title: 'UI/UX and Prototyping',
    subtitle: 'Figma to pixel-accurate React and Tailwind',
    focusTitle: 'Product UI/UX',
    focusDescription:
      'Figma prototypes turned into pixel-accurate React interfaces. Mobile-first layouts, dashboards, and dark/light mode systems crafted with visual restraint.',
    deliverables: [
      'High-fidelity interactive Figma prototypes & component tokens',
      'Pixel-accurate Tailwind CSS & responsive grid systems',
      'Accessible keyboard navigation and crisp typographic hierarchy',
    ],
    coreStack: ['Figma', 'Tailwind CSS', 'React.js', 'Material UI', 'CSS3'],
  },
  {
    id: 'genai',
    index: '03',
    title: 'Generative AI Features',
    subtitle: 'Google AI Studio and Gen AI API integration',
    focusTitle: 'Context-Aware Gen AI Workflows',
    focusDescription:
      'Integrating Google Generative AI and structured LLM pipelines into web products for intelligent resume matching, conversational chat, and content synthesis.',
    deliverables: [
      'Streaming conversational interfaces with persistent context history',
      'Structured JSON output parsing for job & candidate matching',
      'FastAPI & Python microservice bridges for ML workflows',
    ],
    coreStack: ['Google AI Studio', 'Generative AI API', 'Python', 'FastAPI'],
  },
  {
    id: 'realtime',
    index: '04',
    title: 'Real-Time and Payments',
    subtitle: 'Socket.IO, JWT auth, Razorpay checkout',
    focusTitle: 'Live Systems & Checkout Flows',
    focusDescription:
      'Low-latency bidirectional messaging with Socket.IO, live booking slot synchronization, and verified Razorpay payment pipelines with webhook confirmation.',
    deliverables: [
      'Real-time chat, live notifications, and slot availability updates',
      'End-to-end Razorpay order creation and signature verification',
      'Secure JWT refresh token rotation and session handling',
    ],
    coreStack: ['Socket.IO', 'Razorpay', 'JWT Auth', 'Node.js'],
  },
  {
    id: 'creative3d',
    index: '05',
    title: 'Creative 3D Web',
    subtitle: 'Three.js, GSAP and Framer Motion',
    focusTitle: 'Interactive Motion & 3D Scenes',
    focusDescription:
      'Expressive browser experiences combining hardware-accelerated Three.js geometry, scroll-choreographed GSAP timelines, and tactile Motion micro-interactions.',
    deliverables: [
      'Interactive 3D hero viewports and particle systems with Three.js',
      'Choreographed GSAP scroll triggers and smooth page transitions',
      '60fps compositor-first micro-animations with Framer Motion',
    ],
    coreStack: ['Three.js', 'GSAP', 'Framer Motion', 'JavaScript'],
  },
];

export const TECH_STACK: TechItem[] = [
  // Frontend
  { name: 'React.js', domain: 'Frontend', shortCode: 'RE', tint: 'rgba(97, 218, 251, 0.22)', summary: 'Component-driven SPA and interactive state architecture' },
  { name: 'Next.js', domain: 'Frontend', shortCode: 'NX', tint: 'rgba(255, 255, 255, 0.2)', summary: 'Full-stack React framework with SSR, routing, and SEO optimization' },
  { name: 'JavaScript', domain: 'Frontend', shortCode: 'JS', tint: 'rgba(247, 223, 30, 0.22)', summary: 'Modern ES2023+ asynchronous patterns and browser APIs' },
  { name: 'HTML5', domain: 'Frontend', shortCode: 'H5', tint: 'rgba(227, 79, 38, 0.25)', summary: 'Semantic, accessible document structure' },
  { name: 'CSS3', domain: 'Frontend', shortCode: 'C3', tint: 'rgba(21, 114, 182, 0.25)', summary: 'Grid, Flexbox, custom properties, and responsive layouts' },
  { name: 'Tailwind CSS', domain: 'Frontend', shortCode: 'TW', tint: 'rgba(56, 189, 248, 0.22)', summary: 'Utility-first design systems with precision token control' },
  { name: 'Bootstrap', domain: 'Frontend', shortCode: 'BS', tint: 'rgba(121, 82, 179, 0.24)', summary: 'Rapid responsive layout scaffolding' },
  { name: 'Material UI', domain: 'Frontend', shortCode: 'MU', tint: 'rgba(0, 127, 255, 0.24)', summary: 'Enterprise React UI component suites' },

  // Backend
  { name: 'Node.js', domain: 'Backend', shortCode: 'ND', tint: 'rgba(83, 158, 67, 0.24)', summary: 'Event-driven server runtime for scalable APIs' },
  { name: 'Express.js', domain: 'Backend', shortCode: 'EX', tint: 'rgba(228, 228, 231, 0.18)', summary: 'Middleware-oriented REST API routing and authentication' },
  { name: 'MongoDB', domain: 'Backend', shortCode: 'MG', tint: 'rgba(71, 162, 72, 0.24)', summary: 'Document data modeling, aggregation pipelines, and indexing' },
  { name: 'Python', domain: 'Backend', shortCode: 'PY', tint: 'rgba(55, 118, 171, 0.28)', summary: 'Backend scripting, AI microservices, and data pipelines' },
  { name: 'Django', domain: 'Backend', shortCode: 'DJ', tint: 'rgba(68, 183, 139, 0.24)', summary: 'Structured MVC web platforms and institutional portals' },
  { name: 'FastAPI', domain: 'Backend', shortCode: 'FA', tint: 'rgba(0, 150, 136, 0.28)', summary: 'High-speed typed Python APIs for AI matching engines' },
  { name: 'MySQL', domain: 'Backend', shortCode: 'SQ', tint: 'rgba(0, 117, 143, 0.26)', summary: 'Relational schemas, joins, and transactional queries' },
  { name: 'PostgreSQL', domain: 'Backend', shortCode: 'PG', tint: 'rgba(129, 140, 248, 0.24)', summary: 'Production relational database design and analytics' },
  { name: 'C', domain: 'Backend', shortCode: 'C', tint: 'rgba(92, 141, 188, 0.24)', summary: 'Systems programming, memory management, and foundational algorithms' },
  { name: 'Java', domain: 'Backend', shortCode: 'JV', tint: 'rgba(249, 115, 22, 0.24)', summary: 'Object-oriented data structures and foundational engineering' },
  { name: 'REST API', domain: 'Backend', shortCode: 'AP', tint: 'rgba(56, 189, 248, 0.22)', summary: 'Contract-driven HTTP endpoints with structured validation' },

  // Design + Animation
  { name: 'Figma', domain: 'Design & Motion', shortCode: 'FG', tint: 'rgba(162, 89, 255, 0.24)', summary: 'Wireframing, component libraries, and high-fidelity UI prototypes' },
  { name: 'GSAP', domain: 'Design & Motion', shortCode: 'GS', tint: 'rgba(136, 206, 2, 0.22)', summary: 'Precision timeline choreography and scroll-driven animations' },
  { name: 'Framer Motion', domain: 'Design & Motion', shortCode: 'FM', tint: 'rgba(187, 75, 150, 0.24)', summary: 'Declarative React layout and spring transitions' },
  { name: 'Three.js', domain: 'Design & Motion', shortCode: '3D', tint: 'rgba(244, 244, 245, 0.18)', summary: 'WebGL 3D scenes, shaders, and interactive particle fields' },

  // Tools + Platforms
  { name: 'Git', domain: 'Tools & Platforms', shortCode: 'GT', tint: 'rgba(240, 80, 50, 0.26)', summary: 'Branching workflows, rebasing, and version control' },
  { name: 'GitHub', domain: 'Tools & Platforms', shortCode: 'GH', tint: 'rgba(255, 255, 255, 0.2)', summary: 'Open-source collaboration, CI workflows, and profile craft' },
  { name: 'VS Code', domain: 'Tools & Platforms', shortCode: 'VS', tint: 'rgba(0, 122, 204, 0.26)', summary: 'Primary engineering environment and debugging toolkit' },
  { name: 'Docker', domain: 'Tools & Platforms', shortCode: 'DK', tint: 'rgba(36, 150, 237, 0.26)', summary: 'Containerized local development and deployment parity' },
  { name: 'AWS', domain: 'Tools & Platforms', shortCode: 'AW', tint: 'rgba(255, 153, 0, 0.24)', summary: 'Cloud compute, storage, and scalable production hosting' },
  { name: 'Google Cloud', domain: 'Tools & Platforms', shortCode: 'GC', tint: 'rgba(66, 133, 244, 0.25)', summary: 'Managed cloud infrastructure and AI platform APIs' },
  { name: 'Vercel', domain: 'Tools & Platforms', shortCode: 'VC', tint: 'rgba(255, 255, 255, 0.2)', summary: 'Edge deployments and preview environments' },
  { name: 'Netlify', domain: 'Tools & Platforms', shortCode: 'NL', tint: 'rgba(0, 199, 183, 0.24)', summary: 'Continuous frontend hosting and release pipelines' },
  { name: 'Postman', domain: 'Tools & Platforms', shortCode: 'PM', tint: 'rgba(255, 108, 55, 0.24)', summary: 'API contract verification and automated collection testing' },

  // AI + Integrations
  { name: 'Google AI Studio', domain: 'AI & Integrations', shortCode: 'GA', tint: 'rgba(96, 165, 250, 0.24)', summary: 'Prompt prototyping and Gemini model integration' },
  { name: 'Generative AI API', domain: 'AI & Integrations', shortCode: 'AI', tint: 'rgba(96, 165, 250, 0.24)', summary: 'Production LLM chat, summarization, and matching pipelines' },
  { name: 'TensorFlow', domain: 'AI & Integrations', shortCode: 'TF', tint: 'rgba(255, 111, 0, 0.26)', summary: 'Deep learning model training and inference pipelines' },
  { name: 'PyTorch', domain: 'AI & Integrations', shortCode: 'PT', tint: 'rgba(238, 76, 44, 0.26)', summary: 'Neural network experimentation and tensor computation' },
  { name: 'scikit-learn', domain: 'AI & Integrations', shortCode: 'SK', tint: 'rgba(248, 153, 57, 0.24)', summary: 'Classical ML classification, clustering, and evaluation' },
  { name: 'OpenCV', domain: 'AI & Integrations', shortCode: 'CV', tint: 'rgba(124, 58, 237, 0.26)', summary: 'Computer vision pipelines and real-time image processing' },
  { name: 'NumPy', domain: 'AI & Integrations', shortCode: 'NP', tint: 'rgba(77, 171, 207, 0.25)', summary: 'Vectorized numerical computing and matrix operations' },
  { name: 'Pandas', domain: 'AI & Integrations', shortCode: 'PD', tint: 'rgba(167, 139, 250, 0.25)', summary: 'Tabular data wrangling and feature engineering' },
  { name: 'Razorpay', domain: 'AI & Integrations', shortCode: 'RZ', tint: 'rgba(51, 149, 255, 0.24)', summary: 'Secure checkout flows and payment verification' },
  { name: 'Socket.IO', domain: 'AI & Integrations', shortCode: 'SO', tint: 'rgba(228, 228, 231, 0.2)', summary: 'Real-time event streams, chat rooms, and live booking updates' },
  { name: 'JWT Auth', domain: 'AI & Integrations', shortCode: 'JW', tint: 'rgba(251, 113, 133, 0.24)', summary: 'Stateless token authentication and role authorization' },
];

export const ORBIT_NODES = [
  { id: 'JavaScript', label: 'JavaScript', x: 50, y: 12, domain: 'Frontend' },
  { id: 'React.js', label: 'React', x: 24, y: 28, domain: 'Frontend' },
  { id: 'Tailwind CSS', label: 'Tailwind', x: 76, y: 26, domain: 'Frontend' },
  { id: 'Next.js', label: 'Next.js', x: 14, y: 48, domain: 'Frontend' },
  { id: 'Node.js', label: 'Node.js', x: 82, y: 42, domain: 'Backend' },
  { id: 'Express.js', label: 'Express', x: 20, y: 68, domain: 'Backend' },
  { id: 'Figma', label: 'Figma', x: 80, y: 62, domain: 'Design & Motion' },
  { id: 'MongoDB', label: 'MongoDB', x: 74, y: 78, domain: 'Backend' },
  { id: 'GSAP', label: 'GSAP', x: 24, y: 84, domain: 'Design & Motion' },
  { id: 'Three.js', label: 'Three.js', x: 52, y: 90, domain: 'Design & Motion' },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    company: 'Sheryians Pvt. Ltd. (Remote)',
    role: 'Full Stack Developer Intern · UI/UX Designer',
    period: 'Sep 2025 – Present',
    location: 'Remote',
    bullets: [
      'Developed AI-powered MERN apps with Google Generative AI integration, improving engagement through context-aware features.',
      'Designed responsive UIs in Figma, React.js and Tailwind CSS with pixel-perfect accuracy across devices.',
      'Collaborated on production-grade REST API development and UI/UX prototyping in an agile team.',
    ],
  },
  {
    company: 'Digi(Coders) Technologies Pvt. Ltd.',
    role: 'Frontend Developer',
    period: 'Jan 2024 – Dec 2024',
    location: 'Lucknow, IN',
    bullets: [
      'Built and delivered multiple client-facing web projects using React.js, HTML5, CSS3 and JavaScript, consistently meeting deadlines.',
      'Improved UI performance and cross-browser compatibility; contributed to layout optimization with measurable UX improvement.',
      'Hands-on with agile workflows, testing, debugging and code review.',
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'B.Tech — Computer Science & Engineering',
    institution: 'Shivnath Institute for Technical Education',
    year: '2025 (Appearing)',
  },
  {
    degree: 'Diploma — Computer Science',
    institution: 'BTEUP Board, Lucknow',
    year: '2024',
  },
  {
    degree: 'Bachelor of Science',
    institution: 'Dr. Bhimrao Ambedkar University, Agra',
    year: '2022',
  },
  {
    degree: 'Computer Course',
    institution: 'NIXA Computer Institute',
    year: '2022',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  { title: 'Full Stack Web Dev', issuer: 'Sheryians Coding School' },
  { title: 'MERN Stack Development', issuer: 'Online Certification' },
  { title: 'UI/UX Design Fundamentals', issuer: 'Figma Course' },
  { title: 'Generative AI', issuer: 'Google AI Studio' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'ecommerce',
    index: '01',
    title: 'E-Commerce Platform',
    category: 'Full Stack',
    stackLabel: 'MERN · RAZORPAY',
    description:
      'Full-featured e-commerce platform with product management, JWT auth, and Razorpay payment integration.',
    architecture:
      'Built with a React storefront backed by an Express REST API and MongoDB catalog models. Features role-protected inventory CRUD, cart persistence, and cryptographic Razorpay signature validation.',
    highlights: [
      'Complete order lifecycle from cart checkout to verified Razorpay webhooks',
      'Admin product & inventory management dashboard with search and category filtering',
      'Stateless JWT authentication with protected customer & admin routes',
    ],
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Razorpay', 'JWT Auth'],
    repoUrl: 'https://github.com/rohitkashyap7398',
  },
  {
    id: 'ai-chat',
    index: '02',
    title: 'AI Chat Application',
    category: 'AI & Data',
    stackLabel: 'MERN · GEN AI',
    description:
      'AI chat app with Google Generative AI, real-time messaging, and persistent conversation history.',
    architecture:
      'Pairs a responsive streaming chat client with a Node.js proxy calling Google Generative AI, storing multi-turn conversation threads in MongoDB for instant recall.',
    highlights: [
      'Streaming token output with markdown code highlighting and copy controls',
      'Thread-based conversation history persisted per user session',
      'Prompt presets and temperature-tuned response modes',
    ],
    technologies: ['React.js', 'Node.js', 'MongoDB', 'Google AI Studio', 'Generative AI API'],
    repoUrl: 'https://github.com/rohitkashyap7398',
  },
  {
    id: 'job-portal',
    index: '03',
    title: 'Job Portal with AI Matching',
    category: 'AI & Data',
    stackLabel: 'REACT · PYTHON · FASTAPI',
    description:
      'AI-powered job platform recommending roles based on skills, featuring automated resume parsing.',
    architecture:
      'Combines a React candidate/recruiter interface with a FastAPI Python backend that parses uploaded resumes and computes semantic skill-to-role compatibility.',
    highlights: [
      'Automated PDF resume extraction and structured skill tagging',
      'Ranked role recommendations tailored to candidate proficiency',
      'Separate candidate application tracker and recruiter pipeline views',
    ],
    technologies: ['React.js', 'Python', 'FastAPI', 'PostgreSQL', 'Generative AI API'],
    repoUrl: 'https://github.com/rohitkashyap7398',
  },
  {
    id: 'healthcare',
    index: '04',
    title: 'Healthcare Appointment App',
    category: 'Full Stack',
    stackLabel: 'MERN · SOCKET.IO',
    description:
      'Doctor-patient booking system with real-time slot availability and automated email notifications.',
    architecture:
      'Uses Socket.IO room broadcasts to synchronize appointment slot reservations in real time, preventing double-bookings while dispatching confirmation emails.',
    highlights: [
      'Instant real-time slot locking across connected patient sessions',
      'Specialty & doctor availability filters with structured medical schedules',
      'Automated booking confirmation and reminder notifications',
    ],
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Socket.IO'],
    repoUrl: 'https://github.com/rohitkashyap7398',
  },
  {
    id: 'food-delivery',
    index: '05',
    title: 'Food Delivery App',
    category: 'Full Stack',
    stackLabel: 'MERN · MAPS',
    description:
      'Zomato-inspired food ordering platform with restaurant listing, live order tracking, and payments.',
    architecture:
      'Multi-vendor catalog architecture with geolocation restaurant filtering, dynamic cart state, and live order status transitions from kitchen to doorstep.',
    highlights: [
      'Restaurant discovery with cuisine filters and menu customization',
      'Live order stage tracking and delivery timeline updates',
      'Integrated online payment flow and order history ledger',
    ],
    technologies: ['React.js', 'Node.js', 'MongoDB', 'Express.js', 'Razorpay'],
    repoUrl: 'https://github.com/rohitkashyap7398',
  },
  {
    id: 'blog-cms',
    index: '06',
    title: 'Blog CMS Platform',
    category: 'Full Stack',
    stackLabel: 'NEXT.JS · MONGODB',
    description:
      'Full-stack publishing platform with rich text editor, SEO optimization, and admin content panel.',
    architecture:
      'Server-rendered Next.js frontend paired with MongoDB article storage, generating dynamic OpenGraph metadata and clean slug-based routing.',
    highlights: [
      'Rich formatted article editor with draft/publish workflow',
      'Automated meta tags, OpenGraph previews, and clean URL slugs',
      'Admin editorial dashboard with post analytics and tag organization',
    ],
    technologies: ['Next.js', 'MongoDB', 'Tailwind CSS', 'JWT Auth'],
    repoUrl: 'https://github.com/rohitkashyap7398',
  },
  {
    id: 'nalanda',
    index: '07',
    title: 'Nalanda Open University',
    category: 'Full Stack',
    stackLabel: 'PYTHON · DJANGO',
    description:
      'Academic web application for student records, attendance management, and administrative operations.',
    architecture:
      'Built on Django MVT architecture with relational database tables for enrollments, attendance logs, and faculty administrative controls.',
    highlights: [
      'Structured student registry and course enrollment workflows',
      'Faculty attendance tracking and printable summary reports',
      'Role-scoped Django admin panel for institutional management',
    ],
    technologies: ['Python', 'Django', 'MySQL', 'HTML5', 'CSS3'],
    repoUrl: 'https://github.com/rohitkashyap7398',
  },
  {
    id: 'portfolio-3d',
    index: '08',
    title: '3D Portfolio Website',
    category: 'Creative 3D',
    stackLabel: 'THREE.JS · GSAP',
    description:
      'Immersive 3D portfolio featuring interactive Three.js models, particle systems, and scroll animations.',
    architecture:
      'Combines a WebGL Three.js canvas with GSAP ScrollTrigger timelines to choreograph camera angles and geometry transforms smoothly at 60fps.',
    highlights: [
      'Custom Three.js particle field reacting to pointer velocity',
      'Scroll-synchronized camera choreography powered by GSAP',
      'Optimized asset loading and responsive viewport scaling',
    ],
    technologies: ['Three.js', 'GSAP', 'React.js', 'Tailwind CSS'],
    repoUrl: 'https://github.com/rohitkashyap7398',
  },
  {
    id: 'admin-dashboard',
    index: '09',
    title: 'Admin Dashboard UI',
    category: 'Mobile & UI',
    stackLabel: 'REACT · CHART.JS',
    description:
      'Modern administrative console with real-time analytics charts, user management, and theme switching.',
    architecture:
      'Modular React dashboard layout with responsive data tables, Chart.js time-series visualizations, and persistent dark/light theme tokens.',
    highlights: [
      'Interactive telemetry graphs with timeframe comparison controls',
      'Filterable user directory with role permissions management',
      'Unified dark and light mode design token architecture',
    ],
    technologies: ['React.js', 'Tailwind CSS', 'JavaScript', 'Figma'],
    repoUrl: 'https://github.com/rohitkashyap7398',
  },
  {
    id: 'social-app',
    index: '10',
    title: 'Social Media App',
    category: 'Mobile & UI',
    stackLabel: 'REACT NATIVE · FIREBASE',
    description:
      'Cross-platform mobile social app with media posts, real-time chat, notifications, and image filters.',
    architecture:
      'Built in React Native with Firebase Auth, Firestore real-time listeners, and cloud storage for instant feed updates and direct messaging.',
    highlights: [
      'Real-time feed updates, likes, comments, and user follow graph',
      'Direct one-to-one messaging with live read indicators',
      'Mobile-native image upload pipeline with visual filter presets',
    ],
    technologies: ['React Native', 'Firebase', 'JavaScript', 'Figma'],
    repoUrl: 'https://github.com/rohitkashyap7398',
  },
];

export const SHOWREEL_ITEMS: ShowreelMediaItem[] = [
  {
    id: 'readme-motion',
    index: '01',
    title: 'GitHub Profile README Motion System',
    subtitle: 'Interactive Recording · rohitkashyap7398',
    type: 'video',
    src: PORTFOLIO_ASSETS.readmeMotionVideo,
    caption: 'Live walkthrough of the animated SVG & crimson obsidian profile architecture.',
  },
  {
    id: 'sculptural-study',
    index: '02',
    title: 'Monochrome Form & Shadow Study',
    subtitle: 'Visual Direction · Chiaroscuro 3D',
    type: 'image',
    src: PORTFOLIO_ASSETS.showreelBust,
    caption: 'High-contrast obsidian lighting and sculptural silhouette composition.',
  },
  {
    id: 'neural-topology',
    index: '03',
    title: 'Volumetric Neural Topology',
    subtitle: 'Data & Shader Art · Crimson Matrix',
    type: 'image',
    src: PORTFOLIO_ASSETS.showreelTopology,
    caption: 'Isometric crimson signal surface and connected neural layer visualization.',
  },
];

export const AI_MARKET_DATA: AiMarketSegment[] = [
  {
    id: 'nlp',
    label: 'Natural Language Processing',
    shortLabel: 'NLP',
    share: 10,
    highlightColor: '#fb7185',
    takeaway: 'Powering conversational AI chat applications, semantic search, and structured prompt pipelines.',
  },
  {
    id: 'autonomous',
    label: 'Autonomous & Sensor Technology',
    shortLabel: 'Autonomous',
    share: 9,
    highlightColor: '#f43f5e',
    takeaway: 'Real-time spatial awareness, telemetry processing, and automated edge decision loops.',
  },
  {
    id: 'vision',
    label: 'Computer Vision',
    shortLabel: 'Vision',
    share: 9,
    highlightColor: '#e11d48',
    takeaway: 'Applied OpenCV & visual recognition systems for document extraction and image classification.',
  },
  {
    id: 'robotics',
    label: 'AI Robotics',
    shortLabel: 'Robotics',
    share: 6,
    highlightColor: '#be123c',
    takeaway: 'Embodied control systems bridging sensor streams with intelligent actuation.',
  },
  {
    id: 'ml',
    label: 'Machine Learning',
    shortLabel: 'Machine Learning',
    share: 66,
    highlightColor: '#ef4444',
    takeaway:
      'Machine Learning is about two-thirds of the AI market — I build with TensorFlow, PyTorch, scikit-learn & OpenCV.',
  },
];
