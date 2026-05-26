import Image from "next/image";
import Card from "@/components/Card";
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
            <a href="mailto:asmedberg@gmail.com" className="primaryButton">
              Start A Project →
            </a>
            <a href="#work" className="secondaryButton">
              See My Work
            </a>
          </div>
        </div>
      </section>

      <div className={styles.container}>
        <nav className={styles.nav}>
          <p>Jump To: </p>
          <a href="#work">Work</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
        </nav>
        {/* Select Work */}
        <section id="work">
          <h2 className={styles.sectionTitle}>
            <span className={styles.titleSlash}>{"//"}</span>
            <span>Selected Work</span>
          </h2>
          <div className={styles.projectsList}>
            {[projects[0], projects[2]].map(p => (
              <Card key={p.id}>
                <Card.Thumbnail>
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
                </Card.Thumbnail>
                <Card.Content>
                  <h3 className={styles.projectTitle}>{p.title}</h3>
                  <p className={styles.projectDescription}>{p.description}</p>
                  <div className={styles.tags}>
                    {p.tags.map((tag, i) => (
                      <span key={i} className={styles.tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </Card.Content>
              </Card>
            ))}
            <Link href="/work">See All Work →</Link>
          </div>
        </section>
        {/* Services Section */}
        <section id="services">
          <h2 className={styles.sectionTitle}>
            <span className={styles.titleSlash}>{"//"}</span>
            <span>Services</span>
          </h2>
          <div className={styles.servicesList}>
            <Card>
              <Card.Content>
                <h3 className={styles.servicesTitle}>CMS-driven website</h3>
                <p className={styles.servicesDescription}>
                  Fast, content-managed sites your client can update without touching code.
                </p>
                <div className={styles.tags}>
                  <span className={styles.tag}>Next.js</span>
                  <span className={styles.tag}>Sanity</span>
                </div>
              </Card.Content>
            </Card>
            <Card>
              <Card.Content>
                <h3 className={styles.servicesTitle}>Web apps</h3>
                <p className={styles.servicesDescription}>Custom tools, dashboards, and interactive applications.</p>
                <div className={styles.tags}>
                  <span className={styles.tag}>React</span>
                  <span className={styles.tag}>Node.js</span>
                </div>
              </Card.Content>
            </Card>
            <Card>
              <Card.Content>
                <h3 className={styles.servicesTitle}>E-commerce</h3>
                <p className={styles.servicesDescription}>
                  Online stores built to convert. Custom storefronts or headless setups.
                </p>
                <div className={styles.tags}>
                  <span className={styles.tag}>Stripe</span>
                  <span className={styles.tag}>Shopify</span>
                </div>
              </Card.Content>
            </Card>
            <Card>
              <Card.Content>
                <h3 className={styles.servicesTitle}>Full-stack development</h3>
                <p className={styles.servicesDescription}>
                  API designs, auth, integrations, and everything in between.
                </p>
                <div className={styles.tags}>
                  <span className={styles.tag}>TypeScript</span>
                  <span className={styles.tag}>SQL</span>
                </div>
              </Card.Content>
            </Card>
          </div>
        </section>

        {/* Contact */}
        <section id="contact">
          <h2 className={styles.sectionTitle}>
            <span className={styles.titleSlash}>{"//"}</span>
            <span>Who I Work With</span>
          </h2>
          <div className={styles.clientsList}>
            <Card>
              <Card.Content>
                <h3 className={styles.clientsItemTitle}>Small Businesses</h3>
                <p className={styles.clientsItemDescription}>Local and regional brands.</p>
              </Card.Content>
            </Card>
            <Card>
              <Card.Content>
                <h3 className={styles.clientsItemTitle}>Startups</h3>
                <p className={styles.clientsItemDescription}>Early stage teams.</p>
              </Card.Content>
            </Card>
            <Card>
              <Card.Content>
                <h3 className={styles.clientsItemTitle}>Nonprofits</h3>
                <p className={styles.clientsItemDescription}>Mission driven orgs.</p>
              </Card.Content>
            </Card>
            <Card>
              <Card.Content>
                <h3 className={styles.clientsItemTitle}>Agencies</h3>
                <p className={styles.clientsItemDescription}>Dev support for overflow.</p>
              </Card.Content>
            </Card>
          </div>
        </section>
        <section className={styles.contactSection}>
          <h2 className={styles.contactTitle}>Ready to build something?</h2>
          <p className={styles.contactDescription}>
            Tell me about your project and I&apos;ll get back to you within one business day.
          </p>
          <a href="mailto:asmedberg@gmail.com" className="primaryButton">
            Get in Touch
          </a>
        </section>
      </div>
    </main>
  );
}
