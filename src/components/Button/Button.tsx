import styles from "./Button.module.css";

type ButtonProps = {
  varient: "primary" | "secondary";
  href: string;
  size?: "small";
  onClick?: () => void;
  children: React.ReactNode;
};

export default function Button({ varient, href, size, onClick, children }: ButtonProps) {
  return (
    <a
      href={href}
      onClick={onClick}
      className={`${styles.button} ${varient === "primary" ? styles.primary : ""} ${varient === "secondary" ? styles.secondary : ""} ${size === "small" ? styles.small : ""}`.trim()}
    >
      {children}
    </a>
  );
}
