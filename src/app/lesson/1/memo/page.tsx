import type { Metadata } from "next";
import { Button } from "@/components/atoms/Button/Button";
import { BottomBar } from "@/components/organisms/BottomBar/BottomBar";
import { LessonHeader } from "@/components/organisms/LessonHeader/LessonHeader";
import { MemoCard } from "@/components/organisms/MemoCard/MemoCard";
import { FlowScreen } from "@/components/templates/FlowScreen/FlowScreen";
import { LESSON_1 } from "@/lib/lessons/lesson1";
import { TrackVisit } from "@/lib/TrackVisit";
import { hrefOf } from "@/lib/routes";
import { tp } from "@/lib/typograph";
import styles from "../../lesson.module.css";

/* Экран 10 «Урок 1 · Памятка «Что берем в проект»» (Figma 725:13185) */

export const metadata: Metadata = { title: LESSON_1.memo.title };

export default function Lesson1Memo() {
  const memo = LESSON_1.memo;
  return (
    <FlowScreen
      header={<LessonHeader title={LESSON_1.title} step={LESSON_1.step} stage="Теория" />}
      footer={
        <BottomBar
          start={
            <Button variant="secondary" href={hrefOf("lesson1-theory")}>
              {memo.back}
            </Button>
          }
        >
          <Button href={hrefOf("lesson1-practice-1")}>{memo.next}</Button>
        </BottomBar>
      }
      className={styles.centered}
    >
      <TrackVisit id="lesson1-memo" />
      <MemoCard title={tp(memo.title)} rules={memo.rules.map(tp)} note={tp(memo.note)} />
    </FlowScreen>
  );
}
