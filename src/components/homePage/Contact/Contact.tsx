import Button from "@/components/Button";
import Section from "@/components/Section";
import styles from "./Contact.module.css";

export default function Contact() {
  return (
    <Section id="contact" theme="dark">
      <Section.Title>Start a project.</Section.Title>
      <Section.Desc>
        Send a few details about your business and what you need built. I&rsquo;ll reply within one business day with
        next steps.
      </Section.Desc>
      <div className={styles.cta}>
        <Button varient="primary" href="mailto:asmedberg@gmail.com">
          asmedberg@gmail.com
        </Button>
      </div>
    </Section>
  );
}
