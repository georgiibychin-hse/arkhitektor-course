import { NumberedItem } from "@/components/molecules/NumberedItem/NumberedItem";
import styles from "./MemoCard.module.css";

/*
  Организм «Памятка» (Figma 725:13210): правила урока, которые ученик берет в проект.
  Рамка 2 px, скругление 24, поля 40 / 48, ширина 720.
  [заголовок H1] 24 [правила по 16] 24 [примечание Small].
  Та же памятка потом откроется кнопкой «Памятка» в конструкторе.

  Пример: <MemoCard title="Что берем в проект" rules={["…", "…"]} note="…" />
*/

type MemoCardProps = {
  title: string;
  rules: readonly string[];
  note?: string;
  /** Уровень заголовка для экранного диктора: на экране памятки — h1, в поп-апе — h2 */
  level?: 1 | 2;
};

export function MemoCard({ title, rules, note, level = 1 }: MemoCardProps) {
  const Heading = `h${level}` as const;
  return (
    <section className={styles.memo}>
      <Heading className={`t-h1 ${styles.title}`}>{title}</Heading>
      <ol className={styles.rules}>
        {rules.map((rule, i) => (
          <li key={rule}>
            <NumberedItem number={i + 1} type="dark">
              {rule}
            </NumberedItem>
          </li>
        ))}
      </ol>
      {note && <p className={`t-small ${styles.note}`}>{note}</p>}
    </section>
  );
}
