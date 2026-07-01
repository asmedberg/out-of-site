import Section from "@/components/Section";
import styles from "./Faq.module.css";

export default function Faq() {
  return (
    <Section id="faq">
      <Section.Label>FAQ</Section.Label>
      <Section.Title>Common questions.</Section.Title>
      <details open={true} className={styles.details}>
        <summary className={styles.question}>What does a website cost?</summary>
        <p className={styles.answer}>
          Most projects start around $2.5k and scale with scope. You get a flat, itemized quote before any work begins.
        </p>
      </details>
      <details open={true} className={styles.details}>
        <summary className={styles.question}>How long does it take?</summary>
        <p className={styles.answer}>
          A typical site runs 3-5 weeks from kickoff to launch, depending on scope and content readiness. Fixed
          deadlines can be accommodated.
        </p>
      </details>
      <details open={true} className={styles.details}>
        <summary className={styles.question}>Can I update the site myself?</summary>
        <p className={styles.answer}>
          Yes. Sites ship with a customized CMS for editing products, posts, and case studies directly. No code
          required.
        </p>
      </details>
      <details open={true} className={styles.details}>
        <summary className={styles.question}>I already have a site. Can you take it over?</summary>
        <p className={styles.answer}>
          Yes. I can migrate and host it for you completely, or work within your existing codebase by the hour.
          Whichever fits the project.
        </p>
      </details>
      <details open={true} className={styles.details}>
        <summary className={styles.question}>Do you only work with Portland businesses?</summary>
        <p className={styles.answer}>
          No. I&rsquo;m based in Portland, OR and work with clients remotely anywhere in the US.
        </p>
      </details>
    </Section>
  );
}
