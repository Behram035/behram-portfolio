export interface ProjectItem {
  id: string;
  title: string;
  badge: string;
  summary: string;
  demoUrl: string;
  accentGradient: string;
  metrics: { label: string; value: string }[];
  features: string[];
  techStack: string[];
  order: number;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
  rating: number;
  order: number;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  badge?: string;
  icon: string;
  included: string[];
}

export interface ValuePropItem {
  id: string;
  title: string;
  description: string;
  pill: string;
  icon: string;
}

export interface TechCategorySummary {
  count: number;
  label: string;
}

export interface TechItem {
  name: string;
  category: string;
  initial: string;
  bgTint: string;
  badgeColor: string;
}

export interface BlogPostItem {
  id: string;
  title: string;
  slug: string;
  category: string;
  date: string;
  readTime: string;
  excerpt: string;
  accentGradient: string;
  tags: string[];
  order: number;
}

export const SEED_PROJECTS: Omit<ProjectItem, "id">[] = [
  {
    title: "ERP & Project Tracker",
    badge: "Enterprise ERP",
    summary:
      "Built an internal ERP for 50+ staff with project tracking, HR, finance, and task management modules.",
    demoUrl: "https://portal.scoengineers.com",
    accentGradient: "from-emerald-900 via-teal-800 to-emerald-700",
    metrics: [
      { label: "Status", value: "Live" },
      { label: "Users", value: "50+ Staff" },
      { label: "Modules", value: "4 Core" },
    ],
    features: [
      "Project tracking, HR, finance & task modules",
      "REST APIs with JWT authentication & RBAC",
      "Automated Slack Web API notifications",
      "Google Drive API document integration",
    ],
    techStack: ["Next.js", "Express.js", "PostgreSQL", "Redux Toolkit"],
    order: 1,
  },
  {
    title: "Corporate Website & Admin CMS",
    badge: "Role-Based CMS",
    summary:
      "Developed a corporate web platform and role-based CMS for managing services, portfolios, inquiries, and job postings.",
    demoUrl: "https://scoengineers.com",
    accentGradient: "from-slate-900 via-emerald-900 to-teal-800",
    metrics: [
      { label: "Status", value: "Live" },
      { label: "Security", value: "RBAC + JWT" },
      { label: "Storage", value: "Cloud + Drive" },
    ],
    features: [
      "Role-based CMS for services & portfolios",
      "Inquiry & job posting management workflows",
      "Secure authentication & protected admin routes",
      "Cloudinary & Google Drive file management",
    ],
    techStack: ["Next.js 14", "React 18", "PostgreSQL", "Tailwind CSS"],
    order: 2,
  },
  {
    title: "Nawab Shoe Store",
    badge: "E-Commerce Platform",
    summary:
      "Full-stack e-commerce platform featuring a responsive storefront and complete admin management dashboard.",
    demoUrl: "https://nawabshoes.com",
    accentGradient: "from-emerald-950 via-emerald-800 to-cyan-900",
    metrics: [
      { label: "Status", value: "Live" },
      { label: "Stack", value: "MERN + Next" },
      { label: "Media", value: "Cloudinary" },
    ],
    features: [
      "Storefront catalog, cart & order workflows",
      "Full CRUD admin product & order management",
      "JWT authentication & role-based access control",
      "Cloudinary image uploads & Nodemailer alerts",
    ],
    techStack: ["Next.js", "TypeScript", "MongoDB", "Redux Toolkit", "Tailwind CSS"],
    order: 3,
  },
  {
    title: "Email Management Service",
    badge: ".NET Backend",
    summary:
      "Built workflows to send, read, archive, and manage emails with SQL Server stored procedures and automated AWS S3 archiving.",
    demoUrl: "#portfolio",
    accentGradient: "from-teal-900 via-emerald-800 to-green-900",
    metrics: [
      { label: "Storage", value: "AWS S3" },
      { label: "Database", value: "SQL Server" },
      { label: "Retention", value: "6+ Months" },
    ],
    features: [
      "Workflows to send, read, archive & manage emails",
      "SQL Server stored procedures for fast queries",
      "Automated AWS S3 archiving after six months",
      "Reliable email & response lifecycle tracking",
    ],
    techStack: ["ASP.NET MVC", "Web API", "Razor Pages", "C#", "ADO.NET", "SQL Server"],
    order: 4,
  },
  {
    title: "TaskPulseAdmin",
    badge: ".NET Admin",
    summary:
      "Developed an admin dashboard for API scheduling, endpoint management, execution logs, testing, and user management.",
    demoUrl: "#portfolio",
    accentGradient: "from-emerald-900 via-green-900 to-slate-900",
    metrics: [
      { label: "Auth", value: "JWT" },
      { label: "Logging", value: "Real-Time" },
      { label: "Backend", value: "SQL Server" },
    ],
    features: [
      "API scheduling & endpoint management",
      "Execution logs & interactive API testing",
      "User management with JWT authentication",
      "SQL Server stored procedures integration",
    ],
    techStack: ["ASP.NET Core Web API", "Razor Pages", "JavaScript", "SQL Server"],
    order: 5,
  },
  {
    title: "Centralized Academic Services Platform",
    badge: ".NET Platform",
    summary:
      "Built modules for expert onboarding, assignments, revisions, and order tracking with online payments and MailKit alerts.",
    demoUrl: "#portfolio",
    accentGradient: "from-cyan-950 via-emerald-900 to-teal-900",
    metrics: [
      { label: "Access", value: "JWT / RBAC" },
      { label: "Billing", value: "Online Pay" },
      { label: "Alerts", value: "MailKit" },
    ],
    features: [
      "Expert onboarding & assignment lifecycle",
      "Revision workflows & live order tracking",
      "JWT/RBAC security & SQL stored procedures",
      "Online payments & MailKit notifications",
    ],
    techStack: ["ASP.NET MVC", "Web API", "ADO.NET", "SQL Server", "MailKit"],
    order: 6,
  },
  {
    title: "Company Portal Management System",
    badge: ".NET Enterprise",
    summary:
      "Developed employee modules for leave, attendance, payroll, employee, and department management with JWT/RBAC.",
    demoUrl: "#portfolio",
    accentGradient: "from-emerald-950 via-teal-900 to-slate-900",
    metrics: [
      { label: "Access", value: "JWT / RBAC" },
      { label: "Modules", value: "HR & Payroll" },
      { label: "Database", value: "SQL Server" },
    ],
    features: [
      "Leave, attendance & payroll management modules",
      "Employee & department administration",
      "JWT authentication & role-based access control",
      "SQL Server stored procedures for HR workflows",
    ],
    techStack: ["ASP.NET Core Web API", "ASP.NET MVC", "Razor Pages", "SQL Server"],
    order: 7,
  },
  {
    title: "Energy Management System",
    badge: "Data Analytics",
    summary:
      "Developed and optimized an energy monitoring platform querying PostgreSQL data for interactive Bar, Stacked, Pie, and Heatmap ECharts.",
    demoUrl: "#portfolio",
    accentGradient: "from-emerald-950 via-slate-900 to-emerald-800",
    metrics: [
      { label: "Meters", value: "BTU / Elec / H2O" },
      { label: "Charts", value: "4 EChart Types" },
      { label: "Database", value: "PostgreSQL" },
    ],
    features: [
      "Real-time electricity, water & chilled-water (BTU) meters",
      "Interactive Bar, Stacked, Pie & Heatmap ECharts",
      "Drill-down navigation: Sites → Buildings → Meters",
      "Optimized PostgreSQL queries for improved UX",
    ],
    techStack: ["PostgreSQL", "JavaScript", "Apache ECharts"],
    order: 8,
  },
];

