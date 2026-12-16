import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { createSupabasePublicClient } from "@/lib/supabase/public";
import {
  PRODUCT_CATALOG,
  PRODUCT_CATEGORIES,
  type ProductRecord,
} from "@/data/site";

export interface CatalogCategory {
  id: string;
  label: string;
  image: string;
  text: string;
}

export interface Catalog {
  categories: CatalogCategory[];
  products: ProductRecord[];
}

/** The database stores these as JSON. Keep only well-formed text. */
const asStrings = (v: unknown): string[] =>
  Array.isArray(v) ? v.filter((x): x is string => typeof x === "string" && x.trim() !== "") : [];
const asPairs = (v: unknown): { label: string; value: string }[] =>
  Array.isArray(v)
    ? v.filter(
        (x): x is { label: string; value: string } =>
          !!x && typeof x.label === "string" && typeof x.value === "string" && x.label.trim() !== "" && x.value.trim() !== ""
      )
    : [];

const FALLBACK: Catalog = { categories: PRODUCT_CATEGORIES, products: PRODUCT_CATALOG };
const DEFAULT_IMAGE = "/images/products-hero.jpg";

/**
 * The products and categories shown on the website.
 *
 * They come from the Supabase database (managed in /admin). If the database
 * is not connected yet, or is empty, the built-in list in data/site.ts is
 * shown instead, so the site never breaks. The admin panel refreshes this
 * cache with updateTag("catalog") whenever something changes.
 */
export async function getCatalog(): Promise<Catalog> {
  "use cache";
  cacheTag("catalog");
  cacheLife("minutes");

  const supabase = createSupabasePublicClient();
  if (!supabase) return FALLBACK;

  try {
    const [cats, prods] = await Promise.all([
      supabase.from("categories").select("slug,name,description,image_url,sort_order").order("sort_order").order("name"),
      supabase
        .from("products")
        .select("code,name,dosage_form,pack_size,compliance,description,images,sizes,highlights,extra_details,category:categories(slug,name)")
        .eq("status", "published")
        .order("featured", { ascending: false })
        .order("created_at", { ascending: true }),
    ]);
    if (cats.error || prods.error) return FALLBACK;
    // Nothing in the database yet: keep showing the built-in catalogue.
    if (cats.data.length === 0 && prods.data.length === 0) return FALLBACK;

    const staticImage = new Map(PRODUCT_CATEGORIES.map((c) => [c.id, c.image]));

    const categories: CatalogCategory[] = cats.data.map((c) => ({
      id: c.slug,
      label: c.name,
      text: c.description ?? "",
      image: c.image_url ?? staticImage.get(c.slug) ?? DEFAULT_IMAGE,
    }));

    const products: ProductRecord[] = prods.data.map((p) => {
      const category = p.category as unknown as { slug: string; name: string } | null;
      const images = (p.images as { url: string }[]) ?? [];
      return {
        id: p.code,
        name: p.name,
        category: category?.slug ?? "",
        categoryLabel: category?.name ?? "Other",
        dosageForm: p.dosage_form ?? "",
        packSize: p.pack_size ?? "",
        compliance: p.compliance ?? "",
        description: p.description ?? "",
        image: images[0]?.url,
        images: images.map((i) => i.url).filter(Boolean),
        sizes: asStrings(p.sizes),
        highlights: asStrings(p.highlights),
        extraDetails: asPairs(p.extra_details),
      };
    });

    return { categories, products };
  } catch {
    return FALLBACK;
  }
}
