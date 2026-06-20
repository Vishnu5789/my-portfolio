"use client";

import Link from "next/link";
import {
  Github,
  Linkedin,
  Twitter,
  Instagram,
  Youtube,
  Dribbble,
  BookOpen,
  Code2,
} from "lucide-react";
import { usePortfolio } from "@/components/portfolio-provider";
import { sectionHref } from "@/lib/navigation";
import { cn } from "@/lib/utils";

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

export function Footer() {
  const { profile } = usePortfolio();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-primary/10 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent pointer-events-none" />
      <div className="container-max section-padding !py-14 relative">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <Link href="/" className="text-2xl font-bold">
              <span className="text-primary">{profile.name}</span>
            </Link>
            <p className="mt-4 text-sm text-muted-foreground max-w-xs leading-relaxed">
              {profile.shortBio}
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-5">Navigation</h3>
            <ul className="space-y-2.5">
              {profile.navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={sectionHref(link.href)}
                    className="text-sm text-muted-foreground hover:text-primary hover:translate-x-1 inline-block transition-all duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <Link
                  href="/blog"
                  className="text-sm text-muted-foreground hover:text-primary hover:translate-x-1 inline-block transition-all duration-300"
                >
                  All Blog Posts
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-5">Connect</h3>
            <div className="flex gap-3">
              {profile.socialLinks.map((social) => {
                const Icon = iconMap[social.icon];
                return (
                  <a
                    key={social.platform}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      "flex h-11 w-11 items-center justify-center rounded-xl",
                      "glass hover:bg-primary/20 hover:text-primary hover:border-primary/30 hover:-translate-y-1 transition-all duration-300"
                    )}
                    aria-label={social.platform}
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
            <p className="mt-5 text-sm text-muted-foreground">
              {profile.contact.email}
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border/50 pt-8 sm:flex-row">
          <p className="text-sm text-muted-foreground">
            © {currentYear} {profile.name}. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground">
            Crafted with{" "}
            <span className="text-primary font-medium">Next.js</span>
            {" · "}
            <span className="text-primary font-medium">Framer Motion</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
