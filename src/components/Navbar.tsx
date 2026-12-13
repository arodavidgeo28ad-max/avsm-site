"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, PhoneCall } from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Monitor scroll for header background transitions
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "HOME", href: "/" },
    { name: "ABOUT", href: "/about" },
    { name: "CONSTRUCTION", href: "/construction" },
    { name: "MATERIAL SUPPLY", href: "/material-supply" },
    { name: "REAL ESTATE", href: "/real-estate" },
    { name: "RENOVATION", href: "/renovation" },
    { name: "GAMING ARENA", href: "/gaming" },
    { name: "PACKAGES", href: "/construction/packages" },
    { name: "PROJECTS", href: "/projects" },
    { name: "CONTACT", href: "/contact" },
  ];

  const handleToggle = () => {
    setIsOpen(!isOpen);
  };

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname.startsWith(href);
  };

  return (
    <>
      <header
        className={`fixed top-0 w-full flex justify-between items-center px-6 md:px-margin-desktop h-20 z-50 transition-all duration-300 border-b ${
          isScrolled
            ? "bg-background/80 backdrop-blur-xl border-white/10 shadow-lg shadow-black/20"
            : "bg-background/30 backdrop-blur-md border-white/5"
        }`}
      >
        {/* Brand Logo */}
        <div className="flex items-center gap-2">
          <Link href="/" className="select-none">
            <span className="font-display-hero text-xl md:text-2xl font-extrabold bg-gradient-to-br from-secondary to-secondary-container bg-clip-text text-transparent hover:brightness-110 transition-all">
              AVSM GROUPS
            </span>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-6 xxl:gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`font-label-caps text-[11px] tracking-wider uppercase transition-all duration-300 pb-1 border-b-2 hover:text-on-surface ${
                isActive(link.href)
                  ? pathname.startsWith("/gaming")
                    ? "text-on-surface-variant border-transparent font-medium underline decoration-[#FF00FF] decoration-2 underline-offset-[6px]"
                    : "text-secondary border-secondary font-bold"
                  : "text-on-surface-variant border-transparent font-medium"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* CTA Actions */}
        <div className="flex items-center gap-4">
          <a
            href="tel:+919361704416"
            className="hidden sm:flex items-center gap-2 bg-secondary/15 hover:bg-secondary/20 text-secondary border border-secondary/30 px-4 py-2 rounded-full text-xs font-bold font-label-caps tracking-wider transition-all"
          >
            <PhoneCall size={14} />
            +91 93617 04416
          </a>
          
          {/* Mobile Menu Icon */}
          <button
            onClick={handleToggle}
            className="lg:hidden text-secondary p-1 hover:bg-white/5 rounded-full transition-all focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </header>

      {/* Drawer Overlay (Mobile) */}
      <div
        className={`fixed inset-0 bg-black/60 z-[55] backdrop-blur-sm transition-all duration-300 lg:hidden ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={handleToggle}
      />

      {/* Navigation Drawer (Mobile) */}
      <div
        className={`fixed right-0 top-0 h-full w-80 z-[60] p-8 bg-surface-container-lowest backdrop-blur-3xl border-l border-white/10 shadow-2xl transition-transform duration-500 ease-out lg:hidden ${
          isOpen ? "translate-x-0" : "translate-x-full pointer-events-none"
        }`}
      >
        <div className="flex justify-between items-center mb-12">
          <span className="font-display-hero text-xl font-extrabold bg-gradient-to-br from-secondary to-secondary-container bg-clip-text text-transparent">
            AVSM GROUPS
          </span>
          <button
            onClick={handleToggle}
            className="text-secondary p-1 hover:bg-white/5 rounded-full transition-all focus:outline-none"
          >
            <X size={24} />
          </button>
        </div>

        <nav className="flex flex-col gap-5">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={handleToggle}
              className={`flex items-center py-2 px-3 rounded-lg font-subhead-lg text-[15px] uppercase tracking-wide transition-all ${
                isActive(link.href)
                  ? pathname.startsWith("/gaming")
                    ? "text-on-surface-variant hover:bg-white/5 hover:text-on-surface font-medium underline decoration-[#FF00FF] decoration-2 underline-offset-[6px]"
                    : "bg-secondary-container/20 text-secondary font-bold"
                  : "text-on-surface-variant hover:bg-white/5 hover:text-on-surface font-medium"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        <div className="absolute bottom-10 left-8 right-8">
          <Link
            href="/contact"
            onClick={handleToggle}
            className="block w-full text-center py-4 bg-secondary text-primary-container font-extrabold rounded-xl uppercase tracking-wider text-xs shadow-lg shadow-secondary/20 hover:brightness-110 active:scale-95 transition-all"
          >
            GET A QUOTE
          </Link>
        </div>
      </div>
    </>
  );
}
