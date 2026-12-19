// Injects the label's analytics / advertising tags ONLY after the visitor
// consents to the matching category -- nothing non-essential fires before
// consent. These are the tag IDs that previously loaded unconditionally from
// the layout; the loading logic lives in labelTags.ts (shared across the
// label's artist sites).
//
// Dropped on purpose: Universal Analytics (analytics.js -- Google shut UA down
// in 2024, it collects nothing) and the Evidon consent notice (replaced by
// this site's own consent manager; two banners is worse than one).

import { type Consent, readConsent } from "./consent";
import { applyLabelTags, trackLabelPageView, type LabelTagConfig } from "./labelTags";
import { applySiteAnalytics } from "./siteAnalytics";

// GA4 measurement ID for this site's traffic dashboard (Analytics category).
const SITE_GA4 = "G-SE95BKWTYB";

const TAGS: LabelTagConfig = {
  gtm: "GTM-P5H8FXB",
  ga4: ["G-1H4SDH1258", "G-FVWZ0RM4DH"],
  googleAds: ["AW-17574370157", "AW-659932453"],
  // Last ID is Aaron Lewis's own pixel (added 2026-12-19).
  metaPixels: ["1610676822579054", "327646454344180", "223455138793586", "1858545644702596", "1199855252603741"],
  tiktokPixel: "D26CTKBC77U110BN94C0",
  audigentPartnerId: 139,
};

/** Inject scripts for every category the user has consented to. Additive only. */
export function applyConsent(consent: Consent) {
  applyLabelTags(TAGS, consent);
  // The site's GA4 traffic tag. Last, so it restates the visitor's full choice
  // after every other tag. It does nothing unless Analytics is granted.
  applySiteAnalytics(SITE_GA4, consent);
  // Functional and Social categories have no third-party scripts on this site;
  // they are reserved so the choice is recorded for future use.
}

/** Report a client-side route change to whatever tags consent allowed. */
export function trackSpaPageView() {
  const consent = readConsent();
  if (consent) trackLabelPageView(TAGS, consent);
}
