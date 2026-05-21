import Image from "next/image";
import styles from "./hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.heroText}>
        <h1 className={styles.heroTitle}>
          Building
          <span className={styles.titleAccent}>Interactive</span>
          <span>Experiences</span>
        </h1>
        <p className={styles.heroDescription}>
          Hi! I&apos;m Adam. Web Developer &amp; Creative Technologist crafting digital experiences at the intersection
          of code and creativity.
        </p>
        <div className={styles.heroButtons}>
          <a href="mailto:asmedberg@gmail.com" className={styles.primaryButton}>
            Let&apos;s Talk →
          </a>
          <a href="#work" className={styles.secondaryButton}>
            View Work
          </a>
        </div>
        <div className={styles.socialLinks}>
          <a href="https://github.com/asmedberg" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href="https://www.linkedin.com/in/asmedberg/" target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href="https://codepen.io/iamsmed" target="_blank" rel="noopener noreferrer">
            CodePen
          </a>
        </div>
      </div>

      <div className={styles.heroImage}>
        <div className={styles.image}>
          <Image
            src="/profile-outside.jpg"
            width="576"
            height="576"
            sizes="(max-width: 768px) 100vw, 576px"
            loading="eager"
            alt="It's me outside a coffee shop."
          />
        </div>
      </div>
    </section>
  );
}
