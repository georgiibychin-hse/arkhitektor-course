import styles from "./AttemptDots.module.css";

/*
  Молекула «Попытки» (Figma, практика 4): точки 12 через 8 и подпись «Попытка 2 из 3».
  used — сколько попыток уже потрачено (темные точки), остальные светлые.

  Пример: <AttemptDots current={2} used={1} total={3} />
*/

type AttemptDotsProps = {
  current: number;
  used: number;
  total: number;
};

export function AttemptDots({ current, used, total }: AttemptDotsProps) {
  return (
    <div className={styles.row}>
      <span className={styles.dots} aria-hidden="true">
        {Array.from({ length: total }, (_, i) => (
          <span key={i} className={`${styles.dot} ${i < used ? styles.used : ""}`} />
        ))}
      </span>
      <p className={`t-small ${styles.text}`}>
        Попытка {current} из {total}
      </p>
    </div>
  );
}
