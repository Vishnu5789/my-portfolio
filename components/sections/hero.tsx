"use client";

import { useEffect, useState } from "react";
import { ProfileImage } from "@/components/ui/profile-image";
import { motion } from "framer-motion";
import { Download, Sparkles, Zap } from "lucide-react";
import { usePortfolio } from "@/components/portfolio-provider";
import { Button } from "@/components/ui/button";
import { ParticlesBackground } from "@/components/effects/particles";
import { useSectionNav } from "@/hooks/use-section-nav";

const TECH_BADGES = ["Python", "FastAPI", "LangChain", "Neo4j"];

function TypingRoles({ roles }: { roles: string[] }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[currentIndex];
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          if (displayText.length < currentRole.length) {
            setDisplayText(currentRole.slice(0, displayText.length + 1));
          } else {
            setTimeout(() => setIsDeleting(true), 2200);
          }
        } else {
          if (displayText.length > 0) {
            setDisplayText(displayText.slice(0, -1));
          } else {
            setIsDeleting(false);
            setCurrentIndex((prev) => (prev + 1) % roles.length);
          }
        }
      },
      isDeleting ? 40 : 80
    );
    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, currentIndex, roles]);

  return (
    <span className="text-primary">
      {displayText}
      <motion.span
        animate={{ opacity: [1, 0] }}
        transition={{ duration: 0.6, repeat: Infinity }}
        className="inline-block w-[3px] h-[0.9em] bg-primary ml-1 align-middle rounded-full"
      />
    </span>
  );
}

export function HeroSection() {
  const { profile } = usePortfolio();
  const { navigateToSection } = useSectionNav();

  const handleScrollTo = (id: string) => {
    navigateToSection(`#${id}`);
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      <ParticlesBackground className="opacity-60" />

      <div className="container-max relative px-4 sm:px-6 lg:px-8 pt-28 pb-20">
        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
          <div className="text-center lg:text-left order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.1, type: "spring", stiffness: 200 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full glass px-5 py-2 text-sm border-primary/20"
            >
              <motion.span
                animate={{ rotate: [0, 15, -15, 0] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
              >
                <Sparkles className="h-4 w-4 text-primary" />
              </motion.span>
              <span className="text-muted-foreground">
                {profile.contact.availabilityMessage}
              </span>
              <span className="relative flex h-2 w-2">
                <span className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-75 ${
                  profile.contact.availability === "available"
                    ? "bg-green-400"
                    : profile.contact.availability === "limited"
                    ? "bg-yellow-400"
                    : "bg-red-400"
                }`} />
                <span className={`relative inline-flex h-2 w-2 rounded-full ${
                  profile.contact.availability === "available"
                    ? "bg-green-500"
                    : profile.contact.availability === "limited"
                    ? "bg-yellow-500"
                    : "bg-red-500"
                }`} />
              </span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-sm uppercase tracking-[0.3em] text-muted-foreground mb-3 font-medium"
            >
              Welcome to my portfolio
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, type: "spring", stiffness: 100 }}
              className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl leading-tight"
            >
              Hi, I&apos;m{" "}
              <span className="text-primary">{profile.firstName}</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 }}
              className="mt-4 text-xl font-medium sm:text-2xl lg:text-3xl h-[1.4em] text-muted-foreground"
            >
              <TypingRoles roles={profile.roles} />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55 }}
              className="mt-6 text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0 leading-relaxed"
            >
              {profile.tagline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65 }}
              className="mt-10 flex flex-wrap gap-4 justify-center lg:justify-start"
            >
              <Button
                size="lg"
                className="btn-glow rounded-xl h-13 px-8 text-base font-semibold border-0"
                onClick={() => handleScrollTo("projects")}
              >
                <Zap className="h-4 w-4" />
                View Work
              </Button>
              <Button
                variant="glass"
                size="lg"
                className="rounded-xl h-13 px-8 text-base border-primary/20 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300"
                asChild
              >
                <a
                  href={profile.contact.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Download className="h-4 w-4" />
                  Download Resume
                </a>
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
              className="mt-12 flex items-center gap-8 justify-center lg:justify-start"
            >
              {profile.stats.slice(0, 3).map((stat) => (
                <div key={stat.label} className="text-center lg:text-left">
                  <div className="text-2xl font-bold text-primary">
                    {stat.value}
                    {stat.suffix}
                  </div>
                  <div className="text-xs text-muted-foreground mt-0.5">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, type: "spring" }}
            className="relative flex flex-col items-center order-1 lg:order-2"
          >
            <div className="relative h-72 w-72 sm:h-80 sm:w-80 lg:h-96 lg:w-96">
              <motion.div
                className="absolute inset-0 rounded-full"
                style={{
                  background:
                    "conic-gradient(from 0deg, hsl(var(--primary-light)), hsl(var(--primary)), hsl(var(--primary-dark)), hsl(var(--primary-light)))",
                  padding: "3px",
                }}
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              >
                <div className="h-full w-full rounded-full bg-background" />
              </motion.div>

              <div className="absolute inset-[3px] z-10 overflow-hidden rounded-full">
                <ProfileImage
                  src={profile.photo}
                  alt={profile.name}
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 768px) 288px, 384px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent" />
              </div>

              <motion.div
                className="absolute -inset-6 rounded-full border border-primary/15 pointer-events-none"
                animate={{ rotate: -360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              />
              <motion.div
                className="absolute -inset-10 rounded-full border border-dashed border-primary/15 pointer-events-none"
                animate={{ rotate: 360 }}
                transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
              />

              <motion.div
                className="absolute -bottom-2 -right-2 z-20 glass rounded-2xl px-4 py-2 border-primary/30"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                <div className="text-xs text-muted-foreground">Based in</div>
                <div className="text-sm font-semibold">
                  {profile.contact.location.split(",")[0]}
                </div>
              </motion.div>
            </div>

            {/* Tech stack — below photo, never over the face */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="mt-6 flex flex-wrap justify-center gap-2 max-w-xs sm:max-w-sm"
            >
              {TECH_BADGES.map((badge, i) => (
                <motion.span
                  key={badge}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.8 + i * 0.08 }}
                  className="glass rounded-full px-3.5 py-1.5 text-xs font-medium text-foreground border-primary/25"
                >
                  {badge}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>
        </div>

        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          onClick={() => handleScrollTo("about")}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors group"
          aria-label="Scroll to about section"
        >
          <span className="text-[10px] uppercase tracking-[0.25em] group-hover:tracking-[0.35em] transition-all">
            Explore
          </span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="flex h-10 w-6 items-start justify-center rounded-full border border-primary/30 p-1"
          >
            <motion.div
              animate={{ y: [0, 12, 0], opacity: [1, 0.3, 1] }}
              transition={{ duration: 1.8, repeat: Infinity }}
              className="h-2 w-1 rounded-full bg-primary"
            />
          </motion.div>
        </motion.button>
      </div>
    </section>
  );
}
