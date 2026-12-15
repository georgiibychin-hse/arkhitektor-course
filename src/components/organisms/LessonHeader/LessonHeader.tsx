"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/atoms/Button/Button";
import { ProgressSegment } from "@/components/molecules/ProgressSegment/ProgressSegment";
import { LetterPopup } from "@/components/organisms/LetterPopup/LetterPopup";
import { hrefOf } from "@/lib/routes";
import styles from "./LessonHeader.module.css";

/*
  Организм «Шапка урока» (Figma 730:15333 и варианты по этапам): высота 80, размеры внутри не меняем.
  [✕ На карту] 40 [название урока 10 пять сегментов этапов] 40 [Письмо].
  stage — на каком этапе урока ученик: этапы до него «Пройден», он сам «Сейчас», после — «Впереди».
  «Письмо» открывает поп-ап «Письмо заказчика».

  Пример: <LessonHeader title="Урок 1 · Место" step="Место" stage="Теория" />
*/

export const LESSON_STAGES = ["Задание", "Теория", "Практика", "Проект", "Итог"] as const;
export type LessonStage = (typeof LESSON_STAGES)[number];

type LessonHeaderProps = {
  /** «Урок 1 · Место» */
  title: string;
  /** Шаг проекта для поп-апа письма: «Место» */
  step: string;
  stage: LessonStage;
};

export function LessonHeader({ title, step, stage }: LessonHeaderProps) {
  const [letterOpen, setLetterOpen] = useState(false);
  const current = LESSON_STAGES.indexOf(stage);

  return (
    <header className={styles.header}>
      <Link href={hrefOf("map")} className={styles.back}>
        <span className={styles.cross} aria-hidden="true">
          ✕
        </span>
        <span className="t-small-accent">На карту</span>
      </Link>

      <div className={styles.progress}>
        <p className={`t-small-accent ${styles.title}`}>{title}</p>
        <div className={styles.segments} aria-label={`Этап урока: ${stage}`}>
          {LESSON_STAGES.map((name, i) => (
            <ProgressSegment key={name} state={i < current ? "done" : i === current ? "current" : "ahead"}>
              {name}
            </ProgressSegment>
          ))}
        </div>
      </div>

      <Button variant="secondary" onClick={() => setLetterOpen(true)}>
        Письмо
      </Button>
      <LetterPopup open={letterOpen} onClose={() => setLetterOpen(false)} currentStep={step} />
    </header>
  );
}
