import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "404 — Page Not Found",
};

export default function NotFound() {
  return (
    <main
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
        gap: "1rem",
        textAlign: "center",
        padding: "2rem",
      }}
    >
      <h1 style={{ fontSize: "4rem", fontWeight: 800, margin: 0 }}>404</h1>
      <p style={{ color: "#6b7280", fontSize: "1.1rem" }}>
        Oops — this page doesn&apos;t exist.
      </p>
      <Link
        href="/"
        style={{
          marginTop: "1rem",
          padding: "0.6rem 1.5rem",
          background: "#000",
          color: "#fff",
          borderRadius: "0.5rem",
          fontWeight: 600,
        }}
      >
        Go home
      </Link>
    </main>
  );
}
