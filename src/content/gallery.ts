import type { GalleryPhoto } from "@/components/WorkGallery";

/**
 * "Electrical topics" gallery — decorative illustrations, NOT job photos.
 * No worker or job photos are used on this site, so nothing here can be
 * mistaken for a real job. Captions describe electrical topics, never
 * "our work" or a specific customer's home.
 */
export const galleryPhotos: GalleryPhoto[] = [
  {
    src: "/photos/panel-upgrade.svg",
    alt: "Illustration of an electrical panel with breakers",
    caption: "Panels: capacity, labeling, and safe breaker types",
    category: "Panels",
  },
  {
    src: "/photos/ev-charger.svg",
    alt: "Illustration of a home EV charger on a wall",
    caption: "EV charging: dedicated circuits sized to the home",
    category: "Installation",
  },
  {
    src: "/photos/lighting.svg",
    alt: "Illustration of ceiling lights",
    caption: "Lighting: layout, dimming, and LED compatibility",
    category: "Lighting",
  },
  {
    src: "/photos/outdoor-lighting.svg",
    alt: "Illustration of outdoor landscape lighting",
    caption: "Outdoor: wet-location wiring and GFCI protection",
    category: "Outdoor",
  },
  {
    src: "/photos/generator.svg",
    alt: "Illustration of a generator with a transfer switch",
    caption: "Storm readiness: transfer switches and surge protection",
    category: "Storm readiness",
  },
  {
    src: "/photos/wiring.svg",
    alt: "Illustration of electrical wiring and circuits",
    caption: "Wiring: grounded circuits and safe connections",
    category: "Systems",
  },
];
