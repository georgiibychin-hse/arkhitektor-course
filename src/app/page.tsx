import Link from "next/link";

// Временная заглушка. Настоящую главную (кадр 01) соберем на шаге «Экраны».
export default function Home() {
  return (
    <main style={{ padding: "var(--space-64) var(--page-side)" }}>
      <h1 className="t-h1">Попробуй себя в роли архитектора</h1>
      <p className="t-body" style={{ marginTop: "var(--space-24)" }}>
        Сайт в разработке.{" "}
        <Link href="/kit" style={{ textDecoration: "underline" }}>
          Витрина компонентов
        </Link>
      </p>
    </main>
  );
}
