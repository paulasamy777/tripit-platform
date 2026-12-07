import { unstable_cache } from "next/cache";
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
import { getSupabasePublicClient } from "~/lib/supabase/server";
import type {
  AfterTheTripCopyData,
  AfterTripFeature,
  DestinationItem,
  DestinationsCopyData,
  DynamicSiteContent,
  FinalCtaCopyData,
  ForSchoolsContentData,
  GalleryItem,
  HeroContentData,
  HowItWorksCopyData,
  LeavingSoonTrip,
  PastTripsCopyData,
  ProcessStep,
  SiteConfigData,
  SiteStatsData,
  WhoWeAreContentData,
} from "~/types/tripit";

export const CONTENT_CACHE_TAG = "tripit-content";

export const DEFAULT_SITE_CONTENT: DynamicSiteContent = {
  source: "static",
  stats: { ...SITE_STATS },
  siteConfig: {
    ...SITE_CONFIG,
    logo: { ...SITE_CONFIG.logo },
  },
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
  leavingSoonTrips: [...LEAVING_SOON_TRIPS],
  destinations: [...DESTINATIONS],
  galleryItems: [...GALLERY_ITEMS],
};

interface SiteContentRow {
  key: string;
  value: unknown;
}

interface TripRow {
  id: string;
  title: string;
  start_date: string;
  end_date: string;
  price_egp: number;
  destination: string;
  image_src: string;
  image_alt: string;
  image_width: number;
  image_height: number;
}

interface DestinationRow {
  id: string;
  name: string;
  tagline: string;
  starting_price_egp: number;
  image_src: string;
  image_alt: string;
  image_width: number;
  image_height: number;
}

interface GalleryRow {
  id: string;
  column_num: number;
  kind: "photo" | "film";
  badge: string | null;
  duration: string | null;
  aspect: "portrait" | "landscape";
  instagram_url: string;
  image_src: string;
  image_alt: string;
  image_width: number;
  image_height: number;
}

function asObject<T extends object>(raw: unknown, fallback: T): T {
  if (raw && typeof raw === "object" && !Array.isArray(raw)) {
    return { ...fallback, ...(raw as Partial<T>) };
  }
  return fallback;
}

function asArray<T>(raw: unknown, fallback: readonly T[]): readonly T[] {
  if (Array.isArray(raw) && raw.length > 0) {
    return raw as T[];
  }
  return fallback;
}

function mapTripRow(row: TripRow): LeavingSoonTrip {
  return {
    id: row.id,
    title: row.title,
    startDate: row.start_date,
    endDate: row.end_date,
    priceEgp: Number(row.price_egp),
    destination: row.destination,
    image: {
      src: row.image_src,
      alt: row.image_alt || row.title,
      width: Number(row.image_width) || 1200,
      height: Number(row.image_height) || 800,
    },
  };
}

function mapDestinationRow(row: DestinationRow): DestinationItem {
  return {
    id: row.id,
    name: row.name,
    tagline: row.tagline,
    startingPriceEgp: Number(row.starting_price_egp),
    image: {
      src: row.image_src,
      alt: row.image_alt || row.name,
      width: Number(row.image_width) || 1200,
      height: Number(row.image_height) || 1600,
    },
  };
}

function mapGalleryRow(row: GalleryRow): GalleryItem {
  const col = Math.min(4, Math.max(1, Number(row.column_num) || 1)) as
    | 1
    | 2
    | 3
    | 4;
  return {
    id: row.id,
    column: col,
    kind: row.kind === "film" ? "film" : "photo",
    badge: row.badge ?? undefined,
    duration: row.duration ?? undefined,
    aspect: row.aspect === "portrait" ? "portrait" : "landscape",
    instagramUrl: row.instagram_url,
    image: {
      src: row.image_src,
      alt: row.image_alt || "Tripit gallery moment",
      width: Number(row.image_width) || 1080,
      height: Number(row.image_height) || 1080,
    },
  };
}

