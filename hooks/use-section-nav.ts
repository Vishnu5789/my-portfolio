"use client";

import { useCallback } from "react";
import { usePathname, useRouter } from "next/navigation";
import { sectionHref, sectionId } from "@/lib/navigation";

const NAVBAR_OFFSET = 96;

export function useSectionNav() {
  const pathname = usePathname();
  const router = useRouter();
  const isHome = pathname === "/";

  const scrollToSection = useCallback((id: string, behavior: ScrollBehavior = "smooth") => {
    const el = document.getElementById(id);
    if (!el) return false;

    const top = el.getBoundingClientRect().top + window.scrollY - NAVBAR_OFFSET;
    window.scrollTo({ top, behavior });
    window.history.pushState(null, "", sectionHref(id));
    return true;
  }, []);

  const navigateToSection = useCallback(
    (href: string) => {
      const id = sectionId(href);

      if (isHome) {
        scrollToSection(id);
        return;
      }

      router.push(sectionHref(id));
    },
    [isHome, router, scrollToSection]
  );

  return { navigateToSection, scrollToSection, isHome };
}
