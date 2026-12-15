import type { Metadata } from "next";
import { MapScreen } from "./MapScreen";

export const metadata: Metadata = { title: "Карта курса" };

export default function MapPage() {
  return <MapScreen />;
}