async function fetchSiteContentUncached(): Promise<DynamicSiteContent> {
  const supabase = getSupabasePublicClient();
  if (!supabase) {
    return DEFAULT_SITE_CONTENT;
  }

  try {
    const [sectionsRes, tripsRes, destinationsRes, galleryRes] =
      await Promise.all([
        supabase.from("site_content").select("key, value"),
        supabase
          .from("leaving_soon_trips")
          .select("*")
          .eq("is_active", true)
          .order("sort_order", { ascending: true }),
        supabase
          .from("destinations")
          .select("*")
          .eq("is_active", true)
          .order("sort_order", { ascending: true }),
        supabase
          .from("gallery_items")
          .select("*")
          .eq("is_active", true)
          .order("sort_order", { ascending: true }),
      ]);

    if (
      sectionsRes.error &&
      tripsRes.error &&
      destinationsRes.error &&
      galleryRes.error
    ) {
      return DEFAULT_SITE_CONTENT;
    }

    const kv = new Map<string, unknown>();
    for (const row of (sectionsRes.data ?? []) as SiteContentRow[]) {
      kv.set(row.key, row.value);
    }

    const stats = asObject<SiteStatsData>(
      kv.get("stats"),
      DEFAULT_SITE_CONTENT.stats,
    );
    const siteConfig = asObject<SiteConfigData>(
      kv.get("site_config"),
      DEFAULT_SITE_CONTENT.siteConfig,
    );
    const hero = asObject<HeroContentData>(
      kv.get("hero"),
      DEFAULT_SITE_CONTENT.hero,
    );
    const whoWeAre = asObject<WhoWeAreContentData>(
      kv.get("who_we_are"),
      DEFAULT_SITE_CONTENT.whoWeAre,
    );
    const destinationsCopy = asObject<DestinationsCopyData>(
      kv.get("destinations_copy"),
      DEFAULT_SITE_CONTENT.destinationsCopy,
    );
    const forSchools = asObject<ForSchoolsContentData>(
      kv.get("for_schools"),
      DEFAULT_SITE_CONTENT.forSchools,
    );
    const partnerSchools = asArray<string>(
      kv.get("partner_schools"),
      DEFAULT_SITE_CONTENT.partnerSchools,
    );
    const howItWorks = asObject<HowItWorksCopyData>(
      kv.get("how_it_works"),
      DEFAULT_SITE_CONTENT.howItWorks,
    );
    const processSteps = asArray<ProcessStep>(
      kv.get("process_steps"),
      DEFAULT_SITE_CONTENT.processSteps,
    );
    const pastTripsCopy = asObject<PastTripsCopyData>(
      kv.get("past_trips_copy"),
      DEFAULT_SITE_CONTENT.pastTripsCopy,
    );
    const afterTheTripCopy = asObject<AfterTheTripCopyData>(
      kv.get("after_the_trip_copy"),
      DEFAULT_SITE_CONTENT.afterTheTripCopy,
    );
    const afterTripFeatures = asArray<AfterTripFeature>(
      kv.get("after_trip_features"),
      DEFAULT_SITE_CONTENT.afterTripFeatures,
    );
    const finalCta = asObject<FinalCtaCopyData>(
      kv.get("final_cta"),
      DEFAULT_SITE_CONTENT.finalCta,
    );

    const leavingSoonTrips =
      tripsRes.data && tripsRes.data.length > 0
        ? (tripsRes.data as TripRow[]).map(mapTripRow)
        : DEFAULT_SITE_CONTENT.leavingSoonTrips;

    const destinations =
      destinationsRes.data && destinationsRes.data.length > 0
        ? (destinationsRes.data as DestinationRow[]).map(mapDestinationRow)
        : DEFAULT_SITE_CONTENT.destinations;

    const galleryItems =
      galleryRes.data && galleryRes.data.length > 0
        ? (galleryRes.data as GalleryRow[]).map(mapGalleryRow)
        : DEFAULT_SITE_CONTENT.galleryItems;

    return {
      source: "supabase",
      stats,
      siteConfig,
      hero,
      whoWeAre,
      destinationsCopy,
      forSchools,
      partnerSchools,
      howItWorks,
      processSteps,
      pastTripsCopy,
      afterTheTripCopy,
      afterTripFeatures,
      finalCta,
      leavingSoonTrips,
      destinations,
      galleryItems,
    };
  } catch {
    return DEFAULT_SITE_CONTENT;
  }
}

/**
 * Cached dynamic site content loader.
 * Tagged with `tripit-content` so `POST /api/revalidate` refreshes it instantly
 * whenever an admin saves changes in `tripit-admin`.
 */
export const getSiteContent = unstable_cache(
  fetchSiteContentUncached,
  ["tripit-site-content-v1"],
  {
    revalidate: 60,
    tags: [CONTENT_CACHE_TAG],
  },
);

export async function getLeavingSoonTrips(): Promise<
  readonly LeavingSoonTrip[]
> {
  const content = await getSiteContent();
  return content.leavingSoonTrips;
}

export async function getDestinations(): Promise<readonly DestinationItem[]> {
  const content = await getSiteContent();
  return content.destinations;
}

export async function getGalleryItems(): Promise<readonly GalleryItem[]> {
  const content = await getSiteContent();
  return content.galleryItems;
}
