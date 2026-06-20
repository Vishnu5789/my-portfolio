"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { usePortfolio } from "@/components/portfolio-provider";
import { skillCategories, type SkillCategory } from "@/types/portfolio";
import { AnimatedSection } from "@/components/ui/animated-section";
import { SectionHeading } from "@/components/ui/section-heading";
import { SkillProficiency, getProficiencyLabel } from "@/components/ui/skill-proficiency";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function SkillsSection() {
  const { skills } = usePortfolio();
  const [activeCategory, setActiveCategory] = useState<SkillCategory | "All">(
    "All"
  );
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  const filteredSkills =
    activeCategory === "All"
      ? skills
      : skills.filter((s) => s.category === activeCategory);

  return (
    <AnimatedSection id="skills" className="bg-card/20" glow>
      <div className="container-max">
        <SectionHeading
          index="02"
          title="Skills & Expertise"
          subtitle="Technologies and tools I work with daily"
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10 flex flex-wrap justify-center gap-2"
        >
          {(["All", ...skillCategories] as const).map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={cn(
                "filter-pill",
                activeCategory === category
                  ? "filter-pill-active"
                  : "filter-pill-inactive"
              )}
            >
              {category}
            </button>
          ))}
        </motion.div>

        <motion.div layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => (
              <motion.div
                key={skill.name}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                onHoverStart={() => setHoveredSkill(skill.name)}
                onHoverEnd={() => setHoveredSkill(null)}
                className="glass-card-hover p-5 cursor-default"
              >
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div>
                    <h3 className="font-semibold text-lg leading-tight">
                      {skill.name}
                    </h3>
                    <p className="text-xs text-muted-foreground mt-1">
                      {skill.category}
                    </p>
                  </div>
                  <Badge
                    variant="accent"
                    className={cn(
                      "text-xs shrink-0",
                      hoveredSkill === skill.name && "scale-105"
                    )}
                  >
                    {getProficiencyLabel(skill.proficiency)}
                  </Badge>
                </div>

                <SkillProficiency
                  value={skill.proficiency}
                  name={skill.name}
                  isHovered={hoveredSkill === skill.name}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </AnimatedSection>
  );
}
