export type ProjectLink = {
  label: string;
  href: string;
  kind: "live" | "github" | "docs";
};

export type Project = {
  slug: string;
  number: string;
  title: string;
  category: string;
  status: string;
  featured: boolean;
  summary: string;
  description: string;
  stack: string[];
  highlights: string[];
  links: ProjectLink[];
};

export const projects: Project[] = [
  {
    slug: "vishwakarma-ai",
    number: "01",
    title: "Vishwakarma AI",
    category: "Artificial Intelligence",
    status: "Building",
    featured: true,
    summary: "Exploring a ground-up AI foundation-model and assistant platform.",
    description: "Vishwakarma AI is an ambitious effort to understand and build across the intelligence stack: model components, tokenization, training workflows, inference, retrieval, tools and an API serving layer. The project is focused on learning through implementation and making the underlying system understandable and testable.",
    stack: ["Python", "PyTorch", "FastAPI", "AI/ML", "RAG", "Agents"],
    highlights: ["Model and transformer-component exploration", "Tokenizer and inference experiments", "Retrieval and tool-using assistant workflows", "Local API serving experiments"],
    links: [{ label: "Live preview", href: "https://vishwakarma-ai-frontend.onrender.com", kind: "live" }],
  },
  {
    slug: "landslide-early-warning",
    number: "02",
    title: "Landslide Early Warning System",
    category: "AI & Real-world Systems",
    status: "Built",
    featured: true,
    summary: "An AI-assisted geotechnical risk and early-warning command platform.",
    description: "An end-to-end landslide-risk monitoring project focused on vulnerable communities in India's North Eastern Region. The system brings together environmental inputs, geotechnical risk assessment, map-based monitoring, scenario exploration and warning workflows for decision support.",
    stack: ["Python", "FastAPI", "React", "Machine Learning", "GIS", "PostgreSQL"],
    highlights: ["Risk scoring and geotechnical feature exploration", "Interactive hazard map and location inspection", "What-if scenario simulation", "Environmental data integration and warning workflows"],
    links: [
      { label: "Live application", href: "https://landslide-early-warning-system.onrender.com", kind: "live" },
      { label: "GitHub repository", href: "https://github.com/ajaymishra14/landslide-early-warning-system", kind: "github" },
    ],
  },
  {
    slug: "proposify-ai",
    number: "03",
    title: "Proposify AI",
    category: "AI Product",
    status: "Building",
    featured: true,
    summary: "An AI-assisted workflow for turning client briefs into structured proposals.",
    description: "Proposify AI explores a practical proposal workflow: collecting client briefs, extracting project requirements, identifying missing information, organizing project context and preparing shareable proposals. The product is being developed around reducing repetitive work while keeping decisions reviewable.",
    stack: ["Next.js", "TypeScript", "React", "Prisma", "SQLite", "AI"],
    highlights: ["Client brief intake and structured extraction", "Clarification of missing project information", "Proposal preparation and sharing workflows", "Project and client response management"],
    links: [],
  },
  {
    slug: "campusadda",
    number: "04",
    title: "CampusAdda",
    category: "Web & Social Platforms",
    status: "Ongoing",
    featured: true,
    summary: "A college-focused social platform for communities, media and communication.",
    description: "CampusAdda is a social networking and communication platform designed around campus communities. Its product scope includes a social feed, profiles, messaging, stories, short-form video, live experiences and privacy controls. The project uses a shared web and mobile-ready architecture.",
    stack: ["React", "TypeScript", "Vite", "Supabase", "PostgreSQL", "Capacitor"],
    highlights: ["Social feed, profiles and community experiences", "Messaging, media sharing and realtime features", "Stories, Reels and live-streaming direction", "Responsive web and mobile application architecture"],
    links: [],
  },
  {
    slug: "ax-chat",
    number: "05",
    title: "AX Chat",
    category: "Web & Communication",
    status: "In development",
    featured: true,
    summary: "A privacy-minded, username-first messaging and communication platform.",
    description: "AX Chat is an independent communication platform built around username-based identity and realtime conversations. The project includes direct and group chats, media sharing, presence, calling experiments, communities and user-controlled privacy settings.",
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Supabase", "Realtime"],
    highlights: ["Username-based identity and contact discovery", "Direct and group realtime messaging", "Media, voice messages and calling interface", "Privacy controls, channels and communities"],
    links: [
      { label: "Live application", href: "https://axchat-two.vercel.app", kind: "live" },
      { label: "GitHub repository", href: "https://github.com/ajaymishra14/axchat", kind: "github" },
    ],
  },
  {
    slug: "ax-ai",
    number: "06",
    title: "AX AI",
    category: "Artificial Intelligence",
    status: "In development",
    featured: false,
    summary: "An AI assistant experiment using open-weight models and a self-managed API.",
    description: "AX AI explores an accessible assistant architecture using a Python API and locally served open-weight language models. The work focuses on model serving, request handling and building a usable assistant experience.",
    stack: ["Python", "FastAPI", "Ollama", "Qwen", "Linux"],
    highlights: ["Local model serving and experimentation", "FastAPI inference endpoints", "Assistant API and frontend exploration"],
    links: [],
  },
  {
    slug: "nexora-mx",
    number: "07",
    title: "Nexora / MX",
    category: "Search & Research",
    status: "In development",
    featured: false,
    summary: "An experimental search experience combining web search and semantic retrieval.",
    description: "Nexora / MX explores a search-engine architecture that combines conventional web search, local indexing, semantic retrieval and experimental computing research. It brings together a web interface, API services and search infrastructure.",
    stack: ["React", "TypeScript", "FastAPI", "Ollama", "SearXNG", "SQLite", "Qiskit"],
    highlights: ["Search interface and API architecture", "SearXNG integration exploration", "Local full-text and semantic retrieval", "Quantum-computing experiments"],
    links: [],
  },
  {
    slug: "doom-ai",
    number: "08",
    title: "DOOM AI",
    category: "Artificial Intelligence",
    status: "In development",
    featured: false,
    summary: "A low-budget AI application exploring open-weight model access.",
    description: "DOOM AI is an application project focused on making AI capabilities accessible through a practical API and product experience. Development explores open-weight models and a lightweight backend architecture.",
    stack: ["Python", "FastAPI", "Open-weight AI models"],
    highlights: ["AI application architecture", "API service development", "Low-cost model experimentation"],
    links: [],
  },
  {
    slug: "nova-language",
    number: "09",
    title: "NOVA Programming Language",
    category: "Programming Languages",
    status: "Active development",
    featured: true,
    summary: "A custom language project with its own compiler pipeline and virtual machine.",
    description: "NOVA is an original programming-language project exploring language design and implementation. Its architecture includes lexical analysis, syntax parsing, semantic analysis, bytecode and a virtual machine, with a longer-term interest in AI-oriented programming workflows.",
    stack: ["Rust", "Compiler Design", "Lexer", "Parser", "AST", "Bytecode", "VM"],
    highlights: ["Lexer, AST and parser implementation", "Semantic analysis pipeline", "Bytecode generation and virtual machine", "Growing test suite and language examples"],
    links: [],
  },
  {
    slug: "project-bharat",
    number: "10",
    title: "PROJECT BHARAT",
    category: "Game Development",
    status: "Concept / early development",
    featured: false,
    summary: "An original multiplayer game concept inspired by a fictional Indian state.",
    description: "PROJECT BHARAT is a game-development concept centered on an original fictional setting. The intended direction is PC-first multiplayer development, with mobile exploration as a later stage.",
    stack: ["Unity 6", "C#", "Flutter", "Dart", "Flame exploration"],
    highlights: ["Original setting and world concept", "PC-first development direction", "Multiplayer gameplay exploration", "Potential Android expansion"],
    links: [],
  },
  {
    slug: "construction-marketplace",
    number: "11",
    title: "Construction & Home Services Marketplace",
    category: "Startup & Marketplace",
    status: "Idea stage",
    featured: false,
    summary: "An India-first marketplace connecting customers with construction services and providers.",
    description: "A marketplace concept for discovering construction workers, contractors, painters, plumbers, electricians, material dealers and related home services. The intended model focuses on connecting customers and independent providers, with India-specific pricing and workflows.",
    stack: ["Product architecture", "Marketplace design", "Service discovery", "India-first workflows"],
    highlights: ["Service and provider discovery", "Independent worker and contractor profiles", "Construction materials and property-related categories", "India-focused marketplace operations"],
    links: [],
  },
  {
    slug: "student-web-studio",
    number: "12",
    title: "Student Web Studio",
    category: "Web Development",
    status: "Building",
    featured: false,
    summary: "A freelance web-development brand for small businesses and early-stage teams.",
    description: "Student Web Studio is a practical freelance initiative focused on designing and developing clear, responsive websites for businesses, creators and local organizations.",
    stack: ["HTML", "CSS", "JavaScript", "React"],
    highlights: ["Business and portfolio websites", "Responsive frontend implementation", "Project scoping and delivery workflow"],
    links: [],
  },
];

export const projectCategories = [
  "All",
  "Artificial Intelligence",
  "AI & Real-world Systems",
  "AI Product",
  "Web & Social Platforms",
  "Web & Communication",
  "Search & Research",
  "Programming Languages",
  "Game Development",
  "Startup & Marketplace",
  "Web Development",
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
