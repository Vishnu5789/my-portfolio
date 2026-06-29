"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Briefcase, Calendar, MapPin } from "lucide-react";
import { usePortfolio } from "@/components/portfolio-provider";
import { AnimatedSection } from "@/components/ui/animated-section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Badge } from "@/components/ui/badge";

function formatDate(dateStr: string | null | undefined): string {
  if (!dateStr) return "Present";
  const [year, month] = dateStr.split("-");
  const date = new Date(parseInt(year), parseInt(month) - 1);
  return date.toLocaleDateString("en-US", { month: "short", year: "numeric" });
}

export function ExperienceSection() {
  const { experiences } = usePortfolio();
  return (
    <AnimatedSection id="experience" glow>
      <div className="container-max">
        <SectionHeading
          index="03"
          title="Work Experience"
          subtitle="My professional journey so far"
        />

        <div className="relative mx-auto max-w-3xl space-y-6">
          {/* Vertical line */}
          <div
            className="absolute left-[23px] top-4 bottom-4 w-px hidden sm:block"
            style={{
              background:
                "linear-gradient(to bottom, hsl(var(--primary) / 0.6), hsl(var(--primary) / 0.15), transparent)",
            }}
          />

          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                delay: index * 0.1,
                duration: 0.5,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative sm:pl-14"
            >
              {/* Timeline dot */}
              <div className="absolute left-[18px] top-7 hidden sm:flex items-center justify-center">
                <span className="h-[11px] w-[11px] rounded-full bg-primary ring-[3px] ring-background shadow-md shadow-primary/20" />
              </div>

              <div className="glass-card p-5 sm:p-6 transition-colors duration-300 hover:border-primary/40">
                {/* Header row */}
                <div className="flex items-start gap-4">
                  {exp.logo && (
                    <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl ring-1 ring-border">
                      <Image
                        src={exp.logo}
                        alt={exp.company}
                        fill
                        className="object-cover"
                        sizes="48px"
                      />
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base font-bold font-display leading-snug">
                        {exp.role}
                      </h3>
                      {exp.current && (
                        <Badge className="bg-green-500/15 text-green-400 border-green-500/30 text-[10px] px-2 py-0.5">
                          Current
                        </Badge>
                      )}
                    </div>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1.5 text-primary font-medium">
                        <Briefcase className="h-3.5 w-3.5" />
                        {exp.company}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {exp.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {formatDate(exp.startDate)} — {exp.current ? "Present" : formatDate(exp.endDate)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Description */}
                {exp.description && (
                  <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
                    {exp.description}
                  </p>
                )}

                {/* Responsibilities */}
                {exp.responsibilities.length > 0 && (
                  <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
                    {exp.responsibilities.map((item, i) => (
                      <li key={i} className="flex gap-2 leading-relaxed">
                        <span className="text-primary shrink-0 mt-1">▸</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {/* Technologies */}
                {exp.technologies.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {exp.technologies.map((tech) => (
                      <Badge key={tech} variant="accent" className="text-[11px] px-2 py-0.5">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
