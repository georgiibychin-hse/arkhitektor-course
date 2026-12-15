"use client";

import { useEffect } from "react";
import { Button } from "@/components/atoms/Button/Button";
import { Icon } from "@/components/atoms/Icon/Icon";
import { BlockHeader } from "@/components/molecules/BlockHeader/BlockHeader";
import { BottomBar } from "@/components/organisms/BottomBar/BottomBar";
import { LessonHeader } from "@/components/organisms/LessonHeader/LessonHeader";
import { LessonTerms } from "@/components/organisms/LessonTerms/LessonTerms";
import { FlowScreen } from "@/components/templates/FlowScreen/FlowScreen";
import { LESSON_1 } from "@/lib/lessons/lesson1";
import { markCompleted, useProgress } from "@/lib/progress";
import { checkRules, type Layout, type RuleState } from "@/lib/project1";
import { hrefOf } from "@/lib/routes";
import { TrackVisit } from "@/lib/TrackVisit";
import { tp } from "@/lib/typograph";
import styles from "./result.module.css";

/*
  Экран 20 «Итог урока 1» (Figma 725:26390).
  Слева участок до и после (картинки из Figma), справа — что ученик выполнил, термины урока и анонс урока 2.
  Условия берутся из его расстановки в конструкторе: невыполненное отмечено ✕, рядом «Доработать»
  (в Figma это сноска-пояснение, в коде — само поведение).
*/

const result = LESSON_1.result;

export function ResultScreen() {
  const progress = useProgress();
  const saved = progress?.answers["lesson1-project"];
  const layout: Layout =
    saved && typeof saved === "object" && "layout" in saved ? ((saved as { layout: Layout }).layout ?? {}) : {};
  const rules = checkRules(layout);

  useEffect(() => {
    markCompleted("lesson1-result");
  }, []);

  const failedAdvice = (["parking", "entrance"] as const).filter((r) => rules[r] === "fail");

  return (
    <FlowScreen
      header={<LessonHeader title={LESSON_1.title} step={LESSON_1.step} stage="Итог" />}
      footer={
        <BottomBar
          start={
            <Button variant="secondary" href={hrefOf("map")}>
              {result.toMap}
            </Button>
          }
        >
          {/* Урока 2 пока нет в коде — кнопка ведет на карту курса */}
          <Button href={hrefOf("map")}>{result.nextLesson}</Button>
        </BottomBar>
      }
    >
      <TrackVisit id="lesson1-result" />
      <div className={styles.row}>
        <div className={styles.result}>
          <BlockHeader size="h1" level={1} eyebrow={result.eyebrow} title={result.title} />
          <div className={styles.compare}>
            {[result.before, result.after].map((state, i) => (
              <figure key={state.label} className={styles.state}>
                <figcaption className={`t-small-accent ${styles.stateLabel}`}>{state.label}</figcaption>
                <div className={styles.picture}>
                  {/* eslint-disable-next-line @next/next/no-img-element -- иллюстрация из Figma */}
                  <img
                    src={i === 0 ? "/illustrations/lesson-1-result-before.svg" : "/illustrations/lesson-1-result-after.svg"}
                    alt={tp(state.alt)}
                    width={338}
                    height={300}
                  />
                  <p className={`t-small ${styles.caption}`}>{tp(state.caption)}</p>
                </div>
              </figure>
            ))}
          </div>
        </div>

        <div className={styles.panel}>
          <section className={styles.box} aria-label={result.doneTitle}>
            <p className={`t-small-accent ${styles.subtitle}`}>{result.doneTitle}</p>
            <ul className={styles.list}>
              {(["view", "quiet"] as const).map((r) => (
                <ResultItem key={r} state={rules[r]} text={result.conditions[r]} />
              ))}
            </ul>
            {failedAdvice.length > 0 && (
              <>
                <p className={`t-small-accent ${styles.subtitle}`}>{result.adviceTitle}</p>
                <ul className={styles.list}>
                  {failedAdvice.map((r) => (
                    <ResultItem key={r} state="fail" text={result.advice[r]} />
                  ))}
                </ul>
              </>
            )}
          </section>

          <section className={styles.box} aria-label="Термины урока">
            <p className={`t-small-accent ${styles.subtitle}`}>{result.termsTitle}</p>
            <LessonTerms terms={result.terms} initial={1} />
          </section>

          <section className={styles.next}>
            <p className="t-body-accent">{result.nextTitle}</p>
            <p className={`t-small ${styles.nextText}`}>{tp(result.nextText)}</p>
          </section>
        </div>
      </div>
    </FlowScreen>
  );
}

/** Строка «что выполнил»: ✓ или ✕ и «Доработать» (ведет обратно в конструктор, расстановка сохранена) */
function ResultItem({ state, text }: { state: RuleState; text: string }) {
  const ok = state === "ok";
  return (
    <li className={styles.item}>
      <Icon type={ok ? "check" : "cross"} />
      <span className={`t-body-accent ${styles.itemText}`}>
        {tp(text)}
        <span className="visually-hidden">: {ok ? "выполнено" : "не выполнено"}</span>
      </span>
      {!ok && (
        <Button variant="secondary" href={hrefOf("lesson1-project")} className={styles.fix}>
          {result.fix}
        </Button>
      )}
    </li>
  );
}
