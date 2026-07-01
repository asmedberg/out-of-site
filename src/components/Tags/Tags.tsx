import styles from "./Tags.module.css";

export default function Tags({ items }: { items: string[] }) {
  return (
    <div className={styles.tagList}>
      {items.map(i => (
        <span key={i} className={styles.tag}>
          {i}
        </span>
      ))}
    </div>
  );
}
