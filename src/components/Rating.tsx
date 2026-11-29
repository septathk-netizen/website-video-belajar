import styles from "./Rating.module.css";

export default function Rating({ value, reviews }: { value: number; reviews: number }) {
  const full = Math.floor(value);
  const hasHalf = value - full >= 0.5;

  return (
    <div className={styles.rating} aria-label={`Rating ${value} dari 5, ${reviews} ulasan`}>
      <div className={styles.stars}>
        {Array.from({ length: full }).map((_, i) => (
          <span key={`f${i}`} className={styles.star} />
        ))}
        {hasHalf && <span className={styles.half} />}
        {Array.from({ length: 5 - full - (hasHalf ? 1 : 0) }).map((_, i) => (
          <span key={`e${i}`} className={styles.empty} />
        ))}
      </div>
      <span className={styles.value}>
        {value} ({reviews})
      </span>
    </div>
  );
}
