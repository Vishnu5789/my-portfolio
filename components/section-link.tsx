"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { sectionHref } from "@/lib/navigation";
import { useSectionNav } from "@/hooks/use-section-nav";
import { cn } from "@/lib/utils";

interface SectionLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
  onNavigate?: () => void;
}

/** Link that scrolls on home, or routes to /#section from other pages. */
export function SectionLink({
  href,
  children,
  className,
  onNavigate,
}: SectionLinkProps) {
  const pathname = usePathname();
  const { navigateToSection } = useSectionNav();

  if (!href.startsWith("#")) {
    return (
      <Link href={href} className={className} onClick={onNavigate}>
        {children}
      </Link>
    );
  }

  if (pathname === "/") {
    return (
      <button
        type="button"
        onClick={() => {
          navigateToSection(href);
          onNavigate?.();
        }}
        className={cn("text-left", className)}
      >
        {children}
      </button>
    );
  }

  return (
    <Link
      href={sectionHref(href)}
      className={className}
      onClick={onNavigate}
    >
      {children}
    </Link>
  );
}
