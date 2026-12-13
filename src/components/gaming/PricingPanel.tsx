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
        <div className="aspect-[16/10] rounded-[4px] border border-[var(--ga-border)] bg-white overflow-hidden flex items-center justify-center p-3">
          <picture className="w-full h-full flex items-center justify-center">
            <source type="image/webp" srcSet={setup.image.webpSrc} />
            <img
              src={setup.image.jpgSrc}
              width={setup.image.width}
              height={setup.image.height}
              loading="lazy"
              decoding="async"
              alt={setup.image.alt}
              className="max-h-full max-w-full w-auto h-auto object-contain"
            />
          </picture>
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