export const SEED_TESTIMONIALS: Omit<TestimonialItem, "id">[] = [
  {
    name: "Engineering Director",
    role: "Operations Lead",
    company: "SCO Engineers",
    quote:
      "Behram delivered our internal ERP for 50+ staff and our new corporate CMS with clean PostgreSQL architecture, RBAC, and seamless Slack and Google Drive integrations.",
    rating: 5,
    order: 1,
  },
  {
    name: "Store Founder",
    role: "Owner",
    company: "Nawab Shoe Store",
    quote:
      "Our Next.js and MongoDB e-commerce store launched smoothly with a fast storefront, Cloudinary product management, and reliable automated email notifications.",
    rating: 5,
    order: 2,
  },
  {
    name: "Tech Lead",
    role: "Engineering Manager",
    company: "Immentia SMC (Pvt.) Ltd.",
    quote:
      "Behram built reliable ASP.NET Core, Web API, MVC, and Razor Pages applications backed by Entity Framework Core, ADO.NET, and MySQL.",
    rating: 5,
    order: 3,
  },
  {
    name: "Senior Developer",
    role: "Team Lead",
    company: "Friendsware Solutions",
    quote:
      "Strong command of ASP.NET Core, EF Core, MVC, and responsive UIs with JavaScript, jQuery, Bootstrap, and Tailwind CSS across MySQL and PostgreSQL.",
    rating: 5,
    order: 4,
  },
];

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: "fullstack-mern",
    title: "Full-Stack MERN & Next.js Apps",
    description:
      "End-to-end web applications built with Next.js App Router, React, Node.js, Express.js, and TypeScript.",
    badge: "Most Popular",
    icon: "Rocket",
    included: [
      "Next.js App Router & React 18+ UI",
      "Node.js & Express.js REST APIs",
      "Redux Toolkit & Tailwind CSS",
      "Production deployment on Vercel",
    ],
  },
  {
    id: "erp-cms",
    title: "ERP & Role-Based CMS",
    description:
      "Custom internal ERPs and admin CMS platforms with multi-role permissions, HR, finance, and content workflows.",
    icon: "Sparkles",
    included: [
      "JWT Authentication & RBAC",
      "PostgreSQL & MongoDB schemas",
      "Cloudinary & Google Drive uploads",
      "Slack & email notifications",
    ],
  },
  {
    id: "ecommerce",
    title: "E-Commerce Platforms",
    description:
      "High-converting storefronts paired with full CRUD admin dashboards for inventory, orders, and customers.",
    icon: "Code2",
    included: [
      "Responsive product storefront",
      "Cart, checkout & order tracking",
      "Admin inventory & role controls",
      "Nodemailer transactional emails",
    ],
  },
  {
    id: "api-auth",
    title: "REST APIs & Security",
    description:
      "Clean client-server architectures with Zod schema validation, JWT authentication, and stored procedures.",
    icon: "Plug",
    included: [
      "RESTful API design & versioning",
      "Zod request & payload validation",
      "SQL Server & PostgreSQL queries",
      "Role-based access control (RBAC)",
    ],
  },
  {
    id: "data-dashboards",
    title: "Analytics & Telemetry Dashboards",
    description:
      "Interactive data visualization platforms with drill-down navigation using Chart.js and Apache ECharts.",
    icon: "BarChart3",
    included: [
      "Chart.js & Apache ECharts integration",
      "Site → building → meter drill-downs",
      "High-volume SQL & MongoDB queries",
      "Execution logs & monitoring UIs",
    ],
  },
  {
    id: "integrations",
    title: "Cloud & API Integrations",
    description:
      "Connect your web app with Slack, Google Drive, Cloudinary, AWS S3 archiving, and email pipelines.",
    icon: "Cpu",
    included: [
      "Slack Web API & Google Drive API",
      "Cloudinary media optimization",
      "AWS S3 automated archiving",
      "Nodemailer & MailKit workflows",
    ],
  },
];

