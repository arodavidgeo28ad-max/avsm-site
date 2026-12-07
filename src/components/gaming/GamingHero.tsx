import styles from "@/app/gaming/gaming.module.css";

interface GamingHeroProps {
  onBookClick: () => void;
}

export default function GamingHero({ onBookClick }: GamingHeroProps) {
  return (
    <section className={styles.sectionNight} aria-labelledby="gaming-hero-heading">
      <div className={styles.container}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className={styles.eyebrow}>
              <span className={styles.eyebrowMarker} aria-hidden="true" />
              AVSM GAMING ARENA
            </span>

            <h1 id="gaming-hero-heading" className={styles.heroTitle}>
              GAME.
              <br />
              COMPETE.
              <br />
              <span className={styles.heroAccentWord}>CONQUER.</span>
            </h1>

            <p className={styles.bodyText}>
              Play PS2 classics, cockpit driving simulators, and 1-to-4 player
              PS4 and PS5 Pro stations in an air-conditioned gaming zone in
              Palayamkottai, Tirunelveli. Refuel between sessions at the in-house
              AVSM Café, open 9:00 AM to 11:00 PM.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <button
                type="button"
                onClick={onBookClick}
                className={`${styles.btnPrimary} ${styles.btnFullMobile}`}
              >
                BOOK YOUR PLAYTIME
              </button>
              <a
                href="#arena-highlights"
                className={`${styles.btnSecondary} ${styles.btnFullMobile}`}
              >
                EXPLORE ARENA
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className={styles.mediaFrame}>
              <picture>
                <source
                  type="image/webp"
                  srcSet="/images/gaming/arena-hero-640.webp 640w, /images/gaming/arena-hero-1024.webp 1024w"
                  sizes="(max-width: 1023px) 100vw, 50vw"
                />
                <img
                  src="/images/gaming/arena-hero-1024.jpg"
                  srcSet="/images/gaming/arena-hero-640.jpg 640w, /images/gaming/arena-hero-1024.jpg 1024w"
                  sizes="(max-width: 1023px) 100vw, 50vw"
                  width={1024}
                  height={576}
                  fetchPriority="high"
                  decoding="async"
                  alt="Interior of AVSM Gaming Arena showing players seated on couches and gaming chairs in front of wall-mounted screens under magenta and cyan ceiling lighting with an AVSM Gaming Arena wall sign"
                  className="w-full h-auto block object-cover aspect-video"
                />
              </picture>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
