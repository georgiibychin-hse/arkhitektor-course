"use client";

import type { ReactNode } from "react";
import { MapHeader } from "@/components/organisms/MapHeader/MapHeader";
import { ProjectProgress } from "@/components/organisms/ProjectProgress/ProjectProgress";
import { WelcomeBack } from "@/components/organisms/WelcomeBack/WelcomeBack";
import { useProgress } from "@/lib/progress";
import styles from "./ReturnSwitch.module.css";

/*
  Первый блок главной. Новый посетитель видит обычные шапку и hero (01, их передает страница в children),
  а кто уже был в курсе — «С возвращением · прогресс проекта» (Figma Р1 725:26508):
  шапка карты с «Продолжить», слева «Твой проект», справа где остановился.
  Остальная главная не меняется.
*/

export function ReturnSwitch({ children }: { children: ReactNode }) {
  const progress = useProgress();
  if (!progress) return <>{children}</>;
  return (
    <>
      <MapHeader action="resume" />
      <section className={styles.section}>
        <ProjectProgress />
        <WelcomeBack />
      </section>
    </>
  );
}
