import { Dot } from "@/components/atoms/Dot/Dot";
import styles from "./StepDots.module.css";

/*
  Молекула «Прогресс онбординга» (Figma 728:15412):
  точки по числу шагов (пройденные и текущий — темные) и подпись «Шаг 1 из 3».

  Пример: <StepDots current={2} total={3} />
*/

type StepDotsProps = {
  current: number;
  total: number;
};

export function StepDots({ current, total }: StepDotsProps) {
  return (
    <div className={styles.dots}>
      {Array.from({ length: total }, (_, i) => (
        <Dot key={i} type={i < current ? "accent" : "inactive"} />
      ))}
      <p className={`t-small ${styles.text}`}>
        Шаг {current} из {total}
      </p>
    </div>
  );
}
