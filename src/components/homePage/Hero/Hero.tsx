import Section from "@/components/Section";
import Button from "@/components/Button";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <Section id="hero" theme="tan">
      <div className={styles.bgGrid} />
      <div className={styles.subtitle}>
        <Section.Label>Independent Web Developer &ndash; Portland,&nbsp;OR</Section.Label>
        <p className={styles.available}>
          <span className={styles.status}>&nbsp;</span>Available for new projects
        </p>
      </div>
      <h1 className={styles.title}>
        I stay out of sight.
        <br />
        Your website doesn&rsquo;t.
      </h1>
      <div className={styles.description}>
        <p>I build fast, polished websites and web apps so your business gets noticed. Not your developer.</p>
        <p>
          Working with small businesses, startups, nonprofits, and agencies that need a reliable dev partner behind the
          scenes.
        </p>
      </div>
      <div className={styles.buttons}>
        <Button varient="primary" href="#contact">
          Start A Project →
        </Button>
        <Button varient="secondary" href="#work">
          See My Work
        </Button>
      </div>
    </Section>
  );
}
