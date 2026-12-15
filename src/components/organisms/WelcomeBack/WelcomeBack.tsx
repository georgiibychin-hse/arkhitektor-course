"use client";

import { Button } from "@/components/atoms/Button/Button";
import { BlockHeader } from "@/components/molecules/BlockHeader/BlockHeader";
import { LESSON_STAGES } from "@/components/organisms/LessonHeader/LessonHeader";
import { ConditionItem } from "@/components/molecules/ConditionItem/ConditionItem";
import { ProgressSegment } from "@/components/molecules/ProgressSegment/ProgressSegment";
import { WELCOME_BACK } from "@/lib/course";
import { lesson1State } from "@/lib/lesson1Progress";
import { markReturn, resumeHref, useProgress } from "@/lib/progress";
import { hrefOf } from "@/lib/routes";
import { tp } from "@/lib/typograph";
import styles from "./WelcomeBack.module.css";

/*
  Организм «С возвращением» (Figma 725:26531, главная Р1): где ученик остановился и что впереди.
  [шапка: метка 8 H1 8 пояснение] 16 [карточка урока: название 8 этапы, 16, «Уже сделано» | «Впереди»] 24 [кнопки].
  Все берется из прогресса в браузере (lib/lesson1Progress.ts).
*/

export function WelcomeBack() {
  const progress = useProgress();
  const lesson = lesson1State(progress);
  const done = lesson.status === "done";

  const where = done
    ? WELCOME_BACK.lessonDone
    : lesson.stoppedAt
      ? `Ты остановился в уроке 1 «Место»: ${lesson.stoppedAt}`
      : WELCOME_BACK.onboarding;

  return (
    <div className={styles.block}>
      <div className={styles.content}>
        <BlockHeader
          size="h1"
          level={1}
          eyebrow={WELCOME_BACK.eyebrow}
          title={WELCOME_BACK.title}
          description={tp(`${where}. ${WELCOME_BACK.saved}`)}
          descriptionStyle="lead"
        />
        <div className={styles.card}>
          <div className={styles.lesson}>
            <h2 className="t-h4">{WELCOME_BACK.lessonTitle}</h2>
            <div className={styles.segments} aria-label={done ? "Урок пройден" : `Этап урока: ${LESSON_STAGES[lesson.stage]}`}>
              {LESSON_STAGES.map((name, i) => (
                <ProgressSegment
                  key={name}
                  state={i < lesson.stage ? "done" : i === lesson.stage ? "current" : "ahead"}
                >
                  {name}
                </ProgressSegment>
              ))}
            </div>
          </div>
          <div className={styles.columns}>
            {lesson.done.length > 0 && (
              <div className={styles.column}>
                <p className={`t-small-accent ${styles.muted}`}>{WELCOME_BACK.doneTitle}</p>
                <ul className={styles.list}>
                  {lesson.done.map((text) => (
                    <ConditionItem key={text} icon="check">
                      {text}
                    </ConditionItem>
                  ))}
                </ul>
              </div>
            )}
            <div className={styles.column}>
              <p className={`t-small-accent ${styles.muted}`}>
                {done ? WELCOME_BACK.nextTitle : WELCOME_BACK.aheadTitle}
              </p>
              <ul className={styles.list}>
                {(done ? WELCOME_BACK.next : lesson.ahead).map((text) => (
                  <ConditionItem key={text}>{text}</ConditionItem>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div className={styles.actions}>
        {done ? (
          <Button href={hrefOf("map")}>{WELCOME_BACK.map}</Button>
        ) : (
          <>
            <Button href={resumeHref(progress)} onClick={markReturn}>{WELCOME_BACK.resume}</Button>
            <Button variant="secondary" href={hrefOf("map")}>
              {WELCOME_BACK.map}
            </Button>
          </>
        )}
      </div>
    </div>
  );
}
