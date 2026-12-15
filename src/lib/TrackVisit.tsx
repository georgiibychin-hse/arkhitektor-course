"use client";

import { useEffect } from "react";
import { markVisited } from "@/lib/progress";
import type { ScreenId } from "@/lib/routes";

/*
  Невидимый помощник: ставится на страницу экрана и запоминает,
  что ученик дошел до него. По этой записи «Продолжить» ведет сюда.
*/

export function TrackVisit({ id }: { id: ScreenId }) {
  useEffect(() => {
    markVisited(id);
  }, [id]);
  return null;
}
