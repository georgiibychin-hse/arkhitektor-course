import type { Metadata } from "next";
import { Button } from "@/components/atoms/Button/Button";
import { BlockHeader } from "@/components/molecules/BlockHeader/BlockHeader";
import { BottomBar } from "@/components/organisms/BottomBar/BottomBar";
import { OnboardingHeader } from "@/components/organisms/OnboardingHeader/OnboardingHeader";
import { FlowScreen } from "@/components/templates/FlowScreen/FlowScreen";
import { TrackVisit } from "@/lib/TrackVisit";
import { hrefOf } from "@/lib/routes";
import styles from "../onboarding.module.css";
import { LessonPath } from "./LessonPath";

/* Экран 04 «Онбординг 3 · Путь курса» (Figma 725:10369) */

export const metadata: Metadata = { title: "Каждый урок — один шаг проекта" };

export default function OnboardingPath() {
  return (
    <FlowScreen
      header={<OnboardingHeader step={3} />}
      footer={
        <BottomBar>
          <Button variant="secondary" href={hrefOf("onboarding-site")}>
            Назад
          </Button>
          <Button href={hrefOf("lesson1-task")}>К первому уроку</Button>
        </BottomBar>
      }
    >
      <TrackVisit id="onboarding-path" />
      <div className={styles.column}>
        <BlockHeader
          size="h1"
          level={1}
          title="Каждый урок — один шаг проекта"
          description={"За\u00a0четыре урока дом вырастет от\u00a0точки на\u00a0участке до\u00a0здания в\u00a0материале. Начнем с\u00a0места"}
        />
        <div className={styles.pathGroup}>
          <LessonPath />
          <p className={`t-small ${styles.muted}`}>
            Нажми на шаг, чтобы узнать подробнее. Прогресс сохраняется в&nbsp;этом браузере: можно уйти и&nbsp;вернуться
            с&nbsp;того&nbsp;же места
          </p>
        </div>
      </div>
    </FlowScreen>
  );
}
