import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import About from "@/components/About";
import CTA from "@/components/CTA";
import styles from "./Home.module.css";

export default function Home() {
  return (
    <main>
      <section className={styles.hero}>
        <div className={styles.heroText}>
          <h1 className={styles.heroTitle}>
            <span className={styles.titleAccent}>I stay out of sight.</span>
            <span>Your website doesn&rsquo;t</span>
          </h1>
          <div className={styles.heroDescription}>
            <p>I build fast, polished websites and web apps so your business gets noticed. Not your developer.</p>
            <p>
              Working with small businesses, startups, nonprofits, and agencies that need a reliable dev partner behind
              the scenes.
            </p>
          </div>
          <div className={styles.heroButtons}>
            <a href="mailto:asmedberg@gmail.com" className={styles.primaryButton}>
              Start A Project →
            </a>
            <a href="#work" className={styles.secondaryButton}>
              See My Work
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
      </section>
      <Projects />
      <Skills />
      <About />
      <CTA />
    </main>
  );
}
