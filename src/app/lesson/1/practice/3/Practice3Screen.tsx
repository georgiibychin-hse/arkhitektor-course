"use client";

import { Button } from "@/components/atoms/Button/Button";
import { BlockHeader } from "@/components/molecules/BlockHeader/BlockHeader";
import { ReturnNote } from "@/components/organisms/ReturnNote/ReturnNote";
import { CheckedItem } from "@/components/molecules/CheckedItem/CheckedItem";
import { Feedback } from "@/components/molecules/Feedback/Feedback";
import { SelectZone } from "@/components/molecules/SelectZone/SelectZone";
import { BottomBar } from "@/components/organisms/BottomBar/BottomBar";
import { LessonHeader } from "@/components/organisms/LessonHeader/LessonHeader";
import { FlowScreen } from "@/components/templates/FlowScreen/FlowScreen";
import { LESSON_1 } from "@/lib/lessons/lesson1";
import { markCompleted, saveAnswer, useProgress } from "@/lib/progress";
import { hrefOf } from "@/lib/routes";
import { TrackVisit } from "@/lib/TrackVisit";
import { tp } from "@/lib/typograph";
import styles from "./practice3.module.css";

/*
  Практика 3 «Найди три ошибки» (10e–10g). Здесь нет перетаскивания — только нажатия.
  На проекте начинающего архитектора рамками отмечены части, на которые можно нажать.
  Нажал на ошибку — рамка зеленая, ошибка появляется в списке справа.
  Нажал на часть без ошибки — «Здесь все в порядке».

  Лестница подсказок — по первой еще не найденной ошибке.
  Ступень растет от промаха или от кнопки «Подсказка»:
    1 — уточняющий вопрос, 2 — подсказка, 3 — курс сам показывает ошибку.
  Когда ученик находит ошибку, лестница начинается заново для следующей.
  «Дальше» — когда найдены все три.

  Все хранится в прогрессе (answers["lesson1-practice-3"]).
*/

const ANSWER_KEY = "lesson1-practice-3";
const practice = LESSON_1.practice3;
const TOTAL = practice.errors.length;

type Saved = {
  found: string[]; // найденные ошибки по порядку
  revealed: string[]; // какие из них показал курс
  missed: string[]; // части без ошибки, на которые нажимали
  level: number; // ступень лестницы подсказок для текущей ошибки (0 — подсказки нет)
  lastRevealed: string | null; // ошибка, которую курс показал только что
};

const EMPTY: Saved = { found: [], revealed: [], missed: [], level: 0, lastRevealed: null };

function readSaved(value: unknown): Saved {
  if (!value || typeof value !== "object") return EMPTY;
  return { ...EMPTY, ...(value as Partial<Saved>) };
}

const zoneStyle = (z: { x: number; y: number; w: number; h: number }) => ({
  left: z.x,
  top: z.y,
  width: z.w,
  height: z.h,
});

export function Practice3Screen() {
  const progress = useProgress();
  const state = readSaved(progress?.answers[ANSWER_KEY]);
  const { found, missed, level, lastRevealed } = state;

  const done = found.length === TOTAL;
  const leftCount = TOTAL - found.length;
  const target = practice.errors.find((e) => !found.includes(e.id)) ?? null;

  function save(next: Partial<Saved>) {
    const merged = { ...state, ...next };
    saveAnswer(ANSWER_KEY, merged);
    if (merged.found.length === TOTAL) markCompleted("lesson1-practice-3");
  }

  /* Следующая ступень лестницы. На третьей курс сам показывает ошибку */
  function stepUp(extra: Partial<Saved> = {}) {
    if (!target) return;
    if (level + 1 >= 3) {
      save({
        ...extra,
        found: [...found, target.id],
        revealed: [...state.revealed, target.id],
        level: 0,
        lastRevealed: target.id,
      });
    } else {
      save({ ...extra, level: level + 1, lastRevealed: null });
    }
  }

  function pickError(id: string) {
    if (found.includes(id)) return;
    save({ found: [...found, id], level: 0, lastRevealed: null });
  }

  function pickFine(id: string) {
    stepUp({ missed: missed.includes(id) ? missed : [...missed, id] });
  }

  /* --- тексты --- */
  let feedback: { type: "hint" | "correct" | "neutral"; title: string; text: string } | null = null;
  if (done) feedback = { type: "correct", ...practice.success };
  else if (lastRevealed)
    feedback = {
      type: "neutral",
      title: practice.revealTitle,
      text: practice.errors.find((e) => e.id === lastRevealed)?.found ?? "",
    };
  else if (target && level === 1) feedback = { type: "hint", title: practice.questionTitle, text: target.question };
  else if (target && level === 2) feedback = { type: "hint", title: practice.clueTitle, text: target.clue };

  const description = found.length === 0 ? practice.description : practice.left[leftCount];

  let footnote: string;
  if (done) footnote = practice.footnotes.done;
  else if (found.length === 0 && missed.length === 0) footnote = practice.footnotes.start;
  else
    footnote = [missed.length > 0 ? practice.footnotes.missed : "", practice.footnotes.left[leftCount]]
      .filter(Boolean)
      .join(" ");

  const foundItems = found.map((id) => practice.errors.find((e) => e.id === id)!).filter(Boolean);

  return (
    <FlowScreen
      header={<LessonHeader title={LESSON_1.title} step={LESSON_1.step} stage="Практика" />}
      footer={
        <BottomBar note={tp(footnote)}>
          {done ? (
            <Button href={hrefOf("lesson1-practice-4")}>{practice.next}</Button>
          ) : (
            <Button variant="secondary" onClick={() => stepUp()}>
              {practice.hintButton}
            </Button>
          )}
        </BottomBar>
      }
    >
      <TrackVisit id="lesson1-practice-3" />
      <div className={styles.row}>
        {/* Проект начинающего архитектора с зонами выбора */}
        <figure className={styles.picture}>
          {/* eslint-disable-next-line @next/next/no-img-element -- статичная схема из Figma */}
          <img className={styles.image} src="/schemes/lesson-1-practice-3.svg" alt={tp(practice.imageAlt)} width={656} height={600} />
          {!done &&
            practice.fine.map((z) => (
              <SelectZone
                key={z.id}
                state={missed.includes(z.id) ? "miss" : "idle"}
                label={z.label}
                style={zoneStyle(z)}
                onClick={() => pickFine(z.id)}
              />
            ))}
          {practice.errors.map((z) => (
            <SelectZone
              key={z.id}
              state={found.includes(z.id) ? "found" : "idle"}
              label={z.label}
              style={zoneStyle(z)}
              onClick={() => pickError(z.id)}
            />
          ))}
        </figure>

        {/* Задание справа */}
        <div className={styles.panel}>
          <ReturnNote id="lesson1-practice-3" hidden={Boolean(feedback)} />
          <BlockHeader size="h2" level={1} eyebrow={practice.eyebrow} title={practice.title} description={tp(description)} />

          <div className={styles.search}>
            <p className="t-h4" role="status">
              {practice.counter(found.length, TOTAL)}
            </p>
            {foundItems.length === 0 ? (
              <p className={`t-small ${styles.muted}`}>{tp(practice.hint)}</p>
            ) : (
              <ul className={styles.list}>
                {foundItems.map((e) => (
                  <CheckedItem key={e.id}>{tp(e.found)}</CheckedItem>
                ))}
              </ul>
            )}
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
