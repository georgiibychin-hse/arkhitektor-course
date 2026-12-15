"use client";

import {
  DndContext,
  DragOverlay,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragStartEvent,
  type Modifier,
} from "@dnd-kit/core";
import { getEventCoordinates } from "@dnd-kit/utilities";
import { useRouter } from "next/navigation";
import { useRef, useState, type KeyboardEvent } from "react";
import { Button } from "@/components/atoms/Button/Button";
import { Icon } from "@/components/atoms/Icon/Icon";
import { ConditionCheck } from "@/components/molecules/ConditionCheck/ConditionCheck";
import { ObjectNote } from "@/components/molecules/ObjectNote/ObjectNote";
import { ObjectTile } from "@/components/molecules/ObjectTile/ObjectTile";
import { BottomBar } from "@/components/organisms/BottomBar/BottomBar";
import { LessonHeader } from "@/components/organisms/LessonHeader/LessonHeader";
import { Modal } from "@/components/organisms/Modal/Modal";
import { FlowScreen } from "@/components/templates/FlowScreen/FlowScreen";
import { Draggable } from "@/lib/dnd/Draggable";
import { LESSON_1 } from "@/lib/lessons/lesson1";
import { markCompleted, saveAnswer, useProgress } from "@/lib/progress";
import {
  ADVICE_RULES,
  CELL,
  COLS,
  CUSTOMER_RULES,
  KINDS,
  PLOT_X,
  PLOT_Y,
  ROWS,
  RULE_OBJECT,
  RULE_ORDER,
  checkRules,
  entranceAt,
  fits,
  nextEntranceSide,
  placeBox,
  placedCount,
  rectOf,
  rotate,
  shiftEntrance,
  sizeOf,
  type Kind,
  type Layout,
  type Rect,
  type RuleId,
} from "@/lib/project1";
import { hrefOf } from "@/lib/routes";
import { TrackVisit } from "@/lib/TrackVisit";
import { tp } from "@/lib/typograph";
import { SiteObjectView, entrancePx } from "./SiteObject";
import styles from "./project.module.css";

/*
  Шаг проекта урока 1 «Твой участок» (кадры 16–19). Главная механика курса.
  Ученик ставит на участок дом, двор, вход и парковку: перетаскивает плитку из панели
  или нажимает на нее (объект встанет на свободное место), потом двигает по клеткам.
  Выбранный объект: ↻ поворачивает, стрелки двигают, Delete убирает.

  Проверка — в lib/project1.ts. Пока ученик строит, в панели ✓ / ✕ / ○.
  Когда стоят все четыре объекта, у нарушителя «!» с сообщением; нажатие на «!» — «Как исправить».
  «Готово» с невыполненным условием заказчика открывает окно «Доработать / Продолжить так».

  Расстановка хранится в прогрессе (answers["lesson1-project"]), история для «Отменить» — только на экране.
*/

const ANSWER_KEY = "lesson1-project";
const project = LESSON_1.project;
const PLOT_W = COLS * CELL;
const PLOT_H = ROWS * CELL;

type Saved = { layout: Layout; submitted?: boolean };

function readLayout(value: unknown): Layout {
  if (value && typeof value === "object" && "layout" in value) {
    const layout = (value as Saved).layout;
    if (layout && typeof layout === "object") return layout;
  }
  return {};
}

/** Пиксельный прямоугольник объекта на участке */
function pxOf(layout: Layout, kind: Kind) {
  if (kind === "entrance") {
    const { house, entrance } = layout;
    if (!house || !entrance) return null;
    const s = sizeOf("house", house.rot);
    return entrancePx(house, entrance, s.w, s.h);
  }
  const box = layout[kind];
  if (!box) return null;
  const r: Rect = rectOf(kind, box);
  return { x: r.col * CELL, y: r.row * CELL, w: r.w * CELL, h: r.h * CELL };
}

/** Плитку из панели тащим за центр объекта, чтобы он вставал туда, где курсор */
const snapCenterToCursor: Modifier = ({ activatorEvent, draggingNodeRect, overlayNodeRect, transform, active }) => {
  if (!active || !String(active.id).startsWith("tile-")) return transform;
  if (!activatorEvent || !draggingNodeRect || !overlayNodeRect) return transform;
  const start = getEventCoordinates(activatorEvent);
  if (!start) return transform;
  return {
    ...transform,
    x: transform.x + start.x - draggingNodeRect.left - overlayNodeRect.width / 2,
    y: transform.y + start.y - draggingNodeRect.top - overlayNodeRect.height / 2,
  };
};

