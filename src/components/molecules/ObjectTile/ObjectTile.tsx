import { forwardRef, type ButtonHTMLAttributes } from "react";
import styles from "./ObjectTile.module.css";

/*
  Молекула «Объект в панели» (Figma 728:15807, конструктор): плитка 96 высотой.
  [значок 36 × 24] 8 [название Small accent] 8 [статус Caption: «перетащи» / «✓ стоит»].
  Плитку можно перетащить на участок или нажать — тогда объект встанет на свободное место.
  placed — объект уже на участке (серый фон, зеленый статус).
*/

type ObjectTileProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  name: string;
  status: string;
  placed?: boolean;
  dragging?: boolean;
};

export const ObjectTile = forwardRef<HTMLButtonElement, ObjectTileProps>(function ObjectTile(
  { name, status, placed = false, dragging = false, className, ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      type="button"
      className={[styles.tile, placed && styles.placed, dragging && styles.dragging, className]
        .filter(Boolean)
        .join(" ")}
      {...rest}
    >
      <span className={styles.icon} aria-hidden="true" />
      <span className={`t-small-accent ${styles.name}`}>{name}</span>
      <span className={`t-caption ${styles.status}`}>{status}</span>
    </button>
  );
});
