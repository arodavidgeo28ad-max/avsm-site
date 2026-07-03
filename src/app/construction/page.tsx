"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Shield, Eye, Clock, Users, Smile } from "lucide-react";
import EnquiryForm from "@/components/EnquiryForm";

export default function Construction() {
  const [showEnquiry, setShowEnquiry] = useState(false);

  const stats = [
    { title: "Trusted", desc: "Local Business" },
    { title: "Quality", desc: "Construction" },
    { title: "Customer", desc: "First" },
    { title: "Growing", desc: "With Every Project" },
  ];

  const packages = [
    {
      title: "BASIC PACKAGE",
      price: "₹1900 / sq.ft",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCkMlUZJgWz4SYpWfK30z4ZYn7B3DBJbKNotpGB_le8czskZiHkeAlvseaHgLj8-3WXi7yZ_UcFYMFeWvRC6bI8FagA43563L8d48bNhL2JMQFmgpVrr1q6N0kW7PaatpK7rHRSKaTfMhkEqAXP119SUbMTIMllRPhXtvZ0a5zd5UZ33Cy5Av4YAaCNR4ecywf5O4TvTdTaCWf2V78iK9fAYWaGxjXzvh-nm86nW7gQnxsVbasbFjYcEhNVI1C_3ASRIXCSiUdX1Mk",
      features: [
        "RCC Framed Structure",
        "Earthquake-Resistant Structure",
        "Standard Flooring Tiles",
        "Standard Branded Electrical Materials",
        "Anti-Termite Treatment",
      ],
      bestFor: "BUDGET-FRIENDLY HOMES",
    },
    {
      title: "PREMIUM PACKAGE",
      price: "₹2100 / sq.ft",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD6RJkI_uOXh07J0pSi_6XSC1_Ve5-PRyRP2-FnLr_MSJSGxvMyKZ6MSD7VHtZCI3wByanp1lM2M5sfxZbNSjKeQoyjsXfp6_hIZ-GKvCGaJprlpAktpo_V3_dyTn6POfXcirzm8vBx9BhTDb7N5dUY1tC_6mrPVVd9JPtL9WRdcPzB4IqKbejptHekItA12QYm0kkxc3Z1KAa3dZSZQG0TVRoGYNSq0Gx1gm5eqSDHYMGBz4e8BZeKvN3obLRLCqxhPrO5-jqYC2c",
      features: [
        "Premium Elevation Finish",
        "Premium Vitrified Flooring Tiles",
        "Concealed Electrical Wiring",
        "Premium Sanitary Fittings",
        "Premium Wall Putty Finish",
      ],
      bestFor: "MODERN FAMILY LIVING",
      popular: true,
    },
    {
      title: "LUXURY PACKAGE",
      price: "₹2400 / sq.ft",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCirnIYkMH0hp7zdQ5OoKf7aIk55QFISzR38A57haTSHfOCqBMKwG1Yt9FsyOsHrXrmtNZh11b3_PcjoqRUMR9TcEofaVgYqrMHhYQRt6r0ukWoxjmCD81tCXRX8QMvKQtUOwDEV70n12voT6_MxjR3acKG1igoiEHLWkdmwXIRlVV3S5NPIzqRis5zHI019W2pNAfb3l13KsdVXMzXk_kRhtJWjCTibLEhgMWE0oI_dC9n-ydBitOM73QH-4SR1igj9NuLTtrnG0A",
      features: [
        "Modern Luxury Elevation",
        "Modular Kitchen Included",
        "Cupboard & Wardrobe Work",
        "False Ceiling Provision",
        "Smart Interior Planning",
      ],
      bestFor: "PREMIUM LUXURY LIFESTYLE",
    },
  ];

  const services = [
    {
      id: 1,
      title: "Residential Construction",
      desc: "Building premium homes that last for generations with elite design.",
      icon: "home",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB_0UcrcsU0StaAGm_AQDuL4TgdMCuthf3yeq92P5oFGcFUn9C69lOK_RMaUSyEj5dHJlK-nD7mb4QznfTrz8Dd7cjCvHBHd2R5NkytYDErehAYTcWCUvd9Mc44gpMlHjXb3NSqRo0aplsaUi6fjEy0EUGon3ekBg6WSiazqvfH8LcaYwKmqc1T6rjOdQv-828lJq8PHFU7McmT_BCVqQOtdrQCUP3K3YM2m0YkjboJ8ptLF7anDPs_QqsFVHKukZxtrRebX_vSf7w",
      href: "/construction",
    },
    {
      id: 2,
      title: "Commercial Projects",
      desc: "Modern spaces for businesses to thrive, designed for efficiency.",
      icon: "business",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCgrD8ibfB2WZUcwtxt_f6HT5CHxc8-jpwLfTZJIAwAgm2zJUvN5Xso64PtDqq0SKGfg0U7S5q-87OZXajW49-H4-HHSy9hDHEh1u8E9Wu7LK3d9dRqWYZH9PzeNllf4lmTkK87QpTo8bQTW8s2NpubXrLKjUvdjMVs8SIFSF3710FPbXcC_qZ5sD_JIA1f1i48Tbzmx2N-d6aHfeiXOiCSQHGeMb-C99OmQiuoKYxNi1s-vNnDUG02xUICCTHjpjxvXwnqY2HW7VQ",
      href: "/construction",
    },
    {
      id: 3,
      title: "Industrial Growth",
      desc: "Robust architectural engineering for large-scale industrial expansion.",
      icon: "factory",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB9sjN8WOlyJbm0kXMO096y1aeZ4hkcTKNLaWAz4uhL5Ew88qjhUqCQDKW63TtyvgZWin1lksLfV4dfHMWQToIAZS0b9GD74isPCDseU5UtAZdXcChg9xIwDHKdZpUcL-jFZqk7C6e30pjdkpLFm-ObP29rcZL1Txc-t4haW2tH-kaTDCNc_qf9JzgnnRuZtjeExLO3PBgmHB9OBh0vRLtv87O--kErZfTOSPzug8iEslb92oh3ZhD0bsEKrJ3WVpN2fyXh6MUjLP8",
      href: "/construction",
    },
    {
      id: 4,
      title: "Renovation & Design",
      desc: "Transforming spaces into modern masterpieces with precision.",
      icon: "construction",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDbNpb4Y6Vygvgn04oZmuVUuOKy83a4zobGNCibq4rvFpydx1me_TgD6UQV88_CspwF7cHUJiKri8xO4Gm1g8v1NcCLCGVtWG3lZVHNPp_uCyj4lW9PO_1t0B88SlHQyXntkKXVdvmP1LmBnPm0T21MYbIoQH6ubeSEAA7ciEBw_1Q8Ub9sRZ5RpAiLX9EkA5PMuFSL1lme47tvRv1cf5iOfdgMDcLkwZVJbuvcoyU_5-xGhEaxMUhpAX6fTuKb-7WSdlb9sHiuSwI",
      href: "/renovation",
    },
    {
      id: 5,
      title: "Material Supply",
      desc: "Reliable supply of high-quality cement, steel, and aggregates.",
      icon: "conveyor_belt",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAwnKlJtMtaSMXRNyBjfAG-QFlk6QO21dEvPUyW7e4TqIIPbQkT5Gb-ofUq3O-c72hr-dEQI2ClMXv21eCLBeBRd5R-J3C0F3NW0LM_KxL6JQrl1zpUZTbKY5KupagjCyNi6tCCJTuzjRf-EKcF1IlU11Mp_tJoMY4EViAV9ZEhS2FeeXKVh32Da-PIl2wxLsBIo9YdUBC8yYq9JY-oWWqNcpt2TJkvlW--cCd1VTWUa-poWr2CUh6BARNjbvn-tWmBA9Hxv2bZlTk",
      href: "/material-supply",
    },
    {
      id: 6,
      title: "Real Estate Plotting",
      desc: "Premium plot sales, land development, and RERA guidance.",
      icon: "location_city",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCUfOgRmhw02GboQZgSNFZ8aISjW4mhxjJbfrWBjbP-vtb5Qv9FvXM7G4s61Fm9HC-pqeazeS447X98uAgCSZFm9fI7lSBnOoywExK2qrdL3O2H_T8obbLHPoYdByQLXDyXN5jFUC3ZyD46iocA9fCUF_gUSbKY83gKjLn6ez14uy5d0-G8_6u4Z7aauADA3pKlzgmLI3V28YrAauJ0sgluQvoTW8A-2wo8OeLomjZA2Hbcdl1_h1Vf7f9fAg8zLE5ze2UNefhPRig",
      href: "/real-estate",
    },
    {
      id: 7,
      title: "2D & 3D Architectural Design",
      desc: "Immersive 3D rendering blueprints and AutoCAD drafting layouts.",
      icon: "architecture",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuATWvbI3gbJfABPzTznRNowVp0BPVKzR5J0A3TfFToH7zlXsfxPSjoLKAdi7UvT8Mt3Q7XN-r66zgnJHP16o-Fav076WYOmumerKNhghrfTWYchfRuX2O3ynRBCCr3_2f8Y6MROcgLsIyUbtUhAcF5-pALO-RyXzQKzZthXjf4PAmHrZjRzH17ZOn3n5M9Ir74SdOhhbEaQjzW7Tl-wwB0QGy7V7gkhwSQhISZQCgfnP7jTP8xLE7TnXGekbH4Aazr2n1iRoD0K11A",
      href: "/renovation",
    },
  ];

  const highlights = [
    { icon: <Shield className="w-6 h-6 text-secondary" />, title: "Quality Materials", desc: "We use tested & premium quality structural materials." },
    { icon: <Eye className="w-6 h-6 text-secondary" />, title: "Transparent Work", desc: "Clear communication, detailed estimates, no hidden costs." },
    { icon: <Clock className="w-6 h-6 text-secondary" />, title: "On-Time Completion", desc: "We value your schedule and prioritize prompt project handovers." },
    { icon: <Users className="w-6 h-6 text-secondary" />, title: "Experienced Engineers", desc: "Skilled project managers and drafting team with rich experience." },
    { icon: <Smile className="w-6 h-6 text-secondary" />, title: "Client Satisfaction", desc: "Delivering structural visions with uncompromised client care." },
  ];

  return (
    <main className="min-h-screen bg-background relative overflow-x-hidden pt-20">
      
      {/* Hero Section */}
      <section className="relative min-h-[600px] md:min-h-[795px] flex flex-col justify-end pb-20 px-margin-mobile">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBWqSPWiU6-KG8cMlq0zU6hPN_jguMtt7MiDi1lqv3vXG3c3cSZ1nY6mQSqY4LhWGmvJZRWji-CJMsgmc1ScFWJZaM-rgq3UgbD6z-z7mfiUkAkQKv1MgYAHSq5Bzn_8QOYWc_hnSYPEOS5ERHihNSQnvO8iUPwXAFlcsaekWxoUr3q0I5LaEUnG8DUIIH0FCgM282vz0YGo7GfXFhRft-vjttJ-bM_s5oiRqxHe7jdA7qO_q0Uo_x7nYUoz83BOEUcAZwCH4SGELY"
            alt="Villa architectural construction sunset"
            fill
            priority
            className="object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050816] via-[#050816]/40 to-transparent" />
        </div>
        
        <div className="relative z-10 space-y-6 max-w-2xl max-w-container-max mx-auto w-full md:px-margin-desktop">
          <div className="flex items-center gap-2 text-secondary">
            <span className="h-px w-8 bg-secondary" />
            <span className="font-label-caps text-[10px] md:text-xs tracking-widest uppercase font-semibold">
              Premium Real Estate & Construction
            </span>
          </div>
          <h1 className="font-display-hero text-3xl md:text-5xl lg:text-6xl text-white font-extrabold uppercase leading-tight">
            WE BUILD <span className="luxury-gradient-text">DREAMS</span><br />WITH PRECISION
          </h1>
          <p className="text-on-surface-variant font-body-lg text-sm md:text-base max-w-lg leading-relaxed">
            AVSM Construction delivers innovative and sustainable construction solutions tailored to your needs with integrity and elite craftsmanship.
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <a
              href="#services-section"
              className="px-8 py-4 bg-secondary text-primary-container font-extrabold rounded-full transition-transform active:scale-95 hover:shadow-lg hover:shadow-secondary/20 uppercase text-xs tracking-widest"
            >
              OUR SERVICES
            </a>
            <a
              href="#packages-section"
              className="px-8 py-4 border border-secondary/20 bg-secondary/10 backdrop-blur-md text-secondary font-extrabold rounded-full transition-transform active:scale-95 hover:bg-secondary/20 uppercase text-xs tracking-widest"
            >
              OUR PACKAGES
            </a>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 px-margin-mobile relative z-20 -mt-10 max-w-container-max mx-auto md:px-margin-desktop">
        <div className="glass-card rounded-3xl p-8 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <div key={i} className="text-center space-y-2">
              <div className="text-secondary font-display-hero text-xl md:text-3xl font-extrabold uppercase">
                {stat.title}
              </div>
              <div className="font-label-caps text-[10px] md:text-xs text-on-surface-variant uppercase tracking-wider font-semibold">
                {stat.desc}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Packages Section */}
      <section className="py-section-gap px-margin-mobile max-w-container-max mx-auto md:px-margin-desktop" id="packages-section">
        <div className="space-y-12">
          <div className="flex items-center justify-center gap-4">
            <div className="h-px flex-1 bg-secondary/20" />
            <h2 className="font-display-hero text-xl md:text-3xl text-on-surface uppercase text-center font-bold">
              OUR RESIDENTIAL <span className="text-secondary">CONSTRUCTION PACKAGES</span>
            </h2>
            <div className="h-px flex-1 bg-secondary/20" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {packages.map((pkg, i) => (
              <div
                key={i}
                className={`glass-card rounded-3xl overflow-hidden flex flex-col border border-white/10 group relative ${
                  pkg.popular ? "md:scale-105 z-10 shadow-xl shadow-secondary/10 border-secondary/30" : ""
                }`}
              >
                {pkg.popular && (
                  <div className="absolute top-4 right-4 bg-secondary text-primary-container px-4 py-1 rounded-full font-label-caps text-[9px] font-bold z-20">
                    MOST POPULAR
                  </div>
                )}
                <div className="h-48 overflow-hidden relative">
                  <Image
                    src={pkg.image}
                    alt={pkg.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
                </div>
                <div className={`${pkg.popular ? "bg-secondary text-primary-container" : "bg-primary-container text-on-surface"} p-5 text-center`}>
                  <h3 className="font-bold tracking-widest uppercase text-sm font-display-hero">{pkg.title}</h3>
                  <div className={`mt-2 inline-block ${pkg.popular ? "bg-primary-container text-secondary" : "bg-secondary text-primary-container"} px-4 py-1 rounded-full text-xs font-extrabold`}>
                    {pkg.price}
                  </div>
                </div>
                <div className="p-6 flex-grow space-y-4">
                  <div className="text-secondary font-label-caps text-xs tracking-wider border-b border-white/10 pb-2 font-bold">INCLUDES:</div>
                  <ul className="space-y-3 text-xs md:text-sm text-on-surface-variant">
                    {pkg.features.map((feat, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <span className="material-symbols-outlined text-secondary text-sm shrink-0">check_circle</span> 
                        {feat}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="p-4 bg-white/5 border-t border-white/10 text-center">
                  <div className="text-secondary font-bold text-[10px] tracking-wider uppercase">BEST FOR</div>
                  <div className="text-on-surface text-xs md:text-sm font-semibold">{pkg.bestFor}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center pt-8">
            <Link
              href="/construction/packages"
              className="inline-flex items-center gap-2 text-secondary font-label-caps text-xs tracking-widest uppercase font-bold hover:underline"
            >
              COMPARE ALL DETAILS <span className="material-symbols-outlined text-xs">trending_flat</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-section-gap px-margin-mobile bg-surface-container-low/30" id="services-section">
        <div className="max-w-container-max mx-auto md:px-margin-desktop">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="space-y-4">
              <h2 className="font-display-hero text-xl md:text-3xl text-on-surface uppercase font-bold">
                OUR <span className="text-secondary">SERVICES</span>
              </h2>
              <p className="text-on-surface-variant max-w-xl text-sm leading-relaxed">
                End-to-end construction and real estate solutions tailored to modern architectural demands with integrity and precision.
              </p>
            </div>
            <Link
              href="/projects"
              className="text-secondary font-label-caps text-xs tracking-widest font-bold flex items-center gap-2 hover:underline"
            >
              VIEW ALL PROJECTS <span className="material-symbols-outlined text-xs">trending_flat</span>
            </Link>
          </div>

          {/* Scrolling Container */}
          <div className="flex flex-row gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-8 no-scrollbar">
            {services.map((service) => (
              <div
                key={service.id}
                className="group relative overflow-hidden rounded-3xl glass-card transition-all duration-500 hover:-translate-y-2 flex flex-col h-full min-w-[280px] md:min-w-[350px] snap-center shrink-0 border border-white/5"
              >
                <div className="h-56 overflow-hidden relative">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
                  <div className="absolute top-4 right-4 bg-secondary/90 text-primary-container p-2.5 rounded-2xl">
                    <span className="material-symbols-outlined text-base block">{service.icon}</span>
                  </div>
                </div>
                <div className="p-6 space-y-3 flex-grow">
                  <h3 className="font-subhead-lg text-white uppercase text-xs md:text-sm tracking-wider font-bold">
                    {service.title}
                  </h3>
                  <p className="text-on-surface-variant text-xs md:text-sm leading-relaxed">
                    {service.desc}
                  </p>
                  <Link
                    href={service.href}
                    className="inline-flex items-center gap-2 text-secondary font-bold text-[10px] md:text-xs tracking-wider uppercase pt-2"
                  >
                    EXPLORE <span className="material-symbols-outlined text-xs group-hover:translate-x-1 transition-transform">chevron_right</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="py-section-gap px-margin-mobile max-w-container-max mx-auto md:px-margin-desktop">
        <div className="space-y-12">
          <div className="flex items-center justify-center gap-4">
            <div className="h-px flex-1 bg-secondary/20" />
            <h2 className="font-display-hero text-xl md:text-3xl text-on-surface uppercase text-center font-bold">
              WHY CHOOSE <span className="text-secondary">AVSM GROUPS?</span>
            </h2>
            <div className="h-px flex-1 bg-secondary/20" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {highlights.map((hl, i) => (
              <div
                key={i}
                className="glass-card p-6 rounded-3xl border border-white/10 flex flex-col items-center text-center space-y-4 hover:bg-white/5 transition-colors"
              >
                <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center text-secondary shrink-0">
                  {hl.icon}
                </div>
                <h3 className="font-bold text-on-surface text-xs uppercase tracking-wider font-display-hero">
                  {hl.title}
                </h3>
                <p className="text-on-surface-variant text-[11px] leading-relaxed">
                  {hl.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dynamic CTA Enquiry section */}
      <section className="py-24 px-margin-mobile bg-secondary-container/10 border-y border-white/5 relative">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="font-display-hero text-2xl md:text-4xl text-on-surface font-extrabold uppercase tracking-wide">
            READY TO START YOUR <span className="luxury-gradient-text">NEXT PROJECT?</span>
          </h2>
          <p className="text-on-surface-variant text-sm md:text-base max-w-xl mx-auto">
            Get a free consultation and a detailed estimate for your construction, plotting, or renovation needs.
          </p>

          <div className="flex flex-col items-center gap-8">
            {!showEnquiry ? (
              <button
                onClick={() => setShowEnquiry(true)}
                className="px-12 py-5 bg-secondary text-primary-container font-extrabold rounded-full text-sm tracking-widest uppercase shadow-2xl hover:scale-105 transition-transform cursor-pointer"
              >
                GET A FREE QUOTE
              </button>
            ) : (
              <div className="w-full max-w-xl text-left">
                <EnquiryForm defaultService="Construction" accent="gold" />
                <button
                  onClick={() => setShowEnquiry(false)}
                  className="mt-6 text-xs font-label-caps text-on-surface-variant hover:text-white uppercase tracking-widest font-semibold block mx-auto hover:underline"
                >
                  COLLAPSE FORM
                </button>
              </div>
            )}

            <div className="flex flex-col sm:flex-row items-center justify-center gap-8 text-xs md:text-sm text-on-surface-variant font-label-caps tracking-wider">
              <a href="tel:+919361704416" className="flex items-center gap-2 hover:text-white transition-colors">
                <span className="material-symbols-outlined text-secondary text-lg">call</span>
                +91 93617 04416
              </a>
              <a href="mailto:info@avsmgroups.com" className="flex items-center gap-2 hover:text-white transition-colors">
                <span className="material-symbols-outlined text-secondary text-lg">mail</span>
                info@avsmgroups.com
              </a>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}
