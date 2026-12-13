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
            <div className={styles.mediaFrame}>
              <picture>
                <source
                  type="image/webp"
                  srcSet="/images/gaming/avsm-cafe-640.webp 640w, /images/gaming/avsm-cafe-1200.webp 1200w"
                  sizes="(max-width: 1023px) 100vw, 42vw"
                />
                <img
                  src="/images/gaming/avsm-cafe-1200.jpg"
                  srcSet="/images/gaming/avsm-cafe-640.jpg 640w, /images/gaming/avsm-cafe-1200.jpg 1200w"
                  sizes="(max-width: 1023px) 100vw, 42vw"
                  width={1200}
                  height={900}
                  loading="lazy"
                  decoding="async"
                  alt="AVSM Café counter inside the gaming arena with an induction pan, stacked cup noodles, soup and snack packs, bowls, and players at gaming screens in the background"
                  className="w-full h-auto block object-cover aspect-[4/3]"
                />
              </picture>
            </div>

            <div className={`${styles.panelNight} p-6 space-y-2`}>
              <h3 className={styles.cardTitle}>AVSM GAMING CAFÉ</h3>
              <p className={styles.bodyText}>
                Popcorn, noodles, fries, cheese specials, soup, chips, and chilled
                drinking water served alongside your session.
              </p>
              <p className={styles.smallText}>
                Café hours:{" "}
                <span className="text-[var(--ga-text)]">{VENUE_HOURS.display}</span>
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
