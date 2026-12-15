/*
  Атом «Точка» (Figma 726:14137): круг 8×8.
  normal — «Обычная» (серая), accent — «Акцент» (темная), inactive — «Неактивная» (светлая).
  Картинки скачаны из Figma в public/atoms.

  Пример: <Dot type="accent" />
*/

type DotProps = {
  type?: "normal" | "accent" | "inactive";
  className?: string;
};

export function Dot({ type = "normal", className }: DotProps) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- крошечный SVG, оптимизация Next не нужна
    <img
      src={`/atoms/dot-${type}.svg`}
      width={8}
      height={8}
      alt=""
      className={className}
      style={{ flexShrink: 0 }}
    />
  );
}
