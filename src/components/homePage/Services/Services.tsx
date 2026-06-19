import Section from "@/components/Section";
import Tags from "@/components/Tags";
import styles from "./Services.module.css";

export default function Services() {
  return (
    <Section id="services">
      <Section.Label>Services</Section.Label>
      <Section.Title>Production websites and web apps, built to last.</Section.Title>
      <Section.Desc>
        Modern stack, clean code, and a structured CMS so your team can run the site without me.
      </Section.Desc>
      <div className={styles.list}>
        <div className={styles.service}>
          <div className={styles.serviceName}>
            <span>01</span>
            <h3>Web design &amp; build</h3>
          </div>
          <div>
            <p className={styles.serviceDescription}>
              A custom, responsive site designed, developed, and deployed to production. Built for speed, accessibility,
              and SEO.
            </p>
            <div className={styles.serviceDetails}>
              <Tags items={["HTML & CSS", "React", "Typescript", "PHP"]} />
              <div className={styles.price}>Starting at $3K</div>
            </div>
          </div>
        </div>

        <div className={styles.service}>
          <div className={styles.serviceName}>
            <span>02</span>
            <h3>Content management</h3>
          </div>
          <div>
            <p className={styles.serviceDescription}>
              A structured CMS so you can edit products, case studies, and copy directly — no code, no developer in the
              loop.
            </p>
            <div className={styles.serviceDetails}>
              <Tags items={["Sanity.io", "Wordpress"]} />
              <div className={styles.price}>Built in</div>
            </div>
          </div>
        </div>

        <div className={styles.service}>
          <div className={styles.serviceName}>
            <span>03</span>
            <h3>E-commerce</h3>
          </div>
          <div>
            <p className={styles.serviceDescription}>
              Storefronts and headless commerce with payments, inventory, and a checkout built to convert.
            </p>
            <div className={styles.serviceDetails}>
              <Tags items={["Stripe", "Shopify"]} />
              <div className={styles.price}>Starting at $4K</div>
            </div>
          </div>
        </div>

        <div className={styles.service}>
          <div className={styles.serviceName}>
            <span>04</span>
            <h3>Hosting &amp; maintenance</h3>
          </div>
          <div>
            <p className={styles.serviceDescription}>
              Hosting, backups, dependency updates, uptime monitoring, and fixes on an ongoing plan.
            </p>
            <div className={styles.serviceDetails}>
              <Tags items={["Vercel", "Dreamhost", "GoDaddy"]} />
              <div className={styles.price}>From $50/mo</div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
