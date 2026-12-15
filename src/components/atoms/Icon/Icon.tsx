import styles from "./Icon.module.css";

/*
  Атом «Значок» (Figma 726:14117).
  В Figma это символы шрифта Onest SemiBold 16 в рамке шириной 16.
  check — «Галочка» (зеленая), cross — «Крест» (красный),
  circle — «Круг» (серый), dash — «Тире» (светло-серое).

  Пример: <Icon type="check" />
*/

const symbols = {
  check: "✓",
  cross: "✕",
  circle: "○",
  dash: "—",
} as const;

type IconProps = {
  type: keyof typeof symbols;
  className?: string;
};

export function Icon({ type, className }: IconProps) {
  return (
    // aria-hidden: значок — украшение, рядом всегда есть текст, экранный диктор его пропустит
    <span className={[styles.icon, styles[type], className].filter(Boolean).join(" ")} aria-hidden="true">
      {symbols[type]}
    </span>
  );
}
