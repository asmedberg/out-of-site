import { useState, useEffect } from "react";
import styles from "./App.module.css";

function App() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const skills = [
    { category: "Core", items: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Git"] },
    { category: "Frameworks", items: ["Next.js", "ReactRouter", "Node.js", "Express.js"] },
    { category: "CMS & Platforms", items: ["WordPress", "Shopify", "Sanity.io"] },
    { category: "Creative Tech", items: ["Processing", "p5.js", "TouchDesigner", "Python"] },
    { category: "Infrastructure", items: ["AWS", "Supabase", "Vercel"] },
    { category: "Design Tools", items: ["Photoshop", "Illustrator", "InDesign"] }
  ];

  return (
    <div className={styles.container}>
      <div
        className={styles.cursorGlow}
        style={{
          background: `radial-gradient(600px circle at ${mousePos.x}px ${mousePos.y}px, var(--default-one), transparent 40%)`
        }}
      />

      <div className={styles.content}>
        {/* Header */}
        <header className={styles.header}>
          <div className={styles.logo}>
            out-of-<span className={styles.logoAccent}>site</span>
          </div>
          <nav className={styles.nav}>
            <a href="#work">Work</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>
        </header>

        {/* Hero Section */}
        <section className={styles.hero}>
          <div className={styles.heroText}>
            <h1 className={styles.heroTitle}>
              Building
              <span className={styles.titleAccent}>Interactive</span>
              <span>Experiences</span>
            </h1>
            <p className={styles.heroDescription}>
              Web developer & creative technologist crafting digital experiences at the intersection of code and
              creativity.
            </p>
            <div className={styles.heroButtons}>
              <a href="mailto:your@email.com" className={styles.primaryButton}>
                Let's Talk →
              </a>
              <a href="#work" className={styles.secondaryButton}>
                View Work
              </a>
            </div>
            <div className={styles.socialLinks}>
              <a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
              <a href="https://linkedin.com/in/yourusername" target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
              <a href="https://codepen.io/yourusername" target="_blank" rel="noopener noreferrer">
                CodePen
              </a>
            </div>
          </div>

          <div className={styles.heroImage}>
            <div className={styles.imagePlaceholder}>
              <span className={styles.placeholderIcon}>👨‍💻</span>
              <div className={styles.placeholderText}>
                <p>Upload your photo here</p>
              </div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="about" className={styles.skillsSection}>
          <h2 className={styles.sectionTitle}>
            <span className={styles.titleSlash}>//</span> What I Work With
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

        {/* About Section */}
        <section className={styles.aboutSection}>
          <div className={styles.aboutContent}>
            <h2 className={styles.aboutTitle}>A bit about me</h2>
            <p className={styles.aboutText}>
              I build interactive experiences on the web and beyond. With a background in design and a passion for
              creative technology, I love exploring the intersection of code and creativity—whether that's a beautifully
              animated interface or a real-time generative installation.
            </p>
            <p className={styles.aboutText}>
              Currently available for freelance projects and full-time opportunities. Let's create something amazing
              together.
            </p>
          </div>
        </section>

        {/* Contact CTA */}
        <section id="contact" className={styles.ctaSection}>
          <h2 className={styles.ctaTitle}>Let's work together</h2>
          <p className={styles.ctaDescription}>I'm currently available for new opportunities</p>
          <a href="mailto:your@email.com" className={styles.ctaButton}>
            Get in Touch
          </a>
        </section>

        {/* Footer */}
        <footer className={styles.footer}>
          <p>© 2026 out-of-site.com</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
