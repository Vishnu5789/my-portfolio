"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  className?: string;
  align?: "left" | "center";
  index?: string;
}

export function SectionHeading({
  title,
  subtitle,
  className,
  align = "center",
  index,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5 }}
      className={cn(
        "mb-12 md:mb-16 relative",
        align === "center" && "text-center",
        className
      )}
    >
      {index && (
        <span
          className={cn(
            "text-sm font-mono text-primary/60 mb-3 block",
            align === "center" && "mx-auto"
          )}
        >
          {index}
        </span>
      )}

      <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-tight">
        {title.split(" ").length > 1 ? (
          <>
            {title.split(" ").slice(0, -1).join(" ")}{" "}
            <span className="text-primary">
              {title.split(" ").slice(-1)[0]}
            </span>
          </>
        ) : (
          <span className="text-primary">{title}</span>
        )}
      </h2>

      {subtitle && (
        <p className="mt-4 max-w-2xl text-base text-muted-foreground mx-auto leading-relaxed sm:text-lg">
          {subtitle}
        </p>
      )}

      <div
        className={cn(
          "mt-5 h-0.5 w-12 rounded-full bg-primary",
          align === "center" && "mx-auto"
        )}
      />
    </motion.div>
  );
}
