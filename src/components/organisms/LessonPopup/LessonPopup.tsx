"use client";

import { Button } from "@/components/atoms/Button/Button";
import { ConditionItem } from "@/components/molecules/ConditionItem/ConditionItem";
import { PopupHeader } from "@/components/molecules/PopupHeader/PopupHeader";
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
            <PopupHeader label={lesson.popupLabel} title={lesson.title} onClose={onClose} />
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
