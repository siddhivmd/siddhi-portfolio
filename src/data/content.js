// ─────────────────────────────────────────────────────────────
//  SECTION CONTENT
//  All text shown on the page lives here. The components only
//  handle layout, so you rarely need to touch them.
// ─────────────────────────────────────────────────────────────

export const hero = {
  eyebrow: 'Software Engineering Intern at Idyllic Services',
  headline: 'I build LLM systems',
  headlineAccent: 'you can actually measure.', // shown in the accent gradient
  intro:
    "I'm Siddhi, a Python backend engineer. At Idyllic Services I build Flask APIs for hiring and workforce products. On my own time I build LLM tools and then test whether they work: prompting benchmarks, explainable classifiers and retrieval pipelines.",
};

export const about = {
  paragraphs: [
    "I'm an engineering graduate with a background in Electronics and Telecommunication Engineering and Computer Science. My experience includes backend development, database operations, AI-powered applications and API integration.",
    "Day to day at Idyllic Services, I work on the Flask backend of an applicant tracking system and a workforce management platform: building endpoints, wiring them into the frontend and debugging across both.",
    "I'm interested in building scalable software solutions, working with data-driven applications and continuously improving my engineering skills.",
  ],
  facts: [
    { label: 'Current role', value: 'Software Engineering Intern' },
    { label: 'Company', value: 'Idyllic Services Pvt. Ltd.' },
    { label: 'Focus', value: 'Backend, APIs, AI/ML' },
    { label: 'Based in', value: 'Chhatrapati Sambhajinagar, India' },
  ],
};

// `icon` must be a key of the icon map in src/components/sections/Skills.jsx
export const skillGroups = [
  { title: 'Programming', icon: 'code', skills: ['Python', 'SQL', 'C++'] },
  { title: 'Backend Development', icon: 'server', skills: ['Flask', 'FastAPI', 'REST APIs', 'PostgreSQL'] },
  {
    title: 'Applied AI & LLM',
    icon: 'sparkles',
    skills: ['RAG', 'LangChain', 'Vector Stores (ChromaDB, FAISS)', 'LLM-as-a-Judge Evaluation'],
  },
  {
    title: 'ML & NLP',
    icon: 'brain',
    skills: ['PyTorch', 'Keras', 'Text Classification', 'SHAP Explainability', 'Model Evaluation'],
  },
  { title: 'Data & Analytics', icon: 'chart', skills: ['Pandas', 'NumPy', 'Streamlit'] },
  { title: 'Cloud & Tools', icon: 'cloud', skills: ['AWS', 'Git'] },
];

export const experience = [
  {
    role: 'Software Engineering Intern',
    company: 'Idyllic Services Pvt. Ltd.',
    period: 'July 2026 – Present',
    current: true,
    points: [
      'Build and maintain Flask REST APIs behind two production products: an applicant tracking system and a workforce management platform.',
      'Ship backend features with the team, from endpoint design through to wiring them into the frontend.',
      'Debug and fix issues that cross the backend and frontend modules.',
    ],
    tech: ['Python', 'Flask', 'REST APIs'],
  },
];

