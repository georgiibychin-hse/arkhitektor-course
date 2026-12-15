"use client";

import { useState } from "react";
import { LessonCard } from "@/components/organisms/LessonCard/LessonCard";
import { LessonPopup } from "@/components/organisms/LessonPopup/LessonPopup";
import { LESSONS, type LessonInfo } from "@/lib/course";
import styles from "../onboarding.module.css";

/*
  Путь курса: пять карточек уроков. Нажатие на карточку открывает поп-ап с подробностями.
  Пока открыт только урок 1, остальные «Откроется после урока N».
*/

export function LessonPath() {
  const [opened, setOpened] = useState<LessonInfo | null>(null);

  return (
    <>
      <div className={styles.path}>
        {LESSONS.map((lesson, index) => (
          <LessonCard
            key={lesson.label}
            lesson={lesson}
            status={index === 0 ? "current" : "locked"}
            statusText={index === 0 ? "Начнем с него · 10–15 мин" : `Откроется после урока ${index}`}
            onClick={() => setOpened(lesson)}
          />
        ))}
      </div>
      <LessonPopup lesson={opened} onClose={() => setOpened(null)} />
    </>
  );
}
