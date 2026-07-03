"use client";

import Image from "next/image";
import { Truck } from "lucide-react";
import EnquiryForm from "@/components/EnquiryForm";

export default function MaterialSupply() {
  const materials = [
    {
      title: "Cement Supplies",
      desc: "Top tier OPC & PPC grades for foundations, column structures, and plastering finishes.",
      brands: "Ultratech, Ramco, Dalmia, Sankar",
      specs: "Grade 53 & 43 structural compliance",
    },
    {
      title: "TMT Steel Bars",
      desc: "Earthquake resistant, high strength TMT bars and steel reinforcement grids.",
      brands: "Tata Tiscon, Vizag Steel, JSW Neosteel",
      specs: "Fe 500D & Fe 550D structural standards",
    },
    {
      title: "Aggregates & Sand",
      desc: "Double washed plastering sand (P-Sand), concrete sand (M-Sand), and stone aggregates.",
      brands: "Direct from verified premium quarries",
      specs: "12mm, 20mm, 40mm structural blue metal",
    },
    {
      title: "Bricks & Blocks",
      desc: "High load-bearing red clay bricks and lightweight fly-ash blocks.",
      brands: "Local chamber brick kilns",
      specs: "Water absorption < 15%, high compressive strength",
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
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAwnKlJtMtaSMXRNyBjfAG-QFlk6QO21dEvPUyW7e4TqIIPbQkT5Gb-ofUq3O-c72hr-dEQI2ClMXv21eCLBeBRd5R-J3C0F3NW0LM_KxL6JQrl1zpUZTbKY5KupagjCyNi6tCCJTuzjRf-EKcF1IlU11Mp_tJoMY4EViAV9ZEhS2FeeXKVh32Da-PIl2wxLsBIo9YdUBC8yYq9JY-oWWqNcpt2TJkvlW--cCd1VTWUa-poWr2CUh6BARNjbvn-tWmBA9Hxv2bZlTk"
            alt="Construction material delivery truck"
            fill
            priority
            className="object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050816] via-[#050816]/50 to-transparent" />
        </div>

        <div className="relative z-10 max-w-container-max mx-auto w-full md:px-margin-desktop space-y-4">
          <span className="font-label-caps text-secondary tracking-[0.2em] uppercase text-xs font-bold block">
            BULK LOGISTICS
          </span>
          <h1 className="font-display-hero text-3xl md:text-5xl text-white font-extrabold uppercase leading-tight">
            AVSM <span className="luxury-gradient-text">MATERIAL SUPPLY</span>
          </h1>
          <p className="font-body-lg text-sm md:text-base text-on-surface-variant max-w-xl leading-relaxed">
            Reliable distribution of premium quality construction aggregates, structural steel, and branded cements to developers and builders across Tamil Nadu.
          </p>
        </div>
      </section>

      {/* Materials Cards Grid */}
      <section className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto py-16 grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
        {materials.map((mat, i) => (
          <div
            key={i}
            className="glass-card p-8 rounded-3xl border border-white/10 space-y-4 hover:border-secondary/45 transition-colors"
          >
            <div className="flex justify-between items-start">
              <h3 className="font-display-hero text-lg md:text-xl font-bold text-white uppercase">{mat.title}</h3>
              <Truck className="text-secondary w-6 h-6" />
            </div>
            <p className="font-body-md text-sm text-on-surface-variant leading-relaxed">{mat.desc}</p>
            <div className="pt-4 border-t border-white/5 space-y-2 text-xs">
              <p className="text-on-surface-variant">
                <strong className="text-secondary font-label-caps tracking-wide">BRANDS:</strong> {mat.brands}
              </p>
              <p className="text-on-surface-variant">
                <strong className="text-secondary font-label-caps tracking-wide">SPECIFICATIONS:</strong> {mat.specs}
              </p>
            </div>
          </div>
        ))}
      </section>

      {/* Form Section */}
      <section className="px-margin-mobile md:px-margin-desktop max-w-xl mx-auto relative z-10">
        <EnquiryForm defaultService="Material Supply" accent="gold" />
      </section>
    </main>
  );
}
