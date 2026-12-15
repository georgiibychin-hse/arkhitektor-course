import type { Metadata } from "next";
import { Button } from "@/components/atoms/Button/Button";
import { BlockHeader } from "@/components/molecules/BlockHeader/BlockHeader";
import { ConditionItem } from "@/components/molecules/ConditionItem/ConditionItem";
import { BottomBar } from "@/components/organisms/BottomBar/BottomBar";
import { LessonHeader } from "@/components/organisms/LessonHeader/LessonHeader";
import { FlowScreen } from "@/components/templates/FlowScreen/FlowScreen";
import { LESSON_1 } from "@/lib/lessons/lesson1";
import { TrackVisit } from "@/lib/TrackVisit";
import { hrefOf } from "@/lib/routes";
import { tp } from "@/lib/typograph";
import styles from "../../lesson.module.css";

/* Экран 05 «Урок 1 · Задание урока» (Figma 725:10448) */

export const metadata: Metadata = { title: LESSON_1.task.title };

export default function Lesson1Task() {
  const task = LESSON_1.task;
  return (
    <FlowScreen
      header={<LessonHeader title={LESSON_1.title} step={LESSON_1.step} stage="Задание" />}
      footer={
        <BottomBar note={tp(task.footnote)}>
          <Button href={hrefOf("lesson1-why")}>{task.next}</Button>
        </BottomBar>
      }
    >
      <TrackVisit id="lesson1-task" />
      <div className={styles.row}>
        <div className={`${styles.leftColumn} ${styles.taskText}`}>
          <BlockHeader
            size="h1"
            level={1}
            eyebrow={task.eyebrow}
            title={tp(task.title)}
            description={tp(task.description)}
          />
          <div className={styles.conditions}>
            <p className={`t-small-accent ${styles.muted}`}>{tp(task.conditionsTitle)}</p>
            <ul className={styles.conditionsList}>
              {task.conditions.map((condition) => (
                <ConditionItem key={condition}>{tp(condition)}</ConditionItem>
              ))}
            </ul>
          </div>
        </div>
        <div className={styles.rightColumn}>
          {/* eslint-disable-next-line @next/next/no-img-element -- SVG-схема, оптимизация Next не нужна */}
          <img src="/schemes/lesson-1-site.svg" width={560} height={420} alt={task.schemeAlt} className={styles.scheme} />
        </div>
      </div>
    </FlowScreen>
  );
}
