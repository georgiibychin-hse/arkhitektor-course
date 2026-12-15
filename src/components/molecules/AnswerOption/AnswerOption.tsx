"use client";

import { useState } from "react";
import { Radio, type RadioState } from "@/components/atoms/Radio/Radio";
import styles from "./AnswerOption.module.css";

/*
  Молекула «Вариант ответа» (Figma 725:9477): радио + текст, высота 48.
  Состояния: normal — «Обычный» (наведение браузер покажет сам),
  selected — «Выбран», correct — «Верно», wrong — «Неверно», disabled — «Неактивен».
  У «Верно» и «Неверно» справа пометка «✓ Верно» / «✕ Не подходит».

  В Figma выбранные варианты на 4 px ниже (44 вместо 48) из-за рамки 2 px.
  В коде высота всегда 48, чтобы список не «прыгал» при выборе;
  толстая рамка рисуется внутрь.

  "use client" вверху файла: компонент реагирует на мышь,
  поэтому работает в браузере, а не только на сервере.

  Пример:
    <AnswerOption state="wrong" onClick={() => choose(1)}>Так красивее</AnswerOption>
*/

export type AnswerState = "normal" | "selected" | "correct" | "wrong" | "disabled";

type AnswerOptionProps = {
  children: string;
  state?: AnswerState;
  onClick?: () => void;
  /** Свой текст пометки справа вместо «Верно» / «Не подходит» */
  tag?: string;
  className?: string;
};

const defaultTags: Partial<Record<AnswerState, string>> = {
  correct: "✓ Верно",
  wrong: "✕ Не подходит",
};

export function AnswerOption({ children, state = "normal", onClick, tag, className }: AnswerOptionProps) {
  const [hovered, setHovered] = useState(false);
  const clickable = state === "normal";
  const radioState: RadioState = state === "normal" && hovered ? "hover" : state;
  const tagText = tag ?? defaultTags[state];

  return (
    <button
      type="button"
      className={[styles.option, styles[state], className].filter(Boolean).join(" ")}
      onClick={clickable ? onClick : undefined}
      disabled={state === "disabled"}
      aria-pressed={state === "selected" || state === "correct" || state === "wrong"}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <Radio state={radioState} />
      <span className={styles.text}>{children}</span>
      {tagText && <span className={`t-small-accent ${styles.tag}`}>{tagText}</span>}
    </button>
  );
}
