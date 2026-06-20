export interface SocialLink {
  platform: string;
  url: string;
  icon:
    | "github"
    | "linkedin"
    | "twitter"
    | "instagram"
    | "youtube"
    | "dribbble"
    | "medium"
    | "code";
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

export interface Education {
  institution: string;
  degree: string;
  year: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface Profile {
  name: string;
  firstName: string;
  role: string;
  roles: string[];
  tagline: string;
  bio: string;
  shortBio: string;
  photo: string;
  aboutImage: string;
  stats: Stat[];
  socialLinks: SocialLink[];
  contact: ContactInfo;
  education: Education[];
  certifications: string[];
  languages: string[];
  navLinks: NavLink[];
}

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

export const skillCategories: SkillCategory[] = [
  "AI/ML",
  "Backend",
  "Frontend",
  "Blockchain",
  "Tools",
  "Cloud",
];

export const projectCategories: ProjectCategory[] = [
  "AI/ML",
  "Web App",
  "Blockchain",
  "Backend",
  "Open Source",
];

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  photo: string;
  quote: string;
  rating: number;
}

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  coverImage: string;
  tags: string[];
  content: string;
  published: boolean;
  readingTime: number;
}

export interface BlogPostMeta {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  coverImage: string;
  tags: string[];
  readingTime: number;
}

export interface PortfolioData {
  profile: Profile;
  experiences: Experience[];
  projects: Project[];
  skills: Skill[];
  testimonials: Testimonial[];
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  message: string;
  read: boolean;
  createdAt: string;
}
