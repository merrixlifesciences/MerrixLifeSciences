/** WhatsApp link for the company phone. Digits only; adds 91 for 10-digit Indian numbers. */
export function whatsappUrl(phone: string, message: string) {
  // A leading 0 is only for dialling inside India; wa.me needs it removed.
  let digits = phone.replace(/\D/g, "").replace(/^0+/, "");
  if (digits.length === 10) digits = `91${digits}`;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

type MenuLink = { label: string; href: string };

/**
 * The Products menu: every category in the database, in its sort order, so a new
 * one shows up by itself. A label set by the admin for a category is kept, and
 * other links the admin added stay at the end.
 */
export function productMenu(categories: { id: string; label: string }[], saved: MenuLink[]): MenuLink[] {
  const categoryOf = (href: string) => new URLSearchParams(href.split("#")[0].split("?")[1]).get("category");
  const fromCategories = categories.map(
    (c) => saved.find((link) => categoryOf(link.href) === c.id) ?? { label: c.label, href: `/products?category=${c.id}#catalog` }
  );
  const extra = saved.filter((link) => categoryOf(link.href) === null);
  return [...fromCategories, ...extra];
}

/** Puts the company details where a text says {name}, {email}, {phone} or {address}. */
export function fillCompany(
  text: string,
  company: { name: string; email: string; phone: string; addressLine: string }
) {
  const values: Record<string, string> = {
    name: company.name,
    email: company.email,
    phone: company.phone,
    address: company.addressLine,
  };
  return text.replace(/\{(name|email|phone|address)\}/g, (_, key: string) => values[key]);
}
