"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { buttonStyles } from "~/components/ui/button-styles";
import { SectionLink } from "~/components/ui/SectionLink";
import { NAV_ITEMS, SITE_CONFIG } from "~/data/tripit";
import { useActiveSection } from "~/hooks/useActiveSection";
import { cn } from "~/lib/cn";
import { EASE_EDITORIAL } from "~/lib/motion";
import { SECTION_IDS } from "~/lib/sections";

const SCROLLED_THRESHOLD_PX = 24;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const activeSection = useActiveSection(SECTION_IDS);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > SCROLLED_THRESHOLD_PX);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-[background-color,border-color,backdrop-filter] duration-300",
        scrolled || menuOpen
          ? "bg-surface-base/85 border-b border-white/10 backdrop-blur-md"
          : "from-surface-base/75 border-b border-transparent bg-gradient-to-b to-transparent",
      )}
    >
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <SectionLink
          targetId="top"
          onNavigate={closeMenu}
          aria-label="Tripit home"
          className="group focus-visible:ring-brand-yellow flex items-center gap-2.5 rounded-md focus-visible:ring-2 focus-visible:outline-none"
        >
          <Image
            src={SITE_CONFIG.logo.src}
            alt={SITE_CONFIG.logo.alt}
            width={SITE_CONFIG.logo.width}
            height={SITE_CONFIG.logo.height}
            priority
            className="h-8 w-auto transition-transform duration-300 group-hover:scale-105"
          />
        </SectionLink>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.targetId;
            return (
              <SectionLink
                key={item.targetId}
                targetId={item.targetId}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "focus-visible:ring-brand-yellow relative rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:outline-none",
                  isActive
                    ? "text-ink-primary"
                    : "text-ink-soft hover:text-ink-primary",
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-nav-pill"
                    transition={{ duration: 0.4, ease: EASE_EDITORIAL }}
                    className="absolute inset-0 -z-10 rounded-full bg-white/10"
                  />
                )}
                {item.label}
              </SectionLink>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <SectionLink
            targetId="request-trip"
            onNavigate={closeMenu}
            className={buttonStyles({
              size: "sm",
              className: "hidden sm:inline-flex",
            })}
          >
            Request a trip
          </SectionLink>

          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
            className="text-ink-primary focus-visible:ring-brand-yellow inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 transition-colors hover:bg-white/10 focus-visible:ring-2 focus-visible:outline-none md:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
            className="bg-surface-base/95 overflow-hidden border-t border-white/10 backdrop-blur-xl md:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-5 sm:px-6">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.targetId;
                return (
                  <SectionLink
                    key={item.targetId}
                    targetId={item.targetId}
                    onNavigate={closeMenu}
                    aria-current={isActive ? "location" : undefined}
                    className={cn(
                      "focus-visible:ring-brand-yellow rounded-xl px-4 py-3 text-base font-medium transition-colors focus-visible:ring-2 focus-visible:outline-none",
                      isActive
                        ? "text-brand-yellow bg-white/10"
                        : "text-ink-secondary hover:bg-white/5 hover:text-white",
                    )}
                  >
                    {item.label}
                  </SectionLink>
                );
              })}

              <div className="mt-3 border-t border-white/10 pt-4">
                <SectionLink
                  targetId="request-trip"
                  onNavigate={closeMenu}
                  className={buttonStyles({ size: "lg", className: "w-full" })}
                >
                  Request a trip
                </SectionLink>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
