import { Icon } from "@/components/atoms/Icon/Icon";
import styles from "./ConditionItem.module.css";

/*
  Молекула «Пункт условия» (Figma 725:9554): строка условия заказчика.
  Плоская, без фона и рамки: это текст, а не кнопка.
  [значок 16] 16 [условие Body accent / 4 / пояснение Small].
  icon: dash — пока не решено, check / cross — выполнено / не выполнено.
  muted — серый заголовок: условие другого шага (в поп-апе «Письмо заказчика»).

  Пример: <ConditionItem>Из гостиных вид на реку</ConditionItem>
*/

type ConditionItemProps = {
  children: string;
  note?: string;
  icon?: "dash" | "check" | "cross" | "circle";
  muted?: boolean;
  className?: string;
};

export function ConditionItem({ children, note, icon = "dash", muted = false, className }: ConditionItemProps) {
  return (
    <li className={[styles.item, className].filter(Boolean).join(" ")}>
      <Icon type={icon} />
      <span className={styles.texts}>
        <span className={`t-body-accent ${muted ? styles.titleMuted : styles.title}`}>{children}</span>
        {note && <span className={`t-small ${styles.note}`}>{note}</span>}
      </span>
    </li>
  );
}
