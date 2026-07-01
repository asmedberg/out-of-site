import Link from "next/link";
import styles from "./Logo.module.css";

const Icon = () => (
  <svg
    width="30"
    height="30"
    viewBox="0 0 40 40"
    fill="none"
    aria-hidden="true"
    style={{ display: "block", overflow: "visible" }}
  >
    <g transform="rotate(-18 20 20)">
      <ellipse
        cx="20"
        cy="20"
        rx="16"
        ry="7.5"
        style={{ stroke: "var(--accent, #bd6f50)" }}
        strokeWidth="1"
        opacity="0.7"
      ></ellipse>
      <circle r="3.6" cx="0" cy="0" style={{ fill: "var(--accent, #bd6f50)" }}>
        <animateMotion
          dur="6s"
          repeatCount="indefinite"
          path="M 4,20 A 16,7.5 0 1,1 36,20 A 16,7.5 0 1,1 4,20"
        ></animateMotion>
        <animate
          attributeName="opacity"
          dur="6s"
          repeatCount="indefinite"
          values="1;1;0;0"
          keyTimes="0;0.5;0.5;1"
        ></animate>
      </circle>
    </g>
    <circle cx="20" cy="20" r="8" style={{ fill: "var(--heading, #4f6a43)" }}></circle>
    <g transform="rotate(-18 20 20)">
      <circle r="3.6" cx="0" cy="0" style={{ fill: "var(--accent, #bd6f50)" }}>
        <animateMotion
          dur="6s"
          repeatCount="indefinite"
          path="M 4,20 A 16,7.5 0 1,1 36,20 A 16,7.5 0 1,1 4,20"
        ></animateMotion>
        <animate
          attributeName="opacity"
          dur="6s"
          repeatCount="indefinite"
          values="0;0;1;1"
          keyTimes="0;0.5;0.5;1"
        ></animate>
      </circle>
    </g>
  </svg>
);

export default function Logo() {
  return (
    <Link href="/" className={styles.logo}>
      <Icon />
      out of site
    </Link>
  );
}
