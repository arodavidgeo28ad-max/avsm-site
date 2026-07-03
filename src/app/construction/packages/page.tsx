"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import EnquiryForm from "@/components/EnquiryForm";

export default function Packages() {
  const specs = [
    { name: "Rate per Square Foot", basic: "₹1900 / sq.ft", premium: "₹2100 / sq.ft", luxury: "₹2400 / sq.ft" },
    { name: "Steel Brands", basic: "ISI standard brands", premium: "Premium ISI (TCS / Vizag)", luxury: "Elite ISI (Tata Tiscon / Vizag)" },
    { name: "Cement Brands", basic: "Standard (Ramco / Dalmia)", premium: "Premium (Ultratech / Ramco)", luxury: "Structural Elite (Ultratech Super)" },
    { name: "Aggregates", basic: "20mm & 40mm M-Sand Mix", premium: "Crushed stone aggregate mix", luxury: "Premium graded structural stone" },
    { name: "Brick Type", basic: "Standard chamber red bricks", premium: "Premium chamber wirecut bricks", luxury: "Fly-ash block or wirecut elite" },
    { name: "Flooring Tiles", basic: "Standard tiles (₹40/sq.ft)", premium: "Vitrified tiles (₹60/sq.ft)", luxury: "Premium vitrified / Marble (₹100/sq.ft)" },
    { name: "Electrical Fittings", basic: "Standard wires (Finolex/Kundun)", premium: "Fire resistant (Finolex/Havells)", luxury: "Modular luxury (Havells/Legrand)" },
    { name: "Plumbing Brand", basic: "ISI quality PVC", premium: "Premium CPVC (Ashirvad/Astral)", luxury: "Luxury concealed (Jaquar/Parryware)" },
    { name: "Interior Kitchen", basic: "Not included", premium: "Kitchen granite slab finish", luxury: "Fully modular kitchen setup" },
    { name: "Ceiling Finishes", basic: "Standard plastering", premium: "Living room false ceiling", luxury: "False ceiling on all rooms" },
  ];

  return (
    <main className="min-h-screen bg-background relative overflow-hidden pt-24 pb-20">
      <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/5 blur-[120px] rounded-full" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-on-tertiary-container/5 blur-[120px] rounded-full" />

      {/* Header Back Button */}
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop mb-8">
        <Link
          href="/construction"
          className="inline-flex items-center gap-2 text-secondary hover:text-white transition-colors text-xs font-label-caps uppercase tracking-wider font-bold"
        >
          <ArrowLeft size={16} />
          Back to Construction
        </Link>
      </div>

      {/* Hero Header */}
      <section className="text-center max-w-4xl mx-auto px-margin-mobile mb-16 space-y-4">
        <span className="font-label-caps text-secondary tracking-[0.2em] uppercase text-xs font-bold block">
          AVSM SPECIFICATIONS
        </span>
        <h1 className="font-display-hero text-3xl md:text-5xl text-white font-extrabold uppercase leading-tight">
          PACKAGES <span className="luxury-gradient-text">COMPARISON</span>
        </h1>
        <p className="font-body-lg text-sm md:text-base text-on-surface-variant max-w-xl mx-auto leading-relaxed">
          Review our granular material specifications side-by-side. We maintain strict compliance with structural standards in Tirunelveli.
        </p>
      </section>

      {/* Comparison Table Section */}
      <section className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto mb-20 relative z-10">
        <div className="luxury-glass rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs md:text-sm">
              <thead>
                <tr className="bg-primary-container/80 border-b border-white/10 text-white font-display-hero font-bold uppercase tracking-wider">
                  <th className="p-6">Material Specs</th>
                  <th className="p-6 text-secondary">Basic Package</th>
                  <th className="p-6 text-secondary">Premium Package</th>
                  <th className="p-6 text-secondary">Luxury Package</th>
                </tr>
              </thead>
              <tbody className="text-on-surface-variant font-body-md divide-y divide-white/5">
                {specs.map((spec, i) => (
                  <tr key={i} className="hover:bg-white/[0.02] transition-colors">
                    <td className="p-6 font-semibold text-white font-subhead-lg">{spec.name}</td>
                    <td className="p-6">{spec.basic}</td>
                    <td className="p-6 bg-secondary/5 font-semibold text-white">{spec.premium}</td>
                    <td className="p-6">{spec.luxury}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Quote request form section */}
      <section className="px-margin-mobile md:px-margin-desktop max-w-xl mx-auto relative z-10">
        <EnquiryForm defaultService="Construction" accent="gold" />
      </section>
    </main>
  );
}
