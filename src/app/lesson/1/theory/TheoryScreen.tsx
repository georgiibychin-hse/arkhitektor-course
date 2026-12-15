"use client";

import { useState } from "react";
import { Button } from "@/components/atoms/Button/Button";
import { BlockHeader } from "@/components/molecules/BlockHeader/BlockHeader";
import { ReviewItem } from "@/components/molecules/ReviewItem/ReviewItem";
import { BottomBar } from "@/components/organisms/BottomBar/BottomBar";
import { LessonHeader } from "@/components/organisms/LessonHeader/LessonHeader";
import { PointsPicture } from "@/components/organisms/PointsPicture/PointsPicture";
import { FlowScreen } from "@/components/templates/FlowScreen/FlowScreen";
import { LESSON_1 } from "@/lib/lessons/lesson1";
import { saveAnswer, useProgress } from "@/lib/progress";
import { hrefOf } from "@/lib/routes";
import { TrackVisit } from "@/lib/TrackVisit";
import { tp } from "@/lib/typograph";
import lesson from "../../lesson.module.css";
import styles from "./theory.module.css";

/*
  Теория по точкам: на картинке четыре точки — решения архитектора.
  Нажатие на точку открывает пояснение рядом с ней, в списке справа пункт становится зеленым.
  «Дальше» включается, когда открыты все четыре точки.

  Какие точки открыты, хранится в прогрессе (answers["lesson1-theory"]),
  поэтому при возвращении на экран ученик видит, что уже посмотрел.
  Какая точка открыта прямо сейчас — только на этом экране (useState).
*/

const ANSWER_KEY = "lesson1-theory";

export function TheoryScreen() {
  const theory = LESSON_1.theory;
  const total = theory.points.length;

  const progress = useProgress();
  const saved = progress?.answers[ANSWER_KEY];
  const opened: number[] = Array.isArray(saved) ? saved.filter((i) => typeof i === "number" && i < total) : [];
  const [current, setCurrent] = useState<number | null>(null);

  const allOpened = opened.length === total;
  const counter = theory.counter(opened.length, total);

  function select(index: number) {
    // повторное нажатие на открытую сейчас точку закрывает пояснение
    setCurrent(index === current ? null : index);
    if (!opened.includes(index)) saveAnswer(ANSWER_KEY, [...opened, index]);
  }

  const footnote =
    opened.length === 0 ? theory.footnoteStart : allOpened ? theory.footnoteDone : theory.footnoteMiddle;

  return (
    <FlowScreen
      header={<LessonHeader title={LESSON_1.title} step={LESSON_1.step} stage="Теория" />}
      footer={
        <BottomBar note={tp(footnote)}>
          <Button href={hrefOf("lesson1-memo")} disabled={!allOpened}>
            {theory.next}
          </Button>
        </BottomBar>
      }
    >
      <TrackVisit id="lesson1-theory" />
      <div className={lesson.row}>
        <PointsPicture
          image="/schemes/lesson-1-theory.svg"
          alt={theory.imageAlt}
          caption={tp(theory.imageCaption)}
          points={theory.points.map((p) => ({ ...p, text: tp(p.text) }))}
          opened={opened}
          current={current}
          onSelect={select}
        />

        <div className={`${lesson.rightColumn} ${styles.panel}`}>
          {/* До первой точки — пояснение под заголовком, потом на его месте счетчик (как в Figma) */}
          <BlockHeader
            size="h2"
            level={1}
            title={tp(theory.title)}
            description={opened.length === 0 ? tp(theory.description) : counter}
            descriptionStyle={opened.length === 0 ? "body" : "body-accent"}
          />
          <div className={styles.points}>
            {opened.length === 0 && <p className={`t-body-accent ${styles.counter}`}>{counter}</p>}
            <ul className={styles.list} aria-label="Точки разбора">
              {theory.points.map((point, i) => (
                <ReviewItem
                  key={point.title}
                  number={i + 1}
                  title={point.title}
                  state={i === current ? "current" : opened.includes(i) ? "done" : "closed"}
                  note={i === current ? theory.openedNow : tp(point.summary)}
                />
              ))}
            </ul>
          </div>
        </div>
      </div>
    </FlowScreen>
  );
}
