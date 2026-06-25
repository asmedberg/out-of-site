import Section from "@/components/Section";
import styles from "./Options.module.css";

export default function Options() {
  return (
    <Section id="existing" theme="tan">
      <Section.Label>Already have a site?</Section.Label>
      <Section.Title>I work with what you&rsquo;ve got.</Section.Title>
      <Section.Desc>
        Whether you want it off your plate entirely or just need extra capacity on an existing project. Both work with
        me.
      </Section.Desc>
      <div className={styles.options}>
        <div className={styles.option}>
          <p className={styles.optionLabel}>A - Full Takeover</p>
          <h3 className={styles.optionTitle}>I take it over completely.</h3>
          <p>
            I take ownership of your existing site end-to-end. I manage migration, audits, modernization, and hosting.
            You hand off the access; I handle everything from there.
          </p>
          <ul className={styles.optionList}>
            <li>
              <span className={styles.marker}>→</span>
              <span>Migration & performance audit</span>
            </li>
            <li>
              <span className={styles.marker}>→</span>
              <span>Managed hosting, backups &amp; updates</span>
            </li>
            <li>
              <span className={styles.marker}>→</span>
              <span>One point of contact for everything</span>
            </li>
          </ul>
          <p className={styles.optionPrice}>Project + hosting from $50/mo</p>
        </div>
        <div className={styles.option}>
          <p className={styles.optionLabel}>B - Hourly Support</p>
          <h3 className={styles.optionTitle}>I work by the hour.</h3>
          <p>
            Already have a developer or a codebase? I work inside your existing project for features, fixes, and
            overflow. Billed hourly, no retainer required.
          </p>
          <ul className={styles.optionList}>
            <li>
              <span className={styles.marker}>→</span>
              <span>Drop into your repo &amp; workflow</span>
            </li>
            <li>
              <span className={styles.marker}>→</span>
              <span>Features, bug fixes &amp; code review</span>
            </li>
            <li>
              <span className={styles.marker}>→</span>
              <span>No long-term commitment</span>
            </li>
          </ul>
          <p className={styles.optionPrice}>From $65/hr</p>
        </div>
      </div>
    </Section>
  );
}
