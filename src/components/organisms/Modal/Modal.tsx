"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "./Modal.module.css";

/*
  Организм «Поп-ап» (секция «Поп-апы» в Figma v4): белое окно 560 поверх затемненного экрана.
  Построен на встроенном в браузер <dialog>: он сам держит фокус внутри окна
  и закрывается клавишей Esc. Закрыть можно и нажатием на затемнение.

  Пример:
    <Modal open={isOpen} onClose={() => setOpen(false)} label="Урок 1 · Место">…</Modal>
*/

type ModalProps = {
  open: boolean;
  onClose: () => void;
  /** Название окна для экранного диктора */
  label: string;
  children: ReactNode;
};

export function Modal({ open, onClose, label, children }: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      className={styles.modal}
      aria-label={label}
      onClose={onClose}
      onClick={(event) => {
        // нажатие мимо окна (на затемнение) закрывает его
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className={styles.inner}>{children}</div>
    </dialog>
  );
}
