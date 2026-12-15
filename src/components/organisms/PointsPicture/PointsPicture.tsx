"use client";

import { MapPoint } from "@/components/molecules/MapPoint/MapPoint";
import { PointNote } from "@/components/molecules/PointNote/PointNote";
import styles from "./PointsPicture.module.css";

/*
  Организм «Изображение с точками» (Figma 725:11896): картинка 656 × 600 с точками разбора.
  Нажатие на точку открывает пояснение рядом с ней; повторное нажатие закрывает.
  Каждая точка знает, с какой стороны показать пояснение (popup), чтобы оно не вылезло за картинку.

  Пример:
    <PointsPicture image="/schemes/lesson-1-theory.svg" alt="…" caption="…"
                   points={points} opened={[0, 1]} current={1} onSelect={(i) => …} />
*/

export type PicturePoint = {
  title: string;
  text: string;
  source?: string;
  /** Центр точки на картинке 656 × 600 */
  x: number;
  y: number;
  /** С какой стороны от точки открыть пояснение */
  popup: "right-top" | "right-bottom" | "left-top" | "left-bottom";
};

type PointsPictureProps = {
  image: string;
  alt: string;
  caption?: string;
  points: readonly PicturePoint[];
  /** Номера (с нуля) уже открытых точек */
  opened: readonly number[];
  /** Какая точка открыта сейчас (null — ни одна) */
  current: number | null;
  onSelect: (index: number) => void;
};

const WIDTH = 656;
const HEIGHT = 600;
const POINT_RADIUS = 18; // точка 36
const NOTE_GAP = 12; // от края точки до пояснения
const NOTE_SHIFT = 8; // пояснение начинается чуть выше (или ниже) точки, как в Figma

/** Где поставить пояснение относительно точки */
function notePosition(point: PicturePoint): React.CSSProperties {
  const [side, vertical] = point.popup.split("-");
  const horizontalOffset = POINT_RADIUS + NOTE_GAP;
  const verticalOffset = POINT_RADIUS + NOTE_SHIFT;
  return {
    ...(side === "right" ? { left: point.x + horizontalOffset } : { right: WIDTH - (point.x - horizontalOffset) }),
    ...(vertical === "top" ? { top: point.y - verticalOffset } : { bottom: HEIGHT - (point.y + verticalOffset) }),
  };
}

export function PointsPicture({ image, alt, caption, points, opened, current, onSelect }: PointsPictureProps) {
  const currentPoint = current !== null ? points[current] : null;

  return (
    <figure className={styles.picture}>
      {/* eslint-disable-next-line @next/next/no-img-element -- схема из Figma, векторная */}
      <img src={image} alt={alt} width={WIDTH} height={HEIGHT} className={styles.image} />
      {caption && <figcaption className={`t-small ${styles.caption}`}>{caption}</figcaption>}

      {points.map((point, i) => (
        <MapPoint
          key={point.title}
          number={i + 1}
          title={point.title}
          state={i === current ? "current" : opened.includes(i) ? "done" : "closed"}
          onClick={() => onSelect(i)}
          className={styles.point}
          style={{ left: point.x, top: point.y }}
        />
      ))}

      {currentPoint && (
        <PointNote
          key={current}
          title={currentPoint.title}
          source={currentPoint.source}
          className={styles.note}
          style={notePosition(currentPoint)}
        >
          {currentPoint.text}
        </PointNote>
      )}
    </figure>
  );
}
