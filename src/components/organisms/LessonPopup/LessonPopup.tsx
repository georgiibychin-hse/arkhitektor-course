"use client";

import { Button } from "@/components/atoms/Button/Button";
import { ConditionItem } from "@/components/molecules/ConditionItem/ConditionItem";
import { Label } from "@/components/molecules/Label/Label";
import { Modal } from "@/components/organisms/Modal/Modal";
import type { LessonInfo } from "@/lib/course";
import styles from "./LessonPopup.module.css";

/*
  Поп-ап урока (Figma 725:27139 «Место» … 725:27219 «Проект целиком»).
  [шапка: метка 8 название | ✕] 16 [разделы: подпись 4 текст] 16 [условие заказчика] 32 «Понятно».
*/

type LessonPopupProps = {
  lesson: LessonInfo | null;
  onClose: () => void;
};

export function LessonPopup({ lesson, onClose }: LessonPopupProps) {
  return (
    <Modal open={lesson !== null} onClose={onClose} label={lesson?.title.replace(" ", " ") ?? ""}>
      {lesson && (
        <div className={styles.popup}>
          <div className={styles.content}>
            <div className={styles.head}>
              <div className={styles.titleGroup}>
                <Label>{lesson.popupLabel}</Label>
                <h2 className={`t-h2 ${styles.title}`}>{lesson.title}</h2>
              </div>
              <button type="button" className={styles.close} onClick={onClose} aria-label="Закрыть">
                ✕
              </button>
            </div>
            {lesson.sections.map((section) => (
              <div key={section.title} className={styles.section}>
                <p className={`t-small-accent ${styles.muted}`}>{section.title}</p>
                <p className={`t-body ${styles.text}`}>{section.text}</p>
              </div>
            ))}
            <div className={styles.condition}>
              <p className={`t-small-accent ${styles.muted}`}>Условие заказчика</p>
              <ul className={styles.list}>
                <ConditionItem>{lesson.condition}</ConditionItem>
              </ul>
            </div>
          </div>
          <Button variant="secondary" onClick={onClose}>
            Понятно
          </Button>
        </div>
      )}
    </Modal>
  );
}
