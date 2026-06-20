"use client";

import { ProfileImage } from "@/components/ui/profile-image";
import { motion } from "framer-motion";
import { usePortfolio } from "@/components/portfolio-provider";
import { AnimatedSection } from "@/components/ui/animated-section";
import { SectionHeading } from "@/components/ui/section-heading";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { StaggerContainer, StaggerItem } from "@/components/ui/stagger-children";
import { TiltCard } from "@/components/effects/tilt-card";

export function AboutSection() {
  const { profile } = usePortfolio();
  return (
    <AnimatedSection id="about" glow>
      <div className="container-max">
        <SectionHeading
          index="01"
          title="About Me"
          subtitle="Get to know the person behind the code"
        />

        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <TiltCard>
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl gradient-border">
                <ProfileImage
                  src={profile.aboutImage}
                  alt={`About ${profile.name}`}
                  fill
                  className="object-cover transition-transform duration-700 hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
                <motion.div
                  className="absolute bottom-6 left-6 right-6 glass rounded-xl p-4 border-primary/20"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 }}
                >
                  <p className="text-sm font-medium text-gradient-static">
                    {profile.role}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {profile.contact.location}
                  </p>
                </motion.div>
              </div>
            </TiltCard>
          </motion.div>

          <div>
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-5 text-muted-foreground leading-relaxed text-[1.05rem]"
            >
              {profile.bio.split("\n\n").map((paragraph, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  {paragraph}
                </motion.p>
              ))}
            </motion.div>

            <StaggerContainer className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {profile.stats.map((stat) => (
                <StaggerItem key={stat.label}>
                  <div className="glass-card-hover p-5 text-center group">
                    <div className="text-3xl font-bold text-gradient font-display group-hover:scale-110 transition-transform duration-300">
                      <AnimatedCounter
                        value={stat.value}
                        suffix={stat.suffix}
                      />
                    </div>
                    <div className="mt-2 text-xs text-muted-foreground uppercase tracking-wider">
                      {stat.label}
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
