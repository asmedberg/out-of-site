"use client";
import { useMousePos } from "../MousePosProvider";
import styles from "./cursor.module.css";

export default function Cursor() {
  const { x, y } = useMousePos();

  return (
    <div
      className={styles.cursorGlow}
      style={{
        background: `radial-gradient(600px circle at ${x}px ${y}px, rgba(0, 161, 217, 0.15), transparent 40%)`
      }}
    />
  );
}
