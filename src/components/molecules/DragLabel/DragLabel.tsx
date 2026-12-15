import type { ComponentPropsWithRef } from "react";
import styles from "./DragLabel.module.css";

/*
  Молекула «Метка для перетаскивания» (Figma «Метка / … · В наборе / Использована / Поставлена / Верно / Неверно»).
  Высота 32, скругление полное, текст Small accent.
    tray    — «В наборе»: белая с рамкой и значком ⠿ (ее можно взять);
    used    — «Использована»: бледная копия в наборе, метка уже на картинке;
    placed  — «Поставлена»: темная, стоит на месте;
    correct — «Верно»: зеленая с ✓, больше не двигается;
    wrong   — «Неверно»: красная рамка и ✕, ее нужно переставить.
  selected — метку выбрали нажатием и сейчас поставят на место (вместо перетаскивания).

  Сама метка ничего не знает о перетаскивании: обработчики dnd-kit приходят в props.

  Пример: <DragLabel state="tray">Шум</DragLabel>
*/

export type DragLabelState = "tray" | "used" | "placed" | "correct" | "wrong";

type DragLabelProps = ComponentPropsWithRef<"button"> & {
  children: string;
  state: DragLabelState;
  selected?: boolean;
};

const icons: Partial<Record<DragLabelState, string>> = { tray: "⠿", correct: "✓", wrong: "✕" };

export function DragLabel({ children, state, selected = false, className, ...rest }: DragLabelProps) {
  const icon = icons[state];
  return (
    <button
      type="button"
      className={[styles.label, styles[state], selected && styles.selected, className].filter(Boolean).join(" ")}
      {...rest}
    >
      {icon && (
        <span className={styles.icon} aria-hidden="true">
          {icon}
        </span>
      )}
      <span>{children}</span>
    </button>
  );
}
