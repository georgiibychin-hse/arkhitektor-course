import type { Metadata } from "next";
import { LESSON_1 } from "@/lib/lessons/lesson1";
import { ResultScreen } from "./ResultScreen";

export const metadata: Metadata = { title: LESSON_1.result.title };

export default function ResultPage() {
  return <ResultScreen />;
}
