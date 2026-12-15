/* eslint-disable @next/next/no-img-element -- иллюстрации векторные, из Figma как есть */
import { Button } from "@/components/atoms/Button/Button";
import { BlockHeader } from "@/components/molecules/BlockHeader/BlockHeader";
import { Label } from "@/components/molecules/Label/Label";
import { NumberedItem } from "@/components/molecules/NumberedItem/NumberedItem";
import { HomeQuestion, type QuestionOption } from "@/components/organisms/HomeQuestion/HomeQuestion";
import { ResumeButton } from "@/components/organisms/ResumeButton/ResumeButton";
import { ReturnSwitch } from "@/components/organisms/ReturnSwitch/ReturnSwitch";
import { SiteHeader } from "@/components/organisms/SiteHeader/SiteHeader";
import { StepCard } from "@/components/organisms/StepCard/StepCard";
import { ARCHSCHOOL_URL, COURSE_TITLE, PARTNER_LINE } from "@/lib/content";
import styles from "./page.module.css";

/*
  Экран 01 «Главная · новый посетитель» (Figma 725:9685).
  Блоки сверху вниз: шапка → hero (у вернувшегося ученика вместо них «С возвращением», Р1) → «Попробуй сразу» → «Что ты сделаешь» →
  «Как это устроено и для кого» → архшкола → «Родителям» → темный призыв → подвал.
  Все кнопки «Начать» сами становятся «Продолжить», если ученик уже был в курсе.
*/

const question: QuestionOption[] = [
  {
    text: "Так красивее",
    feedback: "Красота важна, но угол здесь появился ради вида: дом повернут так, чтобы из окон была видна Волга",
  },
  {
    text: "Чтобы из окон был вид на Волгу",
    correct: true,
    feedback:
      "Дом повернут так, чтобы из окон была видна Волга. Так рассуждает архитектор: сначала смотрит на место, потом рисует дом",
  },
  {
    text: "Так меньше шума от дороги",
    feedback: "Шум тоже учитывали, но главное здесь вид: дом повернут так, чтобы из окон была видна Волга",
  },
];

const steps = [
  {
    title: "Место",
    description: "Решишь, как поставить дом на участке: где вид, где шум, где соседи",
    image: "/illustrations/step-1-site.svg",
  },
  {
    title: "Назначение и план",
    description: "Разложишь вход, лестницу и кафе так, чтобы людям было удобно",
    image: "/illustrations/step-2-plan.svg",
  },
  {
    title: "Фасад",
    description: "Выберешь окна, витрины и вход",
    image: "/illustrations/step-3-facade.svg",
  },
  {
    title: "Материал",
    description: "Подберешь материал и цвет в пределах бюджета заказчика",
    image: "/illustrations/step-4-material.svg",
  },
];

const howItWorks = [
  "Задание от заказчика — как у настоящего архитектора",
  "Теория на реальных зданиях Нижнего",
  "Решения проверяются сразу: если ошибся, курс подскажет, что попробовать",
];

