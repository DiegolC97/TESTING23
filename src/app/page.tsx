import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Home",
};

export default function HomePage() {
  return (
    <main
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
        padding: "2rem",
        gap: "2rem",
        fontFamily: "var(--font-geist-sans), sans-serif",
      }}
    >
      {/* Hero */}
      <section style={{ textAlign: "center", maxWidth: "600px" }}>
        <h1
          style={{
            fontSize: "clamp(2rem, 5vw, 3.5rem)",
            fontWeight: 800,
            letterSpacing: "-0.03em",
            margin: "0 0 1rem",
          }}
        >
          TEST PELIONS
        </h1>
        <p
          style={{
            fontSize: "1.125rem",
            color: "#666",
            lineHeight: 1.7,
            margin: 0,
          }}
        >
          A production-ready boilerplate built with{" "}
          <strong>Next.js&nbsp;15</strong>,{" "}
          <strong>TypeScript</strong>, and{" "}
          <strong>Prisma</strong>.
        </p>
      </section>

      {/* Stack badges */}
      <ul
        style={{
          display: "flex",
          gap: "0.75rem",
          flexWrap: "wrap",
          justifyContent: "center",
          listStyle: "none",
          padding: 0,
          margin: 0,
        }}
      >
        {[
          { label: "Next.js 15", color: "#000" },
          { label: "TypeScript", color: "#3178c6" },
          { label: "Prisma", color: "#2d3748" },
        ].map(({ label, color }) => (
          <li key={label}>
            <span
              style={{
                display: "inline-block",
                padding: "0.4rem 1rem",
                borderRadius: "9999px",
                background: color,
                color: "#fff",
                fontSize: "0.875rem",
                fontWeight: 600,
                letterSpacing: "0.02em",
              }}
            >
              {label}
            </span>
          </li>
        ))}
      </ul>

      {/* Quick links */}
      <nav
        style={{
          display: "flex",
          gap: "1rem",
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        {[
          {
            href: "https://nextjs.org/docs",
            label: "Next.js Docs →",
          },
          {
            href: "https://www.prisma.io/docs",
            label: "Prisma Docs →",
          },
          {
            href: "https://www.typescriptlang.org/docs",
            label: "TypeScript Docs →",
          },
        ].map(({ href, label }) => (
          <a
            key={href}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              padding: "0.5rem 1.25rem",
              border: "1px solid #e5e7eb",
              borderRadius: "0.5rem",
              fontSize: "0.9rem",
              fontWeight: 500,
              transition: "background 0.15s",
            }}
          >
            {label}
          </a>
        ))}
      </nav>

      <footer style={{ marginTop: "auto", color: "#9ca3af", fontSize: "0.8rem" }}>
        Get started by editing{" "}
        <code
          style={{
            fontFamily: "var(--font-geist-mono), monospace",
            background: "#f3f4f6",
            padding: "0.1em 0.4em",
            borderRadius: "0.25rem",
          }}
        >
          src/app/page.tsx
        </code>
      </footer>
    </main>
  );
}
