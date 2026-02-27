import { Analytics } from "@vercel/analytics/react";
import MousePosProvider from "./components/MousePosProvider";
import Cursor from "./components/Cursor";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import About from "./components/About";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
import styles from "./App.module.css";

function App() {
  return (
    <MousePosProvider>
      <div className={styles.container}>
        <Cursor />
        <div className={styles.content}>
          <Header />
          <Hero />
          <Projects />
          <Skills />
          <About />
          <CTA />
          <Footer />
        </div>
        <Analytics />
      </div>
    </MousePosProvider>
  );
}

export default App;
