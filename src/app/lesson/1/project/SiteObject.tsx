import { CELL, livingSide, type Box, type BoxKind, type Entrance, type Rot } from "@/lib/project1";
import { LESSON_1 } from "@/lib/lessons/lesson1";
import styles from "./project.module.css";

/*
  Как выглядят объекты на участке (по кадрам 17–18 Figma): дом, двор, парковка, вход.
  Только вид: куда ставить и что проверять, решает lib/project1.ts.
  Детали двора и парковки — картинки из Figma (public/schemes/lesson-1-project-*.svg).
*/

const project = LESSON_1.project;

/** Положение и размер входа в пикселях участка: полоска 15 px снаружи стены дома */
export function entrancePx(house: Box, e: Entrance, houseW: number, houseH: number) {
  const len = 3 * CELL;
  const thick = 15;
  const x0 = house.col * CELL;
  const y0 = house.row * CELL;
  if (e.side === "N") return { x: x0 + e.offset * CELL, y: y0 - thick, w: len, h: thick };
  if (e.side === "S") return { x: x0 + e.offset * CELL, y: y0 + houseH * CELL, w: len, h: thick };
  if (e.side === "W") return { x: x0 - thick, y: y0 + e.offset * CELL, w: thick, h: len };
  return { x: x0 + houseW * CELL, y: y0 + e.offset * CELL, w: thick, h: len };
}

type SiteObjectViewProps = {
  kind: BoxKind | "entrance";
  rot?: Rot;
  /** Для двора: выполнено ли условие «Тихий двор» — тогда подпись «· тихо» */
  quiet?: boolean;
  broken?: boolean;
};

/** Внешний вид объекта; размер задает обертка */
export function SiteObjectView({ kind, rot = 0, quiet = false, broken = false }: SiteObjectViewProps) {
  const vertical = rot === 90 || rot === 270;

  if (kind === "house") {
    const side = livingSide(rot);
    return (
      <span className={styles.house}>
        <span className={styles.parapet} />
        <span className={`${styles.windows} ${styles[`windows${side}`]}`}>
          {Array.from({ length: 12 }, (_, i) => (
            <span key={i} className={styles.window} />
          ))}
        </span>
        <span className={`t-small-accent ${styles.houseLabel}`}>{project.houseLabel}</span>
        <span className={`t-caption ${styles.livingLabel}`}>{project.living[side]}</span>
      </span>
    );
  }

  if (kind === "yard") {
    return (
      <span className={`${styles.yard} ${broken ? styles.broken : ""}`}>
        {/* eslint-disable-next-line @next/next/no-img-element -- детали площадки из Figma */}
        <img
          className={vertical ? styles.yardDetailsVertical : styles.yardDetails}
          src="/schemes/lesson-1-project-yard.svg"
          alt=""
          width={300}
          height={141}
        />
        <span className={`t-caption ${styles.objectLabel}`}>{quiet ? project.yardQuiet : project.yardLabel}</span>
      </span>
    );
  }

  if (kind === "parking") {
    return (
      <span className={`${styles.parking} ${broken ? styles.broken : ""}`}>
        {/* eslint-disable-next-line @next/next/no-img-element -- разметка и машины из Figma */}
        <img
          className={styles.parkingDetails}
          src={vertical ? "/schemes/lesson-1-project-parking-h.svg" : "/schemes/lesson-1-project-parking-v.svg"}
          alt=""
        />
        <span className={`t-caption ${styles.objectLabel}`}>{project.parkingLabel}</span>
      </span>
    );
  }

  return <span className={`${styles.entrance} ${broken ? styles.broken : ""}`} />;
}
