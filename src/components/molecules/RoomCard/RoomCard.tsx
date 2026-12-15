import type { ComponentPropsWithRef } from "react";
import styles from "./RoomCard.module.css";

/*
  Молекула «Комната» (Figma «Комната», варианты В наборе / Поставлена / Призрак / Неверно):
  карточка с серым значком и названием, высота 56, поля 16, скругление 12.
    tray    — «В наборе»: белая, ее можно взять;
    placed  — «Поставлена»: серая, лежит в зоне, ее еще можно переложить;
    example — стоит заранее для примера: серая с темной ✓, не двигается;
    correct — после проверки верно: серая с зеленой ✓, не двигается;
    wrong   — после проверки неверно: розовая, красный пунктир и ✕, ее надо переложить.
  wide — карточка в зоне тянется на всю ширину (в наборе — по тексту).
  selected — карточку выбрали нажатием и сейчас положат в зону.

  Пример: <RoomCard state="tray">Спальня</RoomCard>
*/

export type RoomCardState = "tray" | "placed" | "example" | "correct" | "wrong";

type RoomCardProps = ComponentPropsWithRef<"button"> & {
  children: string;
  state: RoomCardState;
  wide?: boolean;
  selected?: boolean;
};

const marks: Partial<Record<RoomCardState, string>> = { example: "✓", correct: "✓", wrong: "✕" };

export function RoomCard({ children, state, wide = false, selected = false, className, ...rest }: RoomCardProps) {
  const mark = marks[state];
  return (
    <button
      type="button"
      className={[styles.card, styles[state], wide && styles.wide, selected && styles.selected, className]
        .filter(Boolean)
        .join(" ")}
      {...rest}
    >
      <span className={styles.icon} aria-hidden="true" />
      <span className="t-body-accent">{children}</span>
      {mark && (
        <span className={`t-small-accent ${styles.mark}`} aria-hidden="true">
          {mark}
        </span>
      )}
    </button>
  );
}
