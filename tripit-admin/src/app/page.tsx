import { Suspense } from "react";
import { redirect } from "next/navigation";
import { AdminDashboard } from "~/components/admin/AdminDashboard";
import type { AdminBookingRow } from "~/components/admin/BookingsTab";
import type { AdminDestinationRow } from "~/components/admin/DestinationsTab";
import type { AdminGalleryRow } from "~/components/admin/GalleryTab";
import type { SectionsBundle } from "~/components/admin/SectionsCopyTab";
import type { AdminTripRow } from "~/components/admin/TripsTab";
import {
  AFTER_THE_TRIP_FEATURES,
  DESTINATIONS,
  FOR_SCHOOLS_MEDIA,
  GALLERY_ITEMS,
  HERO_MEDIA,
  LEAVING_SOON_TRIPS,
  PARTNER_SCHOOLS,
  PROCESS_STEPS,
  SITE_CONFIG,
  SITE_STATS,
  WHO_WE_ARE,
} from "~/data/tripit";
import { env } from "~/env";
import {
  createSupabaseServerClient,
  isSupabaseConfigured,
} from "~/lib/supabase/server";
import type { SiteConfigData, SiteStatsData } from "~/types/tripit";

export const dynamic = "force-dynamic";

function asObj<T extends object>(raw: unknown, fallback: T): T {
  if (raw && typeof raw === "object" && !Array.isArray(raw)) {
    return { ...fallback, ...(raw as Partial<T>) };
  }
  return fallback;
}

function asArr<T>(raw: unknown, fallback: readonly T[]): T[] {
  if (Array.isArray(raw) && raw.length > 0) {
    return raw as T[];
  }
  return [...fallback];
}

const DEFAULT_SECTIONS: SectionsBundle = {
  hero: {
    headingLine1: "Your senior trip,",
    headingLine2: "made",
    headingLine3: "legendary.",
    primaryCtaLabel: "Request a trip",
    secondaryCtaLabel: "Watch the film",
    leavingSoonLabel: "Leaving soon",
    media: { ...HERO_MEDIA },
  },
  whoWeAre: {
    eyebrow: "Who we are",
    headlinePart1: "Senior trips",
    headlinePart2: "planned end to end",
    headlinePart3: "and remembered for years.",
    description: WHO_WE_ARE.description,
    heroStatLabel: WHO_WE_ARE.heroStat.label,
    pills: {
      crowd: { ...WHO_WE_ARE.pills.crowd },
      jetski: { ...WHO_WE_ARE.pills.jetski },
    },
    photo: { ...WHO_WE_ARE.photo },
  },
  destinationsCopy: {
    eyebrow: "Destinations",
    headingLine1: "Where the",
    headingLine2: "class goes.",
    description:
      "Every spot is one we have run, with a camp, a resort or a boat we trust. Pick one, or ask for something new.",
  },
  forSchools: {
    eyebrow: "For schools",
    headingSuffix: "schools trust us with their seniors.",
    ctaLabel: "Plan your school’s trip",
    description:
      "One school account, one planner and one payment page for every parent. You choose the trip, we run it.",
    media: { ...FOR_SCHOOLS_MEDIA },
  },
  partnerSchools: [...PARTNER_SCHOOLS],
  howItWorks: {
    eyebrow: "How it works",
    headingLine1: "From hello to the",
    headingLine2: "coach.",
    subtitle: "Four steps. One planner with you all the way.",
    ctaLabel: "Request a trip",
  },
  processSteps: [...PROCESS_STEPS],
  pastTripsCopy: {
    eyebrow: "Past trips",
    headingLine1: "Straight off",
    headingLine2: "the camera roll.",
    footerPrompt: "There’s more where these came from.",
    primaryCtaLabel: "Open the full gallery",
    secondaryCtaLabel: "View all trips",
  },
  afterTheTripCopy: {
    eyebrow: "After the trip",
    heading: "It does not end at the coach.",
  },
  afterTripFeatures: [...AFTER_THE_TRIP_FEATURES],
  finalCta: {
    headingLine1: "Plan the trip they",
    headingLine2: "will talk about.",
    whatsappLabel: "WhatsApp us",
  },
};

const DEFAULT_TRIPS: AdminTripRow[] = LEAVING_SOON_TRIPS.map((t, idx) => ({
  id: t.id,
  title: t.title,
  start_date: t.startDate,
  end_date: t.endDate,
  price_egp: t.priceEgp,
  destination: t.destination,
  image_src: t.image.src,
  image_alt: t.image.alt,
  image_width: t.image.width,
  image_height: t.image.height,
  sort_order: idx + 1,
  is_active: true,
}));

const DEFAULT_DESTINATIONS: AdminDestinationRow[] = DESTINATIONS.map(
  (d, idx) => ({
    id: d.id,
    name: d.name,
    tagline: d.tagline,
    starting_price_egp: d.startingPriceEgp,
    image_src: d.image.src,
    image_alt: d.image.alt,
    image_width: d.image.width,
    image_height: d.image.height,
    sort_order: idx + 1,
    is_active: true,
  }),
);

