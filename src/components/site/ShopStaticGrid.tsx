"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { ShopCard } from "@/lib/shopify";

// Shown in place of the Shopify Buy Button until the visitor allows analytics
// cookies (the Buy Button sets Shopify analytics cookies). Same products, same
// layout as the Buy Button collection. These products are sold only through
// the Buy Button (there is no storefront page to link to), so "View Product"
// opens Cookie Choices, where the visitor can allow Analytics to shop here.
// Product data comes from our own /api/shop-products, so the browser never
// contacts Shopify until consent.

const FONT = { fontFamily: "'Clarendon', serif" };

function openCookieChoices() {
  window.dispatchEvent(new Event("open-cookie-preferences"));
}

export default function ShopStaticGrid({ collectionId }: { collectionId: string }) {
  const [products, setProducts] = useState<ShopCard[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch(`/api/shop-products?collection=${collectionId}`)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((json: { products: ShopCard[] }) => {
        if (cancelled) return;
        if (json.products.length) setProducts(json.products);
        else setFailed(true);
      })
      .catch(() => !cancelled && setFailed(true));
    return () => {
      cancelled = true;
    };
  }, [collectionId]);

  if (failed) return null;

  return (
    <div style={{ opacity: products ? 1 : 0, transition: "opacity 500ms ease-out" }}>
      <p className="mb-8 text-center text-sm text-[var(--ink-muted)]" style={FONT}>
        Our store checkout is powered by Shopify, which uses analytics cookies. To shop here,{" "}
        <button type="button" onClick={openCookieChoices} className="underline hover:text-[var(--ink)]">
          allow Analytics in Cookie Choices
        </button>
        .
      </p>
      <div className="grid grid-cols-1 gap-y-[30px] min-[601px]:grid-cols-3 min-[601px]:gap-x-5">
        {(products ?? []).map((p) => (
          <div key={p.id} className="flex flex-col text-center">
            <div className="relative w-full" style={{ paddingTop: "calc(75% + 15px)" }}>
              <div className="absolute inset-x-0 top-0" style={{ height: "calc(100% - 15px)" }}>
                <Image
                  src={p.image}
                  alt={p.title}
                  fill
                  className="object-contain"
                  sizes="(min-width: 601px) 33vw, 100vw"
                />
              </div>
            </div>
            <p className="px-5 pb-1 pt-4 text-[1.1rem] font-light text-white" style={FONT}>
              {p.title}
            </p>
            <p className="px-5 text-[0.85rem] text-[var(--ink-muted)]" style={FONT}>
              {p.price}
            </p>
            <div className="mt-auto pt-5">
            <button
              type="button"
              onClick={openCookieChoices}
              className="w-full bg-[var(--accent)] p-3 text-[0.75rem] font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[var(--accent-hover)]"
              style={FONT}
            >
              View Product
            </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
