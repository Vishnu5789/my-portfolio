export interface SocialLink {
  platform: string;
  url: string;
  icon: "github" | "linkedin" | "twitter" | "instagram" | "youtube" | "dribbble" | "medium" | "code";
  username: string;
  followers?: string;
  description: string;
}

export interface Stat {
  label: string;
  value: number;
  suffix?: string;
}

export interface ContactInfo {
  email: string;
  phone?: string;
  location: string;
  availability: "available" | "limited" | "unavailable";
  availabilityMessage: string;
  resumeUrl: string;
}

export const profile = {
  name: "Vishnu Vardhan Maddukuri",
  firstName: "Vishnu",
  role: "AI Engineer & Software Developer",
  roles: [
    "AI Engineer",
    "Software Developer",
    "LLM Integration Specialist",
    "Blockchain Developer",
  ],
  tagline:
    "Building intelligent automation systems, RAG pipelines, and enterprise AI solutions.",
  bio: `I'm an AI Engineer with 1.5+ years of experience building intelligent automation systems and enterprise AI solutions at ideyaLabs Tech LLP. I specialize in Python, FastAPI, LLM integration, and knowledge graph technologies.

My work spans AI-powered test automation platforms, RAG-based analytics systems, blockchain solutions, and fintech backends. I've built end-to-end systems using LangChain, LangGraph, Neo4j, Playwright, and multiple LLM providers including OpenAI GPT-4, Anthropic Claude, and Groq.

I'm passionate about clean architecture, microservices, and turning complex enterprise problems into reliable, production-ready software. When I'm not engineering AI systems, I contribute to hobby projects like fine-tuned LLMs and full-stack e-learning platforms.`,
  shortBio:
    "AI Engineer building intelligent automation, RAG systems, and enterprise AI solutions.",
  photo: "/profile.png",
  aboutImage: "/profile.png",
  stats: [
    { label: "Years Experience", value: 2, suffix: "+" },
    { label: "Projects Delivered", value: 6, suffix: "+" },
    { label: "LLM Integrations", value: 3, suffix: "+" },
    { label: "Certifications", value: 3, suffix: "" },
  ] as Stat[],
  socialLinks: [
    {
      platform: "GitHub",
      url: "https://github.com/vishnu5789",
      icon: "github",
      username: "@vishnu5789",
      description: "Open source projects & code repositories",
    },
    {
      platform: "LinkedIn",
      url: "https://www.linkedin.com/in/vishnu-vardhan-maddukuri",
      icon: "linkedin",
      username: "Vishnu Vardhan Maddukuri",
      description: "Professional network & career updates",
    },
    {
      platform: "LeetCode",
      url: "https://leetcode.com/u/VishnuVardhanMaddukuri",
      icon: "code",
      username: "VishnuVardhanMaddukuri",
      description: "Data structures & algorithms practice",
    },
    {
      platform: "HackerRank",
      url: "https://www.hackerrank.com/profile/mvishnuvardhan52",
      icon: "code",
      username: "mvishnuvardhan52",
      description: "Coding challenges & problem solving",
    },
  ] as SocialLink[],
  contact: {
    email: "mvishnuvardhan5789@gmail.com",
    phone: "+91 6309774901",
    location: "Madhapur, Hyderabad, India",
    availability: "available",
    availabilityMessage: "Open to full-time roles — willing to relocate",
    resumeUrl:
      "https://drive.google.com/file/d/1O3nCrEY363c8cn1rwXzO_c7uS6Swfyg5/view?usp=drive_link",
  } as ContactInfo,
  education: [
    {
      institution: "Sri Vasavi Engineering College",
      degree: "B.Tech in Electronics and Communications Engineering",
      year: "2021–2024",
    },
    {
      institution: "Sri Vasavi Engineering College",
      degree: "Diploma in Electronics and Communication Engineering",
      year: "2018–2021",
    },
  ],
  certifications: [
    "Apache Kafka — Udemy",
    "OAuth2 — Udemy",
    "AI/ML — Udemy",
  ],
  languages: ["English (Fluent)", "Telugu (Native)", "Hindi (Intermediate)"],
  navLinks: [
    { label: "Home", href: "#hero" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Blog", href: "#blog" },
    { label: "Contact", href: "#contact" },
  ],
};