const DEFAULT_GALLERY: AdminGalleryRow[] = GALLERY_ITEMS.map((g, idx) => ({
  id: g.id,
  column_num: g.column,
  kind: g.kind,
  badge: g.badge ?? null,
  duration: g.duration ?? null,
  aspect: g.aspect,
  instagram_url: g.instagramUrl,
  image_src: g.image.src,
  image_alt: g.image.alt,
  image_width: g.image.width,
  image_height: g.image.height,
  sort_order: idx + 1,
  is_active: true,
}));

async function AdminWorkspaceLoader() {
  if (!isSupabaseConfigured()) {
    return (
      <main className="bg-surface-base text-ink-primary flex min-h-screen items-center justify-center px-4 py-16">
        <div className="bg-surface-elevated max-w-lg rounded-3xl border border-white/12 p-8">
          <p className="text-brand-yellow font-mono text-[11px] tracking-[0.2em] uppercase">
            Setup Required
          </p>
          <h1 className="font-display mt-3 text-3xl font-extrabold">
            Connect Supabase to start
          </h1>
          <p className="text-ink-soft mt-3 text-sm leading-relaxed">
            Copy <code className="text-brand-yellow">.env.example</code> to{" "}
            <code className="text-brand-yellow">.env.local</code> and add your{" "}
            <code className="text-ink-primary">NEXT_PUBLIC_SUPABASE_URL</code>{" "}
            and{" "}
            <code className="text-ink-primary">
              NEXT_PUBLIC_SUPABASE_ANON_KEY
            </code>
            , then restart the dev server.
          </p>
        </div>
      </main>
    );
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    redirect("/login");
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const [sectionsRes, tripsRes, destinationsRes, galleryRes, bookingsRes] =
    await Promise.all([
      supabase.from("site_content").select("key, value"),
      supabase
        .from("leaving_soon_trips")
        .select("*")
        .order("sort_order", { ascending: true }),
      supabase
        .from("destinations")
        .select("*")
        .order("sort_order", { ascending: true }),
      supabase
        .from("gallery_items")
        .select("*")
        .order("sort_order", { ascending: true }),
      supabase
        .from("bookings")
        .select("*")
        .order("created_at", { ascending: false }),
    ]);

  const kv = new Map<string, unknown>();
  for (const row of sectionsRes.data ?? []) {
    kv.set(row.key as string, row.value);
  }

  const initialStats = asObj<SiteStatsData>(kv.get("stats"), { ...SITE_STATS });
  const initialConfig = asObj<SiteConfigData>(kv.get("site_config"), {
    ...SITE_CONFIG,
    logo: { ...SITE_CONFIG.logo },
  });

  const initialSections: SectionsBundle = {
    hero: asObj(kv.get("hero"), DEFAULT_SECTIONS.hero),
    whoWeAre: asObj(kv.get("who_we_are"), DEFAULT_SECTIONS.whoWeAre),
    destinationsCopy: asObj(
      kv.get("destinations_copy"),
      DEFAULT_SECTIONS.destinationsCopy,
    ),
    forSchools: asObj(kv.get("for_schools"), DEFAULT_SECTIONS.forSchools),
    partnerSchools: asArr(
      kv.get("partner_schools"),
      DEFAULT_SECTIONS.partnerSchools,
    ),
    howItWorks: asObj(kv.get("how_it_works"), DEFAULT_SECTIONS.howItWorks),
    processSteps: asArr(kv.get("process_steps"), DEFAULT_SECTIONS.processSteps),
    pastTripsCopy: asObj(
      kv.get("past_trips_copy"),
      DEFAULT_SECTIONS.pastTripsCopy,
    ),
    afterTheTripCopy: asObj(
      kv.get("after_the_trip_copy"),
      DEFAULT_SECTIONS.afterTheTripCopy,
    ),
    afterTripFeatures: asArr(
      kv.get("after_trip_features"),
      DEFAULT_SECTIONS.afterTripFeatures,
    ),
    finalCta: asObj(kv.get("final_cta"), DEFAULT_SECTIONS.finalCta),
  };

  const initialTrips =
    tripsRes.data && tripsRes.data.length > 0
      ? (tripsRes.data as AdminTripRow[])
      : DEFAULT_TRIPS;

  const initialDestinations =
    destinationsRes.data && destinationsRes.data.length > 0
      ? (destinationsRes.data as AdminDestinationRow[])
      : DEFAULT_DESTINATIONS;

  const initialGallery =
    galleryRes.data && galleryRes.data.length > 0
      ? (galleryRes.data as AdminGalleryRow[])
      : DEFAULT_GALLERY;

  const initialBookings = (bookingsRes.data ?? []) as AdminBookingRow[];

  return (
    <AdminDashboard
      adminEmail={user.email ?? "Admin"}
      publicSiteUrl={env.NEXT_PUBLIC_PUBLIC_SITE_URL}
      initialStats={initialStats}
      initialConfig={initialConfig}
      initialSections={initialSections}
      initialTrips={initialTrips}
      initialDestinations={initialDestinations}
      initialGallery={initialGallery}
      initialBookings={initialBookings}
    />
  );
}

export default function AdminHomePage() {
  return (
    <Suspense
      fallback={
        <div className="bg-surface-base flex min-h-screen items-center justify-center">
          <div className="bg-surface-elevated text-ink-muted rounded-2xl border border-white/10 px-6 py-4 font-mono text-xs">
            Loading Tripit Admin Studio...
          </div>
        </div>
      }
    >
      <AdminWorkspaceLoader />
    </Suspense>
  );
}
