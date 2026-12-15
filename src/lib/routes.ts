/*
  Адреса всех экранов сценария 1 «Новый пользователь» в порядке прохождения.
  id — короткое имя шага для сохранения прогресса;
  frames — какие кадры Figma v4 этот экран объединяет
  (несколько кадров = один экран с разными состояниями).

  Ссылки в коде всегда берем отсюда: ROUTES.home, ROUTES.lesson1Task…
  Если адрес поменяется, править только здесь.
*/

export const SCREENS = [
  { id: "home", href: "/", frames: "01", title: "Главная" },
  { id: "onboarding-role", href: "/onboarding/role", frames: "02", title: "Онбординг · роль и письмо" },
  { id: "onboarding-site", href: "/onboarding/site", frames: "03", title: "Онбординг · участок" },
  { id: "onboarding-path", href: "/onboarding/path", frames: "04", title: "Онбординг · путь курса" },
  { id: "lesson1-task", href: "/lesson/1/task", frames: "05", title: "Урок 1 · задание" },
  { id: "lesson1-why", href: "/lesson/1/why", frames: "06–07d", title: "Урок 1 · «Почему так?»" },
  { id: "lesson1-theory", href: "/lesson/1/theory", frames: "08–09b", title: "Урок 1 · теория" },
  { id: "lesson1-memo", href: "/lesson/1/memo", frames: "10", title: "Урок 1 · памятка" },
  { id: "lesson1-practice-1", href: "/lesson/1/practice/1", frames: "10a0–10b2", title: "Урок 1 · практика 1" },
  { id: "lesson1-practice-2", href: "/lesson/1/practice/2", frames: "10c–10d2", title: "Урок 1 · практика 2" },
  { id: "lesson1-practice-3", href: "/lesson/1/practice/3", frames: "10e–10g", title: "Урок 1 · практика 3" },
  { id: "lesson1-practice-4", href: "/lesson/1/practice/4", frames: "11–15", title: "Урок 1 · практика 4" },
  { id: "lesson1-project", href: "/lesson/1/project", frames: "16–19", title: "Урок 1 · конструктор" },
  { id: "lesson1-result", href: "/lesson/1/result", frames: "20", title: "Урок 1 · итог" },
  { id: "map", href: "/map", frames: "21", title: "Карта курса" },
] as const;

export type ScreenId = (typeof SCREENS)[number]["id"];

/** Адрес экрана по его id */
export function hrefOf(id: ScreenId): string {
  return SCREENS.find((s) => s.id === id)!.href;
}

/** Id экрана по адресу (или undefined, если это не экран сценария) */
export function screenIdOf(href: string): ScreenId | undefined {
  return SCREENS.find((s) => s.href === href)?.id;
}

/** Первый экран после главной — куда ведет «Начать» */
export const FIRST_STEP: ScreenId = "onboarding-role";
