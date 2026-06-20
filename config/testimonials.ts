export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  photo: string;
  quote: string;
  rating: number;
}

export const testimonials: Testimonial[] = [
  {
    id: "test-1",
    name: "Rajesh Kumar",
    role: "Engineering Manager",
    company: "ideyaLabs Tech LLP",
    photo:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    quote:
      "Vishnu architected our AI test automation platform from the ground up. His work with Neo4j knowledge graphs and LLM-powered script generation reduced our manual test creation effort dramatically. He consistently delivers production-ready systems with clean architecture.",
    rating: 5,
  },
  {
    id: "test-2",
    name: "Priya Sharma",
    role: "Product Lead",
    company: "ideyaLabs Tech LLP",
    photo:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face",
    quote:
      "The BI Agent Vishnu built transformed how our team interacts with enterprise data. The RAG system with semantic search and automated dashboards gave us accurate, data-driven insights through natural language queries. Exceptional technical depth and execution.",
    rating: 5,
  },
  {
    id: "test-3",
    name: "Arun Reddy",
    role: "Tech Lead — Blockchain",
    company: "ideyaLabs Tech LLP",
    photo:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
    quote:
      "Vishnu deployed our Hyperledger Fabric network achieving 3000+ TPS and developed robust chaincode for supply chain and financial transactions. His blockchain integration APIs and attention to security compliance made him invaluable on the project.",
    rating: 5,
  },
  {
    id: "test-4",
    name: "Sneha Patel",
    role: "Senior Backend Engineer",
    company: "ideyaLabs Tech LLP",
    photo:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    quote:
      "During his fintech internship, Vishnu built reliable Spring Boot APIs with excellent test coverage using JUnit and Mockito. He picked up complex payment processing requirements quickly and became a dependable contributor to our backend team.",
    rating: 5,
  },
];
