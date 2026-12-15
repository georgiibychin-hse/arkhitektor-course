import type { Metadata } from "next";
import { Button } from "@/components/atoms/Button/Button";
import { BlockHeader } from "@/components/molecules/BlockHeader/BlockHeader";
import { BottomBar } from "@/components/organisms/BottomBar/BottomBar";
import { CustomerLetter } from "@/components/organisms/CustomerLetter/CustomerLetter";
import { OnboardingHeader } from "@/components/organisms/OnboardingHeader/OnboardingHeader";
import { FlowScreen } from "@/components/templates/FlowScreen/FlowScreen";
import { TrackVisit } from "@/lib/TrackVisit";
import { hrefOf } from "@/lib/routes";
import styles from "../onboarding.module.css";

/* Экран 02 «Онбординг 1 · Роль и ТЗ» (Figma 725:9790) */

export const metadata: Metadata = { title: "Сегодня ты архитектор" };

export default function OnboardingRole() {
  return (
    <FlowScreen
      header={<OnboardingHeader step={1} />}
      footer={
        <BottomBar>
          <Button href={hrefOf("onboarding-site")}>Посмотреть участок</Button>
        </BottomBar>
      }
    >
      <TrackVisit id="onboarding-role" />
      <div className={styles.row}>
        <div className={styles.textColumn}>
          <BlockHeader
            size="h1"
            level={1}
            title="Сегодня ты архитектор"
            description={"Заказчик прислал задание. По\u00a0нему ты будешь проектировать весь курс: каждое условие выполнишь на\u00a0своем шаге, их\u00a0порядок покажем дальше"}
          />
          <p className={`t-small ${styles.muted}`}>Задание учебное: заказчик и&nbsp;участок придуманы для курса</p>
        </div>
        <CustomerLetter className={styles.grow} />
      </div>
    </FlowScreen>
  );
}
