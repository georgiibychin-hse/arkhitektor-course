import Link from "next/link";
import { StepDots } from "@/components/molecules/StepDots/StepDots";
import { COURSE_TITLE } from "@/lib/content";
import styles from "./OnboardingHeader.module.css";

/*
  Организм «Верхняя панель / Онбординг» (Figma 731:15899):
  название курса слева (ведет на главную), прогресс онбординга справа.
*/

export function OnboardingHeader({ step, total = 3 }: { step: number; total?: number }) {
  return (
    <header className={styles.header}>
      <Link href="/" className={`t-body-accent ${styles.title}`}>
        {COURSE_TITLE}
      </Link>
      <StepDots current={step} total={total} />
    </header>
  );
}
