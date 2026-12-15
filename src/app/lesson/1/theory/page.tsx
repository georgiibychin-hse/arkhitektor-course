import type { Metadata } from "next";
import { LESSON_1 } from "@/lib/lessons/lesson1";
import { TheoryScreen } from "./TheoryScreen";

/* Экраны 08–09b «Урок 1 · Теория по точкам» (Figma 725:11216 · 725:11871 · 725:12528) */

export const metadata: Metadata = { title: LESSON_1.theory.title };

export default function Lesson1Theory() {
  return <TheoryScreen />;
}
