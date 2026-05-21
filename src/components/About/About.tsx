import styles from "./About.module.css";

export default function About() {
  return (
    <section className={styles.aboutSection}>
      <div className={styles.aboutContent}>
        <h2 className={styles.aboutTitle}>A bit about me</h2>
        <p className={styles.aboutText}>
          I&apos;m a front end web developer based in Portland, OR with 5+ years of experience building production web
          apps, interactive installations, and full-stack platforms. I have a background in design and a genuine love
          for creative coding. Whether that&apos;s a real-time generative experience, a polished animated interface, or
          a well-crafted e-commerce build.
        </p>

        <p className={styles.aboutText}>
          I&apos;ve spent most of my career in the events industry, shipping projects for clients like adidas, Daimler
          Truck North America, and KinderCare using React, Next.js, TypeScript, and whatever else the project calls for.
        </p>

        <p className={styles.aboutText}>
          Currently open to full-time opportunities and freelance projects. If you have something interesting in mind,
          let&apos;s talk.
        </p>
      </div>
    </section>
  );
}
