// Server-side product lookups from the label Shopify store (Aaron Lewis collections), used to show
// static product cards to visitors who have not allowed analytics cookies.
// The Shopify Buy Button sets Shopify analytics cookies (_shopify_y, _y, _s,
// _shopify_s) in the visitor's browser, so it only loads after consent; until
// then the same products render as plain cards that link to the store. These
// requests run on our server, so the visitor's browser never contacts Shopify.

const DOMAIN = "big-machine-label-group-store.myshopify.com";
// Public Storefront API token (already used by the client-side Buy Button).
const STOREFRONT_TOKEN = "391f5f5b244f5e6b3cbe22bf2431a8d5";
const API = `https://${DOMAIN}/api/2024-10/graphql.json`;

export interface ShopCard {
  id: string;
  title: string;
  image: string;
  price: string;
  href: string;
}

interface ProductNode {
  id: string;
  title: string;
  handle: string;
  onlineStoreUrl: string | null;
  featuredImage: { url: string } | null;
  priceRange: { minVariantPrice: { amount: string } };
}

const PRODUCT_FIELDS = `id title handle onlineStoreUrl featuredImage { url } priceRange { minVariantPrice { amount } }`;

async function storefront<T>(query: string, variables: Record<string, unknown>): Promise<T | null> {
  try {
    const res = await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Shopify-Storefront-Access-Token": STOREFRONT_TOKEN },
      body: JSON.stringify({ query, variables }),
      cache: "no-store",
    });
    if (!res.ok) return null;
    const json = (await res.json()) as { data?: T };
    return json.data ?? null;
  } catch {
    return null;
  }
}

function toCard(p: ProductNode): ShopCard | null {
  if (!p.featuredImage) return null;
  return {
    id: p.id.split("/").pop() ?? p.id,
    title: p.title,
    image: p.featuredImage.url,
    price: `$${Number(p.priceRange.minVariantPrice.amount).toFixed(2)}`,
    href: p.onlineStoreUrl ?? `https://aaronlewismerch.myshopify.com/`,
  };
}

/** Products by numeric ID, returned in the order requested. */
export async function getProducts(ids: string[]): Promise<ShopCard[]> {
  const data = await storefront<{ nodes: (ProductNode | null)[] }>(
    `query($ids: [ID!]!) { nodes(ids: $ids) { ... on Product { ${PRODUCT_FIELDS} } } }`,
    { ids: ids.map((id) => `gid://shopify/Product/${id}`) },
  );
  return (data?.nodes ?? []).flatMap((n) => (n && n.id ? (toCard(n) ?? []) : []));
}

/** Products in a collection, in the collection's own order. */
export async function getCollectionProducts(collectionId: string): Promise<ShopCard[]> {
  const data = await storefront<{ collection: { products: { nodes: ProductNode[] } } | null }>(
    `query($id: ID!) { collection(id: $id) { products(first: 50) { nodes { ${PRODUCT_FIELDS} } } } }`,
    { id: `gid://shopify/Collection/${collectionId}` },
  );
  return (data?.collection?.products.nodes ?? []).flatMap((n) => toCard(n) ?? []);
}
