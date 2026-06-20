"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { Menu, X } from "lucide-react";
import { usePortfolio } from "@/components/portfolio-provider";
import { sectionHref, sectionId } from "@/lib/navigation";
import { useSectionNav } from "@/hooks/use-section-nav";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { cn } from "@/lib/utils";

export function Navbar() {
  const { profile } = usePortfolio();
  const sectionIds = profile.navLinks.map((link) => sectionId(link.href));
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { navigateToSection } = useSectionNav();

  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const { scrollY } = useScroll();
  const lastY = useRef(0);
  const scrollTicking = useRef(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (scrollTicking.current) return;
    scrollTicking.current = true;

    requestAnimationFrame(() => {
      const prev = lastY.current;
      setHidden(latest > prev && latest > 200);
      lastY.current = latest;
      setIsScrolled(latest > 20);
      scrollTicking.current = false;
    });
  });

  useEffect(() => {
    if (!isHome) return;

    let ticking = false;

    const handleScroll = () => {
      if (ticking) return;
      ticking = true;

      requestAnimationFrame(() => {
        const scrollPosition = window.scrollY + 120;
        for (const id of [...sectionIds].reverse()) {
          const el = document.getElementById(id);
          if (el && el.offsetTop <= scrollPosition) {
            setActiveSection((current) => (current === id ? current : id));
            break;
          }
        }
        ticking = false;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHome]);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    navigateToSection(href);
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: hidden ? -100 : 0 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        isScrolled ? "py-3" : "py-5"
      )}
    >
      <nav
        className={cn(
          "container-max flex items-center justify-between mx-4 sm:mx-6 lg:mx-auto px-4 sm:px-6 transition-all duration-500 rounded-2xl",
          isScrolled
            ? "glass border border-white/10 shadow-2xl shadow-black/20 py-3 max-w-5xl"
            : "max-w-7xl bg-transparent border border-transparent py-0"
        )}
      >
        <Link
          href={isHome ? sectionHref("hero") : "/"}
          className="text-xl font-bold tracking-tight group"
          onClick={(e) => {
            if (isHome) {
              e.preventDefault();
              handleNavClick("#hero");
            }
          }}
        >
          <span className="text-primary">{profile.firstName}</span>
          <motion.span
            className="text-primary inline-block"
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            .
          </motion.span>
        </Link>

        <div className="hidden items-center gap-0.5 md:flex">
          {profile.navLinks.map((link) => {
            const id = sectionId(link.href);
            const isBlogLink = link.label === "Blog";
            const isActive =
              (isHome && activeSection === id) ||
              (isBlogLink && pathname.startsWith("/blog"));
            const href =
              isBlogLink && pathname.startsWith("/blog")
                ? "/blog"
                : sectionHref(link.href);

            if (isHome) {
              return (
                <button
                  key={link.href}
                  type="button"
                  onClick={() => handleNavClick(link.href)}
                  className={cn(
                    "relative px-3.5 py-2 text-sm font-medium transition-all duration-300 rounded-xl",
                    isActive
                      ? "text-primary"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {link.label}
                  {isActive && (
                    <motion.div
                      layoutId="activeNav"
                      className="absolute inset-0 rounded-xl bg-primary/10 border border-primary/20"
                      transition={{ type: "spring", bounce: 0.15, duration: 0.5 }}
                    />
                  )}
                </button>
              );
            }

            return (
              <Link
                key={link.href}
                href={href}
                className={cn(
                  "relative px-3.5 py-2 text-sm font-medium transition-colors rounded-xl",
                  isActive
                    ? "text-primary"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          {isHome ? (
            <Button
              size="sm"
              className="hidden sm:inline-flex btn-glow rounded-xl border-0 font-semibold"
              onClick={() => handleNavClick("#contact")}
            >
              Hire Me
            </Button>
          ) : (
            <Button size="sm" className="hidden sm:inline-flex btn-glow rounded-xl border-0 font-semibold" asChild>
              <Link href={sectionHref("contact")}>Hire Me</Link>
            </Button>
          )}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden rounded-xl"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            className="glass border border-white/10 md:hidden overflow-hidden mx-4 mt-2 rounded-2xl shadow-2xl"
          >
            <div className="flex flex-col gap-1 p-3">
              {profile.navLinks.map((link, i) => {
                const isBlogLink = link.label === "Blog";
                const href =
                  isBlogLink && pathname.startsWith("/blog")
                    ? "/blog"
                    : sectionHref(link.href);

                return (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  {isHome ? (
                    <button
                      type="button"
                      onClick={() => handleNavClick(link.href)}
                      className="w-full rounded-xl px-4 py-3 text-left text-sm font-medium text-muted-foreground hover:bg-primary/10 hover:text-primary transition-colors"
                    >
                      {link.label}
                    </button>
                  ) : (
                    <Link
                      href={href}
                      className="block rounded-xl px-4 py-3 text-sm font-medium text-muted-foreground hover:bg-primary/10 hover:text-primary transition-colors"
                      onClick={() => setMobileOpen(false)}
                    >
                      {link.label}
                    </Link>
                  )}
                </motion.div>
              );
              })}
              {isHome ? (
                <Button
                  className="mt-2 btn-glow rounded-xl border-0 w-full"
                  onClick={() => handleNavClick("#contact")}
                >
                  Hire Me
                </Button>
              ) : (
                <Button className="mt-2 btn-glow rounded-xl border-0 w-full" asChild>
                  <Link href={sectionHref("contact")} onClick={() => setMobileOpen(false)}>
                    Hire Me
                  </Link>
                </Button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
