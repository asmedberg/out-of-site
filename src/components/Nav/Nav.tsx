import Button from "../Button";
import styles from "./Nav.module.css";

export default function Nav() {
  return (
    <nav className={styles.nav}>
      <ul className={styles.list}>
        <li className={styles.listItem}>
          <a href="#services" className={styles.link}>
            Services
          </a>
        </li>
        <li className={styles.listItem}>
          <a href="#existing" className={styles.link}>
            Existing
          </a>
        </li>
        <li className={styles.listItem}>
          <a href="#work" className={styles.link}>
            Work
          </a>
        </li>
        <li className={styles.listItem}>
          <a href="#faq" className={styles.link}>
            FAQ
          </a>
        </li>
        <li className={styles.listItem}>
          <Button varient="secondary" size="small" href="#contact">
            Contact
          </Button>
        </li>
      </ul>
    </nav>
  );
}
