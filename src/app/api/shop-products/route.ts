import { NextResponse } from "next/server";
import { getCollectionProducts, getProducts } from "@/lib/shopify";

// GET /api/shop-products?ids=1,2,3   or   ?collection=123
// Product cards for visitors who have not allowed analytics cookies (see
// lib/shopify.ts). Cached at the edge for an hour.

const NUMERIC = /^\d{6,20}$/;

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const collection = params.get("collection");
  const ids = (params.get("ids") ?? "").split(",").filter(Boolean);

  let products;
  if (collection && NUMERIC.test(collection)) {
    products = await getCollectionProducts(collection);
  } else if (ids.length > 0 && ids.length <= 24 && ids.every((id) => NUMERIC.test(id))) {
    products = await getProducts(ids);
  } else {
    return NextResponse.json({ error: "Provide ids or collection" }, { status: 400 });
  }

  return NextResponse.json(
    { products },
    { headers: { "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400" } },
  );
}
