/* eslint-disable @next/next/no-img-element -- схема из Figma, векторная */
import type { Metadata } from "next";
import { Button } from "@/components/atoms/Button/Button";
import { BlockHeader } from "@/components/molecules/BlockHeader/BlockHeader";
import { LegendItem } from "@/components/molecules/LegendItem/LegendItem";
import { BottomBar } from "@/components/organisms/BottomBar/BottomBar";
import { OnboardingHeader } from "@/components/organisms/OnboardingHeader/OnboardingHeader";
import { FlowScreen } from "@/components/templates/FlowScreen/FlowScreen";
import { TrackVisit } from "@/lib/TrackVisit";
import { hrefOf } from "@/lib/routes";
import styles from "../onboarding.module.css";

/* Экран 03 «Онбординг 2 · Участок» (Figma 725:9819) */

export const metadata: Metadata = { title: "Вот твой участок" };

const legend = [
  { title: "Улица сверху", text: "Там шумно, тихие комнаты лучше увести от нее" },
  { title: "Волга снизу", text: "Оттуда самый красивый вид" },
  { title: "Соседний дом слева", text: "Между домами нужен разрыв" },
  { title: "Север сверху", text: "Солнце приходит со стороны реки" },
];

export default function OnboardingSite() {
  return (
    <FlowScreen
      header={<OnboardingHeader step={2} />}
      footer={
        <BottomBar>
          <Button variant="secondary" href={hrefOf("onboarding-role")}>
            Назад
          </Button>
          <Button href={hrefOf("onboarding-path")}>Дальше</Button>
        </BottomBar>
      }
    >
      <TrackVisit id="onboarding-site" />
      <div className={styles.row}>
        <div className={styles.grow}>
          <img
            src="/schemes/site.svg"
            width={697}
            height={568}
            className={styles.scheme}
            alt="Схема участка. Сверху шумная улица, слева соседний дом в 5 этажей, посередине твой участок, снизу склон к Волге и сама Волга, откуда лучший вид. Север сверху, днем солнце с юга — со стороны реки"
          />
        </div>
        <div className={styles.textColumn}>
          <BlockHeader
            size="h1"
            level={1}
            title="Вот твой участок"
            description={"Все, что вокруг, будет влиять на\u00a0твои решения. Запомни главное:"}
          />
          <ul className={styles.legend}>
            {legend.map((item) => (
              <LegendItem key={item.title} title={item.title}>
                {item.text}
              </LegendItem>
            ))}
          </ul>
        </div>
      </div>
    </FlowScreen>
  );
}
