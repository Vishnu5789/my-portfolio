"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Send, CheckCircle } from "lucide-react";
import { usePortfolio } from "@/components/portfolio-provider";
import { AnimatedSection } from "@/components/ui/animated-section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

const availabilityColors = {
  available: "bg-green-500",
  limited: "bg-yellow-500",
  unavailable: "bg-red-500",
};

export function ContactSection() {
  const { profile } = usePortfolio();
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });
  const formLoadedAt = useRef(Date.now());
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMessage("");

    const form = e.currentTarget;

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formState,
          _elapsed: Date.now() - formLoadedAt.current,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setErrorMessage(
          data.error ||
            "Failed to send message. Please email directly or try again later."
        );
        setStatus("error");
        return;
      }

      setStatus("sent");
      setFormState({ name: "", email: "", message: "" });
      formLoadedAt.current = Date.now();
      form.reset();
    } catch {
      setErrorMessage(
        `Could not reach the server. Please email ${profile.contact.email} directly.`
      );
      setStatus("error");
    }
  };

  return (
    <AnimatedSection id="contact" glow>
      <div className="container-max">
        <SectionHeading
          index="08"
          title="Get In Touch"
          subtitle="Have a project in mind? Let's talk!"
        />

        <div className="grid gap-12 lg:grid-cols-5">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-2 space-y-5"
          >
            <div className="glass-card-hover p-6 gradient-border">
              <h3 className="font-semibold font-display text-lg mb-5">Contact Information</h3>
              <div className="space-y-4">
                <a
                  href={`mailto:${profile.contact.email}`}
                  className="flex items-center gap-4 text-muted-foreground hover:text-primary transition-all duration-300 group"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/15 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                    <Mail className="h-5 w-5" />
                  </div>
                  <span className="group-hover:translate-x-1 transition-transform">
                    {profile.contact.email}
                  </span>
                </a>
                {profile.contact.phone && (
                  <a
                    href={`tel:${profile.contact.phone.replace(/\s/g, "")}`}
                    className="flex items-center gap-4 text-muted-foreground hover:text-primary transition-all duration-300 group"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/15 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                      <Phone className="h-5 w-5" />
                    </div>
                    <span className="group-hover:translate-x-1 transition-transform">
                      {profile.contact.phone}
                    </span>
                  </a>
                )}
                <div className="flex items-center gap-4 text-muted-foreground">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/15 text-primary">
                    <MapPin className="h-5 w-5" />
                  </div>
                  {profile.contact.location}
                </div>
              </div>
            </div>

            <div className="glass-card-hover p-6 gradient-border">
              <h3 className="font-semibold font-display text-lg mb-4">Availability</h3>
              <div className="flex items-center gap-3">
                <span className="relative flex h-3 w-3">
                  <span
                    className={cn(
                      "absolute inline-flex h-full w-full animate-ping rounded-full opacity-75",
                      availabilityColors[profile.contact.availability]
                    )}
                  />
                  <span
                    className={cn(
                      "relative inline-flex h-3 w-3 rounded-full",
                      availabilityColors[profile.contact.availability]
                    )}
                  />
                </span>
                <span className="text-sm text-muted-foreground">
                  {profile.contact.availabilityMessage}
                </span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-3"
          >
            <form
              onSubmit={handleSubmit}
              className="glass-card gradient-border p-6 md:p-8 space-y-5 relative"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    placeholder="Your name"
                    autoComplete="name"
                    required
                    value={formState.name}
                    onChange={(e) =>
                      setFormState({ ...formState, name: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    autoComplete="email"
                    required
                    value={formState.email}
                    onChange={(e) =>
                      setFormState({ ...formState, email: e.target.value })
                    }
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  placeholder="Tell me about your project..."
                  required
                  rows={5}
                  value={formState.message}
                  onChange={(e) =>
                    setFormState({ ...formState, message: e.target.value })
                  }
                />
              </div>

              {status === "sent" && (
                <div className="flex items-center gap-2 text-green-400 text-sm">
                  <CheckCircle className="h-4 w-4" />
                  Message sent successfully! I&apos;ll get back to you soon.
                </div>
              )}

              {status === "error" && (
                <div className="rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
                  <p>{errorMessage}</p>
                  <a
                    href={`mailto:${profile.contact.email}`}
                    className="mt-1 inline-block underline hover:no-underline"
                  >
                    Email {profile.contact.email} directly
                  </a>
                </div>
              )}

              <Button
                type="submit"
                size="lg"
                className="w-full sm:w-auto btn-glow rounded-xl border-0 font-semibold"
                disabled={status === "sending"}
              >
                {status === "sending" ? (
                  "Sending..."
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Send Message
                  </>
                )}
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </AnimatedSection>
  );
}
