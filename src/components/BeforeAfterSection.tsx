import Link from "next/link";
import type { BeforeAfter } from "@/content/types";
import { routes } from "@/lib/routes";
import { SectionHeading } from "./ui";

export function BeforeAfterSection({ items }: { items: BeforeAfter[] }) {
  if (items.length === 0) return null;

  return (
    <section className="bg-paper-deep/60" aria-label="Before and after examples">
      <div className="container-x py-16">
        <SectionHeading
          eyebrow="Before & After"
          title="From diagnosis to a clean, finished install"
          lede="Side-by-side examples showing how diagnostics, panel prep, and finished electrical work come together."
          align="center"
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {items.map((item) => (
            <article
              key={item.slug}
              className="card overflow-hidden transition-shadow hover:shadow-lg"
            >
              <div className="grid grid-cols-2 gap-0.5 bg-line">
                <div className="relative aspect-[16/10] overflow-hidden bg-paper-deep">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.beforePhoto}
                    alt={`Before: ${item.title}`}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute left-2.5 top-2.5 rounded-full bg-ink/85 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white">
                    Before
                  </span>
                </div>
                <div className="relative aspect-[16/10] overflow-hidden bg-paper-deep">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.afterPhoto}
                    alt={`After: ${item.title}`}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute left-2.5 top-2.5 rounded-full bg-[#f5c518] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#2b1226]">
                    After
                  </span>
                </div>
              </div>

              <div className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-serif text-xl font-semibold text-ink">
                    {item.title}
                  </h3>
                  {item.isExample && (
                    <span className="shrink-0 rounded-full bg-paper-deep px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-ink/60">
                      Example
                    </span>
                  )}
                </div>
                <p className="mt-2 text-ink/70">{item.caption}</p>
                <div className="mt-3">
                  <Link
                    href={routes.service(item.serviceSlug)}
                    className="text-sm font-semibold text-sky-deep hover:underline"
                  >
                    View service details &rarr;
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
