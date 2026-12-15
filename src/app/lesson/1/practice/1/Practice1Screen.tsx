"use client";

import {
  DndContext,
  DragOverlay,
  PointerSensor,
  pointerWithin,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragStartEvent,
} from "@dnd-kit/core";
import { useEffect, useState } from "react";
import { Button } from "@/components/atoms/Button/Button";
import { BlockHeader } from "@/components/molecules/BlockHeader/BlockHeader";
import { ReturnNote } from "@/components/organisms/ReturnNote/ReturnNote";
import { DragLabel, type DragLabelState } from "@/components/molecules/DragLabel/DragLabel";
import { Feedback } from "@/components/molecules/Feedback/Feedback";
import { LabelSlot } from "@/components/molecules/LabelSlot/LabelSlot";
import { BottomBar } from "@/components/organisms/BottomBar/BottomBar";
import { LessonHeader } from "@/components/organisms/LessonHeader/LessonHeader";
import { FlowScreen } from "@/components/templates/FlowScreen/FlowScreen";
import { Draggable, Droppable } from "@/lib/dnd/Draggable";
import { LESSON_1 } from "@/lib/lessons/lesson1";
import { markCompleted, saveAnswer, useProgress } from "@/lib/progress";
import { hrefOf } from "@/lib/routes";
import { TrackVisit } from "@/lib/TrackVisit";
import { tp } from "@/lib/typograph";
import styles from "./practice1.module.css";

/*
  Практика 1 «Разметь новый участок» (10a0–10b2).
  Четыре метки (Шум, Вид, Солнце, Сосед) ставятся на четыре места «+» у сторон участка.

  Как поставить метку — два способа:
    • перетащить мышью (или пальцем на тачпаде);
    • нажать на метку, потом на место. Так же работает с клавиатуры: Tab → Enter.
  Метку на картинке можно переставить на другое место (метки меняются местами)
  или вернуть в набор (перетащить в набор или нажать на ее бледную копию в наборе).

  «Проверить» включается, когда стоят все четыре.
  Ошибка → верные метки зеленые и закрепляются, неверные красные; лестница подсказок:
    1-я ошибка — уточняющий вопрос, 2-я — подсказка, 3-я — курс сам расставляет метки верно и объясняет.
  «Дальше» — только после верного ответа (или показанного ответа).

  Все хранится в прогрессе (answers["lesson1-practice-1"]): при возвращении ученик видит, где остановился.
*/

const ANSWER_KEY = "lesson1-practice-1";
const TRAY = "tray";
const practice = LESSON_1.practice1;

type SlotId = (typeof practice.slots)[number]["id"];
type LabelId = (typeof practice.labels)[number]["id"];
type Placement = Partial<Record<SlotId, LabelId>>;
type Marks = Partial<Record<SlotId, "correct" | "wrong">>;

type Saved = {
  placement: Placement;
  marks: Marks;
  errors: number; // сколько раз проверка нашла ошибку
  changed: boolean; // переставлял ли ученик метки после последней проверки
  result: "solved" | "revealed" | null;
};

const EMPTY: Saved = { placement: {}, marks: {}, errors: 0, changed: false, result: null };

function readSaved(value: unknown): Saved {
  if (!value || typeof value !== "object") return EMPTY;
  return { ...EMPTY, ...(value as Partial<Saved>) };
}

const labelText = (id: LabelId) => practice.labels.find((l) => l.id === id)?.text ?? "";
const slotOf = (placement: Placement, label: LabelId) =>
  practice.slots.find((s) => placement[s.id] === label)?.id;

/* Координаты места из Figma (618,75 × 600) → проценты, чтобы не зависеть от размера картинки */
const FIGMA_W = 618.75;
const FIGMA_H = 600;

