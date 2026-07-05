"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-background relative overflow-x-hidden pt-20">
      
      {/* Mobile Brand Mark Header */}
      <div className="w-full pt-12 pb-6 px-4 text-center md:hidden flex flex-col items-center bg-background relative z-25 border-b border-white/5">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="p-4 rounded-full luxury-glass border-white/20 shadow-2xl scale-75 bg-background/60 backdrop-blur-3xl border pointer-events-auto"
        >
          <div className="w-24 h-24 flex flex-col items-center justify-center">
            <span className="font-display-hero text-3xl font-extrabold text-white">AVSM</span>
            <div className="h-0.5 w-12 bg-secondary my-1" />
          </div>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="mt-6 px-4"
        >
          <h1 className="font-display-hero text-2xl text-white font-bold tracking-[0.3em] uppercase">
            AVSM GROUPS
          </h1>
          <p className="font-subhead-lg text-white/70 mt-4 tracking-widest text-xs uppercase">
            TWO WORLDS. <span className="text-secondary font-bold">ONE VISION.</span>
          </p>
        </motion.div>
      </div>
      
      {/* Split Hero Section */}
      <section className="relative h-auto md:h-[calc(100vh-80px)] md:min-h-[650px] overflow-hidden flex flex-col md:flex-row">
        
        {/* Centered Brand Mark Intersection */}
        <div className="absolute inset-0 hidden md:flex items-center justify-center pointer-events-none z-20">
          <div className="flex flex-col items-center text-center">
            {/* Animated Beam */}
            <div className="animated-beam mb-6 hidden md:block" />
            
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="p-4 md:p-8 rounded-full luxury-glass border-white/20 shadow-2xl scale-75 md:scale-100 bg-background/60 backdrop-blur-3xl border pointer-events-auto"
            >
              <div className="w-24 h-24 md:w-32 md:h-32 flex flex-col items-center justify-center">
                <span className="font-display-hero text-3xl md:text-4xl font-extrabold text-white">AVSM</span>
                <div className="h-0.5 w-12 bg-secondary my-1" />
              </div>
            </motion.div>

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="mt-8 px-4"
            >
              <h1 className="font-display-hero text-2xl md:text-4xl text-white font-bold tracking-[0.3em] uppercase">
                AVSM GROUPS
              </h1>
              <p className="font-subhead-lg text-white/70 mt-4 tracking-widest text-xs md:text-sm uppercase">
                TWO WORLDS. <span className="text-secondary font-bold">ONE VISION.</span>
              </p>
            </motion.div>
          </div>
        </div>

        {/* Construction Half (Left) */}
        <div className="relative w-full h-auto md:h-full md:w-1/2 group overflow-hidden border-b md:border-b-0 md:border-r border-white/5 flex items-center">
          <div className="absolute inset-0 z-0">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAqBy_j6pkJiW8LcqrF9KM3fDY4QBeI9ERy3ManXV3ULHMqNBfDmVwoyUhLMJDENTaGR4BgTr6JJgXiiiKb6jGG-FuXzreBIW5FVItD4ZmXN5edvVT6lD4A7hxAGeF7t3emYZL3WS9ut3lkb5qSgpPHMtt0BK4pE2gExpPZhlGC82Snxaqo0mnilngw_2forgWVNz5Ar2YL5Ueb5IOVNDLuI_fxuotA2pFMNNRBhYxwZbaQDRqihNZZpvMcXToPdKtSI4v-FVUoBno"
              alt="Golden construction site sunset"
              fill
              priority
              className="object-cover transition-transform duration-1000 group-hover:scale-105 opacity-60 mix-blend-overlay brightness-110"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/20 to-transparent" />
          </div>
          
          <div className="relative w-full h-full flex flex-col justify-center items-center md:items-start px-4 py-16 sm:px-12 md:px-20 md:py-0 z-10">
            <motion.div
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="luxury-glass p-5 md:p-8 rounded-3xl glow-gold border-secondary/20 max-w-md transform transition-all duration-500 hover:-translate-y-1"
            >
              <span className="material-symbols-outlined text-secondary text-5xl mb-4 block">
                architecture
              </span>
              <h2 className="font-display-hero text-2xl md:text-3xl text-secondary mb-3 font-bold uppercase tracking-wider">
                AVSM CONSTRUCTION
              </h2>
              <p className="font-body-md text-sm text-on-surface-variant mb-6 md:mb-8 leading-relaxed">
                Pioneering structural excellence, sustainable plotting developments, and interior layouts with elite craftsmanship.
              </p>
              <Link
                href="/construction"
                className="group inline-flex items-center justify-center gap-3 bg-secondary text-on-secondary px-6 md:px-8 py-3 md:py-4 rounded-full font-bold hover:shadow-lg hover:shadow-secondary/30 transition-all uppercase tracking-widest text-[10px] md:text-xs w-full sm:w-auto text-center"
              >
                EXPLORE CONSTRUCTION 
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Gaming Half (Right) */}
        <div className="relative w-full h-auto md:h-full md:w-1/2 group overflow-hidden flex items-center">
          <div className="absolute inset-0 z-0">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBeHyYumQyvNem-hwaHFnDHq-tPL-9VuMzE3T6K9r7fJr89XmY8FuwUshJ40kK3u3RaNyY7-vZq993yxG-hvWzhQ8bGmgNA_rCTSEzPiBLuRdmZp0WqRYU_Ms2lPDeW_iHvR9iEGcO4e7MM5NPRCzCx4z1A_tLHm__FmNDHa7qei--wdkoWNEd7McAqPlj0KIdene92H4iIsAawgfEhDPgDjpQeFONrF-8RGEoVdOofMqdGDn9LeXwg2gqR6gtRQ9do9IC5dN1zcyo"
              alt="Neon gaming arena setup"
              fill
              priority
              className="object-cover transition-transform duration-1000 group-hover:scale-105 opacity-60 mix-blend-overlay brightness-110"
            />
            <div className="absolute inset-0 bg-gradient-to-l from-background/90 via-background/20 to-transparent" />
          </div>

          <div className="relative w-full h-full flex flex-col justify-center items-center md:items-end px-4 py-16 sm:px-12 md:px-20 md:py-0 z-10 text-left md:text-right">
            <motion.div
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="luxury-glass p-5 md:p-8 rounded-3xl glow-purple border-on-tertiary-container/20 max-w-md transform transition-all duration-500 hover:-translate-y-1 text-left md:text-right"
            >
              <span className="material-symbols-outlined text-on-tertiary-container text-5xl mb-4 block text-left md:text-right">
                sports_esports
              </span>
              <h2 className="font-display-hero text-2xl md:text-3xl text-on-tertiary-container mb-3 font-bold uppercase tracking-wider">
                AVSM GAMING ARENA
              </h2>
              <p className="font-body-md text-sm text-on-surface-variant mb-6 md:mb-8 leading-relaxed">
                Immersive digital environments, simulator setups, and local gaming challenges for the next generation of champions.
              </p>
              <Link
                href="/gaming"
                className="group inline-flex items-center justify-center gap-3 bg-on-tertiary-container text-white px-6 md:px-8 py-3 md:py-4 rounded-full font-bold hover:shadow-lg hover:shadow-on-tertiary-container/30 transition-all uppercase tracking-widest text-[10px] md:text-xs ml-0 md:ml-auto w-full sm:w-auto text-center"
              >
                ENTER GAMING ARENA 
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </div>
        </div>

      </section>

      {/* Who We Are Section */}
      <section id="about" className="py-16 md:py-section-gap px-margin-mobile md:px-margin-desktop bg-surface-container-lowest relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-on-tertiary-container/5 blur-[120px] rounded-full" />
        
        <div className="max-w-container-max mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center relative z-10">
          
          {/* Text content */}
          <div className="space-y-6 md:space-y-8">
            <span className="font-label-caps text-secondary tracking-[0.2em] uppercase text-xs font-bold block">
              KINETIC LUXURY
            </span>
            <h2 className="font-display-hero text-3xl md:text-5xl lg:text-6xl text-white font-extrabold leading-tight">
              BUILDING TOMORROW.<br />CREATING EXPERIENCES.
            </h2>
            <p className="font-body-lg text-base md:text-lg text-on-surface-variant max-w-2xl leading-relaxed">
              At AVSM Groups, we converge the physical and digital realms. We are committed to uncompromised quality, relentless innovation, and absolute client satisfaction across our multi-faceted industrial footprint.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/about"
                className="bg-white/5 border border-white/10 hover:bg-white/10 text-white px-8 py-3 rounded-full font-bold transition-all text-sm uppercase tracking-wider"
              >
                OUR STORY
              </Link>
              <Link
                href="/projects"
                className="text-secondary flex items-center gap-2 font-bold px-6 py-3 hover:translate-x-2 transition-transform text-sm uppercase tracking-wider"
              >
                VIEW VENTURES 
                <span className="material-symbols-outlined">north_east</span>
              </Link>
            </div>
          </div>
          
          {/* Stats Bento Grid (4-column on desktop) */}
          <div className="grid grid-cols-2 gap-4 md:gap-6">
            
            {/* Stat 1: Trusted Local Business */}
            <div className="luxury-glass p-4 sm:p-6 md:p-8 rounded-3xl group hover:border-secondary/50 transition-all duration-300">
              <span className="material-symbols-outlined text-secondary text-4xl mb-2 md:mb-4 block">
                location_city
              </span>
              <h3 className="font-display-hero text-xl md:text-2xl text-white font-extrabold uppercase">
                Trusted
              </h3>
              <p className="font-label-caps text-[10px] text-on-surface-variant mt-1 md:mt-2 uppercase tracking-widest font-semibold">
                Local Business
              </p>
            </div>
            
            {/* Stat 2: 1 Gaming Arena */}
            <div className="luxury-glass p-4 sm:p-6 md:p-8 rounded-3xl group hover:border-on-tertiary-container/50 transition-all duration-300">
              <span className="material-symbols-outlined text-on-tertiary-container text-4xl mb-2 md:mb-4 block">
                sports_esports
              </span>
              <h3 className="font-display-hero text-3xl md:text-4xl text-white font-extrabold">
                1
              </h3>
              <p className="font-label-caps text-[10px] text-on-surface-variant mt-1 md:mt-2 uppercase tracking-widest font-semibold">
                Gaming Arena
              </p>
            </div>
            
            {/* Stat 3: Quality Construction */}
            <div className="luxury-glass p-4 sm:p-6 md:p-8 rounded-3xl group hover:border-secondary/50 transition-all duration-300">
              <span className="material-symbols-outlined text-secondary text-4xl mb-2 md:mb-4 block">
                groups
              </span>
              <h3 className="font-display-hero text-xl md:text-2xl text-white font-extrabold uppercase">
                Quality
              </h3>
              <p className="font-label-caps text-[10px] text-on-surface-variant mt-1 md:mt-2 uppercase tracking-widest font-semibold">
                Construction
              </p>
            </div>
            
            {/* Stat 4: Customer First */}
            <div className="luxury-glass p-4 sm:p-6 md:p-8 rounded-3xl group hover:border-on-tertiary-container/50 transition-all duration-300">
              <span className="material-symbols-outlined text-on-tertiary-container text-4xl mb-2 md:mb-4 block">
                workspace_premium
              </span>
              <h3 className="font-display-hero text-xl md:text-2xl text-white font-extrabold uppercase">
                Customer
              </h3>
              <p className="font-label-caps text-[10px] text-on-surface-variant mt-1 md:mt-2 uppercase tracking-widest font-semibold">
                First
              </p>
            </div>

          </div>
        </div>
      </section>
    </main>
  );
}
