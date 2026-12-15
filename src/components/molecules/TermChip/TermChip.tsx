import styles from "./TermChip.module.css";

/*
  Молекула «Термин» (Figma 725:9525): кнопка-плашка с названием термина.
  Обычный — белая с серой рамкой, наведение — темная рамка, выбран — темная с белым текстом.
  Высота 32 (в Figma 33 из-за рамки 1,5 снаружи); рамка рисуется внутрь.

  Пример: <TermChip selected onClick={…}>Ориентация</TermChip>
*/

type TermChipProps = {
  children: string;
  selected?: boolean;
  onClick?: () => void;
};

export function TermChip({ children, selected = false, onClick }: TermChipProps) {
  return (
    <button
      type="button"
      className={`t-small-accent ${styles.chip} ${selected ? styles.selected : ""}`}
      aria-pressed={selected}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
