// Bandsintown widget pulls dates dynamically from Aaron Lewis's Bandsintown artist page.
// Verify that Aaron Lewis's Bandsintown artist profile is set up and current dates are loaded there.
// If the widget renders empty, the issue is upstream at Bandsintown, not in this code.

import type { Metadata } from "next";
import { EmailSignup } from "@/components/site/EmailSignup";
import { FadeIn } from "@/components/site/FadeIn";
import { breadcrumbSchema, BASE } from "@/lib/schema";
import TourDates from "@/components/site/TourDates";

const breadcrumbs = breadcrumbSchema([
  { name: "Home", url: BASE },
  { name: "Tour", url: `${BASE}/tour` },
]);

export const metadata: Metadata = {
  title: "Tour",
  description:
    "See Aaron Lewis live. Browse upcoming tour dates, venues, and buy tickets for shows across the country.",
  alternates: { canonical: "https://aaronlewismusic.com/tour" },
  openGraph: {
    title: "Tour | Aaron Lewis",
    description:
      "See Aaron Lewis live. Browse upcoming tour dates, venues, and buy tickets for shows across the country.",
    url: "https://aaronlewismusic.com/tour",
    siteName: "Aaron Lewis",
    images: ["/og-image.png"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tour | Aaron Lewis",
    description:
      "See Aaron Lewis live. Browse upcoming tour dates, venues, and buy tickets for shows across the country.",
    images: ["/og-image.png"],
  },
};

function PageHeader() {
  return (
    <section className="bg-bg px-6 pb-12 pt-24 md:px-8 lg:pb-16 lg:pt-32">
      <div className="mx-auto max-w-7xl">
        <h1 className="font-display text-6xl font-normal leading-none text-ink lg:text-7xl">
          Tour
        </h1>
        <p className="mt-6 max-w-xl text-lg text-ink">
          Catch Aaron live. Tickets, venues, and dates below.
        </p>
      </div>
    </section>
  );
}

function TourList() {
  return (
    <section className="bg-bg px-6 pb-20 md:px-8 lg:pb-32">
      <div className="mx-auto max-w-7xl">
        <div role="region" aria-label="Tour Dates">
          <TourDates />
        </div>
      </div>
    </section>
  );
}

export default function TourPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
      />
      <FadeIn direction="none" duration={400}><PageHeader /></FadeIn>
      <FadeIn><TourList /></FadeIn>
      <FadeIn><EmailSignup
        heading="Get tour announcements first."
        subhead="Sign up below to be the first to know when new dates are announced."
      /></FadeIn>
    </>
  );
}
