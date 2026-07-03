"use client";

import Link from "next/link";
import Image from "next/image";
import { ShieldCheck, Compass, Heart, Award } from "lucide-react";

export default function About() {
  const values = [
    {
      icon: <ShieldCheck size={28} className="text-secondary" />,
      title: "Quality Materials",
      desc: "We strictly utilize structurally tested, premium-grade materials in all construction work.",
    },
    {
      icon: <Compass size={28} className="text-secondary" />,
      title: "Transparent Work",
      desc: "Honest contracts, open project monitoring, and zero hidden costs from design to handover.",
    },
    {
      icon: <Heart size={28} className="text-secondary" />,
      title: "Client First",
      desc: "We prioritize our clients' lifestyle desires and visual goals at every turn of layout planning.",
    },
    {
      icon: <Award size={28} className="text-secondary" />,
      title: "Sustainable Growth",
      desc: "Pioneering eco-conscious plotting developments and energy-efficient building structures.",
    },
  ];

  return (
    <main className="min-h-screen bg-background relative overflow-hidden pt-24 pb-20">
      <div className="absolute top-0 left-0 w-96 h-96 bg-secondary/5 blur-[120px] rounded-full" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-on-tertiary-container/5 blur-[120px] rounded-full" />

      {/* Hero section */}
      <section className="relative py-12 px-margin-mobile md:px-margin-desktop text-center max-w-4xl mx-auto space-y-6">
        <span className="font-label-caps text-secondary tracking-[0.2em] uppercase text-xs font-bold block">
          OUR JOURNEY
        </span>
        <h1 className="font-display-hero text-4xl md:text-6xl text-white font-extrabold uppercase leading-tight">
          ABOUT <span className="luxury-gradient-text">AVSM GROUPS</span>
        </h1>
        <p className="font-body-lg text-base md:text-lg text-on-surface-variant max-w-2xl mx-auto leading-relaxed">
          AVSM Groups stands at the intersection of physical excellence and dynamic digital recreation. Based out of Tirunelveli, Tamil Nadu, we provide trust-worthy building designs and gaming arenas under one corporate flag.
        </p>
      </section>

      {/* Vision & Story */}
      <section className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto py-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
        <div className="space-y-6">
          <h2 className="font-display-hero text-2xl md:text-3xl text-white font-bold uppercase">
            Two Worlds. One Vision.
          </h2>
          <p className="font-body-md text-sm md:text-base text-on-surface-variant leading-relaxed">
            Our company was founded with a dual-purpose identity: to address the growing demands of modern physical infrastructure in Tamil Nadu and to elevate the E-sports recreation facilities for youth in our region. 
          </p>
          <p className="font-body-md text-sm md:text-base text-on-surface-variant leading-relaxed">
            On the construction front, we deliver budget-friendly basic housing as well as ultra-luxury modular family villas with structural integrity. In the gaming space, we host next-gen console setups and simulator rigs to foster local community competition.
          </p>
          <div className="pt-4">
            <Link
              href="/contact"
              className="inline-flex bg-secondary text-primary-container font-extrabold px-8 py-4 rounded-xl uppercase tracking-wider text-xs shadow-lg shadow-secondary/20 hover:brightness-110 active:scale-95 transition-all"
            >
              Get In Touch With Us
            </Link>
          </div>
        </div>

        <div className="relative w-full aspect-video rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAqBy_j6pkJiW8LcqrF9KM3fDY4QBeI9ERy3ManXV3ULHMqNBfDmVwoyUhLMJDENTaGR4BgTr6JJgXiiiKb6jGG-FuXzreBIW5FVItD4ZmXN5edvVT6lD4A7hxAGeF7t3emYZL3WS9ut3lkb5qSgpPHMtt0BK4pE2gExpPZhlGC82Snxaqo0mnilngw_2forgWVNz5Ar2YL5Ueb5IOVNDLuI_fxuotA2pFMNNRBhYxwZbaQDRqihNZZpvMcXToPdKtSI4v-FVUoBno"
            alt="AVSM groups sunset skyline"
            fill
            className="object-cover opacity-80"
          />
        </div>
      </section>

      {/* Core Values */}
      <section className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto py-16 space-y-12 relative z-10">
        <div className="text-center space-y-2">
          <h2 className="font-display-hero text-2xl md:text-3xl text-white font-bold uppercase">
            Our Foundational Pillars
          </h2>
          <p className="text-on-surface-variant text-sm max-w-xl mx-auto">
            The principles that guide AVSM Groups across all vertical integrations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((v, i) => (
            <div
              key={i}
              className="glass-card p-6 rounded-3xl flex flex-col items-center text-center space-y-4 hover:border-secondary/50 duration-300"
            >
              <div className="w-14 h-14 rounded-full bg-secondary/10 flex items-center justify-center">
                {v.icon}
              </div>
              <h3 className="font-bold text-white text-base tracking-wide uppercase font-display-hero">
                {v.title}
              </h3>
              <p className="text-on-surface-variant text-xs leading-relaxed">
                {v.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

    </main>
  );
}
