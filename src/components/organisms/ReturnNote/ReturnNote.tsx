"use client";

import { useEffect, useState } from "react";
import { Feedback } from "@/components/molecules/Feedback/Feedback";
import { LESSON_1 } from "@/lib/lessons/lesson1";
import { takeReturn } from "@/lib/progress";
import type { ScreenId } from "@/lib/routes";
import { tp } from "@/lib/typograph";

/*
  Плашка «С возвращением!» (Figma Р3 725:26670 — «Отклик», нейтральный).
  Видна, только если ученик пришел на этот экран кнопкой «Продолжить» с главной или карты
  (lib/progress.ts: markReturn / takeReturn). Уходит, когда появляется отклик на ответ (hidden),
  чтобы две плашки не вытолкнули задание за край экрана.

  Пример: <ReturnNote id="lesson1-practice-2" hidden={Boolean(feedback)} />
*/

type ReturnNoteId = keyof typeof LESSON_1.returnNote;

export function ReturnNote({ id, hidden = false }: { id: ReturnNoteId & ScreenId; hidden?: boolean }) {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    // Читаем sessionStorage только в браузере, после первой отрисовки
    // eslint-disable-next-line react-hooks/set-state-in-effect -- одна проверка при открытии экрана
    if (takeReturn(id)) setShown(true);
  }, [id]);

  if (!shown || hidden) return null;
  return (
    <Feedback type="neutral" title={LESSON_1.returnNote.title}>
      {tp(LESSON_1.returnNote[id])}
    </Feedback>
  );
}
