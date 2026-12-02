export const profile = {
  name: "Kannapu Rajasekhar Reddy",
  shortName: "Rajasekhar Reddy",
  title: "Principal Engineering Manager",
  designation: "Engineering Leader · AI Builder · Endurance Runner",
  location: "Hyderabad, India",
  email: "rajasekhar.sachin@gmail.com",
  linkedin: "https://www.linkedin.com/in/kannapurajasekharreddy/" as string | null,
  github: "https://github.com/rajasekharreddykannapu",
  instagram: "https://www.instagram.com/krsreddy200/",
  headline: "Building intelligent systems. Going the extra mile.",
  valueProp:
    "Principal Engineering Manager at Kenyt.AI — shipping conversational AI and cloud-native SaaS, leading a 9-person engineering team, and logging the miles that keep the craft honest.",
  summary:
    "Principal Engineering Manager with 6+ years of experience building scalable, distributed, cloud-native SaaS platforms. Proven track record of scaling systems, teams, and revenue (₹10L → $1M, 10 → 1000+ customers). Expertise in microservices architecture, API design, performance optimization, and high-availability systems using C#, Angular, and Azure. Strong background in technical leadership, system design, and engineering execution.",
};

export type Stat = { value: string; label: string };

export const stats: Stat[] = [
  { value: "6+", label: "Years of experience" },
  { value: "9", label: "Engineers led" },
  { value: "1000+", label: "Customers scaled to" },
];

export type ExperienceEntry = {
  role: string;
  company: string;
  start: string;
  end: string;
  bullets: string[];
};

export const experience: ExperienceEntry[] = [
  {
    role: "Principal Engineering Manager",
    company: "Kenyt.AI",
    start: "May 2025",
    end: "Present",
    bullets: [
      "Lead a 9-person engineering team delivering AI-driven products and SaaS platforms across multiple clusters.",
      "Define and execute the strategic technical roadmap, aligning engineering initiatives with business OKRs and scalable architecture principles.",
      "Mentor senior engineers and managers, driving best practices and architectural standards org-wide.",
      "Independently architected and executed full migration from .NET Framework 4.8 to .NET 8 (Mar 2025), enabling cloud-native application deployment and delivering measurable performance optimization across the platform.",
    ],
  },
  {
    role: "Staff Engineering Manager",
    company: "Kenyt.AI",
    start: "Apr 2024",
    end: "Apr 2025",
    bullets: [
      "Scaled and managed a ~10-person engineering team delivering high-performance web applications for enterprise clients.",
      "Architected full-stack solutions and designed microservices-based distributed systems using C#, Angular & Elasticsearch, with a focus on API design, performance optimization, and reliability.",
      "Migrated Angular frontend from v8 to v16, improving performance and long-term framework supportability.",
      "Engineered Azure publish pipeline producing deployment-ready DLL artifacts for multi-cluster rollouts, eliminating manual build steps.",
    ],
  },
  {
    role: "Senior Technical Lead",
    company: "Kenyt.AI",
    start: "Mar 2023",
    end: "Mar 2024",
    bullets: [
      "Managed and mentored a team of 4 engineers; guided feature delivery and scalability improvements.",
      "Established CI/CD pipelines to accelerate releases; conducted code reviews and technical interviews.",
    ],
  },
  {
    role: "Software Engineer",
    company: "Kenyt.AI",
    start: "Jun 2019",
    end: "Mar 2023",
    bullets: [
      "One of the earliest engineers at Kenyt.AI; built and scaled core platform capabilities that laid the foundation for the company's rapid growth.",
      "Built core components of Kenyt's conversational AI platform; optimised Elasticsearch queries for faster response times.",
      "Migrated dashboard from ASP.NET MVC to REST API + Angular architecture; built automated invoicing system.",
    ],
  },
  {
    role: "Research Intern",
    company: "Siemens Technology India",
    start: "May 2018",
    end: "Jul 2018",
    bullets: [
      "Evaluated YOLO & YOLOv2 for real-time object detection; built recognition pipeline for live and offline video streams.",
    ],
  },
];

