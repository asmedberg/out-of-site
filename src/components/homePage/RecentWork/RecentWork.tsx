import Image from "next/image";
import { projects } from "@/lib/projects";
import Section from "@/components/Section";
import Tags from "@/components/Tags";
import styles from "./RecentWork.module.css";

export default function RecentWork() {
  return (
    <Section id="work">
      <Section.Label>Recent Work</Section.Label>
      <Section.Title>Recent client sites in production.</Section.Title>
      <div className={styles.list}>
        {[projects[0], projects[2], projects[7]].map(w => (
          <div key={w.id} className={styles.work}>
            <div className={styles.workPreview}>
              <Image
                src={w.thumbnail}
                alt={`Screenshot of the ${w.title} website homepage`}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className={styles.image}
              />
            </div>
            <div className={styles.workContent}>
              <h3 className={styles.workTitle}>{w.title}</h3>
              <p className={styles.workDescription}>{w.description}</p>
              <p>
                <a href={w.url} target="_blank" rel="noopener noreferrer">
                  Visit Site {">>"}
                  <span className="hidden"> ({w.title}, opens in a new tab)</span>
                </a>
              </p>
              <Tags items={w.tags} />
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
