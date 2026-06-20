export interface Experience {
  id: string;
  company: string;
  role: string;
  location: string;
  startDate: string;
  endDate: string | null;
  current: boolean;
  description: string;
  responsibilities: string[];
  technologies: string[];
  logo?: string;
}

export const experiences: Experience[] = [
  {
    id: "exp-1",
    company: "ideyaLabs Tech LLP",
    role: "AI Engineer — QA Agent Service",
    location: "Hyderabad, India",
    startDate: "2025-11",
    endDate: null,
    current: true,
    description:
      "Building an AI-powered test automation platform that automatically generates executable test scripts from web applications.",
    responsibilities: [
      "Built end-to-end AI-driven test automation platform reducing manual test creation by 80%+",
      "Developed MCP client for state-aware DOM intelligence using Playwright",
      "Architected Neo4j knowledge graph with 14+ node types modeling web application structure",
      "Built LLM-powered test generation pipeline using LangChain/LangGraph for scenario and script generation",
      "Created intelligent XPath post-processing for stable selectors across page reloads",
      "Architected FastAPI microservices with multi-LLM provider integration (OpenAI, Anthropic, Groq)",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "Playwright",
      "Neo4j",
      "LangChain",
      "LangGraph",
      "OpenAI",
      "Anthropic",
    ],
    logo: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=100&h=100&fit=crop",
  },
  {
    id: "exp-2",
    company: "ideyaLabs Tech LLP",
    role: "AI Engineer — BI Agent",
    location: "Hyderabad, India",
    startDate: "2025-08",
    endDate: "2025-11",
    current: false,
    description:
      "Developed an intelligent data analytics platform with RAG-based natural language querying and automated dashboard generation.",
    responsibilities: [
      "Built analytical AI agent for comprehensive data analysis and insight generation",
      "Architected RAG system with semantic search using vector embeddings",
      "Created automated dashboard generation with intelligent chart selection algorithms",
      "Integrated multi-provider LLM layer with advanced prompt engineering",
      "Implemented data validation pipelines ensuring analytical accuracy and compliance",
    ],
    technologies: [
      "Python",
      "RAG",
      "Vector Embeddings",
      "OpenAI",
      "Anthropic",
      "Groq",
      "FastAPI",
    ],
    logo: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=100&h=100&fit=crop",
  },
  {
    id: "exp-3",
    company: "ideyaLabs Tech LLP",
    role: "Blockchain Developer",
    location: "Hyderabad, India",
    startDate: "2025-01",
    endDate: "2025-08",
    current: false,
    description:
      "Delivered enterprise blockchain solutions using Hyperledger Fabric and Corda for high-throughput, production-grade networks.",
    responsibilities: [
      "Deployed production Hyperledger Fabric network achieving 3000+ TPS",
      "Developed production-ready chaincode in Go/JavaScript for asset and supply chain management",
      "Built Corda-based distributed ledger with custom flows and notary services",
      "Created blockchain integration APIs with secure authentication and audit logging",
      "Architected multi-organization network topology with Raft consensus",
    ],
    technologies: [
      "Hyperledger Fabric",
      "Corda",
      "Go",
      "JavaScript",
      "Docker",
      "Kubernetes",
      "REST APIs",
    ],
    logo: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=100&h=100&fit=crop",
  },
  {
    id: "exp-4",
    company: "ideyaLabs Tech LLP",
    role: "Java Backend Developer (Internship)",
    location: "Hyderabad, India",
    startDate: "2024-05",
    endDate: "2025-01",
    current: false,
    description:
      "Developed fintech backend services including payment processing, transaction management, and account operations.",
    responsibilities: [
      "Developed RESTful APIs using Spring Boot for payment and transaction management",
      "Built fintech backend services with JPA/Hibernate data access layers",
      "Created comprehensive test suites using JUnit and Mockito for critical financial operations",
      "Participated in agile development with code reviews and sprint planning",
      "Gained experience with Git, CI/CD pipelines, and production best practices",
    ],
    technologies: [
      "Java",
      "Spring Boot",
      "JPA",
      "Hibernate",
      "JUnit",
      "Mockito",
      "REST APIs",
    ],
    logo: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=100&h=100&fit=crop",
  },
];
