import type { Metadata } from "next";

import { brand } from "@/app/_site/content";
import { Closing, GroupsBand, HajjBand, Hero, LastTrip, People, Partners, PrivateBand, Questions, Reviews, Starts, WhyRawdah } from "@/app/_site/home-sections";
import { Chapter } from "@/app/_site/shell";

export const metadata: Metadata = {
  title: { absolute: "Rawdah Tours — guided Umrah and Hajj from the UK" },
};

/** Off until real, permitted quotes replace V1’s placeholders. */
const showReviews = false;

const site = process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "https://www.rawdahtours.co.uk";

const organisation = {
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  name: brand.name,
  legalName: brand.legalName,
  url: site,
  logo: `${site}/icon.png`,
  image: `${site}/opengraph-image.jpg`,
  description: "Guided Umrah and Hajj from the UK. Every trip is guided by certified ustadhs, and the Rawdah Tours team looks after you from your first message to the flight home.",
  email: brand.email,
  telephone: brand.phone.href.replace("tel:", ""),
  address: { "@type": "PostalAddress", streetAddress: "66 Paul Street", addressLocality: "London", postalCode: "EC2A 4NA", addressCountry: "GB" },
  sameAs: [brand.instagram.href],
};

/**
 * Most visitors arrive already interested (Instagram, WhatsApp, word of
 * mouth), so the first two screens let them act: the hero's Hajj action, a
 * tile for each kind of traveller, and the trips with prices. Then Hajj 2027
 * in depth, the proof of the last trip, the reasons, what's covered and how
 * paying works, the people and their words, the other two ways to travel,
 * questions, and one last call. See docs/adr/0001.
 *
 * Colour comes in chapters (ADR 0004): night for the moments (arriving, Hajj
 * and the last trip, the people, the last call), day for choosing and deciding
 * (trips and prices, what's included and paying, groups and private, questions).
 * The top chapter follows the dark/light switch.
 */
export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organisation).replace(/</g, "\\u003c") }} />
      <Chapter tone="top">
        <Hero />
        <Starts />
      </Chapter>
      {/* Order (Jibril, 29 Nov 2026): the trips (now one section with "Where would you like to start?"), then why
          Rawdah, the team and our last trip, then Hajj. */}
      <Chapter tone="day">
        <WhyRawdah />
      </Chapter>
      <Chapter tone="night">
        <People />
        {/* Travellers’ words come back when Rawdah has real quotes with permission (the V1 three were placeholders). */}
        {showReviews ? <Reviews /> : null}
        <LastTrip />
        <HajjBand />
      </Chapter>
      <Chapter tone="day">
        <GroupsBand />
        <PrivateBand />
        <Partners />
        <Questions />
      </Chapter>
      <Chapter tone="night">
        <Closing />
      </Chapter>
    </>
  );
}
