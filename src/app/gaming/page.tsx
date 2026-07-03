"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { Sparkles } from "lucide-react";
import GamingBookingForm from "@/components/GamingBookingForm";

export default function Gaming() {
  const formRef = useRef<HTMLDivElement>(null);
  
  // Interactive Mesh Coordinates
  const [meshBg, setMeshBg] = useState("radial-gradient(circle at 20% 30%, rgba(160, 77, 239, 0.15) 0%, transparent 50%)");

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMeshBg(`radial-gradient(circle at ${x}% ${y}%, rgba(160, 77, 239, 0.18) 0%, transparent 55%)`);
  };

  const handleScrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const stats = [
    { title: "1", desc: "Gaming Arena" },
    { title: "4", desc: "Premium Consoles" },
    { title: "Trusted", desc: "Local Business" },
    { title: "Customer", desc: "First" },
  ];

  const tournaments = [
    {
      title: "FIFA 24 TOURNAMENT",
      date: "MAY 25",
      entry: "₹149",
      champion: "₹1000",
      runner: "₹500",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDM-Oss5Xc0WWEsfE00EvLpepmsqnsNOTTVl8t-TxwsxLZ_QE_gCKPwb3sGRd7BuLhASOu8lNmRayJce6DQM4kmtnTBQGg_Jp4nHO0EAfQko-ZgUR1pAHfzrDHK0LMeDwdIFI_Qnemze3uM7-yt9qz1vYB6GXkebfq6P-oeqsMoKPfkTlP0GgNhyTtLQVl-mtqBo-bZTPj-CyAGPnjh6QZAKC2u527Y0WCFuUbCUEv_ZZ6qavcjZMsqU5uzfP8jdBBlM08WQHOJ3_Y",
    },
    {
      title: "PS2 WWE LEAGUE",
      date: "JUNE 19",
      entry: "₹99",
      champion: "₹500",
      runner: "₹250",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBQiPVDe8R6NxSB0-978K5zVbf62UVEtyn0k_HAkMw1QNdKJCOtL7ogyAISNoGQVTM8QlkVy6cFt0StMr7pq2gaUoFKqMSHe3nwkvwVX0Y1USJuyqxXRRux_vtj8gGcVQbJ-iB19ygWdY7Zricrlwh5ejDucZgiBCYlrfGNHagI2mJ0Bc6yXzejG3fgorytTHw7iK_I6qSsLlb53pL57ujx05HYjrBhRko4_RwkzOgar2fOnMN5STaNEmmEM4jg87ee3W7HgIIWhxU",
    },
    {
      title: "FC 26 (EA SPORTS)",
      date: "JUNE 20",
      entry: "₹149 / 2v2: ₹299",
      champion: "₹1000",
      runner: "₹500",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCQA4OxO8MVlzR9U1iP0QgDtav-BsmKWuVhmI4IJTHvmG1t2NHyDZ3KtXO4_3btgRNBm-5a0SyDGArRGqmr0ndjoBavLPWKNLKsicNo2ajyh4EF9R2-VjhqqBJDg5eV929v2JBCGeJrC7li6vV1d3OMgnLQfy9FaR5OKNFiM3YESKnsA-P9qkWkT8U8oQMw0MKxqKa-qEj8Gb7x3D-lCeGs3vJWQuDoPADEiKWDLYu_aTRDDhnAOlZXr5GoLEE4sw0muON6lewURlU",
    },
    {
      title: "CRICKET 26",
      date: "JUNE 21",
      entry: "₹149 / Team: ₹299",
      champion: "₹1000",
      runner: "₹500",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDbHt-VNooN92K5zgJhNjL3QPWkScoF2E2L2BPYXPVvAnWaHreijS2zVy2N-kHjE8RkItdMzVORXiZdoaZ4MQWakSL6_5Kclsh-yl5GAFFTocaLYDAyvIZXIVLNjMNre6gbkT84AUFCyT1J4LH2-dePqvWU4_zuaVvto22Mu4qj4zdf5KwBawPOQ2mJrDo7bLzPnG9RJyO7Xx6JaAgBBdOFJBwwzAVrnCzPiVBwPMYl86RVU9jLL43Gy2_d4EQWiyGyc79XfzSNukQ",
    },
    {
      title: "RACING SIMULATOR",
      date: "JUNE 19-21",
      entry: "₹249",
      champion: "₹1500",
      runner: "₹500",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDBu-BSk3qDMJeBrfazMZkEhyaMj6eA2R8dNkClow2GfnkGA3_aZpF8a248nnw4MCzb0aiJ934IkSqZibzQEh6F4ByFG234tqp3hFfPzrS-88gEcgp1IRFnFR45Tnlz6OpzHfwAX-Y0dRzU7XVf4eYebuuR9jD2MHNtLEucmrPa6wXYtwcG-AUlvTXdQ55pe5ZjmdaAmPgpkdfnW3vZBfrT-NcmFAYOl6USAPQj5drFi9NDExek0QdXZ-CX-GPZCA0_YRQ7fUYFRVA",
    },
  ];

  const consoles = [
    {
      title: "PS2",
      type: "CLASSIC RETRO",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDcDTdK1vvCpq3jbAP9R9e-G2MYc-zxwoC7PWljhBfdIKhmC6905QCWlCc-dipnkp8qsUntybp1Nr5y-kBmwVwts3rm8R5FVLFfOeYsY0aYClR3FgvnHmSo2iRvs0e29uKbHSZHCDViRyrQf3XpG40a-L3m4LW1_0DTvsiJkUp-JtZ-eKlVJ_wvn7mPJAcAk1zc0sJ-EX-WYwg5BUKW_VPCGBJWXTeyjOlAm4r4n3h6Uis6i__LpyUQso0_53ZFSuMPUim89QbaKWk",
      rates: [
        { label: "30 Minutes", price: "₹20" },
        { label: "60 Minutes", price: "₹30" },
      ],
    },
    {
      title: "PS4",
      type: "DRIVING SIMULATOR",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA-v1Oz59WlpyVXd7ackLc2k5sU87CC035rkXihF_mUSq9QinlRMngIuI17WOjiqQgPCjrLbAhRnoDOvC_z3stuYOTx1T1LWV4r4vIBO1Ek1eDQkBJUpwRwoZAloqRGRcBRQ_hnDFVyjAZdPBXYsGXlqO20kYt9gI0gIrR6LDdR6AYjs6ubWTAmPAXgigdTIjxSp858ZtmiiOCqtaGftA9x_NiPnKkgXbaHb-QF8sSvPxmB_ZHXoEQ4lJXznWUcD_mTZ2QT9A-efaE",
      rates: [
        { label: "30 Minutes", price: "₹100" },
        { label: "60 Minutes", price: "₹150" },
      ],
      bestValue: true,
    },
    {
      title: "PS4",
      type: "NEXT GEN FUN",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAxH8ftnZVrH6tIJCJZzAa_I-9DIYaynQAfVOigCHtZcfRYqiG_wWbXNAEPyDu-yx1X3vPEBkDvt-7dDsbaBrLUkJOqPRO8GsmhdsO1CdDHZ-IialZjzxHYImwyHel9so1rJlSZDtMRvFUHhVJYWtgyU9Wl6XA3ErrCYQcXENpL32j2Xr67-hHH987zldYkXKCRG9F6a5YHj9PS8m1V6mUg-zxQMsJSv9keZBXSXlWGgKXLkt56Op1aWb5WXW0_CjlwEc1cukwdbac",
      rates: [
        { label: "1 Player (60m)", price: "₹80" },
        { label: "2 Players (60m)", price: "₹140" },
        { label: "3 Persons (60m)", price: "₹160" },
        { label: "4 Persons (60m)", price: "₹180" },
      ],
      popular: true,
    },
    {
      title: "PS5 PRO",
      type: "PREMIUM ARENA",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD9c7WuBTzi8AZW2hWX258KWeagaUSlsKVKuMpFG-6jDXrFI17TFCHSPXyXf2NaD4pEYUVqwoc_9j_GrY7VjXHzsYLcqGzHpL3_SY9s9lv6LimjC7MjBRd-kgMdSFPGNLG5WIGaRnwFdKDD26uVKZfUYPs-WANXJX3ul_1h7Fa3up9SUNxM7GDESZ1MDnSWPi0mId7GX0bFteG3xQIrSzYn2n4vO1jajd8BcO_pBF4bVyb_qde90IHBrgyVHnWj6W5EBglbYpF1tJs",
      rates: [
        { label: "1 Person (60m)", price: "₹110" },
        { label: "2 Persons (60m)", price: "₹180" },
        { label: "3 Persons (60m)", price: "₹200" },
        { label: "4 Persons (60m)", price: "₹220" },
      ],
    },
  ];

  return (
    <main
      className="min-h-screen bg-background relative overflow-x-hidden pt-20"
      onMouseMove={handleMouseMove}
      style={{ backgroundImage: meshBg }}
    >
      
      {/* Hero Section */}
      <section className="relative min-h-[600px] md:min-h-screen flex flex-col md:flex-row items-center max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-12">
        <div className="w-full md:w-1/2 z-10 text-center md:text-left space-y-6">
          <p className="font-label-caps text-secondary tracking-widest uppercase font-bold text-xs">
            Welcome to AVSM Gaming Arena
          </p>
          <h1 className="font-display-hero text-4xl md:text-6xl text-white font-extrabold uppercase leading-none tracking-tight">
            GAME. COMPETE.<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-on-tertiary-container to-secondary">
              CONQUER.
            </span>
          </h1>
          <p className="text-on-surface-variant font-body-lg text-sm md:text-base max-w-lg mx-auto md:mx-0 leading-relaxed">
            Experience the next generation of gaming with high-performance setups, ultra-realistic simulations, and a vibrant community of local champions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start pt-4">
            <button
              onClick={handleScrollToForm}
              className="gaming-gradient gaming-glow text-white font-extrabold py-4 px-10 rounded-full hover:scale-105 active:scale-95 transition-all text-xs tracking-wider uppercase cursor-pointer"
            >
              BOOK YOUR PLAYTIME
            </button>
            <a
              href="#console-section"
              className="bg-white/5 border border-white/20 text-white font-extrabold py-4 px-10 rounded-full hover:bg-white/10 transition-all text-xs tracking-wider uppercase text-center"
            >
              EXPLORE ARENA
            </a>
          </div>
        </div>

        <div className="w-full md:w-1/2 relative mt-12 md:mt-0 flex justify-center z-10">
          <div className="relative w-full max-w-md aspect-square">
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-[2]" />
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuD0rLHftidlZi3hARjXSHuqyC6ly-1AlHxDG-DB7UJFEH0y8q7yu4ZaTavibDDFEjkGTCkOvsBhn40wPRNu3ZIMaJFIDjiGYi2d_JfSZxDwsAgSudTBNR_sS1pvSxWtOzC8NWOhgZOhIG-AqWnxDXjVF7l-oc51R0iwbVGZzsf1bp0PfbWx_lz2p55-_WJd9QgqNCcRs0VoPneaWh45szs8Kk5OGSFMVPp4mKwPCUDAPSK4kBa4bYhwSJBuMBJ1OkI1QMPb7Nnjd8Q"
              alt="Console controller neon setups showcase"
              fill
              className="object-contain rounded-3xl drop-shadow-[0_0_40px_rgba(160,77,239,0.3)]"
            />
            <div className="absolute -top-6 -right-2 w-20 h-20 glass-card rounded-2xl flex items-center justify-center animate-bounce duration-[3000ms]">
              <span className="material-symbols-outlined text-4xl text-secondary">sports_esports</span>
            </div>
            <div className="absolute bottom-6 -left-6 w-16 h-16 glass-card rounded-full flex items-center justify-center">
              <span className="material-symbols-outlined text-3xl text-on-tertiary-container">precision_manufacturing</span>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto mb-20 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <div
              key={i}
              className={`glass-card p-6 md:p-8 rounded-3xl text-center border-b-2 ${
                i % 2 === 0 ? "border-secondary/30" : "border-on-tertiary-container/30"
              }`}
            >
              <h3 className="font-display-hero text-2xl md:text-3xl text-white font-extrabold uppercase mb-2">
                {stat.title}
              </h3>
              <p className="font-label-caps text-[10px] text-on-surface-variant uppercase tracking-widest font-semibold">
                {stat.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Tournaments List Section */}
      <section className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto py-12 relative z-10">
        <div className="text-center mb-16 space-y-2">
          <h2 className="font-display-hero text-4xl md:text-6xl italic uppercase font-extrabold tracking-tighter bg-gradient-to-r from-on-tertiary-container to-error bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(147,0,10,0.4)]">
            TOURNAMENTS
          </h2>
          <p className="text-xs font-label-caps tracking-widest uppercase text-on-surface-variant font-semibold">
            LOCAL CHAMPIONSHIP LEAGUES
          </p>
        </div>

        <div className="glass-card rounded-[32px] p-6 md:p-10 relative overflow-hidden border border-white/5">
          <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/5 rounded-full blur-[120px] pointer-events-none" />
          
          {/* Scrollable grid */}
          <div className="flex overflow-x-auto gap-8 pb-8 no-scrollbar snap-x snap-mandatory">
            {tournaments.map((t, idx) => (
              <div
                key={idx}
                className="glass-card group overflow-hidden rounded-3xl border border-white/10 hover:border-secondary/50 transition-all duration-300 flex flex-col min-w-[280px] md:min-w-[340px] snap-center shrink-0"
              >
                <div className="h-44 overflow-hidden relative">
                  <Image
                    src={t.image}
                    alt={t.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 bg-secondary text-primary-container px-3 py-1 rounded-lg font-extrabold text-[10px] tracking-wider font-label-caps">
                    {t.date}
                  </div>
                </div>
                <div className="p-6 space-y-4">
                  <h3 className="font-display-hero text-white text-base md:text-lg font-bold">{t.title}</h3>
                  <div className="space-y-2 text-xs">
                    <p className="text-on-surface-variant flex justify-between">
                      <span>Entry Fee</span>
                      <span className="text-white font-bold">{t.entry}</span>
                    </p>
                  </div>
                  <div className="bg-secondary/15 p-4 rounded-2xl border border-secondary/20 space-y-1">
                    <p className="text-secondary font-label-caps text-[9px] font-bold tracking-wider uppercase">
                      PRIZE POOL DETAILS
                    </p>
                    <div className="flex justify-between text-xs text-white">
                      <span>Winner: <strong>{t.champion}</strong></span>
                      <span className="text-on-surface-variant">Runner: {t.runner}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Highlights Banner */}
          <div className="mt-16 border-t border-white/5 pt-12">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: "payments", title: "Exciting Cash Prizes", desc: "Compete for cash rewards in every tournament category." },
                { icon: "emoji_events", title: "Champion Trophies", desc: "Earn title honors and showcase layouts in our Hall of Fame." },
                { icon: "photo_camera", title: "Live Coverage", desc: "Professional videography capturing your best gaming streaks." },
                { icon: "star", title: "Pro Infrastructure", desc: "Ergonomic seating, low-latency screens, elite controller setups."
                }
              ].map((h, i) => (
                <div key={i} className="flex gap-4 items-start">
                  <span className="material-symbols-outlined text-secondary text-3xl p-2.5 bg-secondary/10 rounded-2xl">{h.icon}</span>
                  <div>
                    <h4 className="font-bold text-white text-sm font-display-hero uppercase">{h.title}</h4>
                    <p className="text-on-surface-variant text-xs mt-1 leading-relaxed">{h.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* Consoles Section */}
      <section className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto py-12 relative z-10" id="console-section">
        <div className="text-center mb-16 space-y-2">
          <h2 className="font-display-hero text-xl md:text-3xl font-extrabold uppercase text-white">
            OUR WEAPON SETUPS
          </h2>
          <p className="text-on-surface-variant text-xs md:text-sm max-w-xl mx-auto leading-relaxed">
            The ultimate vertical gaming arena with PS2, PS4, and PS5 Pro. Lock in rates below.
          </p>
        </div>

        <div className="flex overflow-x-auto snap-x snap-mandatory gap-6 pb-8 no-scrollbar">
          {consoles.map((item, idx) => (
            <div
              key={idx}
              className={`glass-card rounded-3xl p-6 md:p-8 flex flex-col items-center text-center group flex-none w-[85%] md:w-[28%] snap-center relative border border-white/10 ${
                item.popular ? "border-secondary/45" : ""
              }`}
            >
              {item.popular && (
                <div className="absolute -top-3.5 bg-secondary text-primary-container px-4 py-1 rounded-full font-label-caps text-[9px] font-bold">
                  MOST POPULAR
                </div>
              )}
              {item.bestValue && (
                <div className="absolute -top-3.5 bg-on-tertiary-container text-white px-4 py-1 rounded-full font-label-caps text-[9px] font-bold">
                  BEST VALUE
                </div>
              )}
              <div className="h-48 mb-8 w-full flex items-center justify-center overflow-hidden relative">
                <Image
                  src={item.image}
                  alt={item.type}
                  width={200}
                  height={150}
                  className="object-contain h-full group-hover:scale-115 transition-transform duration-500"
                />
              </div>
              <h3 className="font-display-hero text-lg md:text-xl text-white font-bold">{item.title}</h3>
              <p className="font-label-caps text-secondary text-[10px] tracking-wider uppercase font-semibold mb-6">
                {item.type}
              </p>
              
              <div className="w-full mb-8 text-xs divide-y divide-white/5">
                {item.rates.map((rate, rIdx) => (
                  <div key={rIdx} className="flex justify-between items-center py-3">
                    <span className="text-on-surface-variant">{rate.label}</span>
                    <span className="font-bold text-secondary text-sm">{rate.price}</span>
                  </div>
                ))}
              </div>

              <button
                onClick={handleScrollToForm}
                className="mt-auto w-full border border-secondary text-secondary font-label-caps font-bold py-3.5 rounded-xl hover:bg-secondary hover:text-on-secondary transition-all text-xs tracking-wider uppercase cursor-pointer"
              >
                BOOK NOW
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Special Combos Bento List */}
      <section className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto py-12 mb-16 relative z-10">
        <div className="glass-card p-6 md:p-10 rounded-3xl border border-secondary/20 bg-surface-container-low/40">
          <div className="flex flex-col md:flex-row items-center justify-between mb-10 gap-4 border-b border-white/5 pb-8">
            <div className="flex items-center gap-4">
              <span className="material-symbols-outlined text-secondary text-5xl">local_offer</span>
              <div>
                <h3 className="font-display-hero text-xl md:text-2xl text-white font-bold uppercase">
                  SPECIAL OFFERS
                </h3>
                <p className="font-label-caps text-secondary text-[10px] tracking-widest font-bold">
                  EXCLUSIVE GAMING COMBOS
                </p>
              </div>
            </div>
            <div className="bg-secondary/10 border border-secondary/20 px-4 py-2 rounded-full flex items-center gap-2">
              <Sparkles size={14} className="text-secondary" />
              <span className="text-[9px] font-bold text-secondary uppercase tracking-wider">
                Best Value Guaranteed
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* PS2 Combo */}
            <div className="space-y-6">
              <h4 className="font-display-hero text-white text-xs font-bold tracking-widest uppercase border-b border-white/5 pb-3">
                PS2 COMBO RATES
              </h4>
              <div className="space-y-2 text-xs md:text-sm">
                <div className="flex justify-between items-center py-3 border-b border-white/5 text-on-surface-variant">
                  <span>30 Mins + 30 Mins (Back-to-Back)</span>
                  <span className="font-bold text-secondary text-base">₹40</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-white/5 text-on-surface-variant">
                  <span>60 Mins + 30 Mins Combo</span>
                  <span className="font-bold text-secondary text-base">₹50</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-secondary/5 border border-secondary/20 rounded-2xl text-on-surface-variant">
                  <span className="font-semibold text-white">60 Mins + 60 Mins Double Session</span>
                  <span className="font-bold text-secondary text-base">₹60</span>
                </div>
              </div>
            </div>

            {/* PS4 Driving Simulator Combo */}
            <div className="space-y-6">
              <h4 className="font-display-hero text-white text-xs font-bold tracking-widest uppercase border-b border-white/5 pb-3">
                PS4 COCKPIT SIMULATOR
              </h4>
              <div className="space-y-2 text-xs md:text-sm">
                <div className="flex justify-between items-center py-3 border-b border-white/5 text-on-surface-variant">
                  <span>30 Mins × 2 Sessions Pack</span>
                  <span className="font-bold text-secondary text-base">₹200</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-white/5 text-on-surface-variant">
                  <span>60 Mins × 2 Sessions Pack</span>
                  <span className="font-bold text-secondary text-base">₹300</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-secondary/5 border border-secondary/20 rounded-2xl text-on-surface-variant">
                  <div className="flex flex-col">
                    <span className="font-semibold text-white">30 + 60 Mins Mix Combo</span>
                    <span className="text-[9px] text-secondary uppercase font-bold tracking-wider mt-0.5">Most Booked</span>
                  </div>
                  <span className="font-bold text-secondary text-base">₹250</span>
                </div>
              </div>
            </div>

            {/* PS4 Multiplayer Combo */}
            <div className="space-y-6">
              <h4 className="font-display-hero text-white text-xs font-bold tracking-widest uppercase border-b border-white/5 pb-3">
                PS4 MULTIPLAYER COMBOS
              </h4>
              <div className="space-y-2 text-xs md:text-sm">
                <div className="flex justify-between items-center py-3 border-b border-white/5 text-on-surface-variant">
                  <span>1 Player (60 Minutes)</span>
                  <span className="font-bold text-secondary text-base">₹80</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-white/5 text-on-surface-variant">
                  <span>2 Players (60 Minutes)</span>
                  <span className="font-bold text-secondary text-base">₹140</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-white/5 text-on-surface-variant">
                  <span>3 Players (60 Minutes)</span>
                  <span className="font-bold text-secondary text-base">₹160</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-secondary/5 border border-secondary/20 rounded-2xl text-on-surface-variant">
                  <div className="flex flex-col">
                    <span className="font-semibold text-white">4 Players Squad Pack (60m)</span>
                    <span className="text-[9px] text-secondary uppercase font-bold tracking-wider mt-0.5">₹45 / person</span>
                  </div>
                  <span className="font-bold text-secondary text-base">₹180</span>
                </div>
              </div>
            </div>

            {/* PS5 Multiplayer Combo */}
            <div className="space-y-6">
              <h4 className="font-display-hero text-white text-xs font-bold tracking-widest uppercase border-b border-white/5 pb-3">
                PS5 MULTIPLAYER COMBOS
              </h4>
              <div className="space-y-2 text-xs md:text-sm">
                <div className="flex justify-between items-center py-3 border-b border-white/5 text-on-surface-variant">
                  <span>1 Player (60 Minutes)</span>
                  <span className="font-bold text-secondary text-base">₹110</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-white/5 text-on-surface-variant">
                  <span>2 Players (60 Minutes)</span>
                  <span className="font-bold text-secondary text-base">₹180</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-white/5 text-on-surface-variant">
                  <span>3 Players (60 Minutes)</span>
                  <span className="font-bold text-secondary text-base">₹200</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-secondary/5 border border-secondary/20 rounded-2xl text-on-surface-variant">
                  <div className="flex flex-col">
                    <span className="font-semibold text-white">4 Players Squad Pack (60m)</span>
                    <span className="text-[9px] text-secondary uppercase font-bold tracking-wider mt-0.5">₹55 / person</span>
                  </div>
                  <span className="font-bold text-secondary text-base">₹220</span>
                </div>
              </div>
            </div>

          </div>

          {/* Bento Footer Details */}
          <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-6">
            <div className="flex flex-wrap gap-6 text-[11px] font-label-caps tracking-wider text-on-surface-variant font-bold">
              <span className="flex items-center gap-2">
                <span className="material-symbols-outlined text-secondary text-sm">group_add</span>
                More Players = More Fun
              </span>
              <span className="flex items-center gap-2">
                <span className="material-symbols-outlined text-secondary text-sm">savings</span>
                Combo Play Saves More
              </span>
              <span className="flex items-center gap-2">
                <span className="material-symbols-outlined text-error text-sm">cancel</span>
                No Hidden Charges
              </span>
            </div>
            <button
              onClick={handleScrollToForm}
              className="bg-secondary text-primary-container px-8 py-3.5 rounded-xl font-label-caps text-xs font-extrabold uppercase tracking-wider hover:scale-105 transition-all shadow-lg cursor-pointer"
            >
              BOOK SPECIAL COMBO
            </button>
          </div>
        </div>
      </section>

      {/* Booking Form Ref section */}
      <section ref={formRef} className="px-margin-mobile md:px-margin-desktop py-12 max-w-xl mx-auto relative z-10">
        <GamingBookingForm />
      </section>

    </main>
  );
}
