import styles from "./Section.module.css";

type SectionProps = {
  id?: string;
  theme?: "dark" | "tan" | undefined;
  children: React.ReactNode;
};

export default function Section({ id, theme, children }: SectionProps) {
  return (
    <section
      id={id}
      className={`${styles.section} ${theme === "tan" ? styles.tan : ""} ${theme === "dark" ? styles.dark : ""}`.trim()}
    >
      <div className={styles.content}>{children}</div>
    </section>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return <p className={styles.label}>{children}</p>;
}

function Title({ children }: { children: React.ReactNode }) {
  return <h2 className={styles.title}>{children}</h2>;
}

function Desc({ children }: { children: React.ReactNode }) {
  return <p className={styles.desc}>{children}</p>;
}

Section.Label = Label;
Section.Title = Title;
Section.Desc = Desc;
