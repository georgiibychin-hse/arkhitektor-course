import { ConditionItem } from "@/components/molecules/ConditionItem/ConditionItem";
import { CUSTOMER_LETTER } from "@/lib/course";
import styles from "./CustomerLetter.module.css";

/*
  Организм «Письмо заказчика» (Figma 725:9804): задание на весь курс.
  [от кого 4 тема] 24 [приветствие 16 условия по 8 16 подпись].
  Тот же текст будет в поп-апе «Письмо заказчика» в уроках.
*/

export function CustomerLetter({ className }: { className?: string }) {
  const letter = CUSTOMER_LETTER;
  return (
    <article className={[styles.letter, className].filter(Boolean).join(" ")}>
      <div className={styles.sender}>
        <p className={`t-small-accent ${styles.from}`}>{letter.from}</p>
        <p className={`t-small ${styles.muted}`}>{letter.subject}</p>
      </div>
      <div className={styles.body}>
        <p className={`t-body ${styles.intro}`}>{letter.intro}</p>
        <ul className={styles.conditions}>
          {letter.conditions.map((condition) => (
            <ConditionItem key={condition}>{condition}</ConditionItem>
          ))}
        </ul>
        <p className={`t-body ${styles.muted}`}>
          {letter.signature[0]}
          <br />
          {letter.signature[1]}
        </p>
      </div>
    </article>
  );
}
