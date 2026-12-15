import type { Metadata } from "next";
import { Practice1Screen } from "./Practice1Screen";

export const metadata: Metadata = { title: "Разметь новый участок" };

export default function Practice1Page() {
  return <Practice1Screen />;
}
