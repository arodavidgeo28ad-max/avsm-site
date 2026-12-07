import styles from "@/app/gaming/gaming.module.css";
import { CONSOLE_SETUPS, type SetupId } from "./data/pricing";
import PricingPanel from "./PricingPanel";

interface ConsolePricingProps {
  onSelectSetup: (setupId: SetupId) => void;
}

export default function ConsolePricing({ onSelectSetup }: ConsolePricingProps) {
  return (
    <section
      id="console-pricing"
      className={styles.sectionNight}
      aria-labelledby="pricing-heading"
    >
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <span className={styles.eyebrow}>
            <span className={styles.eyebrowMarker} aria-hidden="true" />
            CONSOLE LINEUP & RATES
          </span>
          <h2 id="pricing-heading" className={styles.sectionTitle}>
            CONSOLE SETUPS & PRICING
          </h2>
          <p className={styles.sectionIntro}>
            All individual session rates across PS2, PS4 Driving Simulator, PS4
            Multiplayer, and PS5 Pro Multiplayer stations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {CONSOLE_SETUPS.map((setup) => (
            <PricingPanel
              key={setup.id}
              setup={setup}
              onSelectSetup={onSelectSetup}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
