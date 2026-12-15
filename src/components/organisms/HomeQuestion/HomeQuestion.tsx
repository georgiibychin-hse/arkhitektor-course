"use client";

import { useState } from "react";
import { Button } from "@/components/atoms/Button/Button";
import { AnswerOption, type AnswerState } from "@/components/molecules/AnswerOption/AnswerOption";
import { Feedback } from "@/components/molecules/Feedback/Feedback";
import { resumeHref, useProgress } from "@/lib/progress";
import styles from "./HomeQuestion.module.css";

/*
  Организм «Вопрос на главной» (Figma 725:9632) — пробный вопрос «Попробуй сразу».
  Состояния из Figma:
    «До ответа»  — все варианты доступны;
    «Верно»      — выбранный зеленый, остальные неактивны, зеленый отклик;
    «Почти · …»  — выбранный красный, остальные можно выбрать еще раз, желтый отклик.
  Неверный ответ не наказывается: отклик желтый «Почти», а не красный.
  Под откликом — кнопка в курс.

  Тексты вариантов и откликов передаются снаружи (они лежат на странице главной).
*/

export type QuestionOption = {
  text: string;
  correct?: boolean;
  /** Ответ именно на этот вариант */
  feedback: string;
};

type HomeQuestionProps = {
  options: QuestionOption[];
  /** Куда ведет кнопка под откликом. По умолчанию — туда, где ученик остановился */
  continueHref?: string;
  continueLabel?: string;
};

const captions = {
  before: "Выбери вариант — получишь короткий ответ именно на него",
  correct: "Ответ засчитан",
  wrong: "Можно выбрать еще раз",
};

export function HomeQuestion({ options, continueHref, continueLabel = "Продолжить в курсе" }: HomeQuestionProps) {
  const [chosen, setChosen] = useState<number | null>(null);
  const progress = useProgress();
  const chosenOption = chosen === null ? null : options[chosen];
  const status = chosenOption === null ? "before" : chosenOption.correct ? "correct" : "wrong";

  function stateOf(index: number): AnswerState {
    if (status === "before") return "normal";
    if (index === chosen) return status === "correct" ? "correct" : "wrong";
    return status === "correct" ? "disabled" : "normal";
  }

  return (
    <div className={styles.question}>
      <div className={styles.choice}>
        <p className={`t-body ${styles.caption}`}>{captions[status]}</p>
        <div className={styles.options}>
          {options.map((option, index) => (
            <AnswerOption key={option.text} state={stateOf(index)} onClick={() => setChosen(index)}>
              {option.text}
            </AnswerOption>
          ))}
        </div>
      </div>

      {chosenOption && (
        <div className={styles.answer}>
          <Feedback
            type={chosenOption.correct ? "correct" : "hint"}
            title={chosenOption.correct ? "Верно!" : "Почти"}
          >
            {chosenOption.feedback}
          </Feedback>
          <Button href={continueHref ?? resumeHref(progress)}>{continueLabel}</Button>
        </div>
      )}
    </div>
  );
}
