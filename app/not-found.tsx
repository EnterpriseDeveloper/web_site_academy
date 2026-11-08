import Link from "next/link";

export default function NotFound() {
  return (
    <main
      style={{
        minHeight: "70vh",
        display: "grid",
        placeItems: "center",
        padding: "2rem",
        fontFamily: "Georgia, serif",
        textAlign: "center",
      }}
    >
      <div>
        <h1 style={{ fontSize: "2rem", marginBottom: "0.75rem" }}>
          Seite nicht gefunden
        </h1>
        <p style={{ marginBottom: "1.5rem" }}>
          Die angeforderte Seite existiert nicht.
        </p>
        <Link href="/">Zur Startseite</Link>
      </div>
    </main>
  );
}
