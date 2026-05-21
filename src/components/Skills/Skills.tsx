import { skills } from "../../lib/skills";
import styles from "./Skills.module.css";

export default function Skills() {
  return (
    <section id="about" className={styles.skillsSection}>
      <h2 className={styles.sectionTitle}>
        <span className={styles.titleSlash}>{"//"}</span> What I Work With
      </h2>
      <div className={styles.skillsGrid}>
        {skills.map((skillGroup, idx) => (
          <div key={idx} className={styles.skillCard}>
            <h3 className={styles.skillCategory}>{skillGroup.category}</h3>
            <div className={styles.skillTags}>
              {skillGroup.items.map((skill, i) => (
                <span key={i} className={styles.skillTag}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
