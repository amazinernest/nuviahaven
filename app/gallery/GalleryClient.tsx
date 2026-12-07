"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { galleryItems, GalleryItem } from "@/lib/site";
import { IconClose } from "@/components/icons";
import { cn } from "@/lib/utils";

const categories = [
  "All",
  "Youth Outreach",
  "Elderly Care",
  "Team & Foundation",
  "Impact Showcase",
] as const;

export default function GalleryClient() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  useEffect(() => {
    if (!selectedItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedItem(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedItem]);

  const filteredItems =
    activeCategory === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  return (
    <section className="section-y bg-cream">
      <div className="container-x">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeading
              eyebrow="Official Gallery"
              title="A look inside our work in the field"
              lede="Authentic photographs capturing moments of care, shelter, mentorship, and community leadership at Nuvia Haven."
            />
          </Reveal>

          {/* Category filter pills */}
          <Reveal delay={0.1} className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={cn(
                    "rounded-full border px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all duration-300",
                    active
                      ? "border-forest-deep bg-forest-deep text-lime"
                      : "border-forest-deep/15 bg-white text-ink-soft hover:border-forest-deep/40 hover:text-forest-deep"
                  )}
                >
                  {cat}
                </button>
              );
            })}
          </Reveal>
        </div>

        {/* Varied Editorial Gallery Grid */}
        <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item, i) => {
            const isLead = activeCategory === "All" && i === 0;
            return (
              <Reveal
                key={`${item.src}-${i}`}
                delay={(i % 3) * 0.08}
                className={cn(isLead && "sm:col-span-2")}
              >
                <figure
                  onClick={() => setSelectedItem(item)}
                  className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-3xl border border-forest-deep/12 bg-white transition-all duration-500 hover:-translate-y-1.5 hover:border-forest-deep/30 hover:shadow-soft"
                >
                  <div
                    className={cn(
                      "relative w-full overflow-hidden",
                      isLead ? "aspect-[16/9]" : "aspect-[4/3]"
                    )}
                  >
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      sizes={
                        isLead
                          ? "(max-width: 1024px) 100vw, 66vw"
                          : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      }
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-forest-deep/65 via-transparent to-transparent opacity-80"
                      aria-hidden
                    />
                    <span className="absolute left-5 top-5 rounded-full bg-cream/95 px-3.5 py-1 font-mono text-[0.7rem] font-semibold uppercase tracking-wider text-orange">
                      {item.category}
                    </span>
                  </div>
                  <figcaption className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                    <div>
                      <h3 className="font-display text-2xl uppercase text-forest-deep transition-colors group-hover:text-orange">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                        {item.description}
                      </p>
                    </div>
                  </figcaption>
                </figure>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-14">
          <p className="mx-auto max-w-2xl text-center font-mono text-xs uppercase tracking-wider text-ink-soft">
            Official photographs of Nuvia Haven Charity Foundation in Ibadan,
            Nigeria.
          </p>
        </Reveal>
      </div>

      {/* Lightbox modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-forest-deep/90 p-4 backdrop-blur-md transition-all duration-300"
          onClick={() => setSelectedItem(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-3xl border border-cream/15 bg-forest-deep p-5 text-cream shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              className="absolute right-6 top-6 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-cream/15 text-cream transition-colors hover:bg-lime hover:text-forest-deep"
              aria-label="Close image preview"
            >
              <IconClose className="h-5 w-5" />
            </button>
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-black/30">
              <Image
                src={selectedItem.src}
                alt={selectedItem.alt}
                fill
                priority
                className="object-contain"
              />
            </div>
            <div className="mt-5 px-2 pb-1">
              <span className="font-mono text-xs uppercase tracking-wider text-lime">
                {selectedItem.category}
              </span>
              <h3 className="mt-1.5 font-display text-2xl uppercase text-cream sm:text-3xl">
                {selectedItem.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-cream/80">
                {selectedItem.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