export const education = {
  school: "Indian Institute of Technology, Kharagpur",
  year: "2019",
  degree: "Dual Degree – B.Tech & M.Tech, Computer Science & Engineering",
};

export const skills = [
  {
    group: "Architecture",
    items: [
      "Microservices",
      "System Design",
      "Distributed Systems",
      "Scalable Architecture",
      "API Design",
      "Design Patterns",
      "REST API",
    ],
  },
  {
    group: "Languages",
    items: ["C#", "C++", "JavaScript"],
  },
  {
    group: "Frameworks",
    items: ["Angular", "ASP.NET Web API", ".NET 8"],
  },
  {
    group: "Cloud & Data",
    items: ["Azure", "Elasticsearch", "Redis"],
  },
  {
    group: "Leadership & Practice",
    items: [
      "Technical Mentoring",
      "Team Leadership",
      "Agile / Scrum",
      "CI/CD Pipelines",
      "Performance Optimization",
    ],
  },
];

export type ImpactEntry = {
  title: string;
  description: string;
  metric: string;
};

export const impact: ImpactEntry[] = [
  {
    metric: ".NET 4.8 → .NET 8",
    title: "Full-Platform Framework Migration",
    description:
      "Independently architected and executed a full migration from .NET Framework 4.8 to .NET 8, unlocking cloud-native deployment and measurable performance gains across the platform.",
  },
  {
    metric: "Angular v8 → v16",
    title: "Frontend Modernization",
    description:
      "Led the Angular frontend migration across the platform, improving runtime performance and securing long-term framework supportability without pausing feature delivery.",
  },
  {
    metric: "Manual → Automated",
    title: "Azure Multi-Cluster Release Pipeline",
    description:
      "Engineered an automated Azure publish pipeline producing deployment-ready artifacts for multi-cluster rollouts, eliminating manual build steps and cutting release friction.",
  },
  {
    metric: "₹10L → $1M · 10 → 1000+ customers",
    title: "Scaling Kenyt.AI From Day One",
    description:
      "As one of the earliest engineers, built and scaled the core platform and conversational AI capabilities that underpinned the company's growth in revenue and customer base.",
  },
];

export type SelectedWork = {
  id: string;
  title: string;
  tag: string;
  description: string;
  highlight: string;
  span?: "wide" | "tall" | "default";
};

/** Selected work for the homepage bento — language grounded in resume/experience. */
export const selectedWork: SelectedWork[] = [
  {
    id: "voice-ai",
    title: "Voice AI latency optimisation",
    tag: "Conversational AI",
    highlight: "Elasticsearch on the critical path",
    description:
      "Built core components of Kenyt's conversational AI platform and optimised Elasticsearch queries for faster response times — retrieval quality and latency treated as product features, not afterthoughts.",
    span: "wide",
  },
  {
    id: "copulse",
    title: "CoPulse",
    tag: "AI Product",
    highlight: "AI-driven SaaS",
    description:
      "Shipping AI-driven products and SaaS platforms across multiple clusters — roadmap, architecture, and delivery owned end-to-end with the product org.",
    span: "tall",
  },
  {
    id: "platform",
    title: "Platform modernisation",
    tag: "Infrastructure",
    highlight: ".NET 4.8 → 8 · Angular 8 → 16",
    description:
      "Independently architected the full .NET Framework to .NET 8 migration, led Angular v8 → v16, and automated Azure multi-cluster publish pipelines so releases stopped depending on manual builds.",
    span: "default",
  },
  {
    id: "leadership",
    title: "Engineering leadership",
    tag: "Teams",
    highlight: "9 engineers · 1000+ customers",
    description:
      "Grew from early engineer to Principal Engineering Manager — mentoring senior engineers, setting architectural standards, and scaling systems that carried Kenyt from 10 customers to 1000+.",
    span: "default",
  },
];
