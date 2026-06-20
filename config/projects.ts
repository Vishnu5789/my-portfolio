export type ProjectCategory =
  | "Web App"
  | "AI/ML"
  | "Blockchain"
  | "Backend"
  | "Open Source";

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  thumbnail: string;
  category: ProjectCategory;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
  year: number;
}

export const projectCategories: ProjectCategory[] = [
  "AI/ML",
  "Web App",
  "Blockchain",
  "Backend",
  "Open Source",
];

export const projects: Project[] = [
  {
    id: "proj-1",
    title: "QA Agent — AI Test Automation",
    description:
      "Intelligent platform that crawls web apps, builds Neo4j knowledge graphs, and generates Playwright test scripts using LLMs.",
    longDescription:
      "End-to-end AI-driven test automation system with MCP client for DOM intelligence, Neo4j knowledge graphs with 14+ node types, and LangChain/LangGraph pipelines for scenario generation and executable script output. Reduces manual test creation by 80%+.",
    thumbnail:
      "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=600&h=400&fit=crop",
    category: "AI/ML",
    technologies: [
      "Python",
      "FastAPI",
      "Playwright",
      "Neo4j",
      "LangChain",
      "OpenAI GPT-4",
    ],
    featured: true,
    year: 2025,
  },
  {
    id: "proj-2",
    title: "BI Agent — RAG Analytics System",
    description:
      "AI agent for data analysis with RAG-based semantic search and automated dashboard generation.",
    longDescription:
      "Analytical AI agent that processes enterprise datasets, answers natural language business queries via vector embeddings, and generates interactive dashboards with intelligent chart selection and real-time data updates.",
    thumbnail:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
    category: "AI/ML",
    technologies: [
      "Python",
      "RAG",
      "Vector Embeddings",
      "OpenAI",
      "Anthropic",
      "Groq",
    ],
    featured: true,
    year: 2025,
  },
  {
    id: "proj-3",
    title: "Isaac Institute — E-Learning Platform",
    description:
      "Full-stack e-learning platform for online CAD, CAE & Engineering courses with OAuth and admin dashboard.",
    longDescription:
      "Complete web application at isaactechie.com with user authentication (email/password and Google OAuth), course management, blog functionality, and admin panel. Hosted on AWS EC2 with Docker and S3 for course content storage.",
    thumbnail:
      "https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=600&h=400&fit=crop",
    category: "Web App",
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "OAuth2",
      "AWS EC2",
      "Docker",
      "S3",
    ],
    liveUrl: "https://isaactechie.com",
    featured: true,
    year: 2025,
  },
  {
    id: "proj-4",
    title: "Guidance Dynamic Prompt Generator",
    description:
      "QLoRA fine-tuned Mistral-7B model for dynamic LLM prompt generation with persona control sliders.",
    longDescription:
      "Fine-tuned Mistral-7B-Instruct using QLoRA (4-bit quantization) to generate structured prompts based on persona sliders (formality, empathy, conciseness, enthusiasm). Published on Hugging Face with Apache 2.0 license.",
    thumbnail:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop",
    category: "Open Source",
    technologies: [
      "PyTorch",
      "Transformers",
      "PEFT",
      "QLoRA",
      "Mistral-7B",
      "Hugging Face",
    ],
    liveUrl: "https://huggingface.co",
    featured: true,
    year: 2025,
  },
  {
    id: "proj-5",
    title: "Hyperledger Fabric Network",
    description:
      "Production blockchain network supporting 3000+ TPS with multi-organization Raft consensus.",
    longDescription:
      "Deployed production Hyperledger Fabric network with optimized performance, chaincode in Go/JavaScript for asset management and supply chain, plus monitoring and secure membership services.",
    thumbnail:
      "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=600&h=400&fit=crop",
    category: "Blockchain",
    technologies: [
      "Hyperledger Fabric",
      "Go",
      "JavaScript",
      "Docker",
      "Kubernetes",
    ],
    featured: false,
    year: 2025,
  },
  {
    id: "proj-6",
    title: "Fintech Backend APIs",
    description:
      "RESTful APIs for payment processing and transaction management with comprehensive test coverage.",
    longDescription:
      "Spring Boot backend for fintech application covering account management, fund transfers, and payment processing with JPA/Hibernate, secure authentication, and JUnit/Mockito test suites.",
    thumbnail:
      "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&h=400&fit=crop",
    category: "Backend",
    technologies: [
      "Java",
      "Spring Boot",
      "JPA",
      "Hibernate",
      "JUnit",
      "Mockito",
    ],
    featured: false,
    year: 2024,
  },
];