export const VALUE_PROPS: ValuePropItem[] = [
  {
    id: "solid-backend",
    title: "Clean API Architecture",
    description:
      "Well-structured Node.js and Express.js REST APIs with Zod validation and predictable error handling.",
    pill: "REST & Zod validated",
    icon: "Zap",
  },
  {
    id: "security-first",
    title: "JWT & RBAC Security",
    description:
      "Production-grade authentication and role-based access control built into every admin and ERP module.",
    pill: "Role-based access",
    icon: "ShieldCheck",
  },
  {
    id: "dual-db",
    title: "SQL & NoSQL Mastery",
    description:
      "Experienced with PostgreSQL, SQL Server stored procedures, and MongoDB (Mongoose) data modeling.",
    pill: "PostgreSQL & MongoDB",
    icon: "Layers",
  },
  {
    id: "on-time",
    title: "2 Years Proven Delivery",
    description:
      "Track record across freelance client projects, Immentia SMC, and Friendsware Solutions.",
    pill: "2+ years experience",
    icon: "Clock",
  },
  {
    id: "clear-comm",
    title: "Clear Communication",
    description:
      "Direct, responsive collaboration via email, WhatsApp, and Slack with regular progress demos.",
    pill: "Direct collaboration",
    icon: "MessageSquare",
  },
  {
    id: "cloud-integrations",
    title: "Ready Integrations",
    description:
      "Hands-on experience integrating Slack, Google Drive, Cloudinary, AWS S3, and Nodemailer.",
    pill: "Third-party APIs",
    icon: "LifeBuoy",
  },
  {
    id: "data-viz",
    title: "Interactive Dashboards",
    description:
      "Turning complex operational and energy telemetry data into clear Chart.js & ECharts visuals.",
    pill: "Chart.js & ECharts",
    icon: "TrendingUp",
  },
  {
    id: "se-degree",
    title: "Software Engineering Degree",
    description:
      "B.S. in Software Engineering from Air University, Islamabad with strong computer science fundamentals.",
    pill: "B.S. Software Eng.",
    icon: "Award",
  },
];

