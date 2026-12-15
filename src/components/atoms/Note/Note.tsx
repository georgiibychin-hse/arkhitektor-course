import type { ReactNode } from "react";
import styles from "./Note.module.css";

/*
  Атом «Примечание» (Figma 725:9511): серая служебная подпись Caption со значком ⓘ.
  В Figma она стоит под перетаскиванием («В прототипе перетаскивание заменено нажатием»).
  В коде перетаскивание настоящее, поэтому текст передаем свой.

  Пример: <Note>Объекты можно поворачивать кнопкой ↻</Note>
*/

type NoteProps = {
  children: ReactNode;
  className?: string;
};

export function Note({ children, className }: NoteProps) {
  return (
    <p className={[styles.note, className].filter(Boolean).join(" ")}>
      <span aria-hidden="true">ⓘ</span>
      <span>{children}</span>
    </p>
  );
}
