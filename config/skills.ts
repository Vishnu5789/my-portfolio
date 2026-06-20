export type SkillCategory =
  | "Frontend"
  | "Backend"
  | "AI/ML"
  | "Blockchain"
  | "Tools"
  | "Cloud";

export interface Skill {
  name: string;
  category: SkillCategory;
  proficiency: number;
  icon?: string;
}

export const skillCategories: SkillCategory[] = [
  "AI/ML",
  "Backend",
  "Frontend",
  "Blockchain",
  "Tools",
  "Cloud",
];

export const skills: Skill[] = [
  { name: "Python", category: "Backend", proficiency: 95 },
  { name: "FastAPI", category: "Backend", proficiency: 92 },
  { name: "Java", category: "Backend", proficiency: 88 },
  { name: "Spring Boot", category: "Backend", proficiency: 85 },
  { name: "Node.js", category: "Backend", proficiency: 82 },
  { name: "Go", category: "Backend", proficiency: 78 },
  { name: "SQL", category: "Backend", proficiency: 85 },
  { name: "REST APIs", category: "Backend", proficiency: 92 },
  { name: "LangChain", category: "AI/ML", proficiency: 90 },
  { name: "LangGraph", category: "AI/ML", proficiency: 88 },
  { name: "RAG Systems", category: "AI/ML", proficiency: 90 },
  { name: "OpenAI GPT-4", category: "AI/ML", proficiency: 92 },
  { name: "Anthropic Claude", category: "AI/ML", proficiency: 90 },
  { name: "Vector Embeddings", category: "AI/ML", proficiency: 88 },
  { name: "Hugging Face", category: "AI/ML", proficiency: 82 },
  { name: "Playwright", category: "AI/ML", proficiency: 90 },
  { name: "React.js", category: "Frontend", proficiency: 85 },
  { name: "TypeScript", category: "Frontend", proficiency: 82 },
  { name: "JavaScript", category: "Frontend", proficiency: 85 },
  { name: "Neo4j", category: "Tools", proficiency: 88 },
  { name: "MongoDB", category: "Tools", proficiency: 85 },
  { name: "PostgreSQL", category: "Tools", proficiency: 85 },
  { name: "Pinecone", category: "Tools", proficiency: 80 },
  { name: "Apache Kafka", category: "Tools", proficiency: 82 },
  { name: "Docker", category: "Tools", proficiency: 85 },
  { name: "Git", category: "Tools", proficiency: 90 },
  { name: "Hyperledger Fabric", category: "Blockchain", proficiency: 88 },
  { name: "Corda", category: "Blockchain", proficiency: 82 },
  { name: "Smart Contracts", category: "Blockchain", proficiency: 85 },
  { name: "AWS", category: "Cloud", proficiency: 80 },
  { name: "CI/CD", category: "Cloud", proficiency: 82 },
  { name: "OAuth2 / JWT", category: "Cloud", proficiency: 85 },
];
