"use client";

import { useSyncExternalStore } from "react";
import { FIRST_STEP, hrefOf, type ScreenId } from "@/lib/routes";

/*
  Прогресс ученика. Хранится в браузере (localStorage) — без регистрации и сервера.
  Если ученик закроет вкладку и вернется, «Продолжить» приведет туда, где он остановился.

  Что храним:
    lastScreen — последний открытый экран курса;
    completed  — экраны, которые ученик прошел до конца (нажал «Дальше»);
    answers    — ответы в заданиях и решения в конструкторе (заполним на шагах урока).

  Как пользоваться в компоненте:
    const progress = useProgress();          // текущий прогресс (null — еще не начинал)
    markVisited("lesson1-task");             // ученик открыл экран
    markCompleted("lesson1-task");           // ученик прошел экран
    resetProgress();                         // «Начать заново»
*/

const STORAGE_KEY = "arkhitektor-progress-v1";

export type Progress = {
  lastScreen: ScreenId;
  completed: ScreenId[];
  answers: Record<string, unknown>;
  updatedAt: string;
};

// ---------- чтение и запись ----------

let cache: Progress | null | undefined; // undefined — еще не читали
const listeners = new Set<() => void>();

function read(): Progress | null {
  if (cache !== undefined) return cache;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    cache = raw ? (JSON.parse(raw) as Progress) : null;
  } catch {
    cache = null; // испорченные данные или запрет хранения — ведем себя как новый ученик
  }
  return cache;
}

function write(next: Progress | null) {
  cache = next;
  try {
    if (next) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    else window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // хранилище недоступно (например, приватный режим) — прогресс живет до закрытия вкладки
  }
  listeners.forEach((l) => l());
}

function update(change: (p: Progress) => Progress) {
  const current: Progress = read() ?? {
    lastScreen: FIRST_STEP,
    completed: [],
    answers: {},
    updatedAt: new Date().toISOString(),
  };
  write({ ...change(current), updatedAt: new Date().toISOString() });
}

// ---------- действия ----------

export function markVisited(id: ScreenId) {
  if (id === "home") return; // главная — не шаг курса
  update((p) => ({ ...p, lastScreen: id }));
}

export function markCompleted(id: ScreenId) {
  update((p) => (p.completed.includes(id) ? p : { ...p, completed: [...p.completed, id] }));
}

export function saveAnswer(key: string, value: unknown) {
  update((p) => ({ ...p, answers: { ...p.answers, [key]: value } }));
}

export function resetProgress() {
  write(null);
}

// ---------- возвращение в курс (Р3) ----------

const RETURN_KEY = "arkhitektor-return";

/**
  Ученик нажал «Продолжить» на главной или карте: запоминаем (до закрытия вкладки),
  на какой экран он возвращается, чтобы там показать плашку «С возвращением!».
*/
export function markReturn() {
  const p = read();
  if (!p) return;
  try {
    window.sessionStorage.setItem(RETURN_KEY, p.lastScreen);
  } catch {
    // хранилище недоступно — просто без плашки
  }
}

/** Экран спрашивает: вернулся ли ученик именно сюда? Ответ «да» — один раз, потом метка стирается */
export function takeReturn(id: ScreenId): boolean {
  try {
    if (window.sessionStorage.getItem(RETURN_KEY) !== id) return false;
    window.sessionStorage.removeItem(RETURN_KEY);
    return true;
  } catch {
    return false;
  }
}

/** Куда вести кнопку «Начать» / «Продолжить» */
export function resumeHref(progress: Progress | null): string {
  return hrefOf(progress?.lastScreen ?? FIRST_STEP);
}

// ---------- хук для компонентов ----------

function subscribe(listener: () => void) {
  listeners.add(listener);
  // если прогресс поменяли в другой вкладке — тоже узнаем
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) {
      cache = undefined;
      listener();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

/**
 * Текущий прогресс. На сервере и в первый миг загрузки — null
 * (сервер не видит localStorage), затем подставится сохраненный.
 */
export function useProgress(): Progress | null {
  return useSyncExternalStore(subscribe, read, () => null);
}
