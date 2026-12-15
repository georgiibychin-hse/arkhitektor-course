import Link from "next/link";
import type { ReactNode } from "react";
import { NumberBadge } from "@/components/atoms/NumberBadge/NumberBadge";
import styles from "./MapLessonCard.module.css";

/*
  Организм «Карточка урока на карте» (Figma 731:16040): [номер 36] 16 [название / 4 / подпись] 16 [действие].
  done — «Пройден»: темный номер с ✓, справа ссылка «Пройти еще раз»;
  current — «Текущий»: темная рамка 2, справа кнопка «Начать» / «Продолжить»;
  locked — «Закрыт»: серая, название серое, вместо номера «—».
  Высота всегда 72 (в Figma 74–76 из-за рамок снаружи): рамка рисуется внутрь.

  Пример: <MapLessonCard status="current" number={2} title="Урок 2 · Назначение и план" text="…" action={<Button>Начать</Button>} />
*/

type MapLessonCardProps = {
  status: "done" | "current" | "locked";
  number: number;
  title: string;
  text: string;
  /** Кнопка справа (для текущего урока) */
  action?: ReactNode;
  /** Ссылка справа (для пройденного: «Пройти еще раз») */
  link?: { href: string; label: string };
};

export function MapLessonCard({ status, number, title, text, action, link }: MapLessonCardProps) {
  return (
    <li className={`${styles.card} ${styles[status]}`}>
      {status === "done" ? (
        <NumberBadge size={36} type="dark">
          <span aria-hidden="true">✓</span>
          <span className="visually-hidden">пройден</span>
        </NumberBadge>
      ) : (
        <NumberBadge size={36} type="light">
          {status === "locked" ? (
            <>
              <span aria-hidden="true">—</span>
              <span className="visually-hidden">закрыт</span>
            </>
          ) : (
            number
          )}
        </NumberBadge>
      )}
      <div className={styles.text}>
        <p className={`t-body-accent ${styles.title}`}>{title}</p>
        <p className={`t-small ${styles.note}`}>{text}</p>
      </div>
      {action}
      {link && (
        <Link href={link.href} className={`t-small-accent ${styles.link}`}>
          {link.label}
        </Link>
      )}
    </li>
  );
}
