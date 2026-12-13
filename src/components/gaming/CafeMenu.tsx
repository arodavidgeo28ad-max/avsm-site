import styles from "@/app/gaming/gaming.module.css";
import { CAFE_CATEGORIES } from "./data/cafeMenu";

export default function CafeMenu() {
  return (
    <div>
      <nav aria-label="Café menu categories" className={styles.chipRow}>
        {CAFE_CATEGORIES.map((category) => (
          <a key={category.id} href={`#cafe-${category.id}`} className={styles.chip}>
            {category.name}
          </a>
        ))}
      </nav>

      <div className="space-y-8">
        {CAFE_CATEGORIES.map((category) => (
          <section
            key={category.id}
            id={`cafe-${category.id}`}
            aria-labelledby={`cafe-heading-${category.id}`}
            className="scroll-mt-36 p-6 bg-[var(--ga-night)] border border-[var(--ga-border)] rounded-[4px]"
          >
            <h3 id={`cafe-heading-${category.id}`} className={`${styles.cardTitle} mb-4`}>
              {category.name}
            </h3>

            <dl className="m-0">
              {category.items.map((item) => (
                <div key={item.name} className={styles.menuRow}>
                  <dt className="text-[16px] text-[var(--ga-text)] font-normal m-0">
                    {item.name}
                  </dt>
                  <span className={styles.menuLeader} aria-hidden="true" />
                  <dd className={`${styles.menuPrice} m-0`}>{item.price}</dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </div>
    </div>
  );
}
