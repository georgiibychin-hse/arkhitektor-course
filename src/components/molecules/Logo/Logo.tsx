import Link from "next/link";
import { COURSE_TITLE } from "@/lib/content";
import styles from "./Logo.module.css";

/*
  Молекула «Логотип» (Figma 728:15951): темный знак 32×32 + название курса H4, шаг 16.
  Финальное название курса еще не выбрано — заглушка «Название курса» хранится
  в src/lib/content.ts и меняется в одном месте.
  Логотип ведет на главную.
*/

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={[styles.logo, className].filter(Boolean).join(" ")}>
      <span className={styles.mark} aria-hidden="true" />
      <span className="t-h4">{COURSE_TITLE}</span>
    </Link>
  );
}