const ANNOUNCEMENTS = {
  onDragStart: () => "Объект взят",
  onDragOver: () => "",
  onDragEnd: () => "Объект поставлен",
  onDragCancel: () => "Перетаскивание отменено",
};

export function ProjectScreen() {
  const router = useRouter();
  const progress = useProgress();
  const layout = readLayout(progress?.answers[ANSWER_KEY]);

  const [history, setHistory] = useState<Layout[]>([]);
  const [selected, setSelected] = useState<Kind | null>(null);
  const [dragging, setDragging] = useState<Kind | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [noteChoice, setNoteChoice] = useState<{ rule: RuleId; fix: boolean } | null>(null);
  const [memoOpen, setMemoOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const siteRef = useRef<HTMLDivElement>(null);
  const plotRef = useRef<HTMLDivElement>(null);
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 4 } }));

  const rules = checkRules(layout);
  const placed = placedCount(layout);
  const allPlaced = placed === KINDS.length;
  const broken = allPlaced ? RULE_ORDER.filter((r) => rules[r] === "fail") : [];
  const customerBroken = CUSTOMER_RULES.filter((r) => rules[r] === "fail");
  const activeNote =
    noteChoice && broken.includes(noteChoice.rule)
      ? noteChoice
      : broken.length > 0
        ? { rule: broken[0], fix: false }
        : null;

  /* ---------- Изменение расстановки ---------- */

  function commit(next: Layout) {
    setHistory((h) => [...h, layout]);
    saveAnswer(ANSWER_KEY, { layout: next });
    setNotice(null);
    setNoteChoice(null);
  }

  function undo() {
    const prev = history[history.length - 1];
    if (!prev) return;
    setHistory((h) => h.slice(0, -1));
    saveAnswer(ANSWER_KEY, { layout: prev });
    setNotice(null);
    setNoteChoice(null);
    setSelected(null);
  }

  function reset() {
    if (placed === 0) return;
    commit({});
    setSelected(null);
  }

  /** Поставить объект так, чтобы его центр был в точке (x, y) — в клетках участка */
  function placeAt(kind: Kind, x: number, y: number) {
    if (kind === "entrance") {
      if (!layout.house) {
        setNotice(project.footnotes.needHouse);
        return;
      }
      commit({ ...layout, entrance: entranceAt(layout.house, x, y) });
      setSelected("entrance");
      return;
    }
    const rot = layout[kind]?.rot ?? 0;
    const s = sizeOf(kind, rot);
    const next = placeBox(layout, kind, Math.round(x - s.w / 2), Math.round(y - s.h / 2), rot);
    if (!next) {
      setNotice(project.footnotes.noRoom);
      return;
    }
    commit(next);
    setSelected(kind);
  }

  function removeObject(kind: Kind) {
    const next: Layout = { ...layout, [kind]: undefined };
    if (kind === "house") next.entrance = undefined; // вход держится на стене дома
    commit(next);
    setSelected(null);
  }

  function rotateObject(kind: Kind) {
    if (kind === "entrance") {
      if (layout.house && layout.entrance) commit({ ...layout, entrance: nextEntranceSide(layout.house, layout.entrance) });
      return;
    }
    const next = rotate(layout, kind);
    if (next !== layout) commit(next);
  }

  function moveBy(kind: Kind, dx: number, dy: number) {
    if (kind === "entrance") {
      const { house, entrance } = layout;
      if (!house || !entrance) return;
      const step = entrance.side === "N" || entrance.side === "S" ? dx : dy;
      if (step !== 0) commit({ ...layout, entrance: shiftEntrance(house, entrance, step) });
      return;
    }
    const box = layout[kind];
    if (!box) return;
    const moved = { ...box, col: box.col + dx, row: box.row + dy };
    if (fits(layout, kind, moved)) commit({ ...layout, [kind]: moved });
  }

  /* ---------- Нажатия ---------- */

  function onTileClick(kind: Kind) {
    if (layout[kind]) {
      setSelected(kind);
      return;
    }
    if (kind === "entrance") {
      const house = layout.house;
      if (!house) {
        setNotice(project.footnotes.needHouse);
        return;
      }
      // по умолчанию — посередине южной стены; ученик сам решит, где нужен вход
      const s = sizeOf("house", house.rot);
      placeAt("entrance", house.col + s.w / 2, house.row + s.h + 1);
      return;
    }
    // встанет на ближайшее к центру участка свободное место
    placeAt(kind, COLS / 2, ROWS / 2);
  }

  /** Нажатие на пустое место участка: выбранный объект переезжает сюда */
  function onPlotClick(event: React.MouseEvent<HTMLDivElement>) {
    if (!selected || !plotRef.current) return;
    const r = plotRef.current.getBoundingClientRect();
    placeAt(selected, (event.clientX - r.left) / CELL, (event.clientY - r.top) / CELL);
  }

  function onObjectKey(kind: Kind, event: KeyboardEvent<HTMLButtonElement>) {
    const moves: Record<string, [number, number]> = {
      ArrowLeft: [-1, 0],
      ArrowRight: [1, 0],
      ArrowUp: [0, -1],
      ArrowDown: [0, 1],
    };
    if (moves[event.key]) {
      event.preventDefault();
      moveBy(kind, ...moves[event.key]);
    } else if (event.key === "r" || event.key === "R" || event.key === "к" || event.key === "К") {
      event.preventDefault();
      rotateObject(kind);
    } else if (event.key === "Delete" || event.key === "Backspace") {
      event.preventDefault();
      removeObject(kind);
    } else if (event.key === "Escape") {
      setSelected(null);
    }
  }

  function onNoteBadge(rule: RuleId) {
    if (activeNote?.rule === rule) setNoteChoice({ rule, fix: !activeNote.fix });
    else setNoteChoice({ rule, fix: false });
  }

  /* ---------- Перетаскивание ---------- */

  function kindOf(id: string): Kind {
    return id.replace(/^(tile|obj)-/, "") as Kind;
  }

  function onDragStart(event: DragStartEvent) {
    const kind = kindOf(String(event.active.id));
    setDragging(kind);
    setSelected(kind);
  }

  function onDragEnd(event: DragEndEvent) {
    setDragging(null);
    const id = String(event.active.id);
    const kind = kindOf(id);
    if (!plotRef.current || !siteRef.current) return;
    // где оказался центр перетаскиваемого объекта (для плиток он идет за курсором)
    const moved = event.active.rect.current.translated;
    const start = getEventCoordinates(event.activatorEvent);
    const px = moved ? moved.left + moved.width / 2 : (start?.x ?? 0) + event.delta.x;
    const py = moved ? moved.top + moved.height / 2 : (start?.y ?? 0) + event.delta.y;

    // положили мимо картинки участка — ничего не меняем
    const site = siteRef.current.getBoundingClientRect();
    if (px < site.left || px > site.right || py < site.top || py > site.bottom) return;

    const plot = plotRef.current.getBoundingClientRect();
    const x = (px - plot.left) / CELL;
    const y = (py - plot.top) / CELL;

    if (id.startsWith("obj-") && kind !== "entrance") {
      // двигаем уже стоящий объект: сохраняем, за какое место его взяли
      const box = layout[kind]!;
      const s = sizeOf(kind, box.rot);
      const col = box.col + Math.round(event.delta.x / CELL);
      const row = box.row + Math.round(event.delta.y / CELL);
      placeAt(kind, col + s.w / 2, row + s.h / 2);
      return;
    }
    placeAt(kind, x, y);
  }

  /* ---------- «Готово» ---------- */

  function finish() {
    saveAnswer(ANSWER_KEY, { layout, submitted: true });
    markCompleted("lesson1-project");
    router.push(hrefOf("lesson1-result"));
  }

  function onDone() {
    if (customerBroken.length > 0) setConfirmOpen(true);
    else finish();
  }

  const footnote =
    notice ??
    (allPlaced ? (broken.length > 0 ? project.footnotes.broken : project.footnotes.allDone) : project.footnotes.start);

  /* ---------- Объекты на участке ---------- */

  function renderObject(kind: Kind) {
    const px = pxOf(layout, kind);
    if (!px) return null;
    const box = kind === "entrance" ? undefined : layout[kind];
    const isBroken = broken.some((r) => RULE_OBJECT[r] === kind);
    return (
      <Draggable key={kind} id={`obj-${kind}`}>
        {(drag) => (
          <button
            ref={drag.ref}
            type="button"
            {...drag.props}
            aria-roledescription="объект на участке"
            aria-label={`${project.objects[kind]} на участке`}
            aria-describedby="project-keys"
            aria-pressed={selected === kind}
            className={[
              styles.object,
              styles[`object_${kind}`],
              selected === kind && styles.selected,
              drag.isDragging && styles.lifted,
            ]
              .filter(Boolean)
              .join(" ")}
            style={{ left: px.x, top: px.y, width: px.w, height: px.h }}
            onClick={(event) => {
              event.stopPropagation();
              setSelected(selected === kind ? null : kind);
            }}
            onKeyDown={(event) => onObjectKey(kind, event)}
          >
            <SiteObjectView kind={kind} rot={box?.rot} quiet={rules.quiet === "ok"} broken={isBroken} />
          </button>
        )}
      </Draggable>
    );
  }

  /** «!» у нарушителя и сообщение рядом */
  function renderNotes() {
    return broken.map((rule) => {
      const px = pxOf(layout, RULE_OBJECT[rule]);
      if (!px) return null;
      const bx = px.x + px.w;
      const by = px.y;
      const active = activeNote?.rule === rule;
      const fix = active && activeNote.fix;
      const texts = project.notes[rule];
      // сообщение слева сверху от «!»; если сверху не помещается — снизу
      const above = PLOT_Y + by - 24 - 112 >= 8;
      const left = Math.max(-PLOT_X + 8, Math.min(bx - 16 - 280, PLOT_W + 8));
      return (
        <div key={rule}>
          <button
            type="button"
            className={`${styles.badge} ${fix ? styles.badgeFix : ""}`}
            style={{ left: bx - 16, top: by - 16 }}
            onClick={(event) => {
              event.stopPropagation();
              onNoteBadge(rule);
            }}
            aria-label={`${texts.title}. ${active && !fix ? "Нажми, чтобы узнать, как исправить" : "Показать сообщение"}`}
            aria-expanded={active}
          >
            !
          </button>
          {active && (
            <ObjectNote
              type={fix ? "fix" : "problem"}
              title={fix ? project.fixTitle : tp(texts.title)}
              className={styles.note}
              style={above ? { left, bottom: PLOT_H - (by - 24) } : { left, top: by + 24 }}
            >
              {tp(fix ? texts.fix : texts.text)}
            </ObjectNote>
          )}
        </div>
      );
    });
  }

  function renderRotateButton() {
    if (!selected || dragging) return null;
    const px = pxOf(layout, selected);
    if (!px) return null;
    return (
      <button
        type="button"
        className={styles.rotate}
        style={{ left: px.x + px.w - 16, top: px.y + px.h - 16 }}
        onClick={(event) => {
          event.stopPropagation();
          rotateObject(selected);
        }}
        aria-label={`Повернуть: ${project.objects[selected]}`}
      >
        ↻
      </button>
    );
  }

  function renderOverlay() {
    if (!dragging) return null;
    if (dragging === "entrance") {
      return <span className={styles.overlayEntrance}><SiteObjectView kind="entrance" /></span>;
    }
    const rot = layout[dragging]?.rot ?? 0;
    const s = sizeOf(dragging, rot);
    return (
      <span className={styles.overlay} style={{ width: s.w * CELL, height: s.h * CELL }}>
        <SiteObjectView kind={dragging} rot={rot} quiet={rules.quiet === "ok"} />
      </span>
    );
  }

  return (
    <FlowScreen
      header={<LessonHeader title={LESSON_1.title} step={LESSON_1.step} stage="Проект" />}
      footer={
        <BottomBar note={tp(footnote)}>
          <Button disabled={!allPlaced} onClick={onDone}>
            {`${project.done} · ${placed} из ${KINDS.length}`}
          </Button>
        </BottomBar>
      }
    >
      <TrackVisit id="lesson1-project" />
      <p id="project-keys" className="visually-hidden">
        Стрелки двигают объект, клавиша R поворачивает, Delete убирает с участка
      </p>
      <DndContext
        id="lesson1-project"
        sensors={sensors}
        modifiers={[snapCenterToCursor]}
        onDragStart={onDragStart}
        onDragEnd={onDragEnd}
        onDragCancel={() => setDragging(null)}
        accessibility={{ announcements: ANNOUNCEMENTS, screenReaderInstructions: { draggable: "" } }}
      >
        <div className={styles.row}>
          {/* Участок */}
          <div ref={siteRef} className={styles.site}>
            {/* eslint-disable-next-line @next/next/no-img-element -- статичная схема из Figma */}
            <img
              className={styles.siteImage}
              src="/schemes/lesson-1-project-site.svg"
              alt={tp(project.imageAlt)}
              width={656}
              height={600}
            />
            <div
              ref={plotRef}
              className={`${styles.plot} ${selected ? styles.plotTarget : ""}`}
              style={{ left: PLOT_X, top: PLOT_Y, width: PLOT_W, height: PLOT_H }}
              onClick={onPlotClick}
            >
              {placed === 0 && !dragging && <p className={`t-body-accent ${styles.plotHint}`}>{tp(project.plotHint)}</p>}
              {(["yard", "parking", "house", "entrance"] as Kind[]).map(renderObject)}
              {renderRotateButton()}
              {renderNotes()}
            </div>
          </div>

          {/* Панель конструктора */}
          <div className={styles.panel}>
            <div className={styles.heading}>
              <h1 className="t-h2">{project.title}</h1>
              <p className={`t-body ${styles.description}`}>{tp(project.description)}</p>
            </div>

            <section className={styles.objects} aria-label="Объекты">
              <p className={`t-small-accent ${styles.subtitle}`}>
                {project.objectsTitle} {placed} из {KINDS.length}
              </p>
              <div className={styles.tiles}>
                {KINDS.map((kind) => (
                  <Draggable key={kind} id={`tile-${kind}`}>
                    {(drag) => (
                      <ObjectTile
                        ref={drag.ref}
                        {...drag.props}
                        aria-roledescription="объект"
                        name={project.objects[kind]}
                        status={layout[kind] ? project.tilePlaced : project.tileIdle}
                        placed={Boolean(layout[kind])}
                        dragging={drag.isDragging}
                        aria-label={`${project.objects[kind]}: ${
                          layout[kind] ? "уже на участке, нажми, чтобы выбрать" : "перетащи на участок или нажми"
                        }`}
                        onClick={() => onTileClick(kind)}
                      />
                    )}
                  </Draggable>
                ))}
              </div>
            </section>

            <section className={styles.conditions} aria-label="Условия">
              <div className={styles.group}>
                <p className={`t-small-accent ${styles.subtitle}`}>{project.customerTitle}</p>
                <ul className={styles.list}>
                  {CUSTOMER_RULES.map((r) => (
                    <ConditionCheck key={r} state={rules[r]}>
                      {tp(project.rules[r])}
                    </ConditionCheck>
                  ))}
                </ul>
              </div>
              <div className={styles.group}>
                <p className={`t-small-accent ${styles.subtitle}`}>{project.adviceTitle}</p>
                <ul className={styles.list}>
                  {ADVICE_RULES.map((r) => (
                    <ConditionCheck key={r} state={rules[r]}>
                      {tp(project.rules[r])}
                    </ConditionCheck>
                  ))}
                </ul>
              </div>
            </section>

            <div className={styles.tools}>
              <Button variant="secondary" onClick={undo} disabled={history.length === 0}>
                {project.undo}
              </Button>
              <Button variant="secondary" onClick={reset} disabled={placed === 0}>
                {project.reset}
              </Button>
              <Button variant="secondary" onClick={() => setMemoOpen(true)}>
                {project.memo}
              </Button>
            </div>
          </div>
        </div>

        <DragOverlay dropAnimation={null}>{renderOverlay()}</DragOverlay>
      </DndContext>

      {/* Поп-ап «Памятка» */}
      <Modal open={memoOpen} onClose={() => setMemoOpen(false)} label={project.memoPopup.title}>
        <div className={styles.popup}>
          <div className={styles.popupContent}>
            <h2 className="t-h4">{project.memoPopup.title}</h2>
            <ol className={`t-body ${styles.memoList}`}>
              {project.memoPopup.rules.map((rule) => (
                <li key={rule}>{tp(rule)}</li>
              ))}
            </ol>
          </div>
          <div className={styles.popupActions}>
            <Button onClick={() => setMemoOpen(false)}>{project.memoPopup.close}</Button>
          </div>
        </div>
      </Modal>

      {/* Окно «Не все условия выполнены» (19) */}
      <Modal open={confirmOpen} onClose={() => setConfirmOpen(false)} label={project.confirm.title}>
        <div className={styles.popup}>
          <div className={styles.confirmContent}>
            <h2 className="t-h3">{project.confirm.title}</h2>
            <div className={styles.confirmBody}>
              <ul className={styles.unmet}>
                {customerBroken.map((r) => (
                  <li key={r} className={styles.unmetItem}>
                    <Icon type="cross" />
                    <span className="t-body-accent">{project.rules[r]}</span>
                  </li>
                ))}
              </ul>
              <p className={`t-body ${styles.confirmText}`}>
                {tp(
                  [...customerBroken.map((r) => project.confirm.reasons[r as "view" | "quiet"]), project.confirm.text].join(" "),
                )}
              </p>
            </div>
          </div>
          <div className={styles.popupActions}>
            <Button
              onClick={() => {
                setConfirmOpen(false);
                setNoteChoice(customerBroken[0] ? { rule: customerBroken[0], fix: false } : null);
              }}
            >
              {project.confirm.fix}
            </Button>
            <Button variant="secondary" onClick={finish}>
              {project.confirm.proceed}
            </Button>
          </div>
        </div>
      </Modal>
    </FlowScreen>
  );
}
