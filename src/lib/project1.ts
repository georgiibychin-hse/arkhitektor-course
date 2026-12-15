/*
  Конструктор урока 1 «Место»: сетка участка, объекты и проверка условий.
  Здесь только «математика», без внешнего вида — чтобы правила было легко прочитать и поменять.

  Участок — сетка 24 × 16 клеток по 18,75 px (как в Figma; видимые линии сетки — через две клетки).
  Север сверху: улица наверху, Волга внизу.

  Объекты:
    дом       20 × 6 клеток, гостиные с одной длинной стороны (rot 0 — к Волге, 180 — к улице);
    двор      16 × 8;
    парковка  4 × 8;
    вход      3 клетки вдоль стены дома, всегда прилеплен к дому (side — какая стена, offset — сдвиг вдоль нее).
  Дом, двор и парковка не наезжают друг на друга. Поворот — на 90° по часовой, если объект помещается.
*/

export const CELL = 18.75;
export const COLS = 24;
export const ROWS = 16;
/** Где на картинке участка (656 × 600) начинается сетка */
export const PLOT_X = 168.75;
export const PLOT_Y = 112.5;

export type Kind = "house" | "yard" | "parking" | "entrance";
export type BoxKind = Exclude<Kind, "entrance">;
export type Rot = 0 | 90 | 180 | 270;
export type Side = "N" | "E" | "S" | "W";

export type Box = { col: number; row: number; rot: Rot };
export type Entrance = { side: Side; offset: number };
export type Layout = Partial<Record<BoxKind, Box>> & { entrance?: Entrance };

export type Rect = { col: number; row: number; w: number; h: number };

export const KINDS: Kind[] = ["house", "yard", "entrance", "parking"]; // порядок плиток в панели, как в Figma
const SIZE: Record<BoxKind, { w: number; h: number }> = {
  house: { w: 20, h: 6 },
  yard: { w: 16, h: 8 },
  parking: { w: 4, h: 8 },
};
const ENTRANCE_LEN = 3;
const SIDES: Side[] = ["N", "E", "S", "W"];

/** Размер объекта в клетках с учетом поворота */
export function sizeOf(kind: BoxKind, rot: Rot) {
  const s = SIZE[kind];
  return rot === 90 || rot === 270 ? { w: s.h, h: s.w } : s;
}

export function rectOf(kind: BoxKind, box: Box): Rect {
  return { col: box.col, row: box.row, ...sizeOf(kind, box.rot) };
}

/** Куда смотрят гостиные: при rot 0 — на юг, к Волге; дальше по часовой */
export function livingSide(rot: Rot): Side {
  return SIDES[(2 + rot / 90) % 4];
}

/** Клетки входа: полоска в одну клетку снаружи стены дома */
export function entranceRect(house: Box, e: Entrance): Rect {
  const h = rectOf("house", house);
  if (e.side === "N") return { col: h.col + e.offset, row: h.row - 1, w: ENTRANCE_LEN, h: 1 };
  if (e.side === "S") return { col: h.col + e.offset, row: h.row + h.h, w: ENTRANCE_LEN, h: 1 };
  if (e.side === "W") return { col: h.col - 1, row: h.row + e.offset, w: 1, h: ENTRANCE_LEN };
  return { col: h.col + h.w, row: h.row + e.offset, w: 1, h: ENTRANCE_LEN };
}

function overlaps(a: Rect, b: Rect) {
  return a.col < b.col + b.w && b.col < a.col + a.w && a.row < b.row + b.h && b.row < a.row + a.h;
}

function inside(r: Rect) {
  return r.col >= 0 && r.row >= 0 && r.col + r.w <= COLS && r.row + r.h <= ROWS;
}

/** Можно ли поставить объект сюда: внутри участка и не на другой объект */
export function fits(layout: Layout, kind: BoxKind, box: Box) {
  const r = rectOf(kind, box);
  if (!inside(r)) return false;
  return (["house", "yard", "parking"] as BoxKind[]).every((other) => {
    const b = layout[other];
    return other === kind || !b || !overlaps(r, rectOf(other, b));
  });
}

/**
  Ближайшее свободное место к желаемому (col, row): сначала само место, потом все дальше.
  null — если на участке не осталось места для объекта такого размера.
*/
export function nearestFree(layout: Layout, kind: BoxKind, col: number, row: number, rot: Rot): Box | null {
  const { w, h } = sizeOf(kind, rot);
  const candidates: Box[] = [];
  for (let r = 0; r + h <= ROWS; r++) {
    for (let c = 0; c + w <= COLS; c++) candidates.push({ col: c, row: r, rot });
  }
  candidates.sort((a, b) => Math.hypot(a.col - col, a.row - row) - Math.hypot(b.col - col, b.row - row));
  return candidates.find((box) => fits(layout, kind, box)) ?? null;
}

/** Поставить или передвинуть объект; null — места нет */
export function placeBox(layout: Layout, kind: BoxKind, col: number, row: number, rot?: Rot): Layout | null {
  const r = rot ?? layout[kind]?.rot ?? 0;
  const box = nearestFree(layout, kind, col, row, r);
  if (!box) return null;
  return { ...layout, [kind]: box };
}

/** Повернуть на 90° по часовой вокруг центра; положения, где объект не помещается, пропускаются */
export function rotate(layout: Layout, kind: BoxKind): Layout {
  const box = layout[kind];
  if (!box) return layout;
  const old = sizeOf(kind, box.rot);
  for (let step = 1; step < 4; step++) {
    const rot = (((box.rot + step * 90) % 360) as Rot);
    const s = sizeOf(kind, rot);
    // центр остается на месте, потом ищем ближайшее свободное место
    const col = Math.round(box.col + old.w / 2 - s.w / 2);
    const row = Math.round(box.row + old.h / 2 - s.h / 2);
    const without = { ...layout, [kind]: undefined };
    const next = nearestFree(without, kind, col, row, rot);
    if (!next || Math.hypot(next.col - col, next.row - row) > 4) continue;
    const result: Layout = { ...layout, [kind]: next };
    // вход повернулся вместе с домом
    if (kind === "house" && layout.entrance) {
      result.entrance = rotateEntrance(layout.entrance, box.rot, rot);
    }
    return result;
  }
  return layout;
}

