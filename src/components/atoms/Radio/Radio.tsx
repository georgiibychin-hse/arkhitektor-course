/*
  Атом «Радио» (Figma 726:14130): кружок 20×20 слева в варианте ответа.
  Состояния: normal — «Обычный», hover — «Наведение», selected — «Выбран»,
  correct — «Верно», wrong — «Неверно», disabled — «Неактивен».
  Картинки скачаны из Figma в public/atoms.

  Радио само по себе не нажимается: состояние ему передает
  молекула «Вариант ответа», которая и ловит наведение и клик.

  Пример: <Radio state="selected" />
*/

export type RadioState = "normal" | "hover" | "selected" | "correct" | "wrong" | "disabled";

type RadioProps = {
  state?: RadioState;
  className?: string;
};

export function Radio({ state = "normal", className }: RadioProps) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- крошечный SVG, оптимизация Next не нужна
    <img
      src={`/atoms/radio-${state}.svg`}
      width={20}
      height={20}
      alt=""
      className={className}
      style={{ flexShrink: 0 }}
    />
  );
}
