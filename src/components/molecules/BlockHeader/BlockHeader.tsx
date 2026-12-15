import type { ReactNode } from "react";
import { Label } from "@/components/molecules/Label/Label";
import styles from "./BlockHeader.module.css";

/*
  Молекула «Шапка блока» (Figma 728:16004): надзаголовок → заголовок → пояснение, шаг 8.
  size: display / h1 / h2 / h3 — какой текстовый стиль у заголовка.
    display в библиотеке нет, но так устроена шапка hero на главной.
  Надзаголовок:
    eyebrowStyle="label" — с точкой (компонент «Метка»), как в уроках;
    eyebrowStyle="text"  — просто серый текст Small accent, как в секциях главной.
  Пояснение под заголовком меняет стиль вслед за размером:
    h1 → Lead, h2 → Body, h3 → Body accent (как в Figma).
    Если в макете иначе — descriptionStyle задает стиль пояснения явно.
  level — какой это заголовок для браузера и экранного диктора (h1…h3);
  на странице ровно один h1.

  Пример:
    <BlockHeader size="h1" level={2} eyebrow="Как это устроено" eyebrowStyle="text"
                 title="Как у настоящего архитектора" />
*/

type BlockHeaderProps = {
  title: ReactNode;
  eyebrow?: string;
  eyebrowStyle?: "label" | "text";
  description?: ReactNode;
  descriptionStyle?: keyof typeof descriptionClassByStyle;
  size?: "display" | "h1" | "h2" | "h3";
  level?: 1 | 2 | 3;
  className?: string;
};

const titleClass = {
  display: "t-display",
  h1: "t-h1",
  h2: "t-h2",
  h3: "t-h3",
} as const;

const descriptionClassByStyle = {
  lead: "t-lead",
  body: "t-body",
  "body-accent": "t-body-accent",
} as const;

const descriptionClass = {
  display: "t-lead",
  h1: "t-lead",
  h2: "t-body",
  h3: "t-body-accent",
} as const;

export function BlockHeader({
  title,
  eyebrow,
  eyebrowStyle = "label",
  description,
  descriptionStyle,
  size = "h1",
  level = 2,
  className,
}: BlockHeaderProps) {
  const Heading = `h${level}` as const;
  const descriptionCls = descriptionStyle ? descriptionClassByStyle[descriptionStyle] : descriptionClass[size];
  return (
    <div className={[styles.header, className].filter(Boolean).join(" ")}>
      {eyebrow &&
        (eyebrowStyle === "label" ? (
          <Label>{eyebrow}</Label>
        ) : (
          <p className={`t-small-accent ${styles.eyebrowText}`}>{eyebrow}</p>
        ))}
      <Heading className={`${titleClass[size]} ${styles.title}`}>{title}</Heading>
      {description && (
        <p
          className={`${descriptionCls} ${
            descriptionCls === "t-body-accent" ? styles.descriptionStrong : styles.description
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
