// ─────────────────────────────────────────────────────────────
//  EDIT THIS FILE TO UPDATE YOUR WEBSITE.
//  All text, links and projects live here, so you rarely need
//  to touch the components. Save, commit, push: Vercel redeploys.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: "Siddhi Deshpande",
  brand: "siddhi",
  brandSuffix: ".ai",
  email: "deshpandesiddhi13@gmail.com",
  github: "https://github.com/siddhivmd",
  linkedin: "https://www.linkedin.com/in/siddhi-deshpande-6bb490272/",
  youtube: "", // e.g. "https://youtube.com/@yourchannel"
  instagram: "", // e.g. "https://instagram.com/yourhandle"
  available: true,
};

export const hero = {
  rotatingWords: ["AI chatbots", "automations", "NLP systems", "websites"],
  subheadline:
    "Hi, I'm Siddhi, an ML/AI engineer building NLP systems, AI chatbots, automation workflows and modern websites for businesses and creators worldwide.",
  speechBubble: "hi! wanna automate something?",
  stats: [
    { value: "30+", label: "repos shipped" },
    { value: "NLP", label: "core specialty" },
    { value: "24/7", label: "bots never sleep" },
  ],
};

export const skills = [
  "Python", "LangChain", "RAG", "FastAPI", "PyTorch",
  "HuggingFace", "Docker", "AWS", "Next.js", "Tailwind",
];

export const about = {
  paragraphs: [
    "I studied Electronics & Telecommunication engineering after a Diploma in Computer Engineering. Along the way I built an NLP system that classifies IT support tickets and predicts resolution time, and ClearSignal, a content moderation API that flags harmful text and explains why.",
    "Today I build AI tools and websites for businesses that want to work smarter: chatbots that answer customers, automations that remove repetitive work, and fast sites that are easy to maintain.",
    "I document the whole journey on YouTube, Instagram and the blog here. Outside code, I've led teams as Student Council Vice President and Placement Cell Coordinator, so clear communication and deadlines come naturally.",
  ],
  tags: ["B.E. E&TC, SGGSIET", "Diploma CE, 87.89%", "Maharashtra, India (remote)"],
};

export type Service = {
  title: string;
  description: string;
  icon: "chat" | "flow" | "nlp" | "web" | "spark" | "wrench";
  color: "cyan" | "violet" | "pink";
  span: 2 | 3 | 4 | 6;
  footnote?: string;
  cta?: boolean;
};

export const services: Service[] = [
  { title: "AI chatbots and assistants", description: "Support bots trained on your own documents with RAG, so they answer accurately, around the clock, in your brand's voice.", icon: "chat", color: "cyan", span: 4, footnote: "LangChain, OpenAI, FAISS" },
  { title: "Workflow automation", description: "Emails, tickets and forms sorted and handled automatically.", icon: "flow", color: "violet", span: 2 },
  { title: "NLP and classification APIs", description: "Moderation, tagging and routing as plug-in REST APIs.", icon: "nlp", color: "pink", span: 2 },
  { title: "Websites and landing pages", description: "Fast Next.js + Tailwind sites, live on Vercel.", icon: "web", color: "cyan", span: 2 },
  { title: "Custom AI integrations", description: "Summaries, smart search and data extraction inside your product.", icon: "spark", color: "violet", span: 2 },
  { title: "Maintenance plans", description: "Monthly updates, fixes and small changes so your site and bots keep running smoothly.", icon: "wrench", color: "cyan", span: 4, cta: true },
];

export type Project = {
  title: string;
  description: string;
  tag: string;
  tech: string[];
  link: string;
  status?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    title: "ClearSignal",
    description: "A content moderation API that classifies text across 8 harmful categories with per-label confidence scores, and uses SHAP to explain why each piece of content was flagged.",
    tag: "ML API",
    tech: ["DeBERTa-v3", "PyTorch", "FastAPI", "AWS"],
    link: "https://github.com/siddhivmd/ClearSignal",
    status: "in progress",
    featured: true,
  },
  {
    title: "IT Ticket Classification",
    description: "Sorts support tickets into issue categories and predicts resolution time to cut manual triage.",
    tag: "NLP + deep learning",
    tech: ["NLP", "Deep Learning"],
    link: "https://github.com/siddhivmd/It-Ticket-Classification",
  },
  {
    title: "AI Customer Support Platform",
    description: "RAG-based query classification, automated routing and real-time response generation for support teams.",
    tag: "LLM + RAG",
    tech: ["LangChain", "FAISS", "PostgreSQL"],
    link: "https://github.com/siddhivmd", // TODO: add repo link
  },
  {
    title: "AI Recruitment Copilot",
    description: "[Add a one-line description of what it does and who it helps.]", // TODO
    tag: "AI copilot",
    tech: ["Python"],
    link: "https://github.com/siddhivmd/ai-recruitment-copilot",
  },
];

export const journey = [
  { level: "Lvl 1 · 2023", title: "Diploma, Computer Engineering", text: "Foundations in programming, DSA and databases. Finished at 87.89%.", color: "cyan" },
  { level: "Lvl 2 · 2023–26", title: "B.E. in E&TC", text: "Discovered ML and NLP, and built my first classification models on real data.", color: "violet" },
  { level: "Lvl 3", title: "Notebooks to production", text: "Shipped deployable systems with FastAPI, Docker and AWS.", color: "pink" },
  { level: "Current quest", title: "Fine-tuning LLMs + freelancing", text: "Domain-specific fine-tuning, improving ClearSignal, and client projects.", color: "cyan", current: true },
] as const;

export const blogPosts = [
  { kind: "Build log", title: "How I built a moderation API that explains itself", href: "#content", color: "cyan" },
  { kind: "Explainer", title: "RAG explained for busy business owners", href: "#content", color: "violet" },
  { kind: "Journey", title: "Building a freelance brand alongside a full-time job", href: "#content", color: "pink" },
] as const;

export const projectTypes = [
  "AI chatbot or assistant",
  "Workflow automation",
  "NLP / classification API",
  "Website or landing page",
  "Maintenance plan",
  "Something else",
];
