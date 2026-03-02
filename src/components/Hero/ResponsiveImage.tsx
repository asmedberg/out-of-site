"use client";
import { useEffect, useRef } from "react";
import { useMousePos } from "../MousePosProvider";
import styles from "./hero.module.css";

function getValueBetween(start: number, end: number, percentage: number) {
  const amount = percentage / 100;

  return start + (end - start) * amount;
}

export default function ResponsiveImage({ children }: { children: React.ReactNode }) {
  const { x, y } = useMousePos();
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef?.current;

    if (container) {
      const percentY = (y / window.innerHeight) * 100;
      const percentX = (x / window.innerWidth) * 100;
      const xOffset = getValueBetween(12, -4, percentX);
      const yOffset = getValueBetween(8, -8, percentY);

      container.style.setProperty("--x-offset", `${xOffset}`);
      container.style.setProperty("--y-offset", `${yOffset}`);
    }
  }, [x, y]);

  // useEffect(() => {
  //   const container = containerRef?.current;

  //   if (container) {
  //     const percentY = (y / window.innerHeight) * 100;
  //     const newY = getValueBetween(-9, 9, percentY);

  //     const percentX = (x / window.innerWidth) * 100;
  //     const newX = getValueBetween(-9, 9, percentX);

  //     const newZ = getValueBetween(1, -1, (percentY + percentX) / 2);

  //     container.style.transform = `rotateX(${newY}deg) rotateY(${newX}deg) rotateZ(${newZ}deg)`;
  //     // container.style.transform = `rotateX(${newY}deg) rotateY(${newX}deg)`;
  //     // container.style.transform = `rotateZ(${newZ}deg)`;'

  //     const xOffset = getValueBetween(12, -4, percentX);
  //     const yOffset = getValueBetween(8, -8, percentY);

  //     container.style.setProperty("--x-offset", `${xOffset}`);
  //     container.style.setProperty("--y-offset", `${yOffset}`);
  //   }
  // }, [x, y]);

  return (
    <div ref={containerRef} className={styles.image}>
      {children}
    </div>
  );
}
