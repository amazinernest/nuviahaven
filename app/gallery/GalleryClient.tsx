"use client";

import { useState } from "react";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { galleryItems, GalleryItem } from "@/lib/site";
import { IconClose } from "@/components/icons";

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

  const filteredItems =
    activeCategory === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  return (
    <section className="section-y bg-paper">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            eyebrow="Official Gallery"
            title="A look inside our work in the field"
            lede="Authentic photographs capturing moments of care, shelter, mentorship, and community leadership at Nuvia Haven."
          />
        </Reveal>

        {/* Category filter tabs */}
        <Reveal delay={0.1} className="mt-10 flex flex-wrap items-center justify-center gap-2">
          {categories.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full px-5 py-2 text-sm font-semibold transition-all duration-300 ${
                  active
                    ? "bg-forest text-gold shadow-md"
                    : "bg-paper-deep text-ink-soft hover:bg-paper-line hover:text-ink"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </Reveal>

        {/* Gallery grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item, i) => (
            <Reveal key={`${item.src}-${i}`} delay={(i % 3) * 0.08}>
              <figure
                onClick={() => setSelectedItem(item)}
                className="group relative cursor-pointer overflow-hidden rounded-3xl bg-paper-deep shadow-card transition-all duration-500 hover:-translate-y-1.5 hover:shadow-soft"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest/90 via-forest/20 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-90" />
                  <span className="absolute left-4 top-4 rounded-full bg-paper/90 px-3.5 py-1 font-mono text-xs font-semibold text-clay backdrop-blur">
                    {item.category}
                  </span>
                </div>
                <figcaption className="p-6">
                  <h3 className="font-display text-xl font-semibold text-ink group-hover:text-gold-soft transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                    {item.description}
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-14">
          <p className="mx-auto max-w-2xl text-center text-sm leading-relaxed text-ink-soft">
            These photographs represent real programs conducted by Nuvia Haven Charity Foundation in Ibadan, Nigeria.
          </p>
        </Reveal>
      </div>

      {/* Lightbox modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md transition-all duration-300"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="relative max-h-[90vh] max-w-4xl overflow-hidden rounded-3xl bg-forest p-4 text-paper shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/50 text-white transition-colors hover:bg-gold hover:text-forest"
              aria-label="Close image preview"
            >
              <IconClose className="h-5 w-5" />
            </button>
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl">
              <Image
                src={selectedItem.src}
                alt={selectedItem.alt}
                fill
                priority
                className="object-contain"
              />
            </div>
            <div className="mt-4 px-3 pb-2">
              <span className="font-mono text-xs text-gold-soft uppercase tracking-wider">
                {selectedItem.category}
              </span>
              <h3 className="mt-1 font-display text-2xl text-paper">
                {selectedItem.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-paper/80">
                {selectedItem.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
