"use client";

import { useDraggable, useDroppable } from "@dnd-kit/core";
import type { ReactNode } from "react";

/*
  Обертки над dnd-kit — библиотекой перетаскивания.
  Draggable — то, что можно взять; Droppable — куда можно положить.
  Внешний вид задают сами компоненты (метка, место), здесь только «механика».

  Draggable отдает в render-функцию все, что нужно повесить на кнопку-метку:
    <Draggable id="noise">{(drag) => <DragLabel {...drag.props} ref={drag.ref} … />}</Draggable>
*/

type DragApi = {
  ref: (node: HTMLElement | null) => void;
  props: Record<string, unknown>;
  isDragging: boolean;
};

export function Draggable({
  id,
  disabled = false,
  children,
}: {
  id: string;
  disabled?: boolean;
  children: (drag: DragApi) => ReactNode;
}) {
  const { setNodeRef, attributes, listeners, isDragging } = useDraggable({ id, disabled });
  return children({
    ref: setNodeRef,
    props: { ...attributes, ...listeners, "aria-roledescription": "метка" },
    isDragging,
  });
}

export function Droppable({
  id,
  disabled = false,
  children,
}: {
  id: string;
  disabled?: boolean;
  children: (drop: { ref: (node: HTMLElement | null) => void; isOver: boolean }) => ReactNode;
}) {
  const { setNodeRef, isOver } = useDroppable({ id, disabled });
  return children({ ref: setNodeRef, isOver });
}
