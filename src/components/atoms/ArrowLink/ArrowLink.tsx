import Link from "next/link";
import styles from "./ArrowLink.module.css";

/*
  Атом «Ссылка со стрелкой» (Figma 726:14167): текст SemiBold со стрелкой →.
  size 14 — Small accent, size 16 — Body accent.
  Стрелка — часть текста, как в Figma.

  Пример: <ArrowLink href="/map">Подробнее</ArrowLink>  →  «Подробнее →»
*/

type ArrowLinkProps = {
  children: string;
  href?: string;
  onClick?: () => void;
  size?: 14 | 16;
  className?: string;
};

export function ArrowLink({ children, href, onClick, size = 14, className }: ArrowLinkProps) {
  const classes = [styles.link, styles[`s${size}`], className].filter(Boolean).join(" ");
  // Неразрывный пробел перед стрелкой, чтобы она не уехала на новую строку
  const text = `${children} →`;

  if (href) {
    return (
      <Link href={href} className={classes}>
        {text}
      </Link>
    );
  }
  return (
    <button type="button" className={classes} onClick={onClick}>
      {text}
    </button>
  );
}
