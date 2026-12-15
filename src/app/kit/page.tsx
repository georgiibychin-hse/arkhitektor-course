import type { Metadata } from "next";
import { ArrowLink } from "@/components/atoms/ArrowLink/ArrowLink";
import { Button } from "@/components/atoms/Button/Button";
import { Note } from "@/components/atoms/Note/Note";
import { Radio } from "@/components/atoms/Radio/Radio";
import { AnswerOption } from "@/components/molecules/AnswerOption/AnswerOption";
import { BlockHeader } from "@/components/molecules/BlockHeader/BlockHeader";
import { CheckedItem } from "@/components/molecules/CheckedItem/CheckedItem";
import { ConditionCheck } from "@/components/molecules/ConditionCheck/ConditionCheck";
import { ObjectNote } from "@/components/molecules/ObjectNote/ObjectNote";
import { ObjectTile } from "@/components/molecules/ObjectTile/ObjectTile";
import { LessonTerms } from "@/components/organisms/LessonTerms/LessonTerms";
import { DragLabel } from "@/components/molecules/DragLabel/DragLabel";
import { Feedback } from "@/components/molecules/Feedback/Feedback";
import { LabelSlot } from "@/components/molecules/LabelSlot/LabelSlot";
import { RoomCard } from "@/components/molecules/RoomCard/RoomCard";
import { SelectZone } from "@/components/molecules/SelectZone/SelectZone";
import { Label } from "@/components/molecules/Label/Label";
import { Logo } from "@/components/molecules/Logo/Logo";
import { NumberedItem } from "@/components/molecules/NumberedItem/NumberedItem";
import { HomeQuestion } from "@/components/organisms/HomeQuestion/HomeQuestion";
import { BottomBar } from "@/components/organisms/BottomBar/BottomBar";
import { LessonHeader } from "@/components/organisms/LessonHeader/LessonHeader";
import { SiteHeader } from "@/components/organisms/SiteHeader/SiteHeader";
import { StepCard } from "@/components/organisms/StepCard/StepCard";
import { Dot } from "@/components/atoms/Dot/Dot";
import { Icon } from "@/components/atoms/Icon/Icon";
import { NumberBadge } from "@/components/atoms/NumberBadge/NumberBadge";
import { ProgressBar } from "@/components/atoms/ProgressBar/ProgressBar";
import styles from "./kit.module.css";

export const metadata: Metadata = { title: "Витрина компонентов" };

// Служебная страница: здесь видно всю основу дизайна, чтобы сверять с Figma.
// Ученики ее не видят — ссылки на нее в курсе нет.

const textStyles = [
  { cls: "t-display", name: "Display", spec: "48 / 56 · SemiBold" },
  { cls: "t-h1", name: "H1", spec: "40 / 40 · SemiBold" },
  { cls: "t-h2", name: "H2", spec: "32 / 32 · SemiBold" },
  { cls: "t-h3", name: "H3", spec: "24 / 24 · SemiBold" },
  { cls: "t-h4", name: "H4", spec: "20 / 20 · SemiBold" },
  { cls: "t-lead", name: "Lead", spec: "20 / 28 · Regular" },
  { cls: "t-body", name: "Body", spec: "16 / 24 · Regular" },
  { cls: "t-body-accent", name: "Body accent", spec: "16 / 16 · SemiBold" },
  { cls: "t-small", name: "Small", spec: "14 / 20 · Regular" },
  { cls: "t-small-accent", name: "Small accent", spec: "14 / 14 · SemiBold" },
  { cls: "t-caption", name: "Caption", spec: "12 / 16 · Regular" },
];

