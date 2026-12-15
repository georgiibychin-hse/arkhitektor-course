import type { ReactNode } from "react";
import styles from "./BottomBar.module.css";

/*
  Организм «Нижняя панель» (онбординг 725:9817, «Низ урока» в уроках): высота 72, линия сверху.
  Кнопки прижаты вправо с шагом 16. note — серая подсказка слева (Small), как в уроках;
  start — кнопка слева вместо подсказки («Назад к теории» на памятке).

  Пример:
    <BottomBar note="Кнопка станет активной, когда выберешь ответ">
      <Button href="…">Дальше</Button>
    </BottomBar>
*/

type BottomBarProps = {
  children: ReactNode;
  note?: ReactNode;
  start?: ReactNode;
};

export function BottomBar({ children, note, start }: BottomBarProps) {
  return (
    <footer className={styles.bar}>
      {start}
      {note && <p className={`t-small ${styles.note}`}>{note}</p>}
      <div className={styles.actions}>{children}</div>
    </footer>
  );
}
