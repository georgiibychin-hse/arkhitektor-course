import styles from "./ObjectNote.module.css";

/*
  Молекула «Сообщение у объекта» (Figma, кадры 17 и 17b): плашка 280 рядом с «!» на участке.
  problem — что не так (белая, темная рамка), fix — «Как исправить» (желтая, как подсказка).
  [заголовок Small accent] 4 [текст Small], поля 16, скругление 12.

  Пример: <ObjectNote type="problem" title="Площадка у дороги">Во дворе будет шумно…</ObjectNote>
*/

type ObjectNoteProps = {
  type: "problem" | "fix";
  title: string;
  children: string;
  className?: string;
  style?: React.CSSProperties;
};

export function ObjectNote({ type, title, children, className, style }: ObjectNoteProps) {
  return (
    <div className={[styles.note, styles[type], className].filter(Boolean).join(" ")} style={style} role="status">
      <p className={`t-small-accent ${styles.title}`}>{title}</p>
      <p className={`t-small ${styles.text}`}>{children}</p>
    </div>
  );
}
