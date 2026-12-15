import type { Metadata } from "next";
import { ArrowLink } from "@/components/atoms/ArrowLink/ArrowLink";
import { Button } from "@/components/atoms/Button/Button";
import { Note } from "@/components/atoms/Note/Note";
import { Radio } from "@/components/atoms/Radio/Radio";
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
