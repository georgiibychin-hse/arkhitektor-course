import type { ComponentPropsWithRef } from "react";
import styles from "./LabelSlot.module.css";

/*
  Молекула «Место для метки» (Figma «Место для метки / Сверху / Слева / …»):
  пунктирная капсула 96 × 40 с плюсом. Сюда ставят метку.
  active — над местом сейчас держат метку (или метка выбрана нажатием): место подсвечивается.
  В Figma 90 × 37,5 из-за масштаба картинки — в коде 96 × 40.

  Пример: <LabelSlot aria-label="Место сверху" onClick={…} />
*/

type LabelSlotProps = ComponentPropsWithRef<"button"> & {
  active?: boolean;
};

export function LabelSlot({ active = false, className, ...rest }: LabelSlotProps) {
  return (
    <button
      type="button"
      className={[styles.slot, active && styles.active, className].filter(Boolean).join(" ")}
      {...rest}
    >
      <span aria-hidden="true">+</span>
    </button>
  );
}
