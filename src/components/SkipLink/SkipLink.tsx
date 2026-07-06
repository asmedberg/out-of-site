import styles from "./SkipLink.module.css";

export default function SkipLink({ href = "#main-content" }: { href?: string }) {
  return (
    <a href={href} className={styles.skipLink}>
      Skip to content
    </a>
  );
}
