"use client";

import Image from "next/image";
import { Landmark, FileText, Map, ShieldAlert } from "lucide-react";
import EnquiryForm from "@/components/EnquiryForm";

export default function RealEstate() {
  const offerings = [
    {
      icon: <Landmark className="w-8 h-8 text-secondary" />,
      title: "DTCP & RERA Approved",
      desc: "All layout developments are fully vetted and compliant with Tamil Nadu housing and RERA approvals.",
    },
    {
      icon: <FileText className="w-8 h-8 text-secondary" />,
      title: "Clear Documentations",
      desc: "Double-verified legal title deeds, parent documents, and encumbrance certificates (EC) for secure buying.",
    },
    {
      icon: <Map className="w-8 h-8 text-secondary" />,
      title: "Premium Layout Amenities",
      desc: "Equipped with wide tar roads, solar street lights, secured compound walls, and individual drinking water connections.",
    },
    {
      icon: <ShieldAlert className="w-8 h-8 text-secondary" />,
      title: "Advisory & Vetting",
      desc: "Consult our real estate legal experts before finalizing any property purchase in the Tirunelveli district.",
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
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCUfOgRmhw02GboQZgSNFZ8aISjW4mhxjJbfrWBjbP-vtb5Qv9FvXM7G4s61Fm9HC-pqeazeS447X98uAgCSZFm9fI7lSBnOoywExK2qrdL3O2H_T8obbLHPoYdByQLXDyXN5jFUC3ZyD46iocA9fCUF_gUSbKY83gKjLn6ez14uy5d0-G8_6u4Z7aauADA3pKlzgmLI3V28YrAauJ0sgluQvoTW8A-2wo8OeLomjZA2Hbcdl1_h1Vf7f9fAg8zLE5ze2UNefhPRig"
            alt="Real estate land layout development plots"
            fill
            priority
            className="object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050816] via-[#050816]/50 to-transparent" />
        </div>

        <div className="relative z-10 max-w-container-max mx-auto w-full md:px-margin-desktop space-y-4">
          <span className="font-label-caps text-secondary tracking-[0.2em] uppercase text-xs font-bold block">
            LAND DIVISION
          </span>
          <h1 className="font-display-hero text-3xl md:text-5xl text-white font-extrabold uppercase leading-tight">
            AVSM <span className="luxury-gradient-text">REAL ESTATE ADVISORY</span>
          </h1>
          <p className="font-body-lg text-sm md:text-base text-on-surface-variant max-w-xl leading-relaxed">
            Discover premium residential plots and layout developments in highly developing, strategic coordinates in and around Tirunelveli.
          </p>
        </div>
      </section>

      {/* Real Estate Offerings Grid */}
      <section className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto py-16 grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
        {offerings.map((item, i) => (
          <div
            key={i}
            className="glass-card p-8 rounded-3xl border border-white/10 flex gap-6 items-start hover:border-secondary/45 transition-colors"
          >
            <div className="p-3 bg-secondary/15 rounded-2xl shrink-0">
              {item.icon}
            </div>
            <div className="space-y-2">
              <h3 className="font-display-hero text-lg font-bold text-white uppercase">{item.title}</h3>
              <p className="font-body-md text-sm text-on-surface-variant leading-relaxed">{item.desc}</p>
            </div>
          </div>
        ))}
      </section>

      {/* Plot Enquiry Form Section */}
      <section className="px-margin-mobile md:px-margin-desktop max-w-xl mx-auto relative z-10">
        <EnquiryForm defaultService="Real Estate" accent="gold" />
      </section>
    </main>
  );
}
