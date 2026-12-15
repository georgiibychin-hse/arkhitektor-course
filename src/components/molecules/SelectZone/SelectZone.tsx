import type { CSSProperties } from "react";
import styles from "./SelectZone.module.css";

/*
  Молекула «Зона выбора» (Figma «Зона выбора», состояния Обычная / Наведение / Найдена / Мимо):
  прозрачная кнопка-рамка поверх части картинки, на которую можно нажать.
    idle  — «Обычная»: тонкий темный пунктир; при наведении — сплошная рамка и легкая тень внутри;
    found — «Найдена»: зеленая заливка и рамка, бейдж «✓ Ошибка найдена»;
    miss  — «Мимо»: серый пунктир, бейдж «Здесь все в порядке».
  Положение и размер задаются style (left / top / width / height).

  Пример: <SelectZone state="idle" label="Детская площадка" style={{ left: 156, top: 80, width: 308, height: 100 }} />
*/

export type SelectZoneState = "idle" | "found" | "miss";

type SelectZoneProps = {
  state: SelectZoneState;
  label: string; // что это за часть картинки — для экранного диктора
  style: CSSProperties;
  onClick?: () => void;
  foundText?: string;
  missText?: string;
};

export function SelectZone({
  state,
  label,
  style,
  onClick,
  foundText = "✓ Ошибка найдена",
  missText = "Здесь все в порядке",
}: SelectZoneProps) {
  const badge = state === "found" ? foundText : state === "miss" ? missText : null;
  return (
    <button
      type="button"
      className={`${styles.zone} ${styles[state]}`}
      style={style}
      aria-label={badge ? `${label}: ${badge.replace("✓ ", "")}` : label}
      aria-disabled={state === "found" || undefined}
      onClick={state === "found" ? undefined : onClick}
    >
      {badge && <span className={`t-caption ${styles.badge}`}>{badge}</span>}
    </button>
  );
}
