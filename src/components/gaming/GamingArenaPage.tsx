"use client";

import { useState } from "react";
import { Clock, MapPin, Phone } from "lucide-react";
import styles from "@/app/gaming/gaming.module.css";
import {
  DISPLAY_ADDRESS_SINGLE_LINE,
  MAPS_DIRECTIONS_URL,
} from "@/lib/siteConfig";
import { GAMING_CONTACT, VENUE_HOURS } from "./data/hours";
import type { SetupId } from "./data/pricing";
import ArenaHighlights from "./ArenaHighlights";
import ConsolePricing from "./ConsolePricing";
import GamingCafe from "./GamingCafe";
import GamingHero from "./GamingHero";
import PlaytimeBooking from "./PlaytimeBooking";

export default function GamingArenaPage() {
  const [selectedSetupId, setSelectedSetupId] = useState<SetupId>("ps5-multiplayer");
  const [selectionVersion, setSelectionVersion] = useState<number>(0);

  function scrollToSection(id: string) {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }

  function handleSelectSetup(setupId: SetupId) {
    setSelectedSetupId(setupId);
    setSelectionVersion((v) => v + 1);
    scrollToSection("book-playtime");
  }

  return (
    <main>
      <GamingHero onBookClick={() => scrollToSection("book-playtime")} />
      <ArenaHighlights />
      <ConsolePricing onSelectSetup={handleSelectSetup} />
      <GamingCafe />
      <PlaytimeBooking
        selectedSetupId={selectedSetupId}
        selectionVersion={selectionVersion}
      />

      {/* Venue Hours & Contact Bar (keeps shared Footer component untouched) */}
      <section
        className={styles.sectionSurface}
        aria-label="AVSM Gaming Arena hours and location"
      >
        <div className={styles.container}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-start gap-3">
              <Clock
                size={20}
                strokeWidth={1.5}
                aria-hidden="true"
                style={{ color: "var(--ga-cyan)" }}
                className="shrink-0 mt-1"
              />
              <div>
                <h3 className={styles.cardTitle}>Opening Hours</h3>
                <p className={styles.smallText}>{VENUE_HOURS.display}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone
                size={20}
                strokeWidth={1.5}
                aria-hidden="true"
                style={{ color: "var(--ga-cyan)" }}
                className="shrink-0 mt-1"
              />
              <div>
                <h3 className={styles.cardTitle}>Enquiry Phone & WhatsApp</h3>
                <a
                  href={GAMING_CONTACT.phoneHref}
                  className={styles.linkTertiary}
                >
                  {GAMING_CONTACT.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin
                size={20}
                strokeWidth={1.5}
                aria-hidden="true"
                style={{ color: "var(--ga-cyan)" }}
                className="shrink-0 mt-1"
              />
              <div>
                <h3 className={styles.cardTitle}>Arena Location</h3>
                <a
                  href={MAPS_DIRECTIONS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.smallText}
                >
                  {DISPLAY_ADDRESS_SINGLE_LINE}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
