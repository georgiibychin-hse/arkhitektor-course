"use client";

import { MAP } from "@/lib/course";
import { lesson1State } from "@/lib/lesson1Progress";
import { useProgress } from "@/lib/progress";
import { tp } from "@/lib/typograph";
import styles from "./ProjectProgress.module.css";

/*
  Организм «Мой проект» (Figma 725:26457 на карте, 725:26515 на главной Р1):
  заголовок «Твой проект», превью здания с подписью, прогресс курса из 5 сегментов.
  Состояние берет из прогресса в браузере:
    урок 1 пройден — дом на участке, первый сегмент темный, «Пройдено 1 из 4»;
    урок 1 начат   — пустой участок, первый сегмент серый, «· урок 1 в процессе».
*/

/** level — уровень заголовка: на карте это главный заголовок (1), на главной — второй (2) */
export function ProjectProgress({ level = 2 }: { level?: 1 | 2 }) {
  const Heading = `h${level}` as const;
  const lesson1 = lesson1State(useProgress());
  const done = lesson1.status === "done";
  const started = lesson1.status === "in-progress";
  const preview = done ? MAP.previewLesson1 : MAP.previewEmpty;

  return (
    <section className={styles.project}>
      <Heading className="t-h1">{MAP.title}</Heading>
      <figure className={styles.preview}>
        <div className={styles.picture}>
          {/* eslint-disable-next-line @next/next/no-img-element -- иллюстрация из Figma */}
          <img src={preview.image} alt={tp(preview.alt)} width={440} height={320} />
        </div>
        <figcaption className={`t-small ${styles.muted}`}>{tp(preview.caption)}</figcaption>
      </figure>
      <div className={styles.progress}>
        <p className="t-body-accent">
          Пройдено {done ? 1 : 0} из 4{started ? ` · ${MAP.inProgress}` : ""}
        </p>
        <div className={styles.bar} aria-hidden="true">
          {[0, 1, 2, 3, 4].map((i) => (
            <span
              key={i}
              className={[styles.segment, i === 0 && done && styles.done, i === 0 && started && styles.now]
                .filter(Boolean)
                .join(" ")}
            />
          ))}
        </div>
        <p className={`t-small ${styles.muted}`}>{MAP.progressNote}</p>
      </div>
    </section>
  );
}
