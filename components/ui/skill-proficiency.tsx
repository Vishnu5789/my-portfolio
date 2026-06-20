"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

function getProficiencyLabel(value: number): string {
  if (value >= 90) return "Expert";
  if (value >= 75) return "Advanced";
  if (value >= 60) return "Intermediate";
  return "Familiar";
}

function getDotCount(value: number): number {
  return Math.max(1, Math.min(5, Math.round(value / 20)));
}

interface SkillProficiencyProps {
  value: number;
  name: string;
  isHovered?: boolean;
}

export function SkillProficiency({ value, name, isHovered }: SkillProficiencyProps) {
  const dots = getDotCount(value);
  const label = getProficiencyLabel(value);

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-1.5" aria-label={`${name}: ${label}, ${value}%`}>
          {Array.from({ length: 5 }).map((_, i) => (
            <motion.span
              key={i}
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, type: "spring", stiffness: 400 }}
              className={cn(
                "h-2.5 w-2.5 rounded-full transition-all duration-300",
                i < dots
                  ? "bg-primary shadow-[0_0_8px_hsl(var(--primary)/0.5)]"
                  : "bg-muted border border-border",
                isHovered && i < dots && "scale-110"
              )}
            />
          ))}
        </div>
        <span className="text-xs font-mono text-primary tabular-nums">{value}%</span>
      </div>
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>{label}</span>
        <span className="text-primary/70">{dots}/5</span>
      </div>
    </div>
  );
}

export { getProficiencyLabel };
