"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/atoms/Button/Button";
import { LetterPopup } from "@/components/organisms/LetterPopup/LetterPopup";
import { Modal } from "@/components/organisms/Modal/Modal";
import { COURSE_TITLE } from "@/lib/content";
import { MAP } from "@/lib/course";
import { markReturn, resetProgress, resumeHref, useProgress } from "@/lib/progress";
import { tp } from "@/lib/typograph";
import styles from "./MapHeader.module.css";

/*
  Организм «Верхняя панель / Карта» (Figma 731:15906): название курса слева (ведет на главную),
  справа «Начать заново» и кнопка. 16 + 40 + 16 = 72, линия снизу — тенью снаружи (в Figma 73).
  action:
    letter — «Письмо» (карта курса, 21);
    resume — «Продолжить» туда, где ученик остановился (главная «С возвращением», Р1).
  «Начать заново» спрашивает подтверждение (поп-ап Р4), потом стирает прогресс и открывает главную.

  Пример: <MapHeader action="letter" currentStep="Назначение и план" />
*/

type MapHeaderProps = {
  action?: "letter" | "resume";
  /** Какой шаг сейчас — для поп-апа «Письмо заказчика» */
  currentStep?: string;
};

export function MapHeader({ action = "letter", currentStep = "Место" }: MapHeaderProps) {
  const router = useRouter();
  const progress = useProgress();
  const [letterOpen, setLetterOpen] = useState(false);
  const [restartOpen, setRestartOpen] = useState(false);

  function restart() {
    resetProgress();
    setRestartOpen(false);
    router.push("/");
  }

  return (
    <header className={styles.header}>
      <Link href="/" className={`t-body-accent ${styles.title}`}>
        {COURSE_TITLE}
      </Link>
      <div className={styles.actions}>
        <button type="button" className={`t-small-accent ${styles.restart}`} onClick={() => setRestartOpen(true)}>
          {MAP.restart}
        </button>
        {action === "letter" ? (
          <Button variant="secondary" onClick={() => setLetterOpen(true)}>
            {MAP.letter}
          </Button>
        ) : (
          <Button variant="secondary" href={resumeHref(progress)} onClick={markReturn}>
            {MAP.resume}
          </Button>
        )}
      </div>
      {action === "letter" && (
        <LetterPopup open={letterOpen} onClose={() => setLetterOpen(false)} currentStep={currentStep} />
      )}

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
    </header>
  );
}
