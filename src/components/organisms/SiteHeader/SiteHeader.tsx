import { Logo } from "@/components/molecules/Logo/Logo";
import { ResumeButton } from "@/components/organisms/ResumeButton/ResumeButton";
import { PARTNER_LINE } from "@/lib/content";
import styles from "./SiteHeader.module.css";

/*
  Организм «Шапка главной» (Figma 731:16007):
  логотип слева; справа строка партнера и вторичная кнопка «Начать».
*/

export function SiteHeader() {
  return (
    <header className={styles.header}>
      <Logo />
      <div className={styles.right}>
        <p className={`t-small-accent ${styles.partner}`}>{PARTNER_LINE}</p>
        <ResumeButton variant="secondary" />
      </div>
    </header>
  );
}
