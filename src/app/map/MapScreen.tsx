"use client";

import { useState } from "react";
import { Button } from "@/components/atoms/Button/Button";
import { LessonPopup } from "@/components/organisms/LessonPopup/LessonPopup";
import { MapHeader } from "@/components/organisms/MapHeader/MapHeader";
import { MapLessonCard } from "@/components/organisms/MapLessonCard/MapLessonCard";
import { ProjectProgress } from "@/components/organisms/ProjectProgress/ProjectProgress";
import { FlowScreen } from "@/components/templates/FlowScreen/FlowScreen";
import { LESSONS, MAP, type LessonInfo } from "@/lib/course";
import { lesson1State } from "@/lib/lesson1Progress";
import { markReturn, resumeHref, useProgress } from "@/lib/progress";
import { hrefOf } from "@/lib/routes";
import { tp } from "@/lib/typograph";
import styles from "./map.module.css";

/*
  Экран 21 «Карта курса» (Figma 725:26450 — после урока 1, Р2 725:26570 — урок 1 в процессе).
  Слева «Твой проект»: превью здания и прогресс курса, справа уроки по порядку.
  Состояние берется из прогресса в браузере:
    урок 1 не начат — «Начать»; в процессе — «Ты остановился: …» и «Продолжить»;
    пройден (открыт итог урока) — ✓ и «Пройти еще раз», урок 2 становится текущим.
  Уроков 2–4 в коде пока нет: «Начать» у урока 2 открывает его поп-ап с описанием.
*/

export function MapScreen() {
  const progress = useProgress();
  const [popupLesson, setPopupLesson] = useState<LessonInfo | null>(null);

  const lesson1 = lesson1State(progress);
  const lesson1Done = lesson1.status === "done";
  const lesson1Started = lesson1.status === "in-progress";
  const stoppedAt = lesson1.stoppedAt;

  const lessons = LESSONS.slice(0, 4);
  const final = LESSONS[4];
  const currentStep = lesson1Done ? LESSONS[1].title : LESSONS[0].title;

  return (
    <FlowScreen header={<MapHeader currentStep={currentStep} />} footer={null}>
      <div className={styles.row}>
        <ProjectProgress level={1} />

        {/* Уроки */}
        <ol className={styles.lessons} aria-label="Уроки курса">
          {lessons.map((lesson, i) => {
            const title = `${lesson.label} · ${lesson.title}`;
            const conditionText = `Условие: ${lesson.cardCondition} · ${MAP.duration}`;

            if (i === 0) {
              if (lesson1Done) {
                return (
                  <MapLessonCard
                    key={title}
                    status="done"
                    number={1}
                    title={title}
                    text={tp(conditionText)}
                    link={{ href: hrefOf("lesson1-task"), label: MAP.again }}
                  />
                );
              }
              return (
                <MapLessonCard
                  key={title}
                  status="current"
                  number={1}
                  title={title}
                  text={tp(lesson1Started ? `${MAP.stoppedAt}: ${stoppedAt}` : conditionText)}
                  action={
                    <Button
                      href={lesson1Started ? resumeHref(progress) : hrefOf("lesson1-task")}
                      onClick={lesson1Started ? markReturn : undefined}
                    >
                      {lesson1Started ? MAP.resume : MAP.start}
                    </Button>
                  }
                />
              );
            }

            const current = i === 1 && lesson1Done;
            return (
              <MapLessonCard
                key={title}
                status={current ? "current" : "locked"}
                number={i + 1}
                title={title}
                text={tp(conditionText)}
                action={current ? <Button onClick={() => setPopupLesson(lesson)}>{MAP.start}</Button> : undefined}
              />
            );
          })}
          <MapLessonCard
            status="locked"
            number={5}
            title={`${final.label} · ${final.title}`}
            text={tp(MAP.finalLocked)}
          />
        </ol>
      </div>

      <LessonPopup lesson={popupLesson} onClose={() => setPopupLesson(null)} />

    </FlowScreen>
  );
}
