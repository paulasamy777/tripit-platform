import Image from "next/image";
import { ExternalLink } from "~/components/ui/ExternalLink";
import { SectionLink } from "~/components/ui/SectionLink";
import { NAV_ITEMS } from "~/data/tripit";
import { env } from "~/env";
import { DEFAULT_SITE_CONTENT } from "~/lib/content";
import { WHATSAPP_GENERAL_MESSAGE, whatsappLink } from "~/lib/site";
import type { SiteConfigData } from "~/types/tripit";

const LINK_CLASS =
  "rounded-sm transition-colors hover:text-brand-yellow focus-visible:ring-2 focus-visible:ring-brand-yellow focus-visible:outline-none";
const COLUMN_HEADING_CLASS =
  "font-mono text-[11px] font-medium tracking-[0.2em] text-ink-subtle uppercase";
const COLUMN_LIST_CLASS = "mt-4 space-y-2.5 text-sm text-ink-soft";

interface FooterProps {
  siteConfig?: SiteConfigData;
}

export function Footer({
  siteConfig = DEFAULT_SITE_CONTENT.siteConfig,
}: FooterProps) {
  const whatsappHref = whatsappLink(WHATSAPP_GENERAL_MESSAGE);

  return (
    <footer className="bg-surface-elevated text-ink-primary border-t border-white/10">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionLink
              targetId="top"
              aria-label="Back to top"
              className="focus-visible:ring-brand-yellow inline-block rounded-md focus-visible:ring-2 focus-visible:outline-none"
            >
              <Image
                src={siteConfig.logo.src}
                alt={siteConfig.logo.alt}
                width={siteConfig.logo.width}
                height={siteConfig.logo.height}
                className="h-9 w-auto"
              />
            </SectionLink>
            <p className="font-display mt-4 text-lg font-semibold tracking-tight">
              {siteConfig.tagline}
            </p>
          </div>

          <div className="lg:col-span-2">
            <h2 className={COLUMN_HEADING_CLASS}>Explore</h2>
            <ul className={COLUMN_LIST_CLASS}>
              {NAV_ITEMS.map((item) => (
                <li key={item.targetId}>
                  <SectionLink targetId={item.targetId} className={LINK_CLASS}>
                    {item.label}
                  </SectionLink>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className={COLUMN_HEADING_CLASS}>Follow</h2>
            <ul className={COLUMN_LIST_CLASS}>
              <li>
                <ExternalLink
                  href={env.NEXT_PUBLIC_INSTAGRAM_URL}
                  className={LINK_CLASS}
                >
                  Instagram {siteConfig.instagramHandle}
                </ExternalLink>
              </li>
              <li>
                <ExternalLink
                  href={env.NEXT_PUBLIC_TIKTOK_URL}
                  className={LINK_CLASS}
                >
                  TikTok {siteConfig.tiktokHandle}
                </ExternalLink>
              </li>
              <li>
                <ExternalLink href={whatsappHref} className={LINK_CLASS}>
                  WhatsApp
                </ExternalLink>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h2 className={COLUMN_HEADING_CLASS}>Start</h2>
            <ul className={COLUMN_LIST_CLASS}>
              <li>
                <SectionLink targetId="request-trip" className={LINK_CLASS}>
                  Request a trip
                </SectionLink>
              </li>
              <li>
                <ExternalLink href={whatsappHref} className={LINK_CLASS}>
                  Talk to a planner
                </ExternalLink>
              </li>
            </ul>
          </div>
        </div>

        <div className="text-ink-subtle mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {siteConfig.name} · Part of{" "}
            {siteConfig.parentCompany}
          </p>
          {/* TODO: point these at real /terms and /privacy pages before launch. */}
          <div className="flex items-center gap-3">
            <SectionLink
              targetId="request-trip"
              className="hover:text-ink-primary transition-colors"
            >
              Terms
            </SectionLink>
            <span aria-hidden="true">·</span>
            <SectionLink
              targetId="request-trip"
              className="hover:text-ink-primary transition-colors"
            >
              Privacy
            </SectionLink>
          </div>
        </div>
      </div>
    </footer>
  );
}
