import type { ReactNode, Ref } from "react";
import styles from "./DropZone.module.css";

/*
  Организм «Зона» (Figma «Зона / К улице», «Зона / К Волге»): пунктирная рамка,
  шапка (название H4 + пояснение) и карточки, положенные в зону, через 8.
  Пустая зона показывает подсказку «Перетащи сюда».

  active — над зоной держат карточку (или карточка выбрана нажатием): зона подсвечивается.
  onPlace — если передан, поверх зоны появляется прозрачная кнопка «положить сюда»
            (так карточку кладут нажатием и с клавиатуры).
  dropRef — сюда dnd-kit вешает «зону для бросания».

  Пример:
    <DropZone title="К улице" subtitle="шумная сторона" empty="Перетащи сюда">…карточки…</DropZone>
*/

type DropZoneProps = {
  title: string;
  subtitle: string;
  empty: string;
  children?: ReactNode;
  active?: boolean;
  onPlace?: () => void;
  placeLabel?: string;
  dropRef?: Ref<HTMLElement>;
};

export function DropZone({ title, subtitle, empty, children, active = false, onPlace, placeLabel, dropRef }: DropZoneProps) {
  const hasCards = Array.isArray(children) ? children.some(Boolean) : Boolean(children);
  return (
    <section ref={dropRef} className={`${styles.zone} ${active ? styles.active : ""}`} aria-label={title}>
      <div className={styles.head}>
        <h2 className="t-h4">{title}</h2>
        <p className={`t-small ${styles.muted}`}>{subtitle}</p>
      </div>
      {hasCards ? <div className={styles.cards}>{children}</div> : <p className={`t-small ${styles.muted}`}>{empty}</p>}
      {onPlace && <button type="button" className={styles.place} aria-label={placeLabel} onClick={onPlace} />}
    </section>
  );
}
