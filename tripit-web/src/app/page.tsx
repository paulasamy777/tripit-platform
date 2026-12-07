import { Suspense } from "react";
import { Footer } from "~/components/layout/Footer";
import { Navbar } from "~/components/layout/Navbar";
import { AfterTheTripSection } from "~/components/sections/AfterTheTripSection";
import { DestinationsSection } from "~/components/sections/DestinationsSection";
import { FinalCtaSection } from "~/components/sections/FinalCtaSection";
import { ForSchoolsSection } from "~/components/sections/ForSchoolsSection";
import { HeroSection } from "~/components/sections/HeroSection";
import { HowItWorksSection } from "~/components/sections/HowItWorksSection";
import { PastTripsSection } from "~/components/sections/PastTripsSection";
import { WhoWeAreSection } from "~/components/sections/WhoWeAreSection";
import { SectionSkeleton } from "~/components/ui/SectionSkeleton";
import { getSiteContent } from "~/lib/content";

export const dynamic = "force-dynamic";

async function HeroStream() {
  const content = await getSiteContent();
  return (
    <HeroSection hero={content.hero} trips={content.leavingSoonTrips} />
  );
}

async function WhoWeAreStream() {
  const content = await getSiteContent();
  return <WhoWeAreSection data={content.whoWeAre} stats={content.stats} />;
}

async function DestinationsStream() {
  const content = await getSiteContent();
  return (
    <DestinationsSection
      copy={content.destinationsCopy}
      destinations={content.destinations}
    />
  );
}

async function ForSchoolsStream() {
  const content = await getSiteContent();
  return (
    <ForSchoolsSection
      data={content.forSchools}
      schoolsCount={content.stats.schools}
      partnerSchools={content.partnerSchools}
    />
  );
}

async function HowItWorksStream() {
  const content = await getSiteContent();
  return (
    <HowItWorksSection
      copy={content.howItWorks}
      steps={content.processSteps}
    />
  );
}

async function PastTripsStream() {
  const content = await getSiteContent();
  return (
    <PastTripsSection
      copy={content.pastTripsCopy}
      stats={content.stats}
      items={content.galleryItems}
      instagramHandle={content.siteConfig.instagramHandle}
    />
  );
}

async function AfterTheTripStream() {
  const content = await getSiteContent();
  return (
    <AfterTheTripSection
      copy={content.afterTheTripCopy}
      features={content.afterTripFeatures}
    />
  );
}

async function FinalCtaStream() {
  const content = await getSiteContent();
  return (
    <FinalCtaSection
      copy={content.finalCta}
      trips={content.leavingSoonTrips}
    />
  );
}

async function FooterStream() {
  const content = await getSiteContent();
  return <Footer siteConfig={content.siteConfig} />;
}

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <Suspense fallback={<SectionSkeleton variant="hero" />}>
          <HeroStream />
        </Suspense>

        <Suspense fallback={<SectionSkeleton variant="editorial" />}>
          <WhoWeAreStream />
        </Suspense>

        <Suspense fallback={<SectionSkeleton variant="cards" />}>
          <DestinationsStream />
        </Suspense>

        <Suspense fallback={<SectionSkeleton variant="editorial" />}>
          <ForSchoolsStream />
        </Suspense>

        <Suspense fallback={<SectionSkeleton variant="editorial" />}>
          <HowItWorksStream />
        </Suspense>

        <Suspense fallback={<SectionSkeleton variant="gallery" />}>
          <PastTripsStream />
        </Suspense>

        <Suspense fallback={<SectionSkeleton variant="cards" />}>
          <AfterTheTripStream />
        </Suspense>

        <Suspense fallback={<SectionSkeleton variant="editorial" />}>
          <FinalCtaStream />
        </Suspense>
      </main>
      <Suspense fallback={null}>
        <FooterStream />
      </Suspense>
    </>
  );
}
