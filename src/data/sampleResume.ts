import type { ResumeData } from "../types";

export const EMPTY_RESUME: ResumeData = {
  name: "",
  subtitle: "",
  location: "",
  phone: "",
  email: "",
  linkedin: "",
  github: "",
  portfolio: "",
  summary: "",
  education: [{ institution: "", degree: "", dates: "", details: "" }],
  skills: [
    { category: "AI / ML", items: "" },
    { category: "Frameworks & Libraries", items: "" },
    { category: "Programming Languages", items: "" },
    { category: "Tools & Practices", items: "" },
  ],
  experience: [],
  projects: [],
  achievements: [],
  certifications: [],
  certificationsVerifyUrl: "",
};

export const SAMPLE_RESUME: ResumeData = {
  name: "Your Full Name",
  subtitle: "Computer Science (AI) Undergraduate",
  location: "City, Country",
  phone: "9999999999",
  email: "you@example.com",
  linkedin: "linkedin.com/in/your-profile",
  github: "github.com/your-username",
  portfolio: "yourname.github.io/portfolio",
  summary:
    "Third-year Computer Science (AI) undergraduate with hands-on experience building AI-powered applications — RAG systems and multi-agent LLMs — through internships and independent projects. Seeking a Python/AI internship to apply and grow these skills on real, production-ready problems.",
  education: [
    {
      institution: "University Name, City",
      degree: "B.Tech, Computer Science (Artificial Intelligence)",
      dates: "Aug 2024 – May 2028",
      details: "CGPA: 8.5 / 10",
    },
  ],
  skills: [
    {
      category: "AI / ML",
      items: "LangChain, Prompt Engineering, RAG, Vector Databases, Multi-Agent Systems, API Integration",
    },
    {
      category: "Frameworks & Libraries",
      items: "React, TypeScript, Tailwind CSS, Gemini API, Pandas, NumPy, Scikit-learn, PyTorch",
    },
    { category: "Programming Languages", items: "Python, TypeScript, SQL" },
    {
      category: "Tools & Practices",
      items: "Git, GitHub, Docker, Cloudflare Pages, REST APIs, OOP, Data Structures & Algorithms (DSA)",
    },
  ],
  experience: [
    {
      role: "Python Developer Intern",
      company: "Company Name (Remote)",
      dates: "Jul 2026 – Present",
      bullets: [
        "Collaborated on ongoing Python development projects, contributing to research, documentation, and implementation efforts.",
        "Contributed to feature development and testing workflows with strong attention to code quality and reliability.",
      ],
      technologies: "Python, REST APIs, Git",
    },
  ],
  projects: [
    {
      title: "EduAgent – Multi-Agent AI Interview Preparation Platform",
      dates: "Feb – Mar 2026",
      githubUrl: "github.com/your-username/Edu-Agent",
      liveUrl: "edu-agent.pages.dev",
      bullets: [
        "Architected a multi-agent AI platform using the Gemini API to simulate realistic HR and technical interviews with dynamic, adaptive feedback.",
        "Built a fast React and Cloudflare Pages interface with an ATS-optimized resume builder supporting instant single-page PDF export.",
      ],
      technologies: "React, TypeScript, Tailwind CSS, Cloudflare Pages Functions, Gemini API",
    },
  ],
  achievements: [
    "Independently built and deployed multiple AI/web projects accessible to real users.",
    "Completed technical internships alongside undergraduate coursework.",
  ],
  certifications: [
    { text: "Data Structures and Algorithms — GeeksforGeeks (2026)" },
    { text: "Python — freeCodeCamp (2026)" },
  ],
  certificationsVerifyUrl: "linkedin.com/in/your-profile/details/certifications",
};
