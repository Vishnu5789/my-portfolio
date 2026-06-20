import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import { profile } from "../config/profile";
import { experiences } from "../config/experience";
import { projects } from "../config/projects";
import { skills } from "../config/skills";
import { testimonials } from "../config/testimonials";
import { getAllPosts, getPostBySlug } from "../lib/blog-static";
import { UserModel } from "../models/User";
import { ProfileModel } from "../models/Profile";
import { ExperienceModel } from "../models/Experience";
import { ProjectModel } from "../models/Project";
import { SkillModel } from "../models/Skill";
import { TestimonialModel } from "../models/Testimonial";
import { BlogPostModel } from "../models/BlogPost";

async function seed() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.error("MONGODB_URI is required");
    process.exit(1);
  }

  const username = process.env.ADMIN_USERNAME || "admin";
  const password = process.env.ADMIN_PASSWORD;

  if (!password) {
    console.error("ADMIN_PASSWORD is required to create admin user");
    process.exit(1);
  }

  if (!process.env.AUTH_SECRET) {
    console.error("AUTH_SECRET is required");
    process.exit(1);
  }

  await mongoose.connect(uri);
  console.log("Connected to MongoDB");

  const passwordHash = await bcrypt.hash(password, 12);
  await UserModel.findOneAndUpdate(
    { username },
    { username, passwordHash, role: "admin" },
    { upsert: true }
  );
  console.log(`Admin user "${username}" ready`);

  await ProfileModel.findOneAndUpdate(
    { key: "main" },
    { data: profile },
    { upsert: true }
  );
  console.log("Profile seeded");

  await ExperienceModel.deleteMany({});
  await ExperienceModel.insertMany(
    experiences.map((exp, index) => ({
      externalId: exp.id,
      company: exp.company,
      role: exp.role,
      location: exp.location,
      startDate: exp.startDate,
      endDate: exp.endDate,
      current: exp.current,
      description: exp.description,
      responsibilities: exp.responsibilities,
      technologies: exp.technologies,
      logo: exp.logo,
      order: index,
    }))
  );
  console.log(`Seeded ${experiences.length} experiences`);

  await ProjectModel.deleteMany({});
  await ProjectModel.insertMany(
    projects.map((proj, index) => ({
      externalId: proj.id,
      title: proj.title,
      description: proj.description,
      longDescription: proj.longDescription,
      thumbnail: proj.thumbnail,
      category: proj.category,
      technologies: proj.technologies,
      githubUrl: proj.githubUrl,
      liveUrl: proj.liveUrl,
      featured: proj.featured,
      year: proj.year,
      order: index,
    }))
  );
  console.log(`Seeded ${projects.length} projects`);

  await SkillModel.deleteMany({});
  await SkillModel.insertMany(
    skills.map((skill, index) => ({
      name: skill.name,
      category: skill.category,
      proficiency: skill.proficiency,
      icon: skill.icon,
      order: index,
    }))
  );
  console.log(`Seeded ${skills.length} skills`);

  await TestimonialModel.deleteMany({});
  await TestimonialModel.insertMany(
    testimonials.map((t, index) => ({
      externalId: t.id,
      name: t.name,
      role: t.role,
      company: t.company,
      photo: t.photo,
      quote: t.quote,
      rating: t.rating,
      order: index,
    }))
  );
  console.log(`Seeded ${testimonials.length} testimonials`);

  const posts = getAllPosts();
  for (const meta of posts) {
    const full = getPostBySlug(meta.slug);
    if (!full) continue;
    await BlogPostModel.findOneAndUpdate(
      { slug: meta.slug },
      {
        slug: meta.slug,
        title: meta.title,
        date: meta.date,
        excerpt: meta.excerpt,
        coverImage: meta.coverImage,
        tags: meta.tags,
        content: full.content,
        published: true,
      },
      { upsert: true }
    );
  }
  console.log(`Seeded ${posts.length} blog posts`);

  await mongoose.disconnect();
  console.log("Done! You can log in at /admin/login");
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
