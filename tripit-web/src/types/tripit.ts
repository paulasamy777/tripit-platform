import type { SectionId } from "~/lib/sections";

export interface ImageAsset {
  readonly src: string;
  readonly alt: string;
  readonly width: number;
  readonly height: number;
}

export interface NavItem {
  readonly label: string;
  readonly targetId: SectionId;
}

export interface LeavingSoonTrip {
  readonly id: string;
  readonly title: string;
  /** ISO date (YYYY-MM-DD) — the display label is derived, see formatDateRange. */
  readonly startDate: string;
  readonly endDate: string;
  readonly priceEgp: number;
  readonly destination: string;
  readonly image: ImageAsset;
}

export interface StatMetric {
  readonly id: string;
  readonly value: number;
  readonly label: string;
}

export interface DestinationItem {
  readonly id: string;
  readonly name: string;
  readonly tagline: string;
  readonly startingPriceEgp: number;
  readonly image: ImageAsset;
}

export interface ProcessStep {
  readonly title: string;
  readonly description: string;
}

export interface GalleryItem {
  readonly id: string;
  readonly column: 1 | 2 | 3 | 4;
  readonly kind: "photo" | "film";
  readonly badge?: string;
  readonly duration?: string;
  readonly aspect: "portrait" | "landscape";
  readonly instagramUrl: string;
  readonly image: ImageAsset;
}

export interface AfterTripFeature {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly meta: string;
  readonly isVideo?: boolean;
  readonly image: ImageAsset;
}

export interface SiteStatsData {
  readonly foundedYear: number;
  readonly yearsOnTheRoad: number;
  readonly students: number;
  readonly trips: number;
  readonly schools: number;
  readonly photos: number;
  readonly films: number;
}

export interface SiteConfigData {
  readonly name: string;
  readonly parentCompany: string;
  readonly tagline: string;
  readonly title: string;
  readonly description: string;
  readonly instagramHandle: string;
  readonly tiktokHandle: string;
  readonly logo: ImageAsset;
}

export interface HeroContentData {
  readonly headingLine1: string;
  readonly headingLine2: string;
  readonly headingLine3: string;
  readonly primaryCtaLabel: string;
  readonly secondaryCtaLabel: string;
  readonly leavingSoonLabel: string;
  readonly media: ImageAsset;
}

export interface WhoWeAreContentData {
  readonly eyebrow: string;
  readonly headlinePart1: string;
  readonly headlinePart2: string;
  readonly headlinePart3: string;
  readonly description: string;
  readonly heroStatLabel: string;
  readonly pills: {
    readonly crowd: ImageAsset;
    readonly jetski: ImageAsset;
  };
  readonly photo: ImageAsset;
}

export interface DestinationsCopyData {
  readonly eyebrow: string;
  readonly headingLine1: string;
  readonly headingLine2: string;
  readonly description: string;
}

export interface ForSchoolsContentData {
  readonly eyebrow: string;
  readonly headingSuffix: string;
  readonly ctaLabel: string;
  readonly description: string;
  readonly media: ImageAsset;
}

export interface HowItWorksCopyData {
  readonly eyebrow: string;
  readonly headingLine1: string;
  readonly headingLine2: string;
  readonly subtitle: string;
  readonly ctaLabel: string;
}

export interface PastTripsCopyData {
  readonly eyebrow: string;
  readonly headingLine1: string;
  readonly headingLine2: string;
  readonly footerPrompt: string;
  readonly primaryCtaLabel: string;
  readonly secondaryCtaLabel: string;
}

export interface AfterTheTripCopyData {
  readonly eyebrow: string;
  readonly heading: string;
}

export interface FinalCtaCopyData {
  readonly headingLine1: string;
  readonly headingLine2: string;
  readonly whatsappLabel: string;
}

export interface DynamicSiteContent {
  readonly source: "supabase" | "static";
  readonly stats: SiteStatsData;
  readonly siteConfig: SiteConfigData;
  readonly hero: HeroContentData;
  readonly whoWeAre: WhoWeAreContentData;
  readonly destinationsCopy: DestinationsCopyData;
  readonly forSchools: ForSchoolsContentData;
  readonly partnerSchools: readonly string[];
  readonly howItWorks: HowItWorksCopyData;
  readonly processSteps: readonly ProcessStep[];
  readonly pastTripsCopy: PastTripsCopyData;
  readonly afterTheTripCopy: AfterTheTripCopyData;
  readonly afterTripFeatures: readonly AfterTripFeature[];
  readonly finalCta: FinalCtaCopyData;
  readonly leavingSoonTrips: readonly LeavingSoonTrip[];
  readonly destinations: readonly DestinationItem[];
  readonly galleryItems: readonly GalleryItem[];
}
