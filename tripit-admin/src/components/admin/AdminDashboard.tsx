"use client";

import { useState, useTransition } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  BarChart3,
  CalendarDays,
  CheckCircle2,
  CreditCard,
  ExternalLink,
  FileText,
  Images,
  Loader2,
  LogOut,
  MapPin,
  XCircle,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import {
  BookingsTab,
  type AdminBookingRow,
} from "~/components/admin/BookingsTab";
import {
  DestinationsTab,
  type AdminDestinationRow,
} from "~/components/admin/DestinationsTab";
import {
  GalleryTab,
  type AdminGalleryRow,
} from "~/components/admin/GalleryTab";
import {
  SectionsCopyTab,
  type SectionsBundle,
} from "~/components/admin/SectionsCopyTab";
import { StatsBrandTab } from "~/components/admin/StatsBrandTab";
import { TripsTab, type AdminTripRow } from "~/components/admin/TripsTab";
import { buttonStyles } from "~/components/ui/button-styles";
import { cn } from "~/lib/cn";
import { EASE_EDITORIAL } from "~/lib/motion";
import { createSupabaseBrowserClient } from "~/lib/supabase/client";
import type { SiteConfigData, SiteStatsData } from "~/types/tripit";

type TabId =
  | "stats"
  | "sections"
  | "trips"
  | "destinations"
  | "gallery"
  | "bookings";

const TABS: readonly {
  id: TabId;
  label: string;
  icon: typeof BarChart3;
}[] = [
  { id: "stats", label: "Numbers & Brand", icon: BarChart3 },
  { id: "sections", label: "Sections & Copy", icon: FileText },
  { id: "trips", label: "Leaving Soon Trips", icon: CalendarDays },
  { id: "destinations", label: "Destinations", icon: MapPin },
  { id: "gallery", label: "Past Trips Gallery", icon: Images },
  { id: "bookings", label: "Bookings & Payments", icon: CreditCard },
];

interface AdminDashboardProps {
  adminEmail: string;
  publicSiteUrl: string;
  initialStats: SiteStatsData;
  initialConfig: SiteConfigData;
  initialSections: SectionsBundle;
  initialTrips: AdminTripRow[];
  initialDestinations: AdminDestinationRow[];
  initialGallery: AdminGalleryRow[];
  initialBookings: AdminBookingRow[];
}

export function AdminDashboard({
  adminEmail,
  publicSiteUrl,
  initialStats,
  initialConfig,
  initialSections,
  initialTrips,
  initialDestinations,
  initialGallery,
  initialBookings,
}: AdminDashboardProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TabId>("stats");
  const [toast, setToast] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);
  const [isSigningOut, startSignOut] = useTransition();

  const notify = (type: "success" | "error", message: string) => {
    setToast({ type, message });
    window.setTimeout(() => {
      setToast((current) => (current?.message === message ? null : current));
    }, 4500);
  };

  const handleSignOut = () => {
    startSignOut(async () => {
      const supabase = createSupabaseBrowserClient();
      await supabase.auth.signOut();
      router.push("/login");
      router.refresh();
    });
  };

  return (
    <div className="bg-surface-base text-ink-primary min-h-screen pb-20">
      <header className="bg-surface-base/85 sticky top-0 z-40 border-b border-white/10 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Image
              src="/logo/Tripit-Logo-Yellow.png"
              alt="Tripit logo"
              width={503}
              height={536}
              priority
              className="h-8 w-auto"
            />
            <span className="bg-brand-yellow/15 text-brand-yellow rounded-full border border-brand-yellow/30 px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase">
              Admin Studio
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-ink-muted hidden font-mono text-xs md:inline-block">
              {adminEmail}
            </span>

            <a
              href={publicSiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonStyles({
                variant: "outline-light",
                size: "sm",
              })}
            >
              <span>View Live Site</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              disabled={isSigningOut}
              onClick={handleSignOut}
              className="text-ink-soft hover:border-white/25 hover:text-ink-primary inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/12 bg-white/5 px-3.5 py-2 text-xs font-medium transition-colors disabled:opacity-50"
            >
              {isSigningOut ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
              ) : (
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{isSigningOut ? "Signing out..." : "Sign out"}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 pt-8 sm:px-6 lg:px-8">
        <nav
          aria-label="Admin sections"
          className="no-scrollbar mb-8 flex gap-2 overflow-x-auto pb-2"
        >
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "relative inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold transition-colors sm:text-sm",
                  isActive
                    ? "text-ink-inverse"
                    : "text-ink-soft hover:text-ink-primary border border-white/10 bg-white/5",
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="admin-active-tab-pill"
                    transition={{ duration: 0.38, ease: EASE_EDITORIAL }}
                    className="bg-brand-yellow absolute inset-0 -z-10 rounded-full"
                  />
                )}
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
          >
            {activeTab === "stats" && (
              <StatsBrandTab
                initialStats={initialStats}
                initialConfig={initialConfig}
                onNotify={notify}
              />
            )}

            {activeTab === "sections" && (
              <SectionsCopyTab initial={initialSections} onNotify={notify} />
            )}

            {activeTab === "trips" && (
              <TripsTab initialTrips={initialTrips} onNotify={notify} />
            )}

            {activeTab === "destinations" && (
              <DestinationsTab
                initialDestinations={initialDestinations}
                onNotify={notify}
              />
            )}

            {activeTab === "gallery" && (
              <GalleryTab initialItems={initialGallery} onNotify={notify} />
            )}

            {activeTab === "bookings" && (
              <BookingsTab
                initialBookings={initialBookings}
                onNotify={notify}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
            role="status"
            className={cn(
              "fixed right-5 bottom-5 z-50 flex items-center gap-2.5 rounded-2xl border px-4 py-3 text-sm font-medium shadow-2xl backdrop-blur-md",
              toast.type === "success"
                ? "bg-surface-elevated/95 border-brand-yellow/40 text-ink-primary"
                : "border-red-500/40 bg-red-950/90 text-red-200",
            )}
          >
            {toast.type === "success" ? (
              <CheckCircle2
                className="text-brand-yellow h-4 w-4 shrink-0"
                aria-hidden="true"
              />
            ) : (
              <XCircle
                className="h-4 w-4 shrink-0 text-red-400"
                aria-hidden="true"
              />
            )}
            <span>{toast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
