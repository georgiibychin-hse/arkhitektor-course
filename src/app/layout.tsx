import type { Metadata } from "next";
import { Onest } from "next/font/google";
import "@/styles/tokens.css";
import "@/styles/typography.css";
import "./globals.css";

// Шрифт Onest: Next скачивает его при сборке и раздает со своего сайта,
// поэтому браузер ученика не обращается к Google
const onest = Onest({
  variable: "--font-onest",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "600"],
});

export const metadata: Metadata = {
  title: "Попробуй себя в роли архитектора",
  description:
    "Бесплатный онлайн-курс для подростков: спроектируй здание для участка в Нижнем Новгороде за 4 коротких урока",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ru" className={onest.variable}>
      <body>{children}</body>
    </html>
  );
}
