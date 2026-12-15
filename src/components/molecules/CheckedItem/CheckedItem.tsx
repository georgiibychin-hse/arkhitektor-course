import styles from "./CheckedItem.module.css";

/*
  Молекула «Плашка с отметкой» (Figma «Плашка с отметкой / Найдена»):
  серая плашка с зеленой ✓ и текстом Body. Поля 16, между ✓ и текстом 12, скругление 12.
  Используется для списка найденного.

  Пример: <CheckedItem>Площадка у дороги: во дворе будет шумно</CheckedItem>
*/

export function CheckedItem({ children }: { children: string }) {
  return (
    <li className={styles.item}>
      <span className={`t-small-accent ${styles.mark}`} aria-hidden="true">
        ✓
      </span>
      <span className="t-body">{children}</span>
    </li>
  );
}
