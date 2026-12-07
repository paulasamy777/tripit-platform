import { MessageCircle } from "lucide-react";
import { Reveal } from "~/components/motion/Reveal";
import { BookNowButton } from "~/components/ui/BookNowButton";
import { buttonStyles } from "~/components/ui/button-styles";
import { ExternalLink } from "~/components/ui/ExternalLink";
import { RequestTripButton } from "~/components/ui/RequestTripButton";
import { DEFAULT_SITE_CONTENT } from "~/lib/content";
import { WHATSAPP_GENERAL_MESSAGE, whatsappLink } from "~/lib/site";
import type { FinalCtaCopyData, LeavingSoonTrip } from "~/types/tripit";

interface FinalCtaSectionProps {
  copy?: FinalCtaCopyData;
  trips?: readonly LeavingSoonTrip[];
}

export function FinalCtaSection({
  copy = DEFAULT_SITE_CONTENT.finalCta,
  trips = DEFAULT_SITE_CONTENT.leavingSoonTrips,
}: FinalCtaSectionProps) {
  return (
    <section
      id="request-trip"
      aria-labelledby="final-cta-heading"
      className="bg-brand-yellow text-ink-inverse py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <h2
            id="final-cta-heading"
            className="font-display max-w-2xl text-4xl leading-[1.02] font-extrabold tracking-[-0.035em] sm:text-5xl lg:text-[3.75rem]"
          >
            {copy.headingLine1}
            <br />
            {copy.headingLine2}
          </h2>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <RequestTripButton />

            <BookNowButton
              trips={trips}
              label="Pay online (Paymob)"
              variant="outline-dark"
              size="lg"
            />

            <ExternalLink
              href={whatsappLink(WHATSAPP_GENERAL_MESSAGE)}
              className={buttonStyles({ variant: "outline-dark", size: "lg" })}
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>{copy.whatsappLabel}</span>
            </ExternalLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
