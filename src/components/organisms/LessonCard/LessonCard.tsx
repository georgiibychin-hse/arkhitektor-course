import { Label } from "@/components/molecules/Label/Label";
import type { LessonInfo } from "@/lib/course";
import styles from "./LessonCard.module.css";

/*
  Организм «Шаг» — карточка урока на пути курса (Figma 731:16207 «Текущий», 731:16220 «Закрыт»).
  Вся карточка — кнопка: по нажатию открывается поп-ап урока.
  [картинка 16 [метка 8 название] 12 [условие 4 статус]] 24 «Подробнее →».
  status:
    current — белая, темная рамка 2, «Начнем с него · 10–15 мин»;
    locked  — серая, «Откроется после урока N».
*/

type LessonCardProps = {
  lesson: LessonInfo;
  status: "current" | "locked";
  /** Подпись статуса, например «Откроется после урока 1» */
  statusText: string;
  onClick: () => void;
};

export function LessonCard({ lesson, status, statusText, onClick }: LessonCardProps) {
  return (
    <button type="button" className={`${styles.card} ${styles[status]}`} onClick={onClick}>
      <span className={styles.content}>
        <span className={styles.imageBox}>
          {/* eslint-disable-next-line @next/next/no-img-element -- векторная иллюстрация из Figma */}
          <img src={lesson.image} alt="" className={styles.image} />
        </span>
        <span className={styles.text}>
          <span className={styles.name}>
            <Label>{lesson.label}</Label>
            <span className={`t-h4 ${styles.title}`}>{lesson.title}</span>
          </span>
          <span className={styles.details}>
            <span className={`t-small ${styles.condition}`}>Условие: {lesson.cardCondition}</span>
            <span className={status === "current" ? `t-small-accent ${styles.title}` : `t-small ${styles.muted}`}>
              {statusText}
            </span>
          </span>
        </span>
      </span>
      <span className={`t-small-accent ${styles.more}`}>Подробнее&nbsp;→</span>
    </button>
  );
}
