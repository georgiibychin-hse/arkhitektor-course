"use client";

import { Button } from "@/components/atoms/Button/Button";
import { ConditionItem } from "@/components/molecules/ConditionItem/ConditionItem";
import { PopupHeader } from "@/components/molecules/PopupHeader/PopupHeader";
import { Modal } from "@/components/organisms/Modal/Modal";
import { CUSTOMER_LETTER } from "@/lib/course";
import { tp } from "@/lib/typograph";
import styles from "./LetterPopup.module.css";

/*
  Поп-ап «Письмо заказчика» (Figma 725:27239): открывается кнопкой «Письмо» в шапке урока.
  [шапка: от кого и тема 8 «Письмо заказчика» | ✕] 24 [текст письма: приветствие 16 условия 16 подпись]
  32 «Закрыть».
  У каждого условия подписан шаг проекта. Условия текущего шага — темные с пометкой «сейчас»,
  остальные — серые (в Figma у части пунктов сбиты подписи, приводим к одному правилу).

  Пример: <LetterPopup open={open} onClose={close} currentStep="Место" />
*/

type LetterPopupProps = {
  open: boolean;
  onClose: () => void;
  /** Шаг проекта, на котором сейчас ученик: «Место», «Фасад»… */
  currentStep: string;
};

export function LetterPopup({ open, onClose, currentStep }: LetterPopupProps) {
  const letter = CUSTOMER_LETTER;
  return (
    <Modal open={open} onClose={onClose} label="Письмо заказчика" size="wide">
      <div className={styles.popup}>
        <div className={styles.content}>
          <PopupHeader label={`${letter.from} · ${letter.subject}`} title="Письмо заказчика" onClose={onClose} />
          <div className={styles.body}>
            <p className={`t-body ${styles.text}`}>{tp(letter.intro)}</p>
            <ul className={styles.conditions}>
              {letter.conditions.map((condition, i) => {
                const step = letter.conditionSteps[i];
                const isNow = step === currentStep;
                return (
                  <ConditionItem
                    key={condition}
                    note={isNow ? `Шаг «${step}» · сейчас` : `Шаг «${step}»`}
                    muted={!isNow}
                  >
                    {tp(condition)}
                  </ConditionItem>
                );
              })}
            </ul>
            <p className={`t-body ${styles.muted}`}>
              {letter.signature[0]}
              <br />
              {letter.signature[1]}
            </p>
          </div>
        </div>
        <Button variant="secondary" onClick={onClose}>
          Закрыть
        </Button>
      </div>
    </Modal>
  );
}
