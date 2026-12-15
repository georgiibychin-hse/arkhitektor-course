import { ProgressBar } from "@/components/atoms/ProgressBar/ProgressBar";
import styles from "./ProgressSegment.module.css";

/*
  Молекула «Сегмент прогресса» (Figma 728:14468 · 728:14472 · 728:14476): полоса 8, под ней через 4 подпись этапа (Caption).
  done — «Пройден», current — «Сейчас», ahead — «Впереди» (подпись серая).
  Ширину задает родитель: в шапке урока пять сегментов делят место поровну.

  Пример: <ProgressSegment state="current">Теория</ProgressSegment>
*/

type ProgressSegmentProps = {
  children: string;
  state: "done" | "current" | "ahead";
};

export function ProgressSegment({ children, state }: ProgressSegmentProps) {
  return (
    <div className={styles.segment}>
      <ProgressBar state={state} />
      <span className={`t-caption ${state === "ahead" ? styles.ahead : styles.text}`}>{children}</span>
    </div>
  );
}
