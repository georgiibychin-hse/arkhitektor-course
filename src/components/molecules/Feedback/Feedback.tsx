import type { ReactNode } from "react";
import styles from "./Feedback.module.css";

/*
  Молекула «Отклик» (Figma 725:9498): плашка обратной связи — заголовок и текст.
  hint — «Подсказка» (желтый: уточняющий вопрос или подсказка),
  correct — «Верно» (зеленый), error — «Ошибка» (красный), neutral — «Нейтральный» (серый).

  role="status": экранный диктор прочитает отклик, когда он появится.

  Пример: <Feedback type="hint" title="Почти">Шум тоже учитывали, но…</Feedback>
*/

type FeedbackProps = {
  type: "hint" | "correct" | "error" | "neutral";
  title: string;
  children: ReactNode;
  className?: string;
};

export function Feedback({ type, title, children, className }: FeedbackProps) {
  return (
    <div role="status" className={[styles.feedback, styles[type], className].filter(Boolean).join(" ")}>
      <p className={`t-body-accent ${styles.title}`}>{title}</p>
      <p className={`t-body ${styles.text}`}>{children}</p>
    </div>
  );
}
