import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.content}>
        <p>&copy; 2026 Adam Smedberg</p>
        <p>Portland, OR &bull; available for new projects</p>
      </div>
    </footer>
  );
}