export default function Home() {
  return (
    <>
      <main>
        <ReturnSwitch>
          <SiteHeader />
          {/* Hero */}
          <section className={styles.section}>
          <div className={styles.heroRow}>
            <div className={styles.heroText}>
              <div className={styles.heroHead}>
                <BlockHeader
                  size="display"
                  level={1}
                  eyebrowStyle="text"
                  eyebrow="Онлайн-курс для подростков · Нижний Новгород"
                  title="Попробуй себя архитектором"
                />
                <p className={`t-h4 ${styles.textColor}`}>
                  Спроектируй здание для участка в&nbsp;Нижнем Новгороде за&nbsp;4&nbsp;коротких урока
                </p>
              </div>
              <div className={styles.labels}>
                <Label>4 урока по 10–15 минут</Label>
                <Label>Бесплатно</Label>
                <Label>Без регистрации</Label>
              </div>
              <div className={styles.action}>
                <ResumeButton />
                <p className={`t-small ${styles.muted}`}>Уже начинал? Прогресс сохранится в&nbsp;этом браузере</p>
              </div>
              <div className={styles.trust}>
                <span className={styles.schoolLogo} aria-hidden="true" />
                <p className={`t-small-accent ${styles.muted}`}>{PARTNER_LINE}</p>
              </div>
            </div>
            <div className={`${styles.imageBox} ${styles.heroImage}`}>
              <img
                src="/illustrations/hero.svg"
                alt="Готовый проект ученика на участке: пример того, что получится в конце"
                className={styles.illustration}
              />
            </div>
          </div>
          </section>
        </ReturnSwitch>

        {/* Попробуй сразу */}
        <section className={`${styles.section} ${styles.grey} ${styles.stack}`}>
          <BlockHeader
            size="h1"
            eyebrowStyle="text"
            eyebrow="Попробуй сразу"
            title="Почему этот дом стоит углом к улице?"
          />
          <div className={styles.questionRow}>
            <div className={styles.photoPlaceholder}>
              <p className={`t-small-accent ${styles.muted}`}>
                Фото нижегородского дома
                <br />
                [здание подобрать]
              </p>
            </div>
            <div className={styles.half}>
              <HomeQuestion options={question} />
            </div>
          </div>
        </section>

        {/* Что ты сделаешь */}
        <section className={`${styles.section} ${styles.stack}`}>
          <BlockHeader
            size="h1"
            eyebrowStyle="text"
            eyebrow="Что ты сделаешь"
            title="4 шага — и твое здание готово"
          />
          <div className={styles.steps}>
            {steps.map((step, index) => (
              <StepCard key={step.title} number={`0${index + 1}`} {...step} />
            ))}
          </div>
          <div className={styles.final}>
            <div className={`${styles.imageBox} ${styles.finalImage}`}>
              <img src="/illustrations/final.svg" alt="" className={styles.illustration} />
            </div>
            <BlockHeader
              size="h2"
              level={3}
              eyebrowStyle="text"
              eyebrow="Финал"
              title="Свой проект целиком — скачай и покажи друзьям"
              className={styles.grow}
            />
            <ResumeButton />
          </div>
        </section>

        {/* Как это устроено и для кого */}
        <section className={`${styles.section} ${styles.grey}`}>
          <div className={styles.twoColumns}>
            <div className={styles.howItWorks}>
              <BlockHeader
                size="h1"
                eyebrowStyle="text"
                eyebrow="Как это устроено"
                title="Как у настоящего архитектора"
              />
              {howItWorks.map((text, index) => (
                <NumberedItem key={text} number={index + 1}>
                  {text}
                </NumberedItem>
              ))}
            </div>
            <div className={styles.forWhom}>
              <BlockHeader
                size="h2"
                eyebrowStyle="text"
                eyebrow="Для кого"
                title="Для всех, кому интересно, как устроены дома вокруг"
                description="Подготовка не нужна, рисовать уметь не обязательно"
                descriptionStyle="lead"
              />
            </div>
          </div>
        </section>

        {/* Архшкола Дома архитектора */}
        <section className={styles.section}>
          <div className={styles.schoolRow}>
            <div className={`${styles.imageBox} ${styles.schoolImage}`}>
              <img src="/illustrations/archschool.svg" alt="Занятие в архшколе" className={styles.illustration} />
            </div>
            <div className={styles.schoolText}>
              <div className={styles.schoolContent}>
                <BlockHeader
                  size="h1"
                  eyebrowStyle="text"
                  eyebrow="Архшкола Дома архитектора"
                  title="Хочешь заниматься всерьез?"
                />
                <p className={`t-lead ${styles.textColor}`}>
                  В&nbsp;архшколе делают проекты и&nbsp;макеты и&nbsp;изучают город вместе с&nbsp;преподавателями.
                  Курсы для детей и&nbsp;подростков от&nbsp;5&nbsp;до&nbsp;18&nbsp;лет
                </p>
              </div>
              <Button variant="secondary" href={ARCHSCHOOL_URL}>
                Курсы архшколы ↗
              </Button>
            </div>
          </div>
        </section>

        {/* Родителям */}
        <section className={styles.parentsSection}>
          <div className={styles.parents}>
            <h2 className={`t-h4 ${styles.parentsTitle}`}>Родителям</h2>
            <p className={`t-body ${styles.textColor}`}>
              Курс бесплатный и&nbsp;без регистрации. Личные данные не&nbsp;собираются: прогресс хранится только
              в&nbsp;браузере на&nbsp;устройстве. Каждый урок занимает 10–15 минут. Курс сделан вместе с&nbsp;архшколой
              Дома архитектора
            </p>
          </div>
        </section>

        {/* Финальный призыв */}
        <section className={styles.cta}>
          <div className={styles.ctaHead}>
            <h2 className={`t-h1 ${styles.onDark}`}>Готов попробовать?</h2>
            <p className={`t-body ${styles.onDarkMuted}`}>4 урока по 10–15 минут</p>
          </div>
          <ResumeButton variant="secondary" startLabel="Начать курс" continueLabel="Продолжить курс" />
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerColumn}>
          <p className="t-body-accent">{COURSE_TITLE}</p>
          <p className={`t-small ${styles.muted}`}>Дипломный проект, НИУ ВШЭ, 2026</p>
        </div>
        <div className={styles.footerColumn}>
          <p className={`t-small-accent ${styles.textColor}`}>{PARTNER_LINE}</p>
          <p className={`t-small ${styles.muted}`}>Контакты [уточнить]</p>
        </div>
      </footer>
    </>
  );
}
