import { Icon } from "@/components/atoms/Icon/Icon";
import styles from "./ConditionCheck.module.css";

/*
  Молекула «Условие в панели» (Figma 728:15591, панель условий конструктора):
  [значок 16] 12 [текст Body]. ○ — еще не проверено, ✓ — выполнено, ✕ — нет (текст становится жирным).
  Строка всегда 24, чтобы панель не «прыгала» (в Figma у ✕ строка 16).

  Пример: <ConditionCheck state="fail">Тихий двор</ConditionCheck>
*/

type ConditionCheckProps = {
  children: string;
  state: "pending" | "ok" | "fail";
};

const ICON = { pending: "circle", ok: "check", fail: "cross" } as const;
const SPOKEN = { pending: "пока не проверено", ok: "выполнено", fail: "не выполнено" } as const;

export function ConditionCheck({ children, state }: ConditionCheckProps) {
  return (
    <li className={`${styles.item} ${state === "fail" ? styles.fail : ""}`}>
      <Icon type={ICON[state]} />
      <span className={styles.text}>
        {children}
        <span className="visually-hidden">: {SPOKEN[state]}</span>
      </span>
    </li>
  );
}