const colorGroups = [
  {
    title: "Текст",
    colors: [
      ["--color-ink", "#121212", "основной текст"],
      ["--color-ink-soft", "#282828", "Lead в пунктах"],
      ["--color-text", "#3d3d3d", "пояснения"],
      ["--color-muted", "#6b6b6b", "надзаголовки"],
      ["--color-disabled-text", "#8c8c8c", "неактивное"],
      ["--color-disabled-text-strong", "#949494", "неактивная кнопка"],
    ],
  },
  {
    title: "Заливки и линии",
    colors: [
      ["--color-white", "#ffffff", "фон"],
      ["--color-surface-hover", "#fbfbfb", "наведение"],
      ["--color-surface-soft", "#f5f5f5", "серые секции"],
      ["--color-surface-pressed", "#f0f0f0", "вторичная · наведение"],
      ["--color-line", "#e6e6e6", "тонкие рамки"],
      ["--color-border", "#d1d1d1", "рамки"],
      ["--color-progress-now", "#7a7a7a", "прогресс · сейчас"],
      ["--color-dark-hover", "#404040", "основная · наведение"],
      ["--color-dark", "#1a1a1a", "основная кнопка"],
    ],
  },
  {
    title: "Обратная связь",
    colors: [
      ["--color-success", "#2e9e57", "верно"],
      ["--color-hint", "#e8b930", "подсказка · рамка"],
      ["--color-hint-text", "#805e05", "подсказка · текст"],
      ["--color-error", "#d55252", "ошибка"],
    ],
  },
];

const spaces = [4, 8, 12, 16, 24, 32, 40, 48, 64, 96, 120];

