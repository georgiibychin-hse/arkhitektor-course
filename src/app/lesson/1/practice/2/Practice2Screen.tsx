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
import { Feedback } from "@/components/molecules/Feedback/Feedback";
import { RoomCard } from "@/components/molecules/RoomCard/RoomCard";
import { BottomBar } from "@/components/organisms/BottomBar/BottomBar";
import { DropZone } from "@/components/organisms/DropZone/DropZone";
import { LessonHeader } from "@/components/organisms/LessonHeader/LessonHeader";
import { FlowScreen } from "@/components/templates/FlowScreen/FlowScreen";
import { Draggable, Droppable } from "@/lib/dnd/Draggable";
import { LESSON_1 } from "@/lib/lessons/lesson1";
import { markCompleted, saveAnswer, useProgress } from "@/lib/progress";
import { hrefOf } from "@/lib/routes";
import { TrackVisit } from "@/lib/TrackVisit";
import { tp } from "@/lib/typograph";
import styles from "./practice2.module.css";

/*
  Практика 2 «Какие комнаты куда?» (10c–10d2).
  Пять карточек комнат раскладываются по двум зонам: «К улице» и «К Волге».
  Лестница уже лежит в зоне «К улице» как пример.

  Как положить карточку — два способа:
    • перетащить мышью;
    • нажать на карточку, потом на зону (так же с клавиатуры: Tab → Enter).
  Карточку можно переложить в другую зону или вернуть в набор (перетащить в набор).

  «Проверить» включается, когда разложены все пять.
  Ошибка → верные карточки получают зеленую ✓ и закрепляются, неверные красные; лестница подсказок:
    1-я ошибка — уточняющий вопрос про первую неверную комнату,
    2-я — общая подсказка, 3-я — курс сам раскладывает комнаты и объясняет.

  Все хранится в прогрессе (answers["lesson1-practice-2"]).
*/

const ANSWER_KEY = "lesson1-practice-2";
const TRAY = "tray";
const practice = LESSON_1.practice2;

type ZoneId = (typeof practice.zones)[number]["id"];
type RoomId = (typeof practice.rooms)[number]["id"];

type Saved = {
  placement: Partial<Record<RoomId, ZoneId>>;
  marks: Partial<Record<RoomId, "correct" | "wrong">>;
  errors: number; // сколько раз проверка нашла ошибку
  changed: boolean; // перекладывал ли ученик карточки после последней проверки
  result: "solved" | "revealed" | null;
};

const EMPTY: Saved = { placement: {}, marks: {}, errors: 0, changed: false, result: null };

function readSaved(value: unknown): Saved {
  if (!value || typeof value !== "object") return EMPTY;
  return { ...EMPTY, ...(value as Partial<Saved>) };
}

const room = (id: RoomId) => practice.rooms.find((r) => r.id === id)!;

