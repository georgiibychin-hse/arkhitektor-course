"use client";

import { Button } from "@/components/atoms/Button/Button";
import { AnswerOption } from "@/components/molecules/AnswerOption/AnswerOption";
import { BlockHeader } from "@/components/molecules/BlockHeader/BlockHeader";
import { Feedback } from "@/components/molecules/Feedback/Feedback";
import { BottomBar } from "@/components/organisms/BottomBar/BottomBar";
import { LessonHeader } from "@/components/organisms/LessonHeader/LessonHeader";
import { FlowScreen } from "@/components/templates/FlowScreen/FlowScreen";
import { LESSON_1 } from "@/lib/lessons/lesson1";
import { saveAnswer, useProgress } from "@/lib/progress";
import { hrefOf } from "@/lib/routes";
import { TrackVisit } from "@/lib/TrackVisit";
import { tp } from "@/lib/typograph";
import lesson from "../../lesson.module.css";
import styles from "./why.module.css";

/*
  «Почему так?»: вопрос о реальном доме. Оценки «неверно» нет —
  на любой вариант свой отклик (желтый — подумай еще, зеленый — верно)
  и общий блок «Как решил архитектор». Ответ можно поменять.
  Кнопка «Посмотреть подробнее» включается после первого выбора.

  Выбор хранится в прогрессе (answers["lesson1-why"]), поэтому при возвращении
  на экран ученик видит свой ответ.
*/

const ANSWER_KEY = "lesson1-why";

export function WhyScreen() {
  const why = LESSON_1.why;
  const progress = useProgress();
  const saved = progress?.answers[ANSWER_KEY];
  const chosen = typeof saved === "number" && why.options[saved] ? saved : null;
  const answer = chosen !== null ? why.options[chosen] : null;

  return (
    <FlowScreen
      header={<LessonHeader title={LESSON_1.title} step={LESSON_1.step} stage="Теория" />}
      footer={
        <BottomBar note={tp(answer ? why.footnoteAfter : why.footnoteBefore)}>
          <Button href={hrefOf("lesson1-theory")} disabled={!answer}>
            {why.next}
          </Button>
        </BottomBar>
      }
    >
      <TrackVisit id="lesson1-why" />
      <div className={lesson.row}>
        {/* Фото здания: пока серая заглушка с подписью */}
        <figure className={`${lesson.leftColumn} ${styles.photo}`}>
          <figcaption className={`t-small ${lesson.muted} ${styles.photoCaption}`}>{tp(why.photoCaption)}</figcaption>
        </figure>

        <div className={`${lesson.rightColumn} ${styles.question} ${answer ? styles.answered : ""}`}>
          {answer ? (
            <BlockHeader size="h2" level={1} title={tp(why.question)} />
          ) : (
            <BlockHeader
              size="h2"
              level={1}
              eyebrow={why.eyebrow}
              eyebrowStyle="text"
              title={tp(why.question)}
              description={tp(why.description)}
            />
          )}

          <div className={styles.options} role="group" aria-label="Варианты ответа">
            {why.options.map((option, i) => (
              <AnswerOption
                key={option.text}
                state={i === chosen ? (option.correct ? "correct" : "selected") : "normal"}
                onClick={() => saveAnswer(ANSWER_KEY, i)}
              >
                {tp(option.text)}
              </AnswerOption>
            ))}
          </div>

          {answer && (
            <>
              <Feedback type={answer.correct ? "correct" : "hint"} title={answer.title}>
                {tp(answer.feedback)}
              </Feedback>
              <div className={styles.solution}>
                <p className={`t-small-accent ${lesson.muted}`}>{why.solutionTitle}</p>
                <p className={`t-body ${styles.solutionText}`}>{tp(why.solution)}</p>
              </div>
            </>
          )}
        </div>
      </div>
    </FlowScreen>
  );
}
