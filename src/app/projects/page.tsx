"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import Lightbox from "@/components/Lightbox";

export default function Projects() {
  type FilterType = "All" | "Residential Construction" | "Commercial Construction" | "Ongoing Construction" | "Interior Works";
  const [filter, setFilter] = useState<FilterType>("All");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const projectItems = [
    {
      src: "/images/projects/residential_1.jpg",
      alt: "Premium Residential Villa Construction",
      category: "Residential Construction",
    },
    {
      src: "/images/projects/residential_2.jpg",
      alt: "Modern Duplex Villa Exterior Design",
      category: "Residential Construction",
    },
    {
      src: "/images/projects/residential_3.jpg",
      alt: "Contemporary Home Structural Project",
      category: "Residential Construction",
    },
    {
      src: "/images/projects/commercial_1.jpg",
      alt: "Commercial Infrastructure Structural Development",
      category: "Commercial Construction",
    },
    {
      src: "/images/projects/commercial_2.jpg",
      alt: "Modern Commercial Building Construction",
      category: "Commercial Construction",
    },
    {
      src: "/images/projects/ongoing_1.jpg",
      alt: "Ongoing Structural Foundation Site Progress",
      category: "Ongoing Construction",
    },
    {
      src: "/images/projects/ongoing_2.jpg",
      alt: "Ongoing Building Column and Beam Works",
      category: "Ongoing Construction",
    },
    {
      src: "/images/projects/ongoing_3.jpg",
      alt: "Slab Concrete Pouring Site Progress",
      category: "Ongoing Construction",
    },
    {
      src: "/images/projects/ongoing_4.jpg",
      alt: "Ongoing Premium Villa Construction",
      category: "Ongoing Construction",
    },
    {
      src: "/images/projects/ongoing_5.jpg",
      alt: "Ongoing Residential Project Site Work",
      category: "Ongoing Construction",
    },
    {
      src: "/images/projects/ongoing_6.jpg",
      alt: "Site Development and Bricklaying Work",
      category: "Ongoing Construction",
    },
    {
      src: "/images/projects/ongoing_7.jpg",
      alt: "Structural Frame Construction Progress",
      category: "Ongoing Construction",
    },
    {
      src: "/images/projects/interior_1.jpg",
      alt: "Luxury Living Room Interior Finish",
      category: "Interior Works",
    },
    {
      src: "/images/projects/interior_2.jpg",
      alt: "Modern Modular Kitchen Design",
      category: "Interior Works",
    },
    {
      src: "/images/projects/interior_3.jpg",
      alt: "Bespoke Bedroom Wardrobes & Lighting",
      category: "Interior Works",
    },
    {
      src: "/images/projects/residential_4.jpg",
      alt: "Residential House Project",
      category: "Residential Construction",
    },
    {
      src: "/images/projects/real_estate_1.jpg",
      alt: "Ongoing Land & Site Development",
      category: "Ongoing Construction",
    },
  ];

  const filteredItems = filter === "All"
    ? projectItems
    : projectItems.filter(item => item.category === filter);

  const openLightbox = (src: string) => {
    const idx = projectItems.findIndex(item => item.src === src);
    if (idx !== -1) {
      setCurrentIndex(idx);
      setLightboxOpen(true);
    }
  };

  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % projectItems.length);
  };

  const prevImage = () => {
    setCurrentIndex((prev) => (prev - 1 + projectItems.length) % projectItems.length);
  };

  const categories: FilterType[] = [
    "All",
    "Residential Construction",
    "Commercial Construction",
    "Ongoing Construction",
    "Interior Works",
  ];

  return (
    <main className="min-h-screen bg-background relative overflow-hidden pt-24 pb-20">
      <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/5 blur-[120px] rounded-full" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-on-tertiary-container/5 blur-[120px] rounded-full" />

      {/* Header text */}
      <section className="text-center max-w-4xl mx-auto px-margin-mobile mb-12 space-y-4">
        <span className="font-label-caps text-secondary tracking-[0.2em] uppercase text-xs font-bold block">
          AVSM PORTFOLIO
        </span>
        <h1 className="font-display-hero text-3xl md:text-5xl text-white font-extrabold uppercase leading-tight">
          PROJECTS <span className="luxury-gradient-text">SHOWCASE</span>
        </h1>
        <p className="font-body-lg text-sm md:text-base text-on-surface-variant max-w-xl mx-auto leading-relaxed">
          Explore our completed structures, interior designs, and layouts built with extreme attention to structural detail.
        </p>
      </section>

      {/* Category Tabs */}
      <section className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto mb-12 flex flex-wrap justify-center gap-4 relative z-10">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-6 py-2.5 rounded-full font-label-caps text-xs tracking-wider uppercase font-bold transition-all cursor-pointer ${
              filter === cat
                ? "bg-secondary text-primary-container shadow-lg shadow-secondary/20"
                : "bg-white/5 border border-white/10 text-on-surface-variant hover:text-white"
            }`}
          >
            {cat}
          </button>
        ))}
      </section>

      {/* Gallery Cards Grid */}
      <section className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
        <AnimatePresence mode="popLayout">
          {filteredItems.map((item) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4 }}
              key={item.src}
              onClick={() => openLightbox(item.src)}
              className="glass-card rounded-3xl overflow-hidden border border-white/10 group cursor-pointer"
            >
              <div className="h-64 relative overflow-hidden">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <p className="text-white font-bold font-subhead-lg text-sm tracking-wide uppercase">
                    Zoom Image
                  </p>
                </div>
              </div>
              <div className="p-6 space-y-2">
                <span className="font-label-caps text-secondary text-[9px] tracking-widest font-bold uppercase block">
                  {item.category}
                </span>
                <h3 className="font-subhead-lg text-sm md:text-base font-semibold text-white tracking-wide">
                  {item.alt}
                </h3>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </section>

      {/* Lightbox Trigger */}
      <Lightbox
        images={projectItems}
        currentIndex={currentIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onPrev={prevImage}
        onNext={nextImage}
      />
    </main>
  );
}
