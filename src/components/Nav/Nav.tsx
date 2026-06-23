"use client";
import { useState, useEffect } from "react";
import Button from "../Button";
import styles from "./Nav.module.css";

export default function Nav() {
  const [open, setOpen] = useState<boolean>(false);

  // remove scroll from body when menu is open
  useEffect(() => {
    const body = document.body;

    if (open) {
      Object.assign(body.style, {
        position: "fixed",
        width: "100%",
        height: "100%",
        overflow: "hidden"
      });
    } else {
      body.removeAttribute("style");
    }
  }, [open]);

  // closes menu if screen size toggles from mobile to desktop
  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      if (open) {
        if (width > 608) {
          setOpen(false);
        }
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [open]);

  return (
    <nav className={styles.nav}>
      <button onClick={() => setOpen(!open)} className={`${styles.button} ${open ? styles.open : ""}`.trim()}>
        <span>&nbsp;</span>
        <span>&nbsp;</span>
        <span>&nbsp;</span>
      </button>
      <div className={`${styles.container} ${open ? styles.open : ""}`.trim()}>
        <ul className={styles.list}>
          <li className={styles.listItem}>
            <a href="#services" onClick={() => setOpen(false)} className={styles.link}>
              Services
            </a>
          </li>
          <li className={styles.listItem}>
            <a href="#existing" onClick={() => setOpen(false)} className={styles.link}>
              Existing
            </a>
          </li>
          <li className={styles.listItem}>
            <a href="#work" onClick={() => setOpen(false)} className={styles.link}>
              Work
            </a>
          </li>
          <li className={styles.listItem}>
            <a href="#faq" onClick={() => setOpen(false)} className={styles.link}>
              FAQ
            </a>
          </li>
          <li className={styles.listItem}>
            <Button varient="primary" onClick={() => setOpen(false)} size="small" href="#contact">
              Contact
            </Button>
          </li>
        </ul>
      </div>
    </nav>
  );
}