export default function KitPage() {
  return (
    <main className={styles.page}>
      <header className={styles.pageHeader}>
        <p className="t-small-accent">Служебная страница</p>
        <h1 className="t-h1">Витрина компонентов</h1>
      </header>

      <section className={styles.section}>
        <h2 className="t-h3">Текстовые стили</h2>
        <div className={styles.typeList}>
          {textStyles.map((s) => (
            <div key={s.cls} className={styles.typeRow}>
              <div className={styles.typeMeta}>
                <p className="t-small-accent">{s.name}</p>
                <p className="t-caption">{s.spec}</p>
              </div>
              <p className={s.cls}>Ставим дом на участок</p>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <h2 className="t-h3">Цвета</h2>
        {colorGroups.map((group) => (
          <div key={group.title} className={styles.colorGroup}>
            <h3 className="t-small-accent">{group.title}</h3>
            <div className={styles.colorGrid}>
              {group.colors.map(([token, hex, role]) => (
                <div key={token} className={styles.colorCard}>
                  <div
                    className={styles.swatch}
                    style={{ background: `var(${token})` }}
                  />
                  <div className={styles.colorText}>
                    <p className="t-small-accent">{role}</p>
                    <p className="t-caption">{hex}</p>
                    <p className="t-caption">{token}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>

      <section className={styles.section}>
        <h2 className="t-h3">Атомы</h2>

        <div className={styles.component}>
          <div className={styles.componentHeader}>
            <h3 className="t-h4">Кнопка</h3>
            <p className="t-small">
              Figma 725:9457 · наведи мышь, чтобы увидеть состояние «Наведение»
            </p>
          </div>
          <div className={styles.componentRow}>
            <div className={styles.componentCell}>
              <Button>Кнопка</Button>
              <p className="t-caption">Основная · обычная</p>
            </div>
            <div className={styles.componentCell}>
              <Button disabled>Кнопка</Button>
              <p className="t-caption">Основная · неактивна</p>
            </div>
            <div className={styles.componentCell}>
              <Button variant="secondary">Кнопка</Button>
              <p className="t-caption">Вторичная · обычная</p>
            </div>
            <div className={styles.componentCell}>
              <Button variant="secondary" disabled>
                Кнопка
              </Button>
              <p className="t-caption">Вторичная · неактивна</p>
            </div>
            <div className={styles.componentCell}>
              <Button href="/">Начать</Button>
              <p className="t-caption">Кнопка-ссылка (ведет на главную)</p>
            </div>
          </div>
        </div>

        <div className={styles.component}>
          <div className={styles.componentHeader}>
            <h3 className="t-h4">Значок</h3>
            <p className="t-small">Figma 726:14117</p>
          </div>
          <div className={styles.componentRow}>
            {(
              [
                ["check", "Галочка"],
                ["cross", "Крест"],
                ["circle", "Круг"],
                ["dash", "Тире"],
              ] as const
            ).map(([type, name]) => (
              <div key={type} className={styles.componentCell}>
                <Icon type={type} />
                <p className="t-caption">{name}</p>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.component}>
          <div className={styles.componentHeader}>
            <h3 className="t-h4">Точка</h3>
            <p className="t-small">Figma 726:14137</p>
          </div>
          <div className={styles.componentRow}>
            {(
              [
                ["normal", "Обычная"],
                ["accent", "Акцент"],
                ["inactive", "Неактивная"],
              ] as const
            ).map(([type, name]) => (
              <div key={type} className={styles.componentCell}>
                <Dot type={type} />
                <p className="t-caption">{name}</p>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.component}>
          <div className={styles.componentHeader}>
            <h3 className="t-h4">Полоса</h3>
            <p className="t-small">Figma 726:14144 · ширина берется от родителя, здесь 120</p>
          </div>
          <div className={styles.componentRow}>
            {(
              [
                ["done", "Пройден"],
                ["current", "Сейчас"],
                ["ahead", "Впереди"],
              ] as const
            ).map(([state, name]) => (
              <div key={state} className={styles.componentCell} style={{ width: 120 }}>
                <ProgressBar state={state} />
                <p className="t-caption">{name}</p>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.component}>
          <div className={styles.componentHeader}>
            <h3 className="t-h4">Номер</h3>
            <p className="t-small">Figma 726:14160</p>
          </div>
          <div className={styles.componentRow}>
            <div className={styles.componentCell}>
              <NumberBadge type="outline">1</NumberBadge>
              <p className="t-caption">28 · Контур</p>
            </div>
            <div className={styles.componentCell}>
              <NumberBadge type="green">1</NumberBadge>
              <p className="t-caption">28 · Зеленый</p>
            </div>
            <div className={styles.componentCell}>
              <NumberBadge type="dark">1</NumberBadge>
              <p className="t-caption">28 · Темный</p>
            </div>
            <div className={styles.componentCell}>
              <NumberBadge size={36} type="light">1</NumberBadge>
              <p className="t-caption">36 · Светлый</p>
            </div>
            <div className={styles.componentCell}>
              <NumberBadge size={36} type="dark">1</NumberBadge>
              <p className="t-caption">36 · Темный</p>
            </div>
          </div>
        </div>

        <div className={styles.component}>
          <div className={styles.componentHeader}>
            <h3 className="t-h4">Радио</h3>
            <p className="t-small">Figma 726:14130 · состояние передает «Вариант ответа»</p>
          </div>
          <div className={styles.componentRow}>
            {(
              [
                ["normal", "Обычный"],
                ["hover", "Наведение"],
                ["selected", "Выбран"],
                ["correct", "Верно"],
                ["wrong", "Неверно"],
                ["disabled", "Неактивен"],
              ] as const
            ).map(([state, name]) => (
              <div key={state} className={styles.componentCell}>
                <Radio state={state} />
                <p className="t-caption">{name}</p>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.component}>
          <div className={styles.componentHeader}>
            <h3 className="t-h4">Ссылка со стрелкой</h3>
            <p className="t-small">Figma 726:14167 · наведи мышь — появится подчеркивание</p>
          </div>
          <div className={styles.componentRow}>
            <div className={styles.componentCell}>
              <ArrowLink href="/kit">Подробнее</ArrowLink>
              <p className="t-caption">14</p>
            </div>
            <div className={styles.componentCell}>
              <ArrowLink href="/kit" size={16}>
                Подробнее
              </ArrowLink>
              <p className="t-caption">16</p>
            </div>
          </div>
        </div>

        <div className={styles.component}>
          <div className={styles.componentHeader}>
            <h3 className="t-h4">Примечание</h3>
            <p className="t-small">Figma 725:9511</p>
          </div>
          <div className={styles.componentRow}>
            <Note>В прототипе перетаскивание заменено нажатием</Note>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <h2 className="t-h3">Молекулы</h2>

        <div className={styles.component}>
          <div className={styles.componentHeader}>
            <h3 className="t-h4">Метка</h3>
            <p className="t-small">Figma 725:9470</p>
          </div>
          <div className={styles.componentRow}>
            <Label>Шаг 1 из 4 · Место</Label>
            <Label type="accent">Шаг 1 из 4 · Место</Label>
          </div>
        </div>

        <div className={styles.component}>
          <div className={styles.componentHeader}>
            <h3 className="t-h4">Шапка блока</h3>
            <p className="t-small">Figma 728:16004 · H1, H2, H3 и вариант с текстовым надзаголовком</p>
          </div>
          <div className={styles.componentGrid}>
            <BlockHeader size="h1" eyebrow="Шаг 1 из 4 · Место" title="Заголовок" description="Пояснение" />
            <BlockHeader size="h2" eyebrow="Практика · задание 1 из 4" title="Заголовок" description="Пояснение" />
            <BlockHeader size="h3" eyebrow="Практика · задание 1 из 4" title="Заголовок" description="Пояснение" />
            <BlockHeader size="h1" eyebrow="Как это устроено" eyebrowStyle="text" title="Как у настоящего архитектора" />
          </div>
        </div>

        <div className={styles.component}>
          <div className={styles.componentHeader}>
            <h3 className="t-h4">Вариант ответа</h3>
            <p className="t-small">Figma 725:9477 · наведи на первый — появится состояние «Наведение»</p>
          </div>
          <div className={styles.componentColumn}>
            <AnswerOption>Вариант ответа · обычный</AnswerOption>
            <AnswerOption state="selected">Вариант ответа · выбран</AnswerOption>
            <AnswerOption state="correct">Вариант ответа · верно</AnswerOption>
            <AnswerOption state="wrong">Вариант ответа · неверно</AnswerOption>
            <AnswerOption state="disabled">Вариант ответа · неактивен</AnswerOption>
          </div>
        </div>

        <div className={styles.component}>
          <div className={styles.componentHeader}>
            <h3 className="t-h4">Отклик</h3>
            <p className="t-small">Figma 725:9498</p>
          </div>
          <div className={styles.componentColumn}>
            <Feedback type="hint" title="Подумай еще">Текст отклика в одно-два предложения.</Feedback>
            <Feedback type="correct" title="Верно">Текст отклика в одно-два предложения.</Feedback>
            <Feedback type="error" title="Ошибка">Текст отклика в одно-два предложения.</Feedback>
            <Feedback type="neutral" title="Нейтральный">Текст отклика в одно-два предложения.</Feedback>
          </div>
        </div>

        <div className={styles.component}>
          <div className={styles.componentHeader}>
            <h3 className="t-h4">Пункт с номером</h3>
            <p className="t-small">Figma 728:15737</p>
          </div>
          <div className={styles.componentColumn}>
            <NumberedItem number={1}>Задание от заказчика — как у настоящего архитектора</NumberedItem>
            <NumberedItem number={1} type="dark">Задание от заказчика — как у настоящего архитектора</NumberedItem>
          </div>
        </div>

        <div className={styles.component}>
          <div className={styles.componentHeader}>
            <h3 className="t-h4">Логотип</h3>
            <p className="t-small">Figma 728:15951 · ведет на главную</p>
          </div>
          <div className={styles.componentRow}>
            <Logo />
          </div>
        </div>

        <div className={styles.component}>
          <div className={styles.componentHeader}>
            <h3 className="t-h4">Метка для перетаскивания и место для нее</h3>
            <p className="t-small">
              Figma «Метка / …» и «Место для метки» · в наборе, использована, поставлена, выбрана нажатием, верно, неверно
            </p>
          </div>
          <div className={styles.componentRow}>
            <DragLabel state="tray">Шум</DragLabel>
            <DragLabel state="used">Шум</DragLabel>
            <DragLabel state="placed">Шум</DragLabel>
            <DragLabel state="tray" selected>
              Шум
            </DragLabel>
            <DragLabel state="correct">Шум</DragLabel>
            <DragLabel state="wrong">Шум</DragLabel>
            <LabelSlot aria-label="Место для метки" />
            <LabelSlot aria-label="Место для метки, подсвечено" active />
          </div>
        </div>

        <div className={styles.component}>
          <div className={styles.componentHeader}>
            <h3 className="t-h4">Комната</h3>
            <p className="t-small">Figma «Комната» · в наборе, выбрана, в зоне, пример, верно, неверно</p>
          </div>
          <div className={styles.componentRow}>
            <RoomCard state="tray">Спальня</RoomCard>
            <RoomCard state="tray" selected>
              Спальня
            </RoomCard>
            <RoomCard state="placed">Спальня</RoomCard>
            <RoomCard state="example">Лестница</RoomCard>
            <RoomCard state="correct">Спальня</RoomCard>
            <RoomCard state="wrong">Спальня</RoomCard>
          </div>
        </div>

        <div className={styles.component}>
          <div className={styles.componentHeader}>
            <h3 className="t-h4">Зона выбора и плашка с отметкой</h3>
            <p className="t-small">Figma «Зона выбора» (обычная, найдена, мимо) и «Плашка с отметкой / Найдена»</p>
          </div>
          <div className={styles.componentRow}>
            <div style={{ position: "relative", width: 560, height: 96 }}>
              <SelectZone state="idle" label="Обычная" style={{ left: 0, top: 0, width: 160, height: 96 }} />
              <SelectZone state="found" label="Найдена" style={{ left: 192, top: 0, width: 160, height: 96 }} />
              <SelectZone state="miss" label="Мимо" style={{ left: 384, top: 0, width: 176, height: 96 }} />
            </div>
            <ul style={{ margin: 0, padding: 0, width: 496 }}>
              <CheckedItem>Площадка у дороги: во дворе будет шумно</CheckedItem>
            </ul>
          </div>
        </div>

        <div className={styles.component}>
          <div className={styles.componentHeader}>
            <h3 className="t-h4">Конструктор: объект в панели, условие, сообщение у объекта</h3>
            <p className="t-small">Figma «Объект в панели», «Условие» (○ / ✓ / ✕), «Сообщение у объекта» и «Как исправить»</p>
          </div>
          <div className={styles.componentRow}>
            <div style={{ display: "flex", gap: 8, width: 248 }}>
              <ObjectTile name="Дом" status="перетащи" />
              <ObjectTile name="Двор" status="✓ стоит" placed />
            </div>
            <ul style={{ display: "flex", flexDirection: "column", gap: 8, margin: 0, padding: 0 }}>
              <ConditionCheck state="pending">Вид на реку из гостиных</ConditionCheck>
              <ConditionCheck state="ok">Парковка не во дворе</ConditionCheck>
              <ConditionCheck state="fail">Тихий двор</ConditionCheck>
            </ul>
            <ObjectNote type="problem" title="Площадка у дороги">
              Во дворе будет шумно. Попробуй закрыть ее домом
            </ObjectNote>
            <ObjectNote type="fix" title="Как исправить">
              Перенеси двор за дом, к Волге: дом закроет его от шума улицы
            </ObjectNote>
          </div>
        </div>

        <div className={styles.component}>
          <div className={styles.componentHeader}>
            <h3 className="t-h4">Термины урока</h3>
            <p className="t-small">Figma «Термин» и «Термины урока 1»: нажми на термин — поменяется определение</p>
          </div>
          <div className={styles.componentRow}>
            <div style={{ width: 412 }}>
              <LessonTerms
                terms={[
                  { term: "Участок", definition: "Земля, на которой стоит здание, и все, что вокруг" },
                  { term: "Ориентация", definition: "Куда повернуты окна и фасады дома" },
                ]}
              />
            </div>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <h2 className="t-h3">Организмы</h2>

        <div className={styles.component}>
          <div className={styles.componentHeader}>
            <h3 className="t-h4">Шапка главной</h3>
            <p className="t-small">Figma 731:16007 · кнопка сама пишет «Начать» или «Продолжить»</p>
          </div>
          <div className={styles.wide}>
            <SiteHeader />
          </div>
        </div>

        <div className={styles.component}>
          <div className={styles.componentHeader}>
            <h3 className="t-h4">Шапка урока</h3>
            <p className="t-small">Figma 730:15333 · этапы «Задание» и «Практика»; «Письмо» открывает поп-ап письма</p>
          </div>
          <div className={styles.wide}>
            <LessonHeader title="Урок 1 · Место" step="Место" stage="Задание" />
          </div>
          <div className={styles.wide}>
            <LessonHeader title="Урок 1 · Место" step="Место" stage="Практика" />
          </div>
        </div>

        <div className={styles.component}>
          <div className={styles.componentHeader}>
            <h3 className="t-h4">Низ урока</h3>
            <p className="t-small">Подсказка слева, кнопка справа; высота 72</p>
          </div>
          <div className={styles.wide}>
            <BottomBar note="Кнопка станет активной, когда выберешь ответ">
              <Button disabled>Посмотреть подробнее</Button>
            </BottomBar>
          </div>
        </div>

        <div className={styles.component}>
          <div className={styles.componentHeader}>
            <h3 className="t-h4">Карточка шага v2</h3>
            <p className="t-small">Figma 725:9623</p>
          </div>
          <div className={styles.cardsRow}>
            <StepCard
              number="01"
              title="Место"
              description="Решишь, как поставить дом на участке: где вид, где шум, где соседи"
              image="/illustrations/step-1-site.svg"
            />
            <StepCard
              number="02"
              title="Назначение и план"
              description="Разложишь вход, лестницу и кафе так, чтобы людям было удобно"
              image="/illustrations/step-2-plan.svg"
            />
            <StepCard
              number="03"
              title="Фасад"
              description="Выберешь окна, витрины и вход"
              image="/illustrations/step-3-facade.svg"
            />
            <StepCard
              number="04"
              title="Материал"
              description="Подберешь материал и цвет в пределах бюджета заказчика"
              image="/illustrations/step-4-material.svg"
            />
          </div>
        </div>

        <div className={styles.component}>
          <div className={styles.componentHeader}>
            <h3 className="t-h4">Вопрос на главной</h3>
            <p className="t-small">Figma 725:9632 · нажимай варианты: верный — «Чтобы из окон был вид на Волгу»</p>
          </div>
          <div style={{ width: 592 }}>
            <HomeQuestion
              continueHref="/kit"
              options={[
                {
                  text: "Так красивее",
                  feedback:
                    "Красота важна, но угол здесь появился ради вида: дом повернут так, чтобы из окон была видна Волга",
                },
                {
                  text: "Чтобы из окон был вид на Волгу",
                  correct: true,
                  feedback:
                    "Дом повернут так, чтобы из окон была видна Волга. Так рассуждает архитектор: сначала смотрит на место, потом рисует дом",
                },
                {
                  text: "Так меньше шума от дороги",
                  feedback:
                    "Шум тоже учитывали, но главное здесь вид: дом повернут так, чтобы из окон была видна Волга",
                },
              ]}
            />
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <h2 className="t-h3">Отступы (шаг 8, в мелочах 4)</h2>
        <div className={styles.spaceList}>
          {spaces.map((px) => (
            <div key={px} className={styles.spaceRow}>
              <p className={`t-small ${styles.spaceLabel}`}>{px}</p>
              <div className={styles.spaceBar} style={{ width: px }} />
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
