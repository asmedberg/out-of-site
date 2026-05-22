import Image from "next/image";
import CTA from "@/components/CTA";
import { projects } from "@/lib/projects";
import styles from "./Home.module.css";
import Link from "next/link";

export default function Home() {
  return (
    <main className={styles.main}>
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
      <section id="work">
        <div className={styles.projectsHeader}>
          <h2 className={styles.sectionTitle}>
            <span className={styles.titleSlash}>{"//"}</span> Selected Work
          </h2>
        </div>
        <div className={styles.projectsList}>
          {[projects[0], projects[2]].map(p => (
            <div key={p.id} className={styles.card}>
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
                <div className={styles.tags}>
                  {p.tags.map((tag, i) => (
                    <span key={i} className={styles.tag}>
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

      {/* Services Section */}
      <section id="services">
        <div className={styles.servicesList}>
          <div className={styles.card}>
            <div className={styles.cardContent}>
              <h3 className={styles.servicesTitle}>CMS-driven website</h3>
              <p className={styles.servicesDescription}>
                Fast, content-managed sites your client can update without touching code.
              </p>
              <div className={styles.tags}>
                <span className={styles.tag}>Next.js</span>
                <span className={styles.tag}>Sanity</span>
              </div>
            </div>
          </div>

          <div className={styles.card}>
            <div className={styles.cardContent}>
              <h3 className={styles.servicesTitle}>Web apps</h3>
              <p className={styles.servicesDescription}>Custom tools, dashboards, and interactive applications.</p>
              <div className={styles.tags}>
                <span className={styles.tag}>React</span>
                <span className={styles.tag}>Node.js</span>
              </div>
            </div>
          </div>

          <div className={styles.card}>
            <div className={styles.cardContent}>
              <h3 className={styles.servicesTitle}>E-commerce</h3>
              <p className={styles.servicesDescription}>
                Online stores built to convert. Custom storefronts or headless setups.
              </p>
              <div className={styles.tags}>
                <span className={styles.tag}>Stripe</span>
                <span className={styles.tag}>Shopify</span>
              </div>
            </div>
          </div>

          <div className={styles.card}>
            <div className={styles.cardContent}>
              <h3 className={styles.servicesTitle}>Full-stack development</h3>
              <p className={styles.servicesDescription}>API designs, auth, integrations, and everything in between.</p>
              <div className={styles.tags}>
                <span className={styles.tag}>TypeScript</span>
                <span className={styles.tag}>SQL</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTA />
    </main>
  );
}
