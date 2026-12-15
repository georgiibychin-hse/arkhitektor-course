import { Dot } from "@/components/atoms/Dot/Dot";
import styles from "./Label.module.css";

/*
  Молекула «Метка» (Figma 725:9470): точка + текст Small accent.
  Информационная, без фона и рамки, чтобы не путать с кнопкой.
  normal — «Обычная» (серая), accent — «Акцент» (темная).

  Пример: <Label>Шаг 1 из 4 · Место</Label>
*/

type LabelProps = {
  children: string;
  type?: "normal" | "accent";
  className?: string;
};

export function Label({ children, type = "normal", className }: LabelProps) {
  return (
    <span className={[styles.label, styles[type], className].filter(Boolean).join(" ")}>
      <Dot type={type} />
      <span className="t-small-accent">{children}</span>
    </span>
  );
}
