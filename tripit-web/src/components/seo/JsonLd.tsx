import {
  DESTINATIONS,
  LEAVING_SOON_TRIPS,
  SITE_CONFIG,
  HERO_MEDIA,
} from "~/data/tripit";
import { env } from "~/env";
import { absoluteUrl, SITE_URL } from "~/lib/site";

const ORGANIZATION_ID = `${SITE_URL}/#organization`;

/** JSON inside <script> must not be able to close the tag. */
function serialize(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

/**
 * schema.org graph: TravelAgency + WebSite + destination & upcoming-trip lists.
 */
export function JsonLd() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TravelAgency",
        "@id": ORGANIZATION_ID,
        name: SITE_CONFIG.name,
        description: SITE_CONFIG.description,
        url: SITE_URL,
        logo: absoluteUrl(SITE_CONFIG.logo.src),
        image: absoluteUrl(HERO_MEDIA.src),
        parentOrganization: {
          "@type": "Organization",
          name: SITE_CONFIG.parentCompany,
        },
        areaServed: { "@type": "Country", name: "Egypt" },
        sameAs: [env.NEXT_PUBLIC_INSTAGRAM_URL, env.NEXT_PUBLIC_TIKTOK_URL],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_CONFIG.title,
        publisher: { "@id": ORGANIZATION_ID },
        inLanguage: "en",
      },
      {
        "@type": "ItemList",
        name: "Senior Trip Destinations in Egypt",
        itemListElement: DESTINATIONS.map((dest, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          item: {
            "@type": "TouristTrip",
            name: `${dest.name} Senior Trip`,
            description: dest.tagline,
            image: absoluteUrl(dest.image.src),
            offers: {
              "@type": "AggregateOffer",
              priceCurrency: "EGP",
              lowPrice: dest.startingPriceEgp,
              availability: "https://schema.org/InStock",
              url: absoluteUrl("/#request-trip"),
            },
          },
        })),
      },
      {
        "@type": "ItemList",
        name: "Upcoming Senior Trips",
        itemListElement: LEAVING_SOON_TRIPS.map((trip, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          item: {
            "@type": "Event",
            name: trip.title,
            // startDate is *required* for Google's Event rich results.
            startDate: trip.startDate,
            endDate: trip.endDate,
            eventStatus: "https://schema.org/EventScheduled",
            eventAttendanceMode:
              "https://schema.org/OfflineEventAttendanceMode",
            location: {
              "@type": "Place",
              name: `${trip.destination}, Egypt`,
              address: { "@type": "PostalAddress", addressCountry: "EG" },
            },
            organizer: { "@id": ORGANIZATION_ID },
            image: absoluteUrl(trip.image.src),
            offers: {
              "@type": "Offer",
              priceCurrency: "EGP",
              price: trip.priceEgp,
              availability: "https://schema.org/InStock",
              url: absoluteUrl("/#request-trip"),
            },
          },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serialize(structuredData) }}
    />
  );
}
