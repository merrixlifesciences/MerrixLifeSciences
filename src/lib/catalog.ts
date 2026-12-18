import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { createSupabasePublicClient } from "@/lib/supabase/public";
import {
  PRODUCT_CATALOG,
  PRODUCT_CATEGORIES,
  productInCategory,
  type ProductRecord,
} from "@/data/site";

export interface CatalogCategory {
  id: string;
  label: string;
  image: string;
  text: string;
  /** Short line under the name, e.g. "Brain & Nerve Care". */
  tagline?: string;
  /** Small icon, when one exists for this category. */
  icon?: string;
  /** False when the category has no photo of its own (the default picture is used instead). */
  hasPhoto?: boolean;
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

/** Icons in public/images/category-icons, named after the category address. */
const ICON_SLUGS = new Set([
  "neurology", "cardiology", "gastroenterology", "pain-and-surgery", "ophthalmology", "respiratory",
  "gynaecology", "urology", "oncology", "dermatology", "nephrology", "diabetology", "critical-care",
  "nutraceuticals", "vaccines", "otc-wellness",
]);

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
    const PRODUCT_COLUMNS =
      "code,name,dosage_form,pack_size,compliance,description,images,sizes,highlights,extra_details,category:categories(slug,name)";
    const listProducts = (columns: string) =>
      supabase
        .from("products")
        .select(columns)
        .eq("status", "published")
        .order("featured", { ascending: false })
        .order("created_at", { ascending: true });

    const listCategories = (columns: string) =>
      supabase.from("categories").select(columns).order("sort_order").order("name");

    const [catsWithTagline, withExtra] = await Promise.all([
      listCategories("id,slug,name,description,image_url,sort_order,tagline,hide_if_empty"),
      listProducts(`${PRODUCT_COLUMNS},extra_category_ids`),
    ]);
    // Same for the category tagline and hide_if_empty columns (supabase/category-*.sql).
    const cats = catsWithTagline.error ? await listCategories("id,slug,name,description,image_url,sort_order") : catsWithTagline;
    // Until supabase/product-extra-categories.sql is run the extra column does not exist:
    // load without it so the catalogue keeps working.
    const prods = withExtra.error ? await listProducts(PRODUCT_COLUMNS) : withExtra;
    if (cats.error || prods.error) return FALLBACK;
    // Nothing in the database yet: keep showing the built-in catalogue.
    if (cats.data.length === 0 && prods.data.length === 0) return FALLBACK;

    const catRows = cats.data as unknown as {
      id: string; slug: string; name: string; description: string | null;
      image_url: string | null; tagline?: string | null; hide_if_empty?: boolean | null;
    }[];
    const slugById = new Map(catRows.map((c) => [c.id, c.slug]));
    const staticImage = new Map(PRODUCT_CATEGORIES.map((c) => [c.id, c.image]));

    const hideIfEmpty = new Set(catRows.filter((c) => c.hide_if_empty).map((c) => c.slug));
    const categories: CatalogCategory[] = catRows.map((c) => ({
      id: c.slug,
      label: c.name,
      text: c.description ?? "",
      tagline: c.tagline ?? undefined,
      icon: ICON_SLUGS.has(c.slug) ? `/images/category-icons/${c.slug}.png` : undefined,
      hasPhoto: !!(c.image_url ?? staticImage.get(c.slug)),
      image: c.image_url ?? staticImage.get(c.slug) ?? DEFAULT_IMAGE,
    }));

    const products: ProductRecord[] = (prods.data as unknown as Record<string, unknown>[]).map((row) => {
      const p = row as {
        code: string; name: string; dosage_form: string | null; pack_size: string | null;
        compliance: string | null; description: string | null; images: unknown; sizes: unknown;
        highlights: unknown; extra_details: unknown; extra_category_ids?: unknown;
        category: { slug: string; name: string } | null;
      };
      const category = p.category;
      const images = (p.images as { url: string }[]) ?? [];
      const alsoIn = asStrings(p.extra_category_ids)
        .map((id) => slugById.get(id))
        .filter((slug): slug is string => !!slug && slug !== category?.slug);
      return {
        id: p.code,
        name: p.name,
        category: category?.slug ?? "",
        categoryLabel: category?.name ?? "Other",
        alsoIn,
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

    // A category set to "hide while empty" is left out everywhere (list, menu, search) until it has a product.
    const shown = categories.filter(
      (c) => !hideIfEmpty.has(c.id) || products.some((p) => productInCategory(p, c.id))
    );

    return { categories: shown, products };
  } catch {
    return FALLBACK;
  }
}
