"use client";

import { Fragment } from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, Share2, Globe } from "lucide-react";
import { DISPLAY_ADDRESS_LINES, MAPS_DIRECTIONS_URL } from "@/lib/siteConfig";

export default function Footer() {
  const handleShare = (e: React.MouseEvent) => {
    e.preventDefault();
    if (navigator.share) {
      navigator.share({
        title: "AVSM Groups",
        text: "AVSM Groups - Two Worlds. One Vision.",
        url: window.location.origin,
      }).catch(console.error);
    } else {
      navigator.clipboard.writeText(window.location.origin);
      alert("Website URL copied to clipboard!");
    }
  };

  return (
    <footer className="w-full bg-surface-container-lowest border-t border-white/5 pt-12 pb-8 md:pt-24 md:pb-12 z-10 relative">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mb-10 md:mb-20">
        
        {/* Brand & Socials */}
        <div className="space-y-8 lg:col-span-1">
          <Link href="/" className="inline-block">
            <span className="font-display-hero text-2xl font-extrabold text-secondary tracking-wider">
              AVSM GROUPS
            </span>
          </Link>
          <p className="font-body-md text-sm text-on-surface-variant leading-relaxed opacity-70">
            Pioneering excellence across infrastructure and entertainment. We build the foundations of the physical world and the platforms of the digital one.
          </p>
          <div className="flex gap-4">
            <button
              onClick={handleShare}
              className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-secondary hover:text-on-secondary transition-all cursor-pointer"
              title="Share site"
            >
              <Share2 size={18} />
            </button>
            <a
              href="https://www.avsmgroups.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-secondary hover:text-on-secondary transition-all"
              title="Website"
            >
              <Globe size={18} />
            </a>
          </div>
        </div>

        {/* Divisions */}
        <div className="lg:ml-auto">
          <h4 className="font-display-hero text-xs font-bold text-white mb-4 md:mb-8 uppercase tracking-widest">
            Divisions
          </h4>
          <ul className="space-y-3 md:space-y-4 font-body-md text-sm text-on-surface-variant">
            <li>
              <Link href="/construction" className="hover:text-secondary transition-colors">
                AVSM Construction
              </Link>
            </li>
            <li>
              <Link href="/gaming" className="hover:text-secondary transition-colors">
                Gaming Arena
              </Link>
            </li>
            <li>
              <Link href="/real-estate" className="hover:text-secondary transition-colors">
                Real Estate Advisory
              </Link>
            </li>
            <li>
              <Link href="/material-supply" className="hover:text-secondary transition-colors">
                Material Supply
              </Link>
            </li>
            <li>
              <Link href="/renovation" className="hover:text-secondary transition-colors">
                Renovation & Interior
              </Link>
            </li>
          </ul>
        </div>

        {/* Navigation */}
        <div className="lg:ml-auto">
          <h4 className="font-display-hero text-xs font-bold text-white mb-4 md:mb-8 uppercase tracking-widest">
            Navigation
          </h4>
          <ul className="space-y-3 md:space-y-4 font-body-md text-sm text-on-surface-variant">
            <li>
              <Link href="/about" className="hover:text-secondary transition-colors">
                Who We Are
              </Link>
            </li>
            <li>
              <Link href="/construction/packages" className="hover:text-secondary transition-colors">
                Construction Packages
              </Link>
            </li>
            <li>
              <Link href="/projects" className="hover:text-secondary transition-colors">
                Projects Portfolio
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-secondary transition-colors">
                Contact & Forms
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="lg:ml-auto">
          <h4 className="font-display-hero text-xs font-bold text-white mb-4 md:mb-8 uppercase tracking-widest">
            Contact Us
          </h4>
          <ul className="space-y-4 md:space-y-6 font-body-md text-sm text-on-surface-variant">
            <li className="flex gap-4 items-start">
              <Phone size={18} className="text-secondary shrink-0" />
              <a href="tel:+919361704416" className="opacity-80 hover:text-white transition-colors">
                +91 93617 04416
              </a>
            </li>
            <li className="flex gap-4 items-start">
              <Mail size={18} className="text-secondary shrink-0" />
              <a href="mailto:info@avsmgroups.com" className="opacity-80 hover:text-white transition-colors">
                info@avsmgroups.com
              </a>
            </li>
            <li className="flex gap-4 items-start">
              <a
                href={MAPS_DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                title="Open in Google Maps"
                aria-label="Open AVSM Groups location in Google Maps"
                className="flex gap-4 items-start group"
              >
                <MapPin size={18} className="text-secondary shrink-0" />
                <span className="opacity-80 group-hover:text-white transition-colors">
                  <strong>AVSM Groups</strong>
                  {DISPLAY_ADDRESS_LINES.map((line) => (
                    <Fragment key={line}>
                      <br />
                      {line}
                    </Fragment>
                  ))}
                </span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop pt-8 md:pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="font-label-caps text-[10px] text-on-surface-variant uppercase tracking-widest">
          © {new Date().getFullYear()} AVSM Groups. Excellence through Vision.
        </p>
        <div className="flex gap-8 text-[10px] font-label-caps text-on-surface-variant uppercase tracking-widest">
          <Link href="/privacy" className="hover:text-white transition-colors">
            Privacy Policy
          </Link>
          <Link href="/terms" className="hover:text-white transition-colors">
            Terms of Service
          </Link>
        </div>
      </div>
    </footer>
  );
}
