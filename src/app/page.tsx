import Image from "next/image";
import Skills from "@/components/Skills";
import About from "@/components/About";
import CTA from "@/components/CTA";
import { projects } from "@/lib/projects";
import styles from "./Home.module.css";
import Link from "next/link";

export default function Home() {
  return (
    <main>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroText}>
          <h1 className={styles.heroTitle}>
            <span className={styles.titleAccent}>I stay out of sight.</span>
            <span>Your website doesn&rsquo;t</span>
          </h1>
          <div className={styles.heroDescription}>
            <p>I build fast, polished websites and web apps so your business gets noticed. Not your developer.</p>
            <p>
              Working with small businesses, startups, nonprofits, and agencies that need a reliable dev partner behind
              the scenes.
            </p>
          </div>
          <div className={styles.heroButtons}>
            <a href="mailto:asmedberg@gmail.com" className={styles.primaryButton}>
              Start A Project →
            </a>
            <a href="#work" className={styles.secondaryButton}>
              See My Work
            </a>
          </div>
        </div>
      </section>
      {/* Select Work */}
      <section id="work" className={styles.projectsSection}>
        <div className={styles.projectsHeader}>
          <h2 className={styles.sectionTitle}>
            <span className={styles.titleSlash}>{"//"}</span> Selected Work
          </h2>
        </div>
        <div className={styles.projectsList}>
          {[projects[0], projects[2]].map(p => (
            <div key={p.id} className={styles.projectCard}>
              <div className={styles.projectThumbnail}>
                <span className={styles.projectMedia}>
                  {p.video ? (
                    <video
                      src={p.video}
                      className={styles.projectVideo}
                      playsInline={true}
                      autoPlay={true}
                      loop={true}
                      muted={true}
                      controls={false}
                    />
                  ) : (
                    <Image
                      src={p.thumbnail}
                      alt="Project Thumbnail"
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className={styles.projectImage}
                    />
                  )}
                </span>
                <div className={styles.projectOverlay}>
                  <span>View Details</span>
                </div>
              </div>
              <div className={styles.projectInfo}>
                <h3 className={styles.projectTitle}>{p.title}</h3>
                <p className={styles.projectDescription}>{p.description}</p>
                <div className={styles.projectTags}>
                  {p.tags.map((tag, i) => (
                    <span key={i} className={styles.projectTag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
          <Link href="/work">See All Work →</Link>
        </div>
      </section>
      <Skills />
      <About />
      <CTA />
    </main>
  );
}
