import styles from "@/app/gaming/gaming.module.css";
import type { ConsoleSetup, SetupId } from "./data/pricing";

interface PricingPanelProps {
  setup: ConsoleSetup;
  onSelectSetup: (setupId: SetupId) => void;
}

export default function PricingPanel({ setup, onSelectSetup }: PricingPanelProps) {
  return (
    <article className={`${styles.panel} p-6 flex flex-col justify-between gap-6`}>
      <div className="space-y-4">
        {/* Placeholder until real venue hardware photography is supplied */}
        <div
          className={`${styles.mediaPlaceholderNight} aspect-[16/10]`}
          role="img"
          aria-label={`${setup.name} station photo placeholder`}
        >
          <span className={styles.eyebrow}>{setup.categoryLabel}</span>
          <span className={styles.smallText}>{setup.imageTodo}</span>
        </div>

        <div className="space-y-1">
          <span className={styles.eyebrow}>
            <span className={styles.eyebrowMarker} aria-hidden="true" />
            {setup.categoryLabel}
          </span>
          <h3 className={styles.cardTitle}>{setup.name}</h3>
          <p className={styles.smallText}>{setup.specsLine}</p>
        </div>

        <table className={styles.tierTable}>
          <caption className="sr-only">{setup.name} session rates</caption>
          <thead>
            <tr>
              <th scope="col">
                {setup.mode === "multiplayer" ? "Players & Duration" : "Duration"}
              </th>
              <th scope="col">Rate</th>
            </tr>
          </thead>
          <tbody>
            {setup.tiers.map((tier) => (
              <tr key={tier.label}>
                <td>{tier.label}</td>
                <td>
                  <span className={styles.priceValue}>{tier.price}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <button
        type="button"
        onClick={() => onSelectSetup(setup.id)}
        className={styles.linkTertiary}
      >
        Enquire about {setup.name}
      </button>
    </article>
  );
}
