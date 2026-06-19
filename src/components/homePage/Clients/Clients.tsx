import Section from "@/components/Section";
import styles from "./Clients.module.css";

export default function Clients() {
  return (
    <Section id="clients">
      <Section.Label>Who I Work With</Section.Label>
      <Section.Title>Small businesses that need a website handled, not a second job.</Section.Title>
      <div className={styles.list}>
        <div className={styles.listItem}>
          <h3 className={styles.listItemTitle}>Small Businesses</h3>
          <p className={styles.listItemDescription}>
            Local and regional shops, studios, and services with a real address.
          </p>
        </div>
        <div className={styles.listItem}>
          <h3 className={styles.listItemTitle}>Online shops</h3>
          <p className={styles.listItemDescription}>Makers and brands selling direct to customers.</p>
        </div>
        <div className={styles.listItem}>
          <h3 className={styles.listItemTitle}>Small Teams</h3>
          <p className={styles.listItemDescription}>Startups and agencies that need a hand behind the scenes.</p>
        </div>
        <div className={styles.listItem}>
          <h3 className={styles.listItemTitle}>Service Pros</h3>
          <p className={styles.listItemDescription}>Bookings, quotes, and getting found on Google.</p>
        </div>
      </div>
    </Section>
  );
}
