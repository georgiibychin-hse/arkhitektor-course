import styles from "./ProgressBar.module.css";

/*
  Атом «Полоса» (Figma 726:14144): полоска прогресса высотой 8, скругление 4.
  done — «Пройден» (темная), current — «Сейчас» (серая), ahead — «Впереди» (светлая).
  Ширина берется от родителя (в Figma образец 120), поэтому полоса растягивается
  в сегментах шапки урока.

  Пример: <ProgressBar state="current" />
*/

type ProgressBarProps = {
  state?: "done" | "current" | "ahead";
  className?: string;
};

export function ProgressBar({ state = "ahead", className }: ProgressBarProps) {
  return <div className={[styles.bar, styles[state], className].filter(Boolean).join(" ")} />;
}
