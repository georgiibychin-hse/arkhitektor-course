import type { ReactNode } from "react";
import styles from "./NumberBadge.module.css";

/*
  Атом «Номер» (Figma 726:14160): круглый номер шага или пункта.
  Варианты из Figma:
    size 28: outline — «Контур», green — «Зеленый», dark — «Темный»
    size 36: light — «Светлый», dark — «Темный»

  Пример: <NumberBadge size={36} type="light">1</NumberBadge>
*/

type NumberBadgeProps =
  | { size?: 28; type?: "outline" | "green" | "dark"; children: ReactNode; className?: string }
  | { size: 36; type?: "light" | "dark"; children: ReactNode; className?: string };

export function NumberBadge({ size = 28, type = "outline", children, className }: NumberBadgeProps) {
  const classes = [styles.badge, styles[`s${size}`], styles[`${type}${size}`], className]
    .filter(Boolean)
    .join(" ");
  return <span className={classes}>{children}</span>;
}
