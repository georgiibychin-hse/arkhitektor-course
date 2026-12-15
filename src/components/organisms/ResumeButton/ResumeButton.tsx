"use client";

import { Button } from "@/components/atoms/Button/Button";
import { markReturn, resumeHref, useProgress } from "@/lib/progress";

/*
  Кнопка входа в курс. Сама смотрит в сохраненный прогресс:
    новый ученик      → «Начать»       → первый экран онбординга;
    уже был в курсе   → «Продолжить»   → экран, где остановился.
  Подписи можно поменять (например, «Начать курс»).
*/

type ResumeButtonProps = {
  variant?: "primary" | "secondary";
  startLabel?: string;
  continueLabel?: string;
};

export function ResumeButton({
  variant = "primary",
  startLabel = "Начать",
  continueLabel = "Продолжить",
}: ResumeButtonProps) {
  const progress = useProgress();
  return (
    <Button variant={variant} href={resumeHref(progress)} onClick={progress ? markReturn : undefined}>
      {progress ? continueLabel : startLabel}
    </Button>
  );
}
