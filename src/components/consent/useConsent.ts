"use client";

import { useMemo, useSyncExternalStore } from "react";
import { STORAGE_KEY, readConsent, type Consent } from "./consent";

// Live view of the visitor's cookie choice for components that must not load a
// third-party service until it is allowed (e.g. the Shopify Buy Button, which
// sets Shopify analytics cookies).
//
// Returns undefined during server render / before hydration (unknown), null
// when the visitor has not decided yet, otherwise their Consent (with Global
// Privacy Control already applied by readConsent). Re-renders as soon as the
// visitor makes or changes a choice.

const SERVER = "__server__";

function subscribe(onChange: () => void) {
  window.addEventListener("cookie-consent-decided", onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener("cookie-consent-decided", onChange);
    window.removeEventListener("storage", onChange);
  };
}

function getSnapshot(): string {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? "";
  } catch {
    return "";
  }
}

export function useConsent(): Consent | null | undefined {
  const raw = useSyncExternalStore(subscribe, getSnapshot, () => SERVER);
  return useMemo(() => (raw === SERVER ? undefined : readConsent()), [raw]);
}
