"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import Lightbox from "@/components/Lightbox";

export default function Projects() {
  const [filter, setFilter] = useState<"All" | "Construction" | "Interior" | "Real Estate">("All");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const projectItems = [
    {
      src: "https://lh3.googleusercontent.com/aida-public/AB6AXuBWqSPWiU6-KG8cMlq0zU6hPN_jguMtt7MiDi1lqv3vXG3c3cSZ1nY6mQSqY4LhWGmvJZRWji-CJMsgmc1ScFWJZaM-rgq3UgbD6z-z7mfiUkAkQKv1MgYAHSq5Bzn_8QOYWc_hnSYPEOS5ERHihNSQnvO8iUPwXAFlcsaekWxoUr3q0I5LaEUnG8DUIIH0FCgM282vz0YGo7GfXFhRft-vjttJ-bM_s5oiRqxHe7jdA7qO_q0Uo_x7nYUoz83BOEUcAZwCH4SGELY",
      alt: "Luxury Sunset Villa - Structural Engineering",
      category: "Construction",
    },
    {
      src: "https://lh3.googleusercontent.com/aida-public/AB6AXuCkMlUZJgWz4SYpWfK30z4ZYn7B3DBJbKNotpGB_le8czskZiHkeAlvseaHgLj8-3WXi7yZ_UcFYMFeWvRC6bI8FagA43563L8d48bNhL2JMQFmgpVrr1q6N0kW7PaatpK7rHRSKaTfMhkEqAXP119SUbMTIMllRPhXtvZ0a5zd5UZ33Cy5Av4YAaCNR4ecywf5O4TvTdTaCWf2V78iK9fAYWaGxjXzvh-nm86nW7gQnxsVbasbFjYcEhNVI1C_3ASRIXCSiUdX1Mk",
      alt: "Budget-Friendly Residential Home Layout",
      category: "Construction",
    },
    {
      src: "https://lh3.googleusercontent.com/aida-public/AB6AXuD6RJkI_uOXh07J0pSi_6XSC1_Ve5-PRyRP2-FnLr_MSJSGxvMyKZ6MSD7VHtZCI3wByanp1lM2M5sfxZbNSjKeQoyjsXfp6_hIZ-GKvCGaJprlpAktpo_V3_dyTn6POfXcirzm8vBx9BhTDb7N5dUY1tC_6mrPVVd9JPtL9WRdcPzB4IqKbejptHekItA12QYm0kkxc3Z1KAa3dZSZQG0TVRoGYNSq0Gx1gm5eqSDHYMGBz4e8BZeKvN3obLRLCqxhPrO5-jqYC2c",
      alt: "Premium Multi-Family Villa Construction",
      category: "Construction",
    },
    {
      src: "https://lh3.googleusercontent.com/aida-public/AB6AXuCirnIYkMH0hp7zdQ5OoKf7aIk55QFISzR38A57haTSHfOCqBMKwG1Yt9FsyOsHrXrmtNZh11b3_PcjoqRUMR9TcEofaVgYqrMHhYQRt6r0ukWoxjmCD81tCXRX8QMvKQtUOwDEV70n12voT6_MxjR3acKG1igoiEHLWkdmwXIRlVV3S5NPIzqRis5zHI019W2pNAfb3l13KsdVXMzXk_kRhtJWjCTibLEhgMWE0oI_dC9n-ydBitOM73QH-4SR1igj9NuLTtrnG0A",
      alt: "Ultra-Luxury Mansion Frontend Elevation",
      category: "Construction",
    },
    {
      src: "https://lh3.googleusercontent.com/aida-public/AB6AXuB_0UcrcsU0StaAGm_AQDuL4TgdMCuthf3yeq92P5oFGcFUn9C69lOK_RMaUSyEj5dHJlK-nD7mb4QznfTrz8Dd7cjCvHBHd2R5NkytYDErehAYTcWCUvd9Mc44gpMlHjXb3NSqRo0aplsaUi6fjEy0EUGon3ekBg6WSiazqvfH8LcaYwKmqc1T6rjOdQv-828lJq8PHFU7McmT_BCVqQOtdrQCUP3K3YM2m0YkjboJ8ptLF7anDPs_QqsFVHKukZxtrRebX_vSf7w",
      alt: "Completed Residential Home Project",
      category: "Construction",
    },
    {
      src: "https://lh3.googleusercontent.com/aida-public/AB6AXuCgrD8ibfB2WZUcwtxt_f6HT5CHxc8-jpwLfTZJIAwAgm2zJUvN5Xso64PtDqq0SKGfg0U7S5q-87OZXajW49-H4-HHSy9hDHEh1u8E9Wu7LK3d9dRqWYZH9PzeNllf4lmTkK87QpTo8bQTW8s2NpubXrLKjUvdjMVs8SIFSF3710FPbXcC_qZ5sD_JIA1f1i48Tbzmx2N-d6aHfeiXOiCSQHGeMb-C99OmQiuoKYxNi1s-vNnDUG02xUICCTHjpjxvXwnqY2HW7VQ",
      alt: "Modern Commercial Infrastructure Project",
      category: "Construction",
    },
    {
      src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDbNpb4Y6Vygvgn04oZmuVUuOKy83a4zobGNCibq4rvFpydx1me_TgD6UQV88_CspwF7cHUJiKri8xO4Gm1g8v1NcCLCGVtWG3lZVHNPp_uCyj4lW9PO_1t0B88SlHQyXntkKXVdvmP1LmBnPm0T21MYbIoQH6ubeSEAA7ciEBw_1Q8Ub9sRZ5RpAiLX9EkA5PMuFSL1lme47tvRv1cf5iOfdgMDcLkwZVJbuvcoyU_5-xGhEaxMUhpAX6fTuKb-7WSdlb9sHiuSwI",
      alt: "Bespoke Modern Living Room Renovation",
      category: "Interior",
    },
    {
      src: "https://lh3.googleusercontent.com/aida-public/AB6AXuATWvbI3gbJfABPzTznRNowVp0BPVKzR5J0A3TfFToH7zlXsfxPSjoLKAdi7UvT8Mt3Q7XN-r66zgnJHP16o-Fav076WYOmumerKNhghrfTWYchfRuX2O3ynRBCCr3_2f8Y6MROcgLsIyUbtUhAcF5-pALO-RyXzQKzZthXjf4PAmHrZjRzH17ZOn3n5M9Ir74SdOhhbEaQjzW7Tl-wwB0QGy7V7gkhwSQhISZQCgfnP7jTP8xLE7TnXGekbH4Aazr2n1iRoD0K11A",
      alt: "AutoCAD 2D Drafting & 3D Interior Plan",
      category: "Interior",
    },
    {
      src: "https://lh3.googleusercontent.com/aida-public/AB6AXuCUfOgRmhw02GboQZgSNFZ8aISjW4mhxjJbfrWBjbP-vtb5Qv9FvXM7G4s61Fm9HC-pqeazeS447X98uAgCSZFm9fI7lSBnOoywExK2qrdL3O2H_T8obbLHPoYdByQLXDyXN5jFUC3ZyD46iocA9fCUF_gUSbKY83gKjLn6ez14uy5d0-G8_6u4Z7aauADA3pKlzgmLI3V28YrAauJ0sgluQvoTW8A-2wo8OeLomjZA2Hbcdl1_h1Vf7f9fAg8zLE5ze2UNefhPRig",
      alt: "Premium Plots Vetting & Layout Development",
      category: "Real Estate",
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

  const categories: ("All" | "Construction" | "Interior" | "Real Estate")[] = [
    "All",
    "Construction",
    "Interior",
    "Real Estate",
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
