import type { ReactNode } from "react";
import styles from "./FlowScreen.module.css";

/*
  Шаблон экрана курса: шапка сверху, нижняя панель с кнопками снизу,
  содержимое между ними. На экране 1440×800 все помещается без прокрутки;
  на большом окне нижняя панель остается прижатой к низу.
*/

type FlowScreenProps = {
  header: ReactNode;
  footer: ReactNode;
  children: ReactNode;
  className?: string;
};

export function FlowScreen({ header, footer, children, className }: FlowScreenProps) {
  return (
    <div className={styles.screen}>
      {header}
      <main className={[styles.main, className].filter(Boolean).join(" ")}>{children}</main>
      {footer}
    </div>
  );
}
