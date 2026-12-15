"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/atoms/Button/Button";
import { LessonPopup } from "@/components/organisms/LessonPopup/LessonPopup";
import { MapHeader } from "@/components/organisms/MapHeader/MapHeader";
import { MapLessonCard } from "@/components/organisms/MapLessonCard/MapLessonCard";
import { Modal } from "@/components/organisms/Modal/Modal";
import { FlowScreen } from "@/components/templates/FlowScreen/FlowScreen";
import { LESSONS, MAP, type LessonInfo } from "@/lib/course";
import { resetProgress, resumeHref, useProgress } from "@/lib/progress";
import { hrefOf, type ScreenId } from "@/lib/routes";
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

/** Где ученик остановился в уроке 1 — для подписи «Ты остановился: …» */
const STOPPED_AT: Partial<Record<ScreenId, string>> = {
  "lesson1-task": "задание",
  "lesson1-why": "задание, «Почему так?»",
  "lesson1-theory": "теория",
  "lesson1-memo": "теория, памятка",
  "lesson1-practice-1": "практика, задание 1 из 4",
  "lesson1-practice-2": "практика, задание 2 из 4",
  "lesson1-practice-3": "практика, задание 3 из 4",
  "lesson1-practice-4": "практика, задание 4 из 4",
  "lesson1-project": "шаг проекта",
  "lesson1-result": "итог урока",
};

export function MapScreen() {
  const router = useRouter();
  const progress = useProgress();
  const [popupLesson, setPopupLesson] = useState<LessonInfo | null>(null);
  const [restartOpen, setRestartOpen] = useState(false);

  const lesson1Done = progress?.completed.includes("lesson1-result") ?? false;
  const stoppedAt = progress ? STOPPED_AT[progress.lastScreen] : undefined;
  const lesson1Started = !lesson1Done && stoppedAt !== undefined;
  const doneCount = lesson1Done ? 1 : 0;
  const preview = lesson1Done ? MAP.previewLesson1 : MAP.previewEmpty;

  function restart() {
    resetProgress();
    setRestartOpen(false);
    router.push("/");
  }

  const lessons = LESSONS.slice(0, 4);
  const final = LESSONS[4];
  const currentStep = lesson1Done ? LESSONS[1].title : LESSONS[0].title;

  return (
    <FlowScreen header={<MapHeader onRestart={() => setRestartOpen(true)} currentStep={currentStep} />} footer={null}>
      <div className={styles.row}>
        {/* Мой проект */}
        <section className={styles.project}>
          <h1 className="t-h1">{MAP.title}</h1>
          <figure className={styles.preview}>
            <div className={styles.picture}>
              {/* eslint-disable-next-line @next/next/no-img-element -- иллюстрация из Figma */}
              <img src={preview.image} alt={tp(preview.alt)} width={440} height={320} />
            </div>
            <figcaption className={`t-small ${styles.muted}`}>{tp(preview.caption)}</figcaption>
          </figure>
          <div className={styles.progress}>
            <p className="t-body-accent">
              Пройдено {doneCount} из 4{lesson1Started ? " · урок 1 в процессе" : ""}
            </p>
            <div className={styles.bar} aria-hidden="true">
              {LESSONS.map((l, i) => (
                <span key={l.label} className={`${styles.segment} ${i < doneCount ? styles.segmentDone : ""}`} />
              ))}
            </div>
            <p className={`t-small ${styles.muted}`}>{MAP.progressNote}</p>
          </div>
        </section>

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
                    <Button href={lesson1Started ? resumeHref(progress) : hrefOf("lesson1-task")}>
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

      {/* Поп-ап «Начать заново» (Р4) */}
      <Modal open={restartOpen} onClose={() => setRestartOpen(false)} label={MAP.restartPopup.title}>
        <div className={styles.popup}>
          <div className={styles.popupContent}>
            <h2 className="t-h2">{MAP.restartPopup.title}</h2>
            <p className={`t-body ${styles.popupText}`}>{tp(MAP.restartPopup.text)}</p>
          </div>
          <div className={styles.popupActions}>
            <Button variant="secondary" onClick={() => setRestartOpen(false)}>
              {MAP.restartPopup.cancel}
            </Button>
            <Button onClick={restart}>{MAP.restartPopup.confirm}</Button>
          </div>
        </div>
      </Modal>
    </FlowScreen>
  );
}
