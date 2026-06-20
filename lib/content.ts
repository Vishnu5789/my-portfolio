import { profile as staticProfile } from "@/config/profile";
import { experiences as staticExperiences } from "@/config/experience";
import { projects as staticProjects } from "@/config/projects";
import { skills as staticSkills, skillCategories } from "@/config/skills";
import { testimonials as staticTestimonials } from "@/config/testimonials";
import { connectDB, isMongoConfigured } from "@/lib/mongodb";
import { ProfileModel } from "@/models/Profile";
import { ExperienceModel } from "@/models/Experience";
import { ProjectModel } from "@/models/Project";
import { SkillModel } from "@/models/Skill";
import { TestimonialModel } from "@/models/Testimonial";
import { BlogPostModel } from "@/models/BlogPost";
import { calculateReadingTime } from "@/lib/utils";
import type {
  BlogPost,
  BlogPostMeta,
  Experience,
  PortfolioData,
  Profile,
  Project,
  Skill,
  Testimonial,
} from "@/types/portfolio";

export { skillCategories };

export async function getProfile(): Promise<Profile> {
  if (!isMongoConfigured()) return staticProfile as Profile;

  await connectDB();
  const doc = await ProfileModel.findOne({ key: "main" }).lean();
  if (!doc?.data) return staticProfile as Profile;
  return doc.data as Profile;
}

export async function getExperiences(): Promise<Experience[]> {
  if (!isMongoConfigured()) return staticExperiences;

  await connectDB();
  const docs = await ExperienceModel.find().sort({ order: 1, startDate: -1 }).lean();
  if (!docs.length) return staticExperiences;

  return docs.map((doc) => ({
    id: doc.externalId,
    company: doc.company ?? "",
    role: doc.role ?? "",
    location: doc.location ?? "",
    startDate: doc.startDate ?? "",
    endDate: doc.endDate ?? null,
    current: Boolean(doc.current),
    description: doc.description ?? "",
    responsibilities: doc.responsibilities ?? [],
    technologies: doc.technologies ?? [],
    logo: doc.logo,
  }));
}

export async function getProjects(): Promise<Project[]> {
  if (!isMongoConfigured()) return staticProjects;

  await connectDB();
  const docs = await ProjectModel.find().sort({ order: 1, year: -1 }).lean();
  if (!docs.length) return staticProjects;

  return docs.map((doc) => ({
    id: doc.externalId,
    title: doc.title ?? "",
    description: doc.description ?? "",
    longDescription: doc.longDescription ?? "",
    thumbnail: doc.thumbnail ?? "",
    category: doc.category as Project["category"],
    technologies: doc.technologies ?? [],
    githubUrl: doc.githubUrl,
    liveUrl: doc.liveUrl,
    featured: Boolean(doc.featured),
    year: doc.year ?? new Date().getFullYear(),
  }));
}

export async function getSkills(): Promise<Skill[]> {
  if (!isMongoConfigured()) return staticSkills;

  await connectDB();
  const docs = await SkillModel.find().sort({ order: 1 }).lean();
  if (!docs.length) return staticSkills;

  return docs.map((doc) => ({
    name: doc.name,
    category: doc.category as Skill["category"],
    proficiency: doc.proficiency ?? 0,
    icon: doc.icon,
  }));
}

export async function getTestimonials(): Promise<Testimonial[]> {
  if (!isMongoConfigured()) return staticTestimonials;

  await connectDB();
  const docs = await TestimonialModel.find().sort({ order: 1 }).lean();
  if (!docs.length) return staticTestimonials;

  return docs.map((doc) => ({
    id: doc.externalId,
    name: doc.name ?? "",
    role: doc.role ?? "",
    company: doc.company ?? "",
    photo: doc.photo ?? "",
    quote: doc.quote ?? "",
    rating: doc.rating ?? 5,
  }));
}

export async function getPortfolioData(): Promise<PortfolioData> {
  const [profile, experiences, projects, skills, testimonials] =
    await Promise.all([
      getProfile(),
      getExperiences(),
      getProjects(),
      getSkills(),
      getTestimonials(),
    ]);

  return { profile, experiences, projects, skills, testimonials };
}

function toBlogMeta(doc: {
  slug: string;
  title?: string;
  date?: string;
  excerpt?: string;
  coverImage?: string;
  tags?: string[];
  content?: string;
}): BlogPostMeta {
  const content = doc.content ?? "";
  return {
    slug: doc.slug,
    title: doc.title ?? "",
    date: doc.date ?? "",
    excerpt: doc.excerpt ?? "",
    coverImage: doc.coverImage ?? "",
    tags: doc.tags ?? [],
    readingTime: calculateReadingTime(content),
  };
}

export async function getAllPosts(): Promise<BlogPostMeta[]> {
  if (!isMongoConfigured()) {
    const { getAllPosts: getStaticPosts } = await import("@/lib/blog-static");
    return getStaticPosts();
  }

  await connectDB();
  const docs = await BlogPostModel.find({ published: true })
    .sort({ date: -1 })
    .lean();

  if (!docs.length) {
    const { getAllPosts: getStaticPosts } = await import("@/lib/blog-static");
    return getStaticPosts();
  }

  return docs.map(toBlogMeta);
}

export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
  if (!isMongoConfigured()) {
    const { getPostBySlug: getStaticPost } = await import("@/lib/blog-static");
    const post = getStaticPost(slug);
    if (!post) return null;
    return { ...post, published: true };
  }

  await connectDB();
  const doc = await BlogPostModel.findOne({ slug, published: true }).lean();
  if (!doc) {
    const { getPostBySlug: getStaticPost } = await import("@/lib/blog-static");
    const post = getStaticPost(slug);
    if (!post) return null;
    return { ...post, published: true };
  }

  const content = doc.content ?? "";
  return {
    slug: doc.slug,
    title: doc.title ?? "",
    date: doc.date ?? "",
    excerpt: doc.excerpt ?? "",
    coverImage: doc.coverImage ?? "",
    tags: doc.tags ?? [],
    content,
    published: Boolean(doc.published),
    readingTime: calculateReadingTime(content),
  };
}

export async function getAllSlugs(): Promise<string[]> {
  if (!isMongoConfigured()) {
    const { getAllSlugs: getStaticSlugs } = await import("@/lib/blog-static");
    return getStaticSlugs();
  }

  await connectDB();
  const docs = await BlogPostModel.find({ published: true })
    .select("slug")
    .lean();
  if (!docs.length) {
    const { getAllSlugs: getStaticSlugs } = await import("@/lib/blog-static");
    return getStaticSlugs();
  }
  return docs.map((doc) => doc.slug);
}

export async function getAllTags(): Promise<string[]> {
  const posts = await getAllPosts();
  const tagSet = new Set<string>();
  posts.forEach((post) => post.tags.forEach((tag) => tagSet.add(tag)));
  return Array.from(tagSet).sort();
}

export async function getAllPostsAdmin() {
  if (!isMongoConfigured()) return [];

  await connectDB();
  const docs = await BlogPostModel.find().sort({ date: -1 }).lean();
  return docs.map((doc) => ({
    ...toBlogMeta(doc),
    published: Boolean(doc.published),
    content: doc.content ?? "",
  }));
}
