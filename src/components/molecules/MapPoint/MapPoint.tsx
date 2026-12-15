import styles from "./MapPoint.module.css";

/*
  Молекула «Точка разбора» (Figma «Точка N / … · не открыта / выбрана / открыта»):
  круглая кнопка 36 на картинке. Нажатие открывает пояснение рядом.
  closed — «Не открыта» (белая с номером), current — «Выбрана» (темная с номером),
  done — «Открыта» (темная с галочкой).
  В Figma точки 35,76 из-за масштаба картинки — в коде 36.

  Пример: <MapPoint number={2} title="Улица" state="current" onClick={…} />
*/

type MapPointProps = {
  number: number;
  /** Название точки — для экранного диктора: «Точка 2: Улица» */
  title: string;
  state: "closed" | "current" | "done";
  onClick: () => void;
  className?: string;
  style?: React.CSSProperties;
};

export function MapPoint({ number, title, state, onClick, className, style }: MapPointProps) {
  return (
    <button
      type="button"
      className={[styles.point, styles[state], className].filter(Boolean).join(" ")}
      style={style}
      onClick={onClick}
      aria-label={`Точка ${number}: ${title}${state === "done" ? ", открыта" : ""}`}
      aria-expanded={state === "current"}
    >
      <span aria-hidden="true">{state === "done" ? "✓" : number}</span>
    </button>
  );
}