function rotateEntrance(e: Entrance, from: Rot, to: Rot): Entrance {
  const turns = ((to - from + 360) % 360) / 90;
  const side = SIDES[(SIDES.indexOf(e.side) + turns) % 4];
  const len = sizeOf("house", to);
  const wall = side === "N" || side === "S" ? len.w : len.h;
  // при развороте на 180° вход остается на той же стене дома, только с другой стороны света
  const offset = Math.min(Math.max(0, turns === 2 ? wall - ENTRANCE_LEN - e.offset : e.offset), wall - ENTRANCE_LEN);
  return { side, offset };
}

/** Вход у стены дома, ближайшей к точке (x, y в клетках) */
export function entranceAt(house: Box, x: number, y: number): Entrance {
  const h = rectOf("house", house);
  const dist: Record<Side, number> = {
    N: Math.abs(y - h.row),
    S: Math.abs(y - (h.row + h.h)),
    W: Math.abs(x - h.col),
    E: Math.abs(x - (h.col + h.w)),
  };
  const side = SIDES.reduce((best, s) => (dist[s] < dist[best] ? s : best), "N" as Side);
  const along = side === "N" || side === "S" ? x - h.col : y - h.row;
  const wall = side === "N" || side === "S" ? h.w : h.h;
  const offset = Math.min(Math.max(0, Math.round(along - ENTRANCE_LEN / 2)), wall - ENTRANCE_LEN);
  return { side, offset };
}

/** Следующая стена по часовой — так «поворачивается» вход */
export function nextEntranceSide(house: Box, e: Entrance): Entrance {
  const side = SIDES[(SIDES.indexOf(e.side) + 1) % 4];
  const h = sizeOf("house", house.rot);
  const wall = side === "N" || side === "S" ? h.w : h.h;
  return { side, offset: Math.min(e.offset, wall - ENTRANCE_LEN) };
}

/** Сдвиг входа вдоль стены на шаг (стрелками) */
export function shiftEntrance(house: Box, e: Entrance, step: number): Entrance {
  const h = sizeOf("house", house.rot);
  const wall = e.side === "N" || e.side === "S" ? h.w : h.h;
  return { ...e, offset: Math.min(Math.max(0, e.offset + step), wall - ENTRANCE_LEN) };
}

export function placedCount(layout: Layout) {
  return KINDS.filter((k) => layout[k]).length;
}

/* ---------- Проверка условий ---------- */

export type RuleId = "view" | "quiet" | "parking" | "entrance";
/** pending — нужных объектов еще нет на участке */
export type RuleState = "pending" | "ok" | "fail";

/** С какой стороны от дома объект: N/S/W/E, X — сбоку и сверху одновременно (по диагонали не бывает) */
function zone(r: Rect, house: Rect): Side | "X" {
  if (r.row >= house.row + house.h) return "S";
  if (r.row + r.h <= house.row) return "N";
  if (r.col + r.w <= house.col) return "W";
  if (r.col >= house.col + house.w) return "E";
  return "X";
}

export function checkRules(layout: Layout): Record<RuleId, RuleState> {
  const { house, yard, parking, entrance } = layout;
  const h = house && rectOf("house", house);
  const y = yard && rectOf("yard", yard);
  const p = parking && rectOf("parking", parking);

  // Вид на реку из гостиных: гостиные смотрят на юг, к Волге
  const view: RuleState = !house ? "pending" : livingSide(house.rot) === "S" ? "ok" : "fail";

  // Тихий двор: двор за домом со стороны Волги и не выходит за дом по ширине — дом закрывает его от улицы
  const quiet: RuleState =
    !h || !y ? "pending" : y.row >= h.row + h.h && y.col >= h.col && y.col + y.w <= h.col + h.w ? "ok" : "fail";

  // Парковка не во дворе: не стоит с той же стороны дома прямо перед двором или за ним
  let parkingState: RuleState = "pending";
  if (h && y && p) {
    const zp = zone(p, h);
    const zy = zone(y, h);
    const colsOverlap = p.col < y.col + y.w && y.col < p.col + p.w;
    const rowsOverlap = p.row < y.row + y.h && y.row < p.row + p.h;
    const inYard = zp === zy && (zp === "N" || zp === "S" ? colsOverlap : rowsOverlap);
    parkingState = inYard ? "fail" : "ok";
  }

  // К подъезду можно подойти с улицы: вход на северной стене
  const entranceState: RuleState = !entrance ? "pending" : entrance.side === "N" ? "ok" : "fail";

  return { view, quiet, parking: parkingState, entrance: entranceState };
}

/** У какого объекта показывать «!» для нарушенного правила */
export const RULE_OBJECT: Record<RuleId, Kind> = {
  view: "house",
  quiet: "yard",
  parking: "parking",
  entrance: "entrance",
};

/** Условия заказчика (без них окно «Не все условия выполнены»), остальное — советы архитектора */
export const CUSTOMER_RULES: RuleId[] = ["view", "quiet"];
export const ADVICE_RULES: RuleId[] = ["parking", "entrance"];
/** Порядок, в котором показываем нарушения: сначала условия заказчика */
export const RULE_ORDER: RuleId[] = ["quiet", "view", "entrance", "parking"];
