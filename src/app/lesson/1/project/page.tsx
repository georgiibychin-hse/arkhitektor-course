import type { Metadata } from "next";
import { LESSON_1 } from "@/lib/lessons/lesson1";
import { ProjectScreen } from "./ProjectScreen";

export const metadata: Metadata = { title: LESSON_1.project.title };

export default function ProjectPage() {
  return <ProjectScreen />;
}
