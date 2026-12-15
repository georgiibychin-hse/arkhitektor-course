import { Label } from "@/components/molecules/Label/Label";
import styles from "./PopupHeader.module.css";

/*
  Молекула «Шапка поп-апа» (шапка в поп-апах уроков и письма, Figma v4 · Поп-апы):
  [метка 8 заголовок H2] слева, крестик «Закрыть» справа.

  Пример: <PopupHeader label="Урок 1 · 10–15 минут" title="Место" onClose={close} />
*/

type PopupHeaderProps = {
  label: string;
  title: string;
  onClose: () => void;
};

export function PopupHeader({ label, title, onClose }: PopupHeaderProps) {
  return (
    <div className={styles.head}>
      <div className={styles.titleGroup}>
        <Label>{label}</Label>
        <h2 className={`t-h2 ${styles.title}`}>{title}</h2>
      </div>
      <button type="button" className={styles.close} onClick={onClose} aria-label="Закрыть">
        ✕
      </button>
    </div>
  );
}
