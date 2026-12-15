import type { ReactNode } from "react";
import styles from "./BottomBar.module.css";

/*
  Организм «Нижняя панель» (Figma 725:9817): высота 72, линия сверху,
  кнопки прижаты вправо с шагом 16.

  Пример:
    <BottomBar>
      <Button variant="secondary" href="…">Назад</Button>
      <Button href="…">Дальше</Button>
    </BottomBar>
*/

export function BottomBar({ children }: { children: ReactNode }) {
  return <footer className={styles.bar}>{children}</footer>;
}
