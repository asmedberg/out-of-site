import styles from "./cta.module.css";

export default function CTA() {
  return (
    <section id="contact" className={styles.ctaSection}>
      <h2 className={styles.ctaTitle}>Let's work together</h2>
      <p className={styles.ctaDescription}>I'm currently available for new opportunities</p>
      <a href="mailto:asmedberg@gmail.com" className={styles.ctaButton}>
        Get in Touch
      </a>
    </section>
  );
}
