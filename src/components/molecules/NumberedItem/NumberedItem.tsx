import type { ReactNode } from "react";
import { NumberBadge } from "@/components/atoms/NumberBadge/NumberBadge";
import styles from "./NumberedItem.module.css";

/*
  Молекула «Пункт с номером» (Figma 728:15737): номер 36 + текст, шаг 16.
  light — «Светлый»: белый номер и текст Lead (как на главной, «Как это устроено»);
  dark — «Темный»: темный номер и текст H4.
  Высота пункта в Figma 56 (две строки Lead), поэтому короткий пункт тоже занимает 56.

  Пример: <NumberedItem number={1}>Задание от заказчика — как у настоящего архитектора</NumberedItem>
*/

type NumberedItemProps = {
  number: number;
  children: ReactNode;
  type?: "light" | "dark";
  className?: string;
};

export function NumberedItem({ number, children, type = "light", className }: NumberedItemProps) {
  return (
    <div className={[styles.item, className].filter(Boolean).join(" ")}>
      <NumberBadge size={36} type={type}>
        {number}
      </NumberBadge>
      <p className={type === "light" ? `t-lead ${styles.lightText}` : `t-h4 ${styles.darkText}`}>
        {children}
      </p>
    </div>
  );
}
