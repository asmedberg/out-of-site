import styles from "./Card.module.css";

export default function Card({ children }: { children: React.ReactNode }) {
  return <div className={styles.container}>{children}</div>;
}

function Thumbnail({ children }: { children: React.ReactNode }) {
  return (
    <div className={styles.thumbnail}>
      <div className={styles.media}>{children}</div>
    </div>
  );
}

function Content({ children }: { children: React.ReactNode }) {
  return <div className={styles.content}>{children}</div>;
}

Card.Thumbnail = Thumbnail;
Card.Content = Content;
