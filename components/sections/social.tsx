"use client";

import { motion } from "framer-motion";
import {
  Github,
  Linkedin,
  Twitter,
  Instagram,
  Youtube,
  Dribbble,
  BookOpen,
  Code2,
  ExternalLink,
} from "lucide-react";
import { usePortfolio } from "@/components/portfolio-provider";
import type { SocialLink } from "@/types/portfolio";
import { AnimatedSection } from "@/components/ui/animated-section";
import { SectionHeading } from "@/components/ui/section-heading";
import { StaggerContainer, StaggerItem } from "@/components/ui/stagger-children";

const iconMap = {
  github: Github,
  linkedin: Linkedin,
  twitter: Twitter,
  instagram: Instagram,
  youtube: Youtube,
  dribbble: Dribbble,
  medium: BookOpen,
  code: Code2,
};

function SocialCard({ social }: { social: SocialLink }) {
  const Icon = iconMap[social.icon];

  return (
    <StaggerItem>
      <motion.a
        href={social.url}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ y: -8, scale: 1.02 }}
        transition={{ type: "spring", stiffness: 400, damping: 20 }}
        className="glass-card-hover p-6 group block h-full gradient-border"
      >
        <div className="flex items-start justify-between mb-5">
          <motion.div
            className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/15 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-500"
            whileHover={{ rotate: [0, -10, 10, 0] }}
            transition={{ duration: 0.5 }}
          >
            <Icon className="h-6 w-6" />
          </motion.div>
          <ExternalLink className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 group-hover:text-primary transition-all duration-300" />
        </div>
        <h3 className="font-bold text-lg font-display">{social.platform}</h3>
        <p className="text-sm text-primary/80 mt-1">{social.username}</p>
        {social.followers && (
          <p className="text-3xl font-bold text-gradient font-display mt-4">
            {social.followers}
            <span className="text-sm font-normal text-muted-foreground ml-1.5 font-sans">
              followers
            </span>
          </p>
        )}
        <p className="text-sm text-muted-foreground mt-3 leading-relaxed">
          {social.description}
        </p>
      </motion.a>
    </StaggerItem>
  );
}

export function SocialSection() {
  const { profile } = usePortfolio();
  return (
    <AnimatedSection id="social" className="bg-card/20">
      <div className="container-max">
        <SectionHeading
          index="06"
          title="Social Presence"
          subtitle="Connect with me across the web"
        />

        <StaggerContainer className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {profile.socialLinks.map((social) => (
            <SocialCard key={social.platform} social={social} />
          ))}
        </StaggerContainer>
      </div>
    </AnimatedSection>
  );
}
