"use client";

import Image from "next/image";
import { Layout, Box, Construction, Hammer } from "lucide-react";
import EnquiryForm from "@/components/EnquiryForm";

export default function Renovation() {
  const pillars = [
    {
      icon: <Layout className="w-8 h-8 text-secondary" />,
      title: "2D AutoCAD Drafting",
      desc: "Detailed building blueprints, structural column charts, and layout drawings for municipal building permissions.",
    },
    {
      icon: <Box className="w-8 h-8 text-secondary" />,
      title: "3D Visual Rendering",
      desc: "Immersive interior visual guides and luxury exterior front elevation renders before commencing physical work.",
    },
    {
      icon: <Construction className="w-8 h-8 text-secondary" />,
      title: "Structural Remodeling",
      desc: "Re-engineering old slabs, wall removals, extensions, reinforcing beams, and resolving moisture seepage.",
    },
    {
      icon: <Hammer className="w-8 h-8 text-secondary" />,
      title: "Modular Fit-outs & Decor",
      desc: "Bespoke carpentry, luxury modular kitchens, bedroom wardrobe panelings, and false ceiling LED designs.",
    },
  ];

  return (
    <main className="min-h-screen bg-background relative overflow-hidden pt-24 pb-20">
      <div className="absolute top-0 left-0 w-96 h-96 bg-secondary/5 blur-[120px] rounded-full" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-on-tertiary-container/5 blur-[120px] rounded-full" />

      {/* Hero Section */}
      <section className="relative h-[400px] flex flex-col justify-end pb-12 px-margin-mobile border-b border-white/5">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDbNpb4Y6Vygvgn04oZmuVUuOKy83a4zobGNCibq4rvFpydx1me_TgD6UQV88_CspwF7cHUJiKri8xO4Gm1g8v1NcCLCGVtWG3lZVHNPp_uCyj4lW9PO_1t0B88SlHQyXntkKXVdvmP1LmBnPm0T21MYbIoQH6ubeSEAA7ciEBw_1Q8Ub9sRZ5RpAiLX9EkA5PMuFSL1lme47tvRv1cf5iOfdgMDcLkwZVJbuvcoyU_5-xGhEaxMUhpAX6fTuKb-7WSdlb9sHiuSwI"
            alt="Interior renovation interior woodworks in progress"
            fill
            priority
            className="object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050816] via-[#050816]/50 to-transparent" />
        </div>

        <div className="relative z-10 max-w-container-max mx-auto w-full md:px-margin-desktop space-y-4">
          <span className="font-label-caps text-secondary tracking-[0.2em] uppercase text-xs font-bold block">
            TRANSFORMATION
          </span>
          <h1 className="font-display-hero text-3xl md:text-5xl text-white font-extrabold uppercase leading-tight">
            AVSM <span className="luxury-gradient-text">RENOVATION & DESIGN</span>
          </h1>
          <p className="font-body-lg text-sm md:text-base text-on-surface-variant max-w-xl leading-relaxed">
            Redefine your lifestyle with high-quality interior remodeling, modern false ceilings, modular carpentry, and professional AutoCAD floor plan drafting.
          </p>
        </div>
      </section>

      {/* Renovation Pillars Grid */}
      <section className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto py-16 grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
        {pillars.map((pillar, i) => (
          <div
            key={i}
            className="glass-card p-8 rounded-3xl border border-white/10 flex gap-6 items-start hover:border-secondary/45 transition-colors"
          >
            <div className="p-3 bg-secondary/15 rounded-2xl shrink-0">
              {pillar.icon}
            </div>
            <div className="space-y-2">
              <h3 className="font-display-hero text-lg font-bold text-white uppercase">{pillar.title}</h3>
              <p className="font-body-md text-sm text-on-surface-variant leading-relaxed">{pillar.desc}</p>
            </div>
          </div>
        ))}
      </section>

      {/* Renovation Enquiry Form Section */}
      <section className="px-margin-mobile md:px-margin-desktop max-w-xl mx-auto relative z-10">
        <EnquiryForm defaultService="Renovation" accent="gold" />
      </section>
    </main>
  );
}
