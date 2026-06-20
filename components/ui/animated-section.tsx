"use client";

import { cn } from "@/lib/utils";

interface AnimatedSectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  glow?: boolean;
}

export function AnimatedSection({
  children,
  className,
  id,
  glow = false,
}: AnimatedSectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "section-padding relative overflow-hidden",
        glow && "section-glow",
        className
      )}
    >
      <div className="relative z-10">{children}</div>
    </section>
  );
}
