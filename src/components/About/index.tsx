import styles from "./about.module.css";

export default function About() {
  return (
    <section className={styles.aboutSection}>
      <div className={styles.aboutContent}>
        <h2 className={styles.aboutTitle}>A bit about me</h2>
        <p className={styles.aboutText}>
          I build interactive experiences on the web and beyond. With a background in design and a passion for creative
          technology, I love exploring the intersection of code and creativity. Whether that&apos;s a beautifully
          animated interface or a real-time generative installation.
        </p>
        <p className={styles.aboutText}>
          Currently available for full-time opportunities or freelance projects. Let&apos;s create something amazing
          together.
        </p>
      </div>
    </section>
  );
}
