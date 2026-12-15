"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/atoms/Button/Button";
import { LetterPopup } from "@/components/organisms/LetterPopup/LetterPopup";
import { COURSE_TITLE } from "@/lib/content";
import { MAP } from "@/lib/course";
import styles from "./MapHeader.module.css";

/*
  Организм «Верхняя панель / Карта» (Figma 731:15906): название курса слева (ведет на главную),
  справа «Начать заново» и «Письмо». 16 + 40 + 16 = 72, линия снизу — тенью снаружи (в Figma 73).

  Пример: <MapHeader onRestart={() => setConfirmOpen(true)} currentStep="Назначение и план" />
*/

type MapHeaderProps = {
  onRestart: () => void;
  /** Какой шаг сейчас — для поп-апа «Письмо заказчика» */
  currentStep: string;
};

export function MapHeader({ onRestart, currentStep }: MapHeaderProps) {
  const [letterOpen, setLetterOpen] = useState(false);
  return (
    <header className={styles.header}>
      <Link href="/" className={`t-body-accent ${styles.title}`}>
        {COURSE_TITLE}
      </Link>
      <div className={styles.actions}>
        <button type="button" className={`t-small-accent ${styles.restart}`} onClick={onRestart}>
          {MAP.restart}
        </button>
        <Button variant="secondary" onClick={() => setLetterOpen(true)}>
          {MAP.letter}
        </Button>
      </div>
      <LetterPopup open={letterOpen} onClose={() => setLetterOpen(false)} currentStep={currentStep} />
    </header>
  );
}
