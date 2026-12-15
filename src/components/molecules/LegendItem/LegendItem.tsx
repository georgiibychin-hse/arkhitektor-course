import styles from "./LegendItem.module.css";

/*
  Молекула «Пункт легенды» (Figma 725:10354, экран 03): рамка, заголовок и пояснение.
  Пример: <LegendItem title="Улица сверху">Там шумно…</LegendItem>
*/

type LegendItemProps = {
  title: string;
  children: string;
};

export function LegendItem({ title, children }: LegendItemProps) {
  return (
    <li className={styles.item}>
      <p className={`t-body-accent ${styles.title}`}>{title}</p>
      <p className={`t-small ${styles.text}`}>{children}</p>
    </li>
  );
}
