import Link from "next/link";
import type { ReactNode } from "react";
import styles from "./Button.module.css";

/*
  Атом «Кнопка» (Figma 725:9457).
  Тип: «Основная» (темная) или «Вторичная» (белая с обводкой).
  Состояния «Наведение» и «Неактивна» браузер включает сам: при наведении мыши
  и когда у кнопки стоит disabled.

  Примеры:
    <Button>Поехали</Button>
    <Button variant="secondary" onClick={...}>Письмо</Button>
    <Button href="/lesson/1">Начать</Button>   ← кнопка-ссылка на другой экран
*/

type ButtonProps = {
  children: ReactNode;
  /** primary — «Основная», secondary — «Вторичная» */
  variant?: "primary" | "secondary";
  /** Если указан адрес, кнопка ведет на другую страницу */
  href?: string;
  onClick?: () => void;
  disabled?: boolean;
  type?: "button" | "submit";
  className?: string;
};

export function Button({
  children,
  variant = "primary",
  href,
  onClick,
  disabled = false,
  type = "button",
  className,
}: ButtonProps) {
  const classes = [styles.button, styles[variant], className]
    .filter(Boolean)
    .join(" ");

  // Ссылка-кнопка (неактивной ссылка не бывает: если disabled, рисуем обычную кнопку)
  if (href && !disabled) {
    return (
      <Link href={href} className={classes} onClick={onClick}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  );
}