export function Practice1Screen() {
  const progress = useProgress();
  const state = readSaved(progress?.answers[ANSWER_KEY]);
  const { placement, marks, errors, changed, result } = state;

  const [selected, setSelected] = useState<LabelId | null>(null);
  const [dragging, setDragging] = useState<LabelId | null>(null);

  // мышь начинает перетаскивание, только если сдвинули на 4 px — иначе это нажатие
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 4 } }));

  // Esc снимает выбор метки
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSelected(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const done = result !== null;
  const placedCount = practice.slots.filter((s) => placement[s.id]).length;
  const allPlaced = placedCount === practice.slots.length;
  const isLocked = (slot: SlotId) => done || marks[slot] === "correct";

  function save(next: Partial<Saved>) {
    saveAnswer(ANSWER_KEY, { ...state, ...next });
  }

  /* Поставить метку на место (или в набор). Если место занято — метки меняются местами */
  function move(label: LabelId, target: SlotId | typeof TRAY) {
    const from = slotOf(placement, label);
    if (from === target) return;
    if (target !== TRAY && isLocked(target)) return;

    const next: Placement = { ...placement };
    const nextMarks: Marks = { ...marks };
    if (from) {
      delete next[from];
      delete nextMarks[from];
    }
    if (target !== TRAY) {
      const occupant = placement[target];
      if (occupant && from) next[from] = occupant; // меняем местами
      next[target] = label;
      delete nextMarks[target];
    }
    save({ placement: next, marks: nextMarks, changed: true });
    setSelected(null);
  }

  function check() {
    const nextMarks: Marks = {};
    for (const slot of practice.slots) {
      nextMarks[slot.id] = placement[slot.id] === slot.answer ? "correct" : "wrong";
    }
    const allRight = Object.values(nextMarks).every((m) => m === "correct");
    if (allRight) {
      save({ marks: nextMarks, changed: false, result: "solved" });
      markCompleted("lesson1-practice-1");
      return;
    }
    const nextErrors = errors + 1;
    if (nextErrors >= practice.ladder.length) {
      // третья ошибка: курс сам ставит метки верно
      const right: Placement = {};
      const allCorrect: Marks = {};
      for (const slot of practice.slots) {
        right[slot.id] = slot.answer;
        allCorrect[slot.id] = "correct";
      }
      save({ placement: right, marks: allCorrect, errors: nextErrors, changed: false, result: "revealed" });
      markCompleted("lesson1-practice-1");
      return;
    }
    save({ marks: nextMarks, errors: nextErrors, changed: false });
  }

  function onDragStart(e: DragStartEvent) {
    setSelected(null);
    setDragging(e.active.id as LabelId);
  }

  function onDragEnd(e: DragEndEvent) {
    setDragging(null);
    if (e.over) move(e.active.id as LabelId, e.over.id as SlotId | typeof TRAY);
  }

  /* Нажатие на метку: выбрать / снять выбор */
  function toggle(label: LabelId) {
    setSelected(selected === label ? null : label);
  }

  function labelState(slot: SlotId): DragLabelState {
    return marks[slot] ?? "placed";
  }

  /* --- тексты --- */
  const hasWrong = Object.values(marks).includes("wrong");
  const step = errors > 0 && !done ? practice.ladder[Math.min(errors, practice.ladder.length) - 1] : null;

  let description: string = practice.description;
  if (result === "solved") description = practice.status.allCorrect;
  else if (result === "revealed") description = practice.status.revealed;
  else if (hasWrong) {
    const right = Object.values(marks).filter((m) => m === "correct").length;
    description = statusText(right, practice.slots.length - right);
  }

  let footnote: string;
  if (result === "solved") footnote = errors === 0 ? practice.footnotes.solvedFirstTry : practice.footnotes.solvedAfterErrors;
  else if (result === "revealed") footnote = practice.footnotes.revealed;
  else if (errors > 0) footnote = practice.footnotes.fix;
  else if (placedCount === 0) footnote = practice.footnotes.empty;
  else if (allPlaced) footnote = practice.footnotes.ready;
  else if (placedCount === 1) footnote = practice.footnotes.one(labelText(Object.values(placement)[0]!));
  else footnote = practice.footnotes.some(placedCount);

  const canCheck = allPlaced && (errors === 0 || changed);

  return (
    <FlowScreen
      header={<LessonHeader title={LESSON_1.title} step={LESSON_1.step} stage="Практика" />}
      footer={
        <BottomBar note={tp(footnote)}>
          {done ? (
            <Button href={hrefOf("lesson1-practice-2")}>{practice.next}</Button>
          ) : (
            <Button onClick={check} disabled={!canCheck}>
              {errors > 0 ? practice.recheck : practice.check}
            </Button>
          )}
        </BottomBar>
      }
    >
      <TrackVisit id="lesson1-practice-1" />
      <DndContext
        id="lesson1-practice-1"
        sensors={sensors}
        collisionDetection={pointerWithin}
        onDragStart={onDragStart}
        onDragEnd={onDragEnd}
        onDragCancel={() => setDragging(null)}
        accessibility={{ announcements: ANNOUNCEMENTS, screenReaderInstructions: { draggable: "" } }}
      >
        <div className={styles.row}>
          {/* Картинка участка с местами для меток */}
          <figure className={styles.picture}>
            {/* eslint-disable-next-line @next/next/no-img-element -- статичная схема из Figma */}
            <img
              className={styles.image}
              src="/schemes/lesson-1-practice-1.svg"
              alt={tp(practice.imageAlt)}
              width={616}
              height={600}
            />
            {practice.slots.map((slot) => {
              const label = placement[slot.id];
              const locked = isLocked(slot.id);
              // центр места — в координатах из Figma; рамка места 96 × 40 (без transform: dnd-kit его не учитывает)
              const style = {
                left: `calc(${(slot.x / FIGMA_W) * 100}% - 48px)`,
                top: `calc(${(slot.y / FIGMA_H) * 100}% - 20px)`,
              };
              return (
                <Droppable key={slot.id} id={slot.id} disabled={locked}>
                  {(drop) => (
                    <div ref={drop.ref} className={styles.slot} style={style}>
                      {label ? (
                        <Draggable id={label} disabled={locked}>
                          {(drag) => (
                            <DragLabel
                              ref={drag.ref}
                              {...(locked ? {} : drag.props)}
                              state={labelState(slot.id)}
                              selected={selected === label}
                              className={drag.isDragging ? styles.ghost : undefined}
                              aria-label={`${labelText(label)}, ${slot.name.toLowerCase()}${locked ? ", стоит верно" : ""}`}
                              aria-pressed={locked ? undefined : selected === label}
                              disabled={locked}
                              onClick={() => {
                                // выбрана другая метка — нажатие на эту ставит выбранную сюда (обмен)
                                if (selected && selected !== label) move(selected, slot.id);
                                else toggle(label);
                              }}
                            >
                              {labelText(label)}
                            </DragLabel>
                          )}
                        </Draggable>
                      ) : (
                        <LabelSlot
                          active={drop.isOver || selected !== null}
                          aria-label={selected ? `Поставить «${labelText(selected)}»: ${slot.name.toLowerCase()}` : slot.name}
                          onClick={() => selected && move(selected, slot.id)}
                        />
                      )}
                    </div>
                  )}
                </Droppable>
              );
            })}
          </figure>

          {/* Задание справа */}
          <div className={styles.panel}>
            <ReturnNote id="lesson1-practice-1" hidden={Boolean(step) || result === "solved" || result === "revealed"} />
            <BlockHeader
              size="h2"
              level={1}
              eyebrow={practice.eyebrow}
              title={practice.title}
              description={tp(description)}
            />

            {/* Набор меток — только до первой проверки */}
            {errors === 0 && !done && (
              <Droppable id={TRAY}>
                {(drop) => (
                  <div
                    ref={drop.ref}
                    className={`${styles.tray} ${drop.isOver ? styles.trayOver : ""}`}
                    role="group"
                    aria-label="Набор меток"
                  >
                    {practice.labels.map((l) =>
                      slotOf(placement, l.id) ? (
                        <DragLabel
                          key={l.id}
                          state="used"
                          aria-label={`${l.text} уже на участке. Нажми, чтобы вернуть в набор`}
                          onClick={() => move(l.id, TRAY)}
                        >
                          {l.text}
                        </DragLabel>
                      ) : (
                        <Draggable key={l.id} id={l.id}>
                          {(drag) => (
                            <DragLabel
                              ref={drag.ref}
                              {...drag.props}
                              state="tray"
                              selected={selected === l.id}
                              className={drag.isDragging ? styles.ghost : undefined}
                              aria-pressed={selected === l.id}
                              onClick={() => toggle(l.id)}
                            >
                              {l.text}
                            </DragLabel>
                          )}
                        </Draggable>
                      ),
                    )}
                  </div>
                )}
              </Droppable>
            )}

            {errors === 0 && !done && <p className={`t-small ${styles.muted}`}>{tp(practice.hint)}</p>}

            {step && (
              <div className={styles.feedback}>
                <Feedback type="hint" title={step.title}>
                  {tp(step.text)}
                </Feedback>
                {step.footnote && <p className={`t-small ${styles.muted}`}>{tp(step.footnote)}</p>}
              </div>
            )}

            {result === "solved" && (
              <Feedback type="correct" title={practice.success.title}>
                {tp(practice.success.text)}
              </Feedback>
            )}
            {result === "revealed" && (
              <Feedback type="neutral" title={practice.ladder[2].title}>
                {tp(practice.ladder[2].text)}
              </Feedback>
            )}
          </div>
        </div>

        {/* Метка «в руке», пока ее тащат */}
        <DragOverlay dropAnimation={null}>
          {dragging ? (
            <DragLabel state={slotOf(placement, dragging) ? "placed" : "tray"} className={styles.lifted}>
              {labelText(dragging)}
            </DragLabel>
          ) : null}
        </DragOverlay>
      </DndContext>
    </FlowScreen>
  );
}

function statusText(right: number, wrong: number) {
  const words = ["ноль", "одна", "две", "три", "четыре"];
  const cap = (s: string) => s[0].toUpperCase() + s.slice(1);
  const verb = right === 1 ? "стоит" : "стоят";
  const wrongWord = wrong === 1 ? "перепутана" : "перепутаны";
  if (right === 0) return `Все метки перепутаны`;
  return `${cap(words[right])} ${right === 1 ? "метка" : "метки"} ${verb} верно, ${words[wrong]} ${wrongWord}`;
}

/* Что экранный диктор скажет при перетаскивании мышью */
const ANNOUNCEMENTS = {
  onDragStart: ({ active }: { active: { id: string | number } }) => `Взята метка «${labelText(active.id as LabelId)}»`,
  onDragOver: () => undefined,
  onDragEnd: ({ active, over }: { active: { id: string | number }; over: { id: string | number } | null }) =>
    over ? `Метка «${labelText(active.id as LabelId)}» поставлена` : `Метка «${labelText(active.id as LabelId)}» отпущена`,
  onDragCancel: () => "Перетаскивание отменено",
};
