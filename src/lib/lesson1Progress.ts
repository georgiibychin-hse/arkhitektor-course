import type { Progress } from "@/lib/progress";
import type { ScreenId } from "@/lib/routes";

/*
  Где ученик в уроке 1 — для блока «С возвращением» на главной (Figma Р1 725:26508)
  и для карты курса (21, Р2). Только вычисления, без внешнего вида.

  Урок делится на части: задание, теория, 4 практики, шаг проекта, итог.
  Часть, в которой открыт последний экран, — текущая: все до нее «Уже сделано», она и дальше — «Впереди».
*/

type Unit = { stage: number; screens: ScreenId[]; label: string; practice?: number };

const UNITS: Unit[] = [
  { stage: 0, screens: ["lesson1-task", "lesson1-why"], label: "Задание урока" },
  { stage: 1, screens: ["lesson1-theory", "lesson1-memo"], label: "Теория: 4 решения архитектора" },
  { stage: 2, screens: ["lesson1-practice-1"], label: "", practice: 1 },
  { stage: 2, screens: ["lesson1-practice-2"], label: "", practice: 2 },
  { stage: 2, screens: ["lesson1-practice-3"], label: "", practice: 3 },
  { stage: 2, screens: ["lesson1-practice-4"], label: "", practice: 4 },
  { stage: 3, screens: ["lesson1-project"], label: "Шаг проекта: дом на участке" },
  { stage: 4, screens: ["lesson1-result"], label: "Итог урока" },
];

/** Подпись «Ты остановился: …» по последнему экрану */
const STOPPED_AT: Partial<Record<ScreenId, string>> = {
  "lesson1-task": "задание",
  "lesson1-why": "задание, «Почему так?»",
  "lesson1-theory": "теория",
  "lesson1-memo": "теория, памятка",
  "lesson1-practice-1": "практика, задание 1 из 4",
  "lesson1-practice-2": "практика, задание 2 из 4",
  "lesson1-practice-3": "практика, задание 3 из 4",
  "lesson1-practice-4": "практика, задание 4 из 4",
  "lesson1-project": "шаг проекта",
  "lesson1-result": "итог урока",
};

export type Lesson1State = {
  /** not-started — нет прогресса или ученик еще в онбординге */
  status: "not-started" | "in-progress" | "done";
  /** Где остановился («практика, задание 2 из 4»); у онбординга — undefined */
  stoppedAt?: string;
  /** Этап урока для полосы «Задание · Теория · Практика · Проект · Итог»: 0–4, у пройденного 5 */
  stage: number;
  done: string[];
  ahead: string[];
};

/** Части урока одной строкой: подряд идущие практики склеиваются («Практика: задания 2–4») */
function labels(units: Unit[], kind: "done" | "ahead"): string[] {
  const out: string[] = [];
  for (let i = 0; i < units.length; i++) {
    const u = units[i];
    if (!u.practice) {
      out.push(kind === "done" && u.stage === 0 ? "Задание урока прочитано" : u.label);
      continue;
    }
    let j = i;
    while (j + 1 < units.length && units[j + 1].practice) j++;
    const from = u.practice;
    const to = units[j].practice!;
    if (kind === "done") {
      out.push(
        from === to
          ? `Практика: задание ${from} из 4`
          : from === 1 && to === 4
            ? "Практика: все 4 задания"
            : `Практика: задания ${from}–${to} из 4`,
      );
    } else {
      out.push(from === to ? `Практика: задание ${from} из 4` : `Практика: задания ${from}–${to}`);
    }
    i = j;
  }
  return out;
}

export function lesson1State(progress: Progress | null): Lesson1State {
  if (progress?.completed.includes("lesson1-result")) {
    return { status: "done", stage: 5, done: labels(UNITS, "done"), ahead: [] };
  }
  const index = progress ? UNITS.findIndex((u) => u.screens.includes(progress.lastScreen)) : -1;
  if (index < 0) {
    return { status: "not-started", stage: 0, done: [], ahead: labels(UNITS, "ahead") };
  }
  return {
    status: "in-progress",
    stoppedAt: STOPPED_AT[progress!.lastScreen],
    stage: UNITS[index].stage,
    done: labels(UNITS.slice(0, index), "done"),
    ahead: labels(UNITS.slice(index), "ahead"),
  };
}
