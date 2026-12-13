import { Gamepad2, Gauge, Snowflake, Armchair } from "lucide-react";
import styles from "@/app/gaming/gaming.module.css";
import { ARENA_HIGHLIGHTS, type HighlightIconName } from "./data/highlights";

function renderHighlightIcon(name: HighlightIconName) {
  const props = {
    size: 24,
    strokeWidth: 1.5,
    "aria-hidden": true as const,
    style: { color: "var(--ga-cyan)" },
  };
  switch (name) {
    case "gamepad":
      return <Gamepad2 {...props} />;
    case "gauge":
      return <Gauge {...props} />;
    case "snowflake":
      return <Snowflake {...props} />;
    case "armchair":
      return <Armchair {...props} />;
  }
}

export default function ArenaHighlights() {
  return (
    <section
      id="arena-highlights"
      className={styles.sectionSurface}
      aria-labelledby="highlights-heading"
    >
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <span className={styles.eyebrow}>
            <span className={styles.eyebrowMarker} aria-hidden="true" />
            VENUE HIGHLIGHTS
          </span>
          <h2 id="highlights-heading" className={styles.sectionTitle}>
            BUILT FOR PLAY
          </h2>
        </div>

        <ul className="grid grid-cols-2 lg:grid-cols-4 border border-[var(--ga-border)] rounded-[4px] bg-[var(--ga-night)]">
          {ARENA_HIGHLIGHTS.map((item, idx) => (
            <li
              key={item.id}
              className={`p-4 md:p-6 space-y-2 border-[var(--ga-border)] ${
                idx % 2 === 0 ? "border-r" : ""
              } ${idx < 2 ? "border-b lg:border-b-0" : ""} ${
                idx < 3 ? "lg:border-r" : "lg:border-r-0"
              }`}
            >
              <div className="mb-3">{renderHighlightIcon(item.icon)}</div>
              <h3 className={styles.cardTitle}>{item.label}</h3>
              <p className={styles.smallText}>{item.descriptor}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
