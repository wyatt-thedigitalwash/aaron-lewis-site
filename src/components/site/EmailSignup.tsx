"use client";

import { useState } from "react";
import RivetSignup, { type RivetView } from "@/components/rivet/RivetSignup";
import { RIVET_THEME_CSS } from "@/components/rivet/rivetTheme";

// Rivet fan signup widget (managed in the Rivet dashboard), restyled to the
// original mailing-list form. The section keeps its own eyebrow, heading and
// subhead; once Rivet shows its confirmation, that takes the heading's place,
// as the original form's "You're on the list." did.
export const RIVET_SIGNUP_WIDGET_ID = "10b33b37-ad8c-494d-a9cf-fb1500232f04";

export function EmailSignup({
  heading = "Stay on the list.",
  subhead = "New music, tour dates, and announcements straight to your inbox.",
}: {
  heading?: string;
  subhead?: string;
}) {
  const [view, setView] = useState<RivetView>("loading");
  const done = view === "success";

  return (
    <section data-bg="elevated" className="bg-elevated px-6 py-20 md:px-8 lg:py-32">
      <div className="mx-auto max-w-5xl">
        <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-ink-muted">
          Mailing List
        </p>

        {!done && (
          <>
            <h2 className="font-display text-5xl font-normal leading-tight text-ink lg:text-6xl">
              {heading}
            </h2>
            <p className="mt-3 max-w-md text-base text-ink-muted">{subhead}</p>
          </>
        )}

        <div className={done ? "" : "mt-12"}>
          <RivetSignup
            widgetId={RIVET_SIGNUP_WIDGET_ID}
            theme={RIVET_THEME_CSS}
            labels="visible"
            header="hidden"
            placeholders={{
              first_name: "",
              last_name: "",
              email: "",
              phone: "555-555-5555",
              zip: "",
              country: "",
            }}
            onViewChange={setView}
            loadingClassName="min-h-[700px] lg:min-h-[320px]"
            fallbackClassName="text-sm text-ink-muted"
          />
        </div>
      </div>
    </section>
  );
}
