import styles from "./PointNote.module.css";

/*
  Молекула «Пояснение у точки» (Figma 725:12508): белая плашка 280 рядом с точкой.
  [название Body accent 4 текст Small 4 источник Caption], поля 16, рамка 1, скругление 12.
  В Figma 282 × 154 из-за масштаба картинки — в коде ровные 280 / 16 / 12.

  Пример: <PointNote title="Улица" source="Фото: автор, источник">К дороге дом…</PointNote>
*/

type PointNoteProps = {
  title: string;
  children: string;
  source?: string;
  className?: string;
  style?: React.CSSProperties;
};

export function PointNote({ title, children, source, className, style }: PointNoteProps) {
  return (
    <div className={[styles.note, className].filter(Boolean).join(" ")} style={style} role="status">
      <p className={`t-body-accent ${styles.title}`}>{title}</p>
      <p className={`t-small ${styles.text}`}>{children}</p>
      {source && <p className={`t-caption ${styles.source}`}>{source}</p>}
    </div>
  );
}