export const TECH_CATEGORIES: TechCategorySummary[] = [
  { count: 5, label: "Languages" },
  { count: 4, label: "Backend" },
  { count: 3, label: "Databases" },
  { count: 5, label: "Frontend" },
  { count: 2, label: "Charts" },
  { count: 5, label: "Tools & APIs" },
];

export const TECH_STACK: TechItem[] = [
  { name: "C# / ASP.NET Core", category: "Backend", initial: "CS", bgTint: "bg-purple-50", badgeColor: "bg-purple-700" },
  { name: "TypeScript", category: "Language", initial: "TS", bgTint: "bg-blue-50", badgeColor: "bg-blue-600" },
  { name: "JavaScript (ES6+)", category: "Language", initial: "JS", bgTint: "bg-amber-50", badgeColor: "bg-amber-500" },
  { name: "SQL", category: "Language", initial: "SQ", bgTint: "bg-indigo-50", badgeColor: "bg-indigo-600" },
  { name: "Node.js & Express", category: "Backend", initial: "NJ", bgTint: "bg-emerald-50", badgeColor: "bg-emerald-600" },
  { name: "EF Core & ADO.NET", category: "Backend", initial: "EF", bgTint: "bg-violet-50", badgeColor: "bg-violet-700" },
  { name: "MVC & Razor Pages", category: "Backend", initial: "MV", bgTint: "bg-teal-50", badgeColor: "bg-teal-700" },
  { name: "PostgreSQL", category: "Database", initial: "PG", bgTint: "bg-blue-50", badgeColor: "bg-blue-700" },
  { name: "SQL Server & MySQL", category: "Database", initial: "DB", bgTint: "bg-sky-50", badgeColor: "bg-sky-700" },
  { name: "MongoDB", category: "Database", initial: "M", bgTint: "bg-green-50", badgeColor: "bg-green-600" },
  { name: "React & Next.js", category: "Frontend", initial: "N", bgTint: "bg-slate-100", badgeColor: "bg-slate-900" },
  { name: "Redux Toolkit", category: "Frontend", initial: "RT", bgTint: "bg-purple-50", badgeColor: "bg-purple-600" },
  { name: "Tailwind & Bootstrap", category: "Frontend", initial: "TW", bgTint: "bg-cyan-50", badgeColor: "bg-cyan-600" },
  { name: "jQuery", category: "Frontend", initial: "JQ", bgTint: "bg-blue-50", badgeColor: "bg-blue-600" },
  { name: "Chart.js & ECharts", category: "Charts", initial: "CH", bgTint: "bg-rose-50", badgeColor: "bg-rose-600" },
  { name: "AWS S3 & Cloudinary", category: "Tools & APIs", initial: "CL", bgTint: "bg-indigo-50", badgeColor: "bg-indigo-700" },
  { name: "Slack & Drive API", category: "Tools & APIs", initial: "AP", bgTint: "bg-emerald-50", badgeColor: "bg-emerald-700" },
];

export const SEED_BLOG_POSTS: Omit<BlogPostItem, "id">[] = [
  {
    title: "Designing Role-Based ERPs with Next.js, Express.js & PostgreSQL",
    slug: "role-based-erp-nextjs-express-postgresql",
    category: "Full-Stack",
    date: "Dec 2026",
    readTime: "6 min read",
    excerpt:
      "Lessons from building an internal ERP for 50+ staff covering HR, finance, JWT authentication, RBAC, and Slack/Google Drive automation.",
    accentGradient: "from-emerald-900 via-teal-800 to-emerald-700",
    tags: ["Next.js", "Express.js", "PostgreSQL"],
    order: 1,
  },
  {
    title: "Building a Full-Stack E-Commerce Platform with MongoDB & Redux Toolkit",
    slug: "ecommerce-mongodb-redux-toolkit",
    category: "Frontend Development",
    date: "Nov 2026",
    readTime: "5 min read",
    excerpt:
      "How to structure storefront state with RTK, secure admin CRUD routes, handle Cloudinary media uploads, and trigger Nodemailer order alerts.",
    accentGradient: "from-slate-900 via-emerald-900 to-green-800",
    tags: ["MongoDB", "Redux Toolkit", "Tailwind CSS"],
    order: 2,
  },
  {
    title: "Interactive Utility Telemetry with Chart.js & Apache ECharts",
    slug: "utility-telemetry-chartjs-echarts",
    category: "Backend Development",
    date: "Oct 2026",
    readTime: "5 min read",
    excerpt:
      "Querying real-time electricity, water, and chilled-water meter readings and rendering drill-down charts across sites, buildings, and meters.",
    accentGradient: "from-emerald-950 via-cyan-900 to-emerald-800",
    tags: ["SQL", "Chart.js", "Apache ECharts"],
    order: 3,
  },
];
