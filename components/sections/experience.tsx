"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Briefcase, MapPin } from "lucide-react";
import { usePortfolio } from "@/components/portfolio-provider";
import { AnimatedSection } from "@/components/ui/animated-section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Badge } from "@/components/ui/badge";

function formatDate(dateStr: string): string {
  const [year, month] = dateStr.split("-");
  const date = new Date(parseInt(year), parseInt(month) - 1);
  return date.toLocaleDateString("en-US", { month: "short", year: "numeric" });
}

export function ExperienceSection() {
  const { experiences } = usePortfolio();
  return (
    <AnimatedSection id="experience" className="bg-card/20" glow>
      <div className="container-max">
        <SectionHeading
          index="03"
          title="Work Experience"
          subtitle="My professional journey so far"
        />

        <div className="relative mx-auto max-w-4xl">
          <motion.div
            className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px md:-translate-x-px"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            style={{
              background:
                "linear-gradient(to bottom, hsl(var(--primary)), hsl(var(--primary) / 0.3), transparent)",
              transformOrigin: "top",
            }}
          />

          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: index % 2 === 0 ? 40 : -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                delay: index * 0.15,
                duration: 0.6,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`relative mb-14 flex flex-col md:flex-row gap-8 ${
                index % 2 === 0 ? "md:flex-row-reverse" : ""
              }`}
            >
              <div className="hidden md:block md:w-1/2" />

              <div
                className={`md:w-1/2 pl-14 md:pl-0 ${
                  index % 2 === 0 ? "md:pr-14 md:text-right" : "md:pl-14"
                }`}
              >
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="glass-card-hover p-6 gradient-border"
                >
                  <div
                    className={`flex items-start gap-4 mb-4 ${
                      index % 2 === 0 ? "md:flex-row-reverse" : ""
                    }`}
                  >
                    {exp.logo && (
                      <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl ring-2 ring-primary/20">
                        <Image
                          src={exp.logo}
                          alt={exp.company}
                          fill
                          className="object-cover"
                          sizes="56px"
                        />
                      </div>
                    )}
                    <div className={index % 2 === 0 ? "md:text-right" : ""}>
                      <h3 className="text-lg font-bold font-display">
                        {exp.role}
                      </h3>
                      <div
                        className={`flex items-center gap-2 text-primary font-medium mt-1 ${
                          index % 2 === 0 ? "md:justify-end" : ""
                        }`}
                      >
                        <Briefcase className="h-4 w-4" />
                        {exp.company}
                      </div>
                    </div>
                  </div>

                  <div
                    className={`flex flex-wrap items-center gap-3 text-sm text-muted-foreground mb-4 ${
                      index % 2 === 0 ? "md:justify-end" : ""
                    }`}
                  >
                    <span className="font-mono text-xs bg-secondary/50 px-2 py-1 rounded-md">
                      {formatDate(exp.startDate)} —{" "}
                      {exp.current ? "Present" : formatDate(exp.endDate!)}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {exp.location}
                    </span>
                    {exp.current && (
                      <Badge className="bg-green-500/15 text-green-400 border-green-500/30 animate-pulse">
                        ● Current
                      </Badge>
                    )}
                  </div>

                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                    {exp.description}
                  </p>

                  <ul
                    className={`space-y-2.5 text-sm text-muted-foreground mb-5 ${
                      index % 2 === 0 ? "md:text-right" : ""
                    }`}
                  >
                    {exp.responsibilities.map((item, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: index % 2 === 0 ? 10 : -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.05 }}
                        className={`flex gap-2 ${
                          index % 2 === 0 ? "md:flex-row-reverse" : ""
                        }`}
                      >
                        <span className="text-primary shrink-0">▸</span>
                        <span>{item}</span>
                      </motion.li>
                    ))}
                  </ul>

                  <div
                    className={`flex flex-wrap gap-2 ${
                      index % 2 === 0 ? "md:justify-end" : ""
                    }`}
                  >
                    {exp.technologies.map((tech) => (
                      <Badge key={tech} variant="accent" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </motion.div>
              </div>

              <div className="absolute left-6 md:left-1/2 -translate-x-1/2 flex items-center justify-center">
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 + 0.2, type: "spring" }}
                  className="relative"
                >
                  <span className="absolute inset-0 rounded-full bg-primary/30 animate-pulse-ring" />
                  <div className="relative h-5 w-5 rounded-full bg-primary ring-4 ring-background shadow-lg shadow-primary/30" />
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
