import styles from "./StepCard.module.css";

/*
  Организм «Карточка шага v2» (Figma 725:9623): серая карточка шага курса на главной.
  [номер 8 иллюстрация] 16 [название 8 описание].
  Иллюстрация шире своего окошка 160 по высоте и обрезается сверху и снизу — как в Figma.

  Пример:
    <StepCard number="01" title="Место" image="/illustrations/step-1-site.svg"
              description="Решишь, как поставить дом на участке…" />
*/

type StepCardProps = {
  number: string;
  title: string;
  description: string;
  image: string;
  className?: string;
};

export function StepCard({ number, title, description, image, className }: StepCardProps) {
  return (
    <article className={[styles.card, className].filter(Boolean).join(" ")}>
      <div className={styles.top}>
        <p className={`t-small-accent ${styles.number}`}>{number}</p>
        <div className={styles.imageBox}>
          {/* eslint-disable-next-line @next/next/no-img-element -- векторная иллюстрация из Figma */}
          <img src={image} alt="" className={styles.image} />
        </div>
      </div>
      <div className={styles.text}>
        <h3 className="t-h4">{title}</h3>
        <p className={`t-body ${styles.description}`}>{description}</p>
      </div>
    </article>
  );
}
