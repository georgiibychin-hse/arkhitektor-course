"use client";

import { Button } from "@/components/atoms/Button/Button";
import { AnswerOption, type AnswerState } from "@/components/molecules/AnswerOption/AnswerOption";
import { AttemptDots } from "@/components/molecules/AttemptDots/AttemptDots";
import { BlockHeader } from "@/components/molecules/BlockHeader/BlockHeader";
import { ReturnNote } from "@/components/organisms/ReturnNote/ReturnNote";
import { Feedback } from "@/components/molecules/Feedback/Feedback";
import { BottomBar } from "@/components/organisms/BottomBar/BottomBar";
import { LessonHeader } from "@/components/organisms/LessonHeader/LessonHeader";
import { FlowScreen } from "@/components/templates/FlowScreen/FlowScreen";
import { LESSON_1 } from "@/lib/lessons/lesson1";
import { markCompleted, saveAnswer, useProgress } from "@/lib/progress";
import { hrefOf } from "@/lib/routes";
import { TrackVisit } from "@/lib/TrackVisit";
import { tp } from "@/lib/typograph";
import styles from "./practice4.module.css";

/*
  Практика 4 «Куда повернуть окна классов?» (11–15). Вопрос с вариантами, ответ проверяется сразу.
  Три попытки. Неверный вариант краснеет «✕ Не подходит» и больше не нажимается.
    1-я ошибка — уточняющий вопрос, 2-я — подсказка (из теории),
    3-я — курс показывает верный ответ с объяснением, кнопка «Понятно, дальше».
  Верный ответ — зеленый «✓ Верно», короткое подтверждение и «Дальше».

  Все хранится в прогрессе (answers["lesson1-practice-4"]): список выбранных вариантов по порядку.
*/

const ANSWER_KEY = "lesson1-practice-4";
const practice = LESSON_1.practice4;
const CORRECT = practice.options.findIndex((o) => o.correct);

export function Practice4Screen() {
  const progress = useProgress();
  const saved = progress?.answers[ANSWER_KEY];
  const picks: number[] = Array.isArray(saved) ? saved.filter((i) => typeof i === "number" && practice.options[i]) : [];

  const solved = picks.includes(CORRECT);
  const errors = picks.filter((i) => i !== CORRECT).length;
  const revealed = !solved && errors >= practice.attempts;
  const done = solved || revealed;

  function pick(i: number) {
    if (done || picks.includes(i)) return;
    const next = [...picks, i];
    saveAnswer(ANSWER_KEY, next);
    const nextErrors = next.filter((n) => n !== CORRECT).length;
    if (i === CORRECT || nextErrors >= practice.attempts) markCompleted("lesson1-practice-4");
  }

  function optionState(i: number): AnswerState {
    if (picks.includes(i)) return i === CORRECT ? "correct" : "wrong";
    if (revealed && i === CORRECT) return "correct";
    if (done) return "disabled";
    return "normal";
  }

  let feedback: { type: "hint" | "correct"; title: string; text: string } | null = null;
  if (solved) feedback = { type: "correct", ...practice.success };
  else if (revealed) feedback = { type: "correct", ...practice.answer };
  else if (errors === 1) feedback = { type: "hint", ...practice.question };
  else if (errors === 2) feedback = { type: "hint", ...practice.clue };

  const footnote = solved
    ? practice.footnotes.solved
    : revealed
      ? practice.footnotes.revealed
      : errors === 0
        ? practice.footnotes.start
        : errors === 1
          ? practice.footnotes.afterFirst
          : practice.footnotes.afterSecond;

  // «Попытка N из 3»: номер текущей (или последней) попытки
  const current = Math.min(done ? picks.length : picks.length + 1, practice.attempts);

  return (
    <FlowScreen
      header={<LessonHeader title={LESSON_1.title} step={LESSON_1.step} stage="Практика" />}
      footer={
        <BottomBar note={tp(footnote)}>
          {done && (
            <Button href={hrefOf("lesson1-project")}>{revealed ? practice.nextAfterAnswer : practice.next}</Button>
          )}
        </BottomBar>
      }
    >
      <TrackVisit id="lesson1-practice-4" />
      <div className={styles.row}>
        {/* Схема: школа между дорогой и парком */}
        {/* eslint-disable-next-line @next/next/no-img-element -- статичная схема из Figma */}
        <img
          className={styles.scheme}
          src="/schemes/lesson-1-practice-4.svg"
          alt={tp(practice.imageAlt)}
          width={584}
          height={600}
        />

        <div className={styles.panel}>

          <ReturnNote id="lesson1-practice-4" hidden={Boolean(feedback)} />
          <BlockHeader size="h2" level={1} eyebrow={practice.eyebrow} title={practice.title} description={tp(practice.description)} />

          <AttemptDots current={current} used={errors} total={practice.attempts} />

          <div className={styles.options} role="group" aria-label="Варианты ответа">
            {practice.options.map((o, i) => (
              <AnswerOption key={o.text} state={optionState(i)} onClick={() => pick(i)}>
                {tp(o.text)}
              </AnswerOption>
            ))}
          </div>

          {feedback && (
            <Feedback type={feedback.type} title={feedback.title}>
              {tp(feedback.text)}
            </Feedback>
          )}
        </div>
      </div>
    </FlowScreen>
  );
}
