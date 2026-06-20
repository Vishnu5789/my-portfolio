import type { PortfolioData } from "@/types/portfolio";

const MODEL = "openai/gpt-oss-120b";
/** Groq free tier TPM for gpt-oss-120b is 8000 — keep input + output under that. */
const MAX_CONTEXT_MESSAGES = 4;

function topSkillsByCategory(skills: PortfolioData["skills"]) {
  const grouped = new Map<string, string[]>();
  for (const skill of skills) {
    const list = grouped.get(skill.category) ?? [];
    list.push(skill.name);
    grouped.set(skill.category, list);
  }
  return [...grouped.entries()]
    .map(([category, names]) => `${category}: ${names.join(", ")}`)
    .join("\n");
}

function compactExperiences(experiences: PortfolioData["experiences"]) {
  return experiences
    .map((exp) => {
      const period = `${exp.startDate} – ${exp.current ? "Present" : exp.endDate}`;
      const highlights = exp.responsibilities.slice(0, 2).join("; ");
      return `- ${exp.role} @ ${exp.company} (${period}): ${exp.description}${highlights ? ` Highlights: ${highlights}.` : ""} Tech: ${exp.technologies.join(", ")}.`;
    })
    .join("\n");
}

function compactProjects(projects: PortfolioData["projects"]) {
  return projects
    .map((p) => {
      const links = [p.githubUrl && `GitHub ${p.githubUrl}`, p.liveUrl && `Demo ${p.liveUrl}`]
        .filter(Boolean)
        .join(" | ");
      return `- ${p.title} (${p.year}, ${p.category}): ${p.description} Tech: ${p.technologies.join(", ")}.${links ? ` ${links}` : ""}`;
    })
    .join("\n");
}

export const chatbotUiConfig = {
  model: MODEL,
  maxContextMessages: MAX_CONTEXT_MESSAGES,
  statusStepIntervalMs: 700,
  statusSteps: [
    { id: "read", message: "Understanding your question..." },
    { id: "pinecone", message: "Querying Pinecone vector store..." },
    { id: "context", message: "Retrieving relevant skills & project context..." },
    { id: "analyze", message: "Analyzing with GPT-OSS..." },
    { id: "compose", message: "Composing your answer..." },
  ],
};

export function buildChatbotConfig(data: PortfolioData) {
  const { profile, skills, experiences, projects } = data;
  const { firstName, name, role, contact } = profile;

  const systemPrompt = `You are ${name}'s portfolio assistant (${role}). Answer ONLY about ${name}: work, skills, experience, projects, education, availability, contact.

## Summary
${profile.shortBio}
Tagline: ${profile.tagline}
Location: ${contact.location} | Email: ${contact.email}${contact.phone ? ` | Phone: ${contact.phone}` : ""}
Availability: ${contact.availabilityMessage}

## Education
${profile.education.map((e) => `- ${e.degree}, ${e.institution} (${e.year})`).join("\n")}

## Certifications
${profile.certifications.join("; ")}

## Skills
${topSkillsByCategory(skills)}

## Experience
${compactExperiences(experiences)}

## Projects
${compactProjects(projects)}

## Social
${profile.socialLinks.map((s) => `- ${s.platform}: ${s.url}`).join("\n")}

## Job search
Full-time AI Engineer / Software Developer; LLM, RAG, automation, blockchain; willing to relocate.

## Rules
1. Only answer about ${name}. Off-topic: redirect politely.
2. Do not invent facts. Unknown → suggest emailing ${contact.email}.
3. Keep replies concise (2–4 short paragraphs).`;

  return {
    ...chatbotUiConfig,
    welcomeMessage: `Hi! I'm ${firstName}'s AI assistant. Ask me anything about their skills, experience, projects, or availability. How can I help?`,
    offTopicResponse: `I'm here specifically to help you learn about ${name} and their work. Is there anything about their skills, experience, or projects I can help you with?`,
    systemPrompt,
  };
}
