import { NumberBadge } from "@/components/atoms/NumberBadge/NumberBadge";
import styles from "./ReviewItem.module.css";

/*
  Молекула «Пункт разбора» (Figma 725:9570): строка списка точек в теории.
  Плоская: нажимать нужно на точки на картинке, список показывает прогресс.
  closed — «Не открыт» (серый номер в контуре и серое название),
  current — «Сейчас открыт» (темный номер, подпись «Открыто сейчас»),
  done — «Открыт» (зеленый номер, короткий вывод).

  Пример: <ReviewItem number={1} title="Вид" state="done" note="Гостиные и балконы смотрят на Волгу" />
*/

type ReviewItemProps = {
  number: number;
  title: string;
  state: "closed" | "current" | "done";
  /** Подпись под названием у открытых пунктов */
  note?: string;
};

const badgeType = { closed: "outline", current: "dark", done: "green" } as const;

export function ReviewItem({ number, title, state, note }: ReviewItemProps) {
  return (
    <li className={styles.item}>
      <NumberBadge type={badgeType[state]}>{number}</NumberBadge>
      {state === "closed" ? (
        <span className={`t-body ${styles.closedTitle}`}>{title}</span>
      ) : (
        <span className={styles.texts}>
          <span className={`t-body-accent ${styles.title}`}>{title}</span>
          {note && <span className={`t-small ${styles.note}`}>{note}</span>}
        </span>
      )}
    </li>
  );
}
