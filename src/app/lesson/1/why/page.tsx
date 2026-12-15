import type { Metadata } from "next";
import { LESSON_1 } from "@/lib/lessons/lesson1";
import { WhyScreen } from "./WhyScreen";

/* Экраны 06–07d «Урок 1 · Почему так?» (Figma 725:11007 вопрос, 725:11047…11173 ответы) */

export const metadata: Metadata = { title: LESSON_1.why.question };

export default function Lesson1Why() {
  return <WhyScreen />;
}