export function Practice2Screen() {
  const progress = useProgress();
  const state = readSaved(progress?.answers[ANSWER_KEY]);
  const { placement, marks, errors, changed, result } = state;

  const [selected, setSelected] = useState<RoomId | null>(null);
  const [dragging, setDragging] = useState<RoomId | null>(null);

  // мышь начинает перетаскивание, только если сдвинули на 4 px — иначе это нажатие
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 4 } }));

  // Esc снимает выбор карточки
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSelected(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const done = result !== null;
  const total = practice.rooms.length;
  const placedCount = practice.rooms.filter((r) => placement[r.id]).length;
  const allPlaced = placedCount === total;
  const isLocked = (id: RoomId) => done || marks[id] === "correct";
  const trayRooms = practice.rooms.filter((r) => !placement[r.id]);

  function save(next: Partial<Saved>) {
    saveAnswer(ANSWER_KEY, { ...state, ...next });
  }

  /* Положить карточку в зону (или вернуть в набор) */
  function move(id: RoomId, target: ZoneId | typeof TRAY) {
    setSelected(null);
    if (isLocked(id)) return;
    const from = placement[id];
    if ((from ?? TRAY) === target) return;
    const next = { ...placement };
    const nextMarks = { ...marks };
    delete next[id]; // удаляем и добавляем заново, чтобы карточка встала в конец зоны
    if (target !== TRAY) next[id] = target;
    delete nextMarks[id];
    save({ placement: next, marks: nextMarks, changed: true });
  }

  function check() {
    const nextMarks: Saved["marks"] = {};
    for (const r of practice.rooms) nextMarks[r.id] = placement[r.id] === r.zone ? "correct" : "wrong";
    if (Object.values(nextMarks).every((m) => m === "correct")) {
      save({ marks: nextMarks, changed: false, result: "solved" });
      markCompleted("lesson1-practice-2");
      return;
    }
    const nextErrors = errors + 1;
    if (nextErrors >= 3) {
      // третья ошибка: курс сам раскладывает комнаты
      const right: Saved["placement"] = {};
      const allCorrect: Saved["marks"] = {};
      for (const r of practice.rooms) {
        right[r.id] = r.zone;
        allCorrect[r.id] = "correct";
      }
      save({ placement: right, marks: allCorrect, errors: nextErrors, changed: false, result: "revealed" });
      markCompleted("lesson1-practice-2");
      return;
    }
    save({ marks: nextMarks, errors: nextErrors, changed: false });
  }

  function onDragStart(e: DragStartEvent) {
    setSelected(null);
    setDragging(e.active.id as RoomId);
  }

  function onDragEnd(e: DragEndEvent) {
    setDragging(null);
    if (e.over) move(e.active.id as RoomId, e.over.id as ZoneId | typeof TRAY);
  }

  /* --- тексты --- */
  const wrongRooms = practice.rooms.filter((r) => marks[r.id] === "wrong");
  let feedback: { type: "hint" | "correct" | "neutral"; title: string; text: string } | null = null;
  if (result === "solved") feedback = { type: "correct", ...practice.success };
  else if (result === "revealed") feedback = { type: "neutral", ...practice.answer };
  else if (errors === 1 && wrongRooms[0]) feedback = { type: "hint", title: practice.hintTitle, text: wrongRooms[0].question };
  else if (errors === 2) feedback = { type: "hint", ...practice.hint2 };

  let description: string = practice.description;
  if (result === "solved") description = practice.status.allCorrect;
  else if (result === "revealed") description = practice.status.revealed;
  else if (errors > 0 && !changed) description = statusText(total + 1 - wrongRooms.length, wrongRooms.length);

  let footnote: string;
  if (result === "solved")
    footnote =
      errors === 0
        ? practice.footnotes.solvedFirstTry
        : errors === 1
          ? practice.footnotes.solvedAfterOne
          : practice.footnotes.solvedAfterMany;
  else if (result === "revealed") footnote = practice.footnotes.revealed;
  else if (errors > 0) footnote = wrongRooms.length === 1 ? practice.footnotes.fixOne : practice.footnotes.fixMany;
  else if (placedCount === 0) footnote = practice.footnotes.empty;
  else if (allPlaced) footnote = practice.footnotes.ready;
  else footnote = practice.footnotes.some(placedCount, total);

  const canCheck = allPlaced && (errors === 0 || changed);

  /* Карточка в зоне или в наборе */
  function card(id: RoomId, inZone: boolean) {
    const r = room(id);
    const locked = isLocked(id);
    const state = inZone ? (marks[id] ?? "placed") : "tray";
    return (
      <Draggable key={id} id={id} disabled={locked}>
        {(drag) => (
          <RoomCard
            ref={drag.ref}
            {...(locked ? {} : drag.props)}
            state={state}
            wide={inZone}
            selected={selected === id}
            className={drag.isDragging ? styles.ghost : undefined}
            aria-pressed={locked ? undefined : selected === id}
            aria-label={
              locked && inZone ? `${r.text}, стоит верно` : state === "wrong" ? `${r.text}, стоит не там` : undefined
            }
            disabled={locked}
            onClick={() => setSelected(selected === id ? null : id)}
          >
            {r.text}
          </RoomCard>
        )}
      </Draggable>
    );
  }

  return (
    <FlowScreen
      header={<LessonHeader title={LESSON_1.title} step={LESSON_1.step} stage="Практика" />}
      footer={
        <BottomBar note={tp(footnote)}>
          {done ? (
            <Button href={hrefOf("lesson1-practice-3")}>{practice.next}</Button>
          ) : (
            <Button onClick={check} disabled={!canCheck}>
              {errors > 0 ? practice.recheck : practice.check}
            </Button>
          )}
        </BottomBar>
      }
    >
      <TrackVisit id="lesson1-practice-2" />
      <DndContext
        id="lesson1-practice-2"
        sensors={sensors}
        collisionDetection={pointerWithin}
        onDragStart={onDragStart}
        onDragEnd={onDragEnd}
        onDragCancel={() => setDragging(null)}
        accessibility={{ announcements: ANNOUNCEMENTS, screenReaderInstructions: { draggable: "" } }}
      >
        <div className={styles.row}>
          {/* Дом между улицей и Волгой и две зоны */}
          <div className={styles.board}>
            <p className={`t-body-accent ${styles.scheme}`} aria-label={practice.schemeLabel}>
              {practice.scheme}
            </p>
            <div className={styles.zones}>
              {practice.zones.map((zone) => (
                <Droppable key={zone.id} id={zone.id} disabled={done}>
                  {(drop) => (
                    <DropZone
                      dropRef={drop.ref}
                      title={zone.title}
                      subtitle={zone.subtitle}
                      empty={practice.empty}
                      active={drop.isOver || (selected !== null && placement[selected] !== zone.id)}
                      onPlace={selected && placement[selected] !== zone.id ? () => move(selected, zone.id) : undefined}
                      placeLabel={selected ? `Положить «${room(selected).text}» в зону «${zone.title}»` : undefined}
                    >
                      {zone.id === practice.example.zone && (
                        <RoomCard key="example" state="example" wide disabled aria-label={`${practice.example.text}, пример`}>
                          {practice.example.text}
                        </RoomCard>
                      )}
                      {/* в том порядке, в каком клали: новая карточка — внизу */}
                      {(Object.keys(placement) as RoomId[])
                        .filter((id) => placement[id] === zone.id)
                        .map((id) => card(id, true))}
                    </DropZone>
                  )}
                </Droppable>
              ))}
            </div>
          </div>

          {/* Задание справа */}
          <div className={styles.panel}>
            <ReturnNote id="lesson1-practice-2" hidden={Boolean(feedback)} />
            <BlockHeader size="h2" level={1} eyebrow={practice.eyebrow} title={practice.title} description={tp(description)} />

            {errors === 0 && !done && <p className={`t-small ${styles.muted}`}>{tp(practice.memoHint)}</p>}

            {/* Набор карточек — пока есть что раскладывать (и до первой проверки) */}
            {errors === 0 && !done && (
              <Droppable id={TRAY}>
                {(drop) => (
                  <div
                    ref={drop.ref}
                    className={`${styles.tray} ${drop.isOver ? styles.trayOver : ""}`}
                    role="group"
                    aria-label="Комнаты, которые еще не разложены"
                  >
                    {trayRooms.length > 0 ? (
                      trayRooms.map((r) => card(r.id, false))
                    ) : (
                      <p className={`t-small ${styles.muted}`}>{practice.footnotes.ready}</p>
                    )}
                  </div>
                )}
              </Droppable>
            )}

            {feedback && (
              <Feedback type={feedback.type} title={feedback.title}>
                {tp(feedback.text)}
              </Feedback>
            )}
          </div>
        </div>

        {/* Карточка «в руке», пока ее тащат */}
        <DragOverlay dropAnimation={null}>
          {dragging ? (
            <RoomCard state={placement[dragging] ? "placed" : "tray"} wide={Boolean(placement[dragging])} className={styles.lifted}>
              {room(dragging).text}
            </RoomCard>
          ) : null}
        </DragOverlay>
      </DndContext>
    </FlowScreen>
  );
}

/* «Пять комнат на месте, одна нет» */
function statusText(right: number, wrong: number) {
  const words = ["ноль", "одна", "две", "три", "четыре", "пять", "шесть"];
  const rooms = (n: number) => (n === 1 ? "комната" : n < 5 ? "комнаты" : "комнат");
  const cap = (s: string) => s[0].toUpperCase() + s.slice(1);
  return `${cap(words[right])} ${rooms(right)} на месте, ${words[wrong]} нет`;
}

/* Что экранный диктор скажет при перетаскивании мышью */
const ANNOUNCEMENTS = {
  onDragStart: ({ active }: { active: { id: string | number } }) => `Взята карточка «${room(active.id as RoomId).text}»`,
  onDragOver: () => undefined,
  onDragEnd: ({ active, over }: { active: { id: string | number }; over: { id: string | number } | null }) => {
    const zone = practice.zones.find((z) => z.id === over?.id);
    const text = room(active.id as RoomId).text;
    return zone ? `«${text}» в зоне «${zone.title}»` : `«${text}» в наборе`;
  },
  onDragCancel: () => "Перетаскивание отменено",
};
