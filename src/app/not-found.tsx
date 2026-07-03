"use client";

import Link from "next/link";
import { Compass } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-background relative overflow-hidden flex flex-col items-center justify-center px-6 text-center">
      <div className="absolute top-0 left-0 w-96 h-96 bg-secondary/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-on-tertiary-container/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative z-10 space-y-6 max-w-md luxury-glass p-8 md:p-12 rounded-[32px] border border-white/10 shadow-2xl">
        <div className="flex justify-center">
          <Compass className="w-16 h-16 text-secondary animate-spin-slow" style={{ animationDuration: "12s" }} />
        </div>
        <span className="font-label-caps text-secondary tracking-[0.2em] uppercase text-xs font-bold block">
          404 ERROR
        </span>
        <h1 className="font-display-hero text-2xl md:text-3xl text-white font-extrabold uppercase">
          PAGE NOT FOUND
        </h1>
        <p className="font-body-md text-sm text-on-surface-variant leading-relaxed">
          The page you are searching for might have been removed, had its name changed, or is temporarily unavailable.
        </p>
        <div className="pt-4">
          <Link
            href="/"
            className="inline-block w-full text-center py-4 bg-secondary text-primary-container font-extrabold rounded-xl uppercase tracking-wider text-xs shadow-lg shadow-secondary/20 hover:brightness-110 active:scale-95 transition-all"
          >
            RETURN TO HOMEPAGE
          </Link>
        </div>
      </div>
    </main>
  );
}
