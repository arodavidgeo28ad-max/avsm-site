import { Coffee } from "lucide-react";
import styles from "@/app/gaming/gaming.module.css";
import { VENUE_HOURS } from "./data/hours";
import CafeMenu from "./CafeMenu";

export default function GamingCafe() {
  return (
    <section
      id="gaming-cafe"
      className={styles.sectionSurface}
      aria-labelledby="cafe-heading"
    >
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <span className={styles.eyebrow}>
            <span className={styles.eyebrowMarker} aria-hidden="true" />
            AVSM CAFÉ
          </span>
          <h2 id="cafe-heading" className={styles.sectionTitle}>
            SNACKS & BEVERAGES
          </h2>
          <p className={styles.sectionIntro}>
            Order directly inside the arena while you play. All menu items and
            prices match our in-house AVSM Café board.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            {/* Placeholder until real café interior photography is supplied */}
            <div
              className={`${styles.mediaPlaceholderNight} aspect-[4/3]`}
              role="img"
              aria-label="AVSM Café interior photograph placeholder"
            >
              <Coffee
                size={24}
                strokeWidth={1.5}
                aria-hidden="true"
                style={{ color: "var(--ga-cyan)" }}
                className="mb-3"
              />
              <span className={styles.eyebrow}>AVSM CAFÉ</span>
              <span className={styles.smallText}>
                TODO: Add real venue photo of AVSM Café interior
              </span>
            </div>

            <div className={`${styles.panelNight} p-6 space-y-2`}>
              <h3 className={styles.cardTitle}>AVSM GAMING CAFÉ</h3>
              <p className={styles.bodyText}>
                Popcorn, noodles, fries, cheese specials, soup, chips, and chilled
                drinking water served alongside your session.
              </p>
              <p className={styles.smallText}>
                Café hours: <span className="text-[var(--ga-text)]">{VENUE_HOURS.display}</span>
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <CafeMenu />
          </div>
        </div>
      </div>
    </section>
  );
}
