/**
 * Contextual internal links (server-side, capped).
 * Topic → owning-page table. First mention only, no self-links, max 6/page.
 * Usage: const link = createLinker(path); link("breaker trips") → <a> or text.
 */
import { routes } from "./routes";

interface Topic {
  match: RegExp;
  label: string;
  path: string;
}

const TOPICS: Topic[] = [
  { match: /\bburning smell\b/i, label: "burning smell from the breaker panel", path: "/resources/burning-smell-from-breaker-panel/" },
  { match: /\bpanel upgrade cost\b/i, label: "panel upgrade cost factors", path: "/resources/panel-upgrade-cost-factors/" },
  { match: /\bwhole[- ]house generator\b/i, label: "whole-house generator installation", path: "/electrical-services/whole-house-generator-installation/" },
  { match: /\bemergency electrician\b/i, label: "emergency electrician", path: "/electrical-services/emergency-electrician/" },
  { match: /\belectrical inspection\b/i, label: "electrical inspection", path: "/electrical-services/electrical-inspection/" },
  { match: /\belectrical repair\b/i, label: "electrical repair", path: "/electrical-services/electrical-repair/" },
  { match: /\bbreaker (keeps )?tripping\b/i, label: "breaker keeps tripping", path: "/resources/breaker-keeps-tripping/" },
  { match: /\bGFCI\b/, label: "GFCI outlets", path: "/resources/gfci-outlets-explained/" },
  { match: /\bpanel upgrade\b/i, label: "panel upgrade", path: "/resources/panel-upgrade-signs/" },
  { match: /\bhurricane\b|\bstorm season\b/i, label: "hurricane electrical prep", path: "/resources/hurricane-electrical-prep/" },
  { match: /\bEV charger\b/i, label: "EV charger at home", path: "/resources/ev-charger-home-guide/" },
  { match: /\bLED\b/, label: "LED lighting upgrade", path: "/resources/led-lighting-upgrade/" },
  { match: /\bpanel\b/i, label: "electrical panel upgrades", path: "/electrical-services/electrical-panel-upgrades/" },
  { match: /\bsurge protect/i, label: "whole-home surge protection", path: "/electrical-services/whole-home-surge-protection/" },
  { match: /\bgenerator\b/i, label: "generator transfer switches", path: "/electrical-services/generator-transfer-switch/" },
  { match: /\boutlet\b/i, label: "outlet and switch repair", path: "/electrical-services/outlet-switch-repair/" },
  { match: /\bceiling fan\b/i, label: "ceiling fan installation", path: "/electrical-services/ceiling-fan-installation/" },
  { match: /\boutdoor lighting\b/i, label: "outdoor lighting", path: "/electrical-services/outdoor-lighting/" },
  { match: /\bpermit\b/i, label: "permits in Manatee County", path: "/locations/fl/" },
];

const MAX_LINKS = 6;

export function createLinker(currentPath: string) {
  const used = new Set<string>();
  let count = 0;

  function linkFor(text: string): { label: string; path: string } | null {
    if (count >= MAX_LINKS) return null;
    for (const t of TOPICS) {
      if (used.has(t.path)) continue;
      if (t.path === currentPath) continue; // no self-links
      if (t.match.test(text)) {
        used.add(t.path);
        count++;
        return { label: t.label, path: t.path };
      }
    }
    return null;
  }

  /**
   * Link the first matching topic mention inside a paragraph.
   * Returns HTML string — caller must sanitize (content is ours, static).
   */
  function linkify(paragraph: string): string {
    if (count >= MAX_LINKS) return paragraph;
    for (const t of TOPICS) {
      if (used.has(t.path) || t.path === currentPath) continue;
      const m = paragraph.match(t.match);
      if (m && m.index !== undefined) {
        used.add(t.path);
        count++;
        const before = paragraph.slice(0, m.index);
        const after = paragraph.slice(m.index + m[0].length);
        return `${before}<a href="${t.path}" class="link">${m[0]}</a>${after}`;
      }
    }
    return paragraph;
  }

  return { linkFor, linkify, count: () => count };
}

export { routes };
