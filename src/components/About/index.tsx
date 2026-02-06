import styles from "./about.module.css";

export default function About() {
  return (
    <section className={styles.aboutSection}>
      <div className={styles.aboutContent}>
        <h2 className={styles.aboutTitle}>A bit about me</h2>
        <p className={styles.aboutText}>
          I build interactive experiences on the web and beyond. With a background in design and a passion for creative
          technology, I love exploring the intersection of code and creativity—whether that's a beautifully animated
          interface or a real-time generative installation.
        </p>
        <p className={styles.aboutText}>
          Currently available for freelance projects and full-time opportunities. Let's create something amazing
          together.
        </p>
      </div>
    </section>
  );
}
