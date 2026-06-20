"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { usePortfolio } from "@/components/portfolio-provider";
import { AnimatedSection } from "@/components/ui/animated-section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";

export function TestimonialsSection() {
  const { testimonials } = usePortfolio();
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  const paginate = useCallback((newDirection: number) => {
    setDirection(newDirection);
    setCurrent(
      (prev) =>
        (prev + newDirection + testimonials.length) % testimonials.length
    );
  }, []);

  useEffect(() => {
    const timer = setInterval(() => paginate(1), 6000);
    return () => clearInterval(timer);
  }, [paginate]);

  const testimonial = testimonials[current];

  return (
    <AnimatedSection id="testimonials" glow>
      <div className="container-max">
        <SectionHeading
          index="07"
          title="Testimonials"
          subtitle="What people say about working with me"
        />

        <div className="relative mx-auto max-w-3xl">
          <motion.div
            className="absolute -top-8 left-1/2 -translate-x-1/2"
            animate={{ rotate: [0, 5, -5, 0], scale: [1, 1.05, 1] }}
            transition={{ duration: 6, repeat: Infinity }}
          >
            <Quote className="h-16 w-16 text-primary/15" />
          </motion.div>

          <div className="glass-card gradient-border p-8 md:p-14 min-h-[340px] flex flex-col justify-center relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current}
                custom={direction}
                initial={{ opacity: 0, x: direction * 60, filter: "blur(4px)" }}
                animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, x: direction * -60, filter: "blur(4px)" }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="text-center"
              >
                <div className="flex justify-center gap-1 mb-8">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.1 }}
                    >
                      <Star className="h-5 w-5 fill-primary text-primary drop-shadow-[0_0_8px_hsl(var(--primary)/0.5)]" />
                    </motion.div>
                  ))}
                </div>

                <blockquote className="text-xl md:text-2xl text-foreground/80 leading-relaxed font-display">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>

                <div className="mt-10 flex items-center justify-center gap-4">
                  <div className="relative">
                    <div className="absolute -inset-1 rounded-full bg-primary/40 blur-sm" />
                    <div className="relative h-16 w-16 overflow-hidden rounded-full ring-2 ring-primary/40">
                      <Image
                        src={testimonial.photo}
                        alt={testimonial.name}
                        fill
                        className="object-cover"
                        sizes="64px"
                      />
                    </div>
                  </div>
                  <div className="text-left">
                    <div className="font-bold font-display text-lg">
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {testimonial.role} at {testimonial.company}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-8 flex items-center justify-center gap-4">
            <Button
              variant="glass"
              size="icon"
              onClick={() => paginate(-1)}
              className="rounded-xl hover:border-primary/30"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>

            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setDirection(i > current ? 1 : -1);
                    setCurrent(i);
                  }}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === current
                      ? "w-10 bg-primary shadow-lg shadow-primary/30"
                      : "w-2 bg-muted-foreground/20 hover:bg-muted-foreground/40"
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            <Button
              variant="glass"
              size="icon"
              onClick={() => paginate(1)}
              className="rounded-xl hover:border-primary/30"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