// ── PROJECTS ─────────────────────────────────────────────────
// Add your links below. Leave a link as '' while you don't have one:
// the card then shows "Link coming soon" instead of a broken link.
// `icon` must be a key of the icon map in src/components/sections/Projects.jsx
export const projects = [
  {
    title: 'AI Recruitment Copilot',
    tagline: 'LLM-powered resume matching and interview prep',
    icon: 'bot',
    points: [
      'Developed an AI-powered hiring platform that automates and streamlines recruitment for both recruiters and candidates.',
      'Parses and matches resumes against job descriptions using LLMs and a ChromaDB vector store.',
      'Automated tailored interview question generation and candidate summaries using structured-output AI inference pipelines, to speed up hiring decisions.',
    ],
    tech: ['Python', 'LangChain', 'RAG', 'OpenAI GPT', 'FastAPI', 'ChromaDB'],
    github: 'https://github.com/siddhivmd/ai-recruitment-copilot',
    demo: '', //   ← ADD LIVE DEMO URL
  },
  {
    title: 'SymptomAI',
    subtitle: 'Clinical AI Benchmark',
    tagline: 'How prompting strategy shapes diagnostic accuracy',
    icon: 'clinic',
    points: [
      'Developed an open-source benchmark that evaluates how LLM prompting strategies affect differential diagnosis accuracy across synthetic patient cases.',
      'Compares three prompting arms: Base Zero-Shot, Structured OPQRST and Dynamic Adaptive.',
      'Implemented an automated LLM-as-a-judge evaluation harness to measure diagnostic precision and consultation thoroughness.',
      'Created an interactive Streamlit demonstration.',
    ],
    tech: ['Python', 'FastAPI', 'Streamlit', 'Gemini API'],
    github: '', // ← ADD GITHUB REPO URL
    demo: 'https://symptomai-web.vercel.app/',
  },
  {
    title: 'ClearSignal',
    subtitle: 'Content Moderation API',
    tagline: 'Explainable moderation service on AWS',
    icon: 'shield',
    points: [
      'Designed and deployed a content moderation REST API on AWS.',
      'Classifies text across 8 harmful categories with per-label confidence scores, built on DeBERTa-v3 and PyTorch.',
      'Uses SHAP to explain why each piece of content was flagged.',
    ],
    tech: ['Python', 'DeBERTa-v3', 'PyTorch', 'SHAP', 'FastAPI', 'AWS'],
    github: 'https://github.com/siddhivmd/ClearSignal',
    demo: '', //   ← ADD LIVE DEMO URL
  },

  // ── More projects: shown as compact cards below the featured three ──
  {
    title: 'IT Ticket Classification',
    tagline: 'NLP and deep learning for support triage',
    more: true,
    points: [
      'Sorts IT support tickets into issue categories and predicts resolution time to reduce manual triage.',
    ],
    tech: ['Python', 'NLP', 'Deep Learning'],
    github: 'https://github.com/siddhivmd/It-Ticket-Classification',
    demo: '',
  },
  {
    title: 'AI Customer Support Platform',
    tagline: 'RAG-based routing and response generation',
    more: true,
    points: [
      'RAG-based query classification, automated routing and real-time response generation for support teams.',
    ],
    tech: ['LangChain', 'RAG', 'FAISS', 'PostgreSQL'],
    github: '', // ← ADD GITHUB REPO URL
    demo: '',
  },
];

export const education = [
  {
    degree: 'B.Tech, Electronics and Telecommunication Engineering',
    institution: 'Shri Guru Gobind Singhji Institute of Engineering and Technology',
    place: 'Nanded',
    period: '2023 – 2026',
    score: 'CGPA 7.29',
  },
  {
    degree: 'Diploma, Computer Science Engineering',
    institution: 'Marathwada Institute of Engineering and Technology',
    place: 'Aurangabad',
    period: '2020 – 2023',
    score: 'CGPA 8.78',
  },
];

export const leadership = [
  {
    role: 'Departmental Coordinator, Training and Placement (TNP)',
    org: 'SGGSIET',
    points: [
      'Managed alumni relations and student coordination.',
      'Participated in placement-related activities.',
    ],
  },
  {
    role: 'Vice President, Student Council',
    org: 'MIT',
    points: ['Participated in student coordination, council decisions and event management.'],
  },
];

// Short intro shown beside a section's heading. Not editable in /admin yet: the
// site_content key check in supabase/002_admin_features.sql would need 'sectionIntros'.
export const sectionIntros = {
  projects: 'LLM applications, the harnesses that evaluate them and the APIs that serve them.',
  skills: 'The languages, frameworks and tools I use to design, build and ship software.',
  writing: "Notes on what I'm building and learning, published on Medium.",
};

export const contact = {
  heading: "Building with LLMs or Python? Let's talk.",
  description:
    "Whether you're hiring for backend or applied-AI work, building something with LLMs, or want to compare notes on evaluation, send a message here or reach me on any of these.",
};

export const footer = {
  closingLine: 'Built with React, Vite and Tailwind CSS. Hosted on Vercel.',
};
