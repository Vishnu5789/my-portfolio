"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { sectionId } from "@/lib/navigation";

const NAVBAR_OFFSET = 96;

export function HashScrollHandler() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname !== "/") return;

    const scrollToHash = (behavior: ScrollBehavior = "smooth") => {
      const hash = window.location.hash;
      if (!hash) return;

      const id = sectionId(hash);
      const el = document.getElementById(id);
      if (!el) return;

      const top = el.getBoundingClientRect().top + window.scrollY - NAVBAR_OFFSET;
      window.scrollTo({ top, behavior });
    };

    // Allow layout to paint after route change
    const timer = window.setTimeout(() => scrollToHash("smooth"), 50);

    const onHashChange = () => scrollToHash("smooth");
    window.addEventListener("hashchange", onHashChange);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("hashchange", onHashChange);
    };
  }, [pathname]);

  return null;
}
