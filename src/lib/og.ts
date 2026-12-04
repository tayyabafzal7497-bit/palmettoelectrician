/**
 * Per-page Open Graph card definitions.
 * Keys: home, services, locations, resources, about, contact, faq,
 *   service-{slug}, city-{slug}, cityservice-{city}-{service}, guide-{slug}
 */
import {
  getService,
  getCity,
  getArticle,
  cityLabel,
  indexableUrlsSafe,
} from "./og-data";

export interface OgCard {
  eyebrow: string;
  title: string;
  area: string;
}

export function ogCardFor(key: string): OgCard {
  const fallback: OgCard = {
    eyebrow: "Palmetto Electrician",
    title: "Palmetto House Electricians",
    area: "Palmetto & Manatee County",
  };
  if (key === "home") return fallback;
  if (key === "services")
    return { eyebrow: "Palmetto Electrician", title: "Electrical Services", area: "Palmetto & Manatee County" };
  if (key === "locations")
    return { eyebrow: "Palmetto Electrician", title: "Service Areas", area: "16 Manatee County towns" };
  if (key === "resources")
    return { eyebrow: "Palmetto Electrician", title: "Electrical Guides", area: "Plain-English how-tos" };
  if (key === "about")
    return { eyebrow: "Palmetto Electrician", title: "How Palmetto Electrician Works", area: "Palmetto & Manatee County" };
  if (key === "contact")
    return { eyebrow: "Palmetto Electrician", title: "Get a Free Quote", area: "Palmetto & Manatee County" };
  if (key === "faq")
    return { eyebrow: "Palmetto Electrician", title: "Common Questions", area: "Palmetto Electrician" };

  if (key.startsWith("service-")) {
    const s = getService(key.slice(8));
    if (s) return { eyebrow: "Electrical Service", title: s.name, area: "Palmetto & Manatee County" };
  }
  if (key.startsWith("cityservice-")) {
    const rest = key.slice(12).split("-");
    // cityservice-{city}-{service}: service slug is last segment group; find by trying splits
    for (let i = 1; i < rest.length; i++) {
      const citySlug = rest.slice(0, i).join("-");
      const serviceSlug = rest.slice(i).join("-");
      const c = getCity(citySlug);
      const s = getService(serviceSlug);
      if (c && s)
        return { eyebrow: cityLabel(c), title: s.name, area: "Free written quotes" };
    }
  }
  if (key.startsWith("city-")) {
    const c = getCity(key.slice(5));
    if (c) return { eyebrow: "House Electricians", title: cityLabel(c), area: `${c.areas.length} neighborhoods covered` };
  }
  if (key.startsWith("guide-")) {
    const a = getArticle(key.slice(6));
    if (a) return { eyebrow: a.category, title: a.title, area: "Palmetto Electrician guides" };
  }
  return fallback;
}

/** All OG keys for static generation. */
export function allOgKeys(): string[] {
  return indexableUrlsSafe();
}
