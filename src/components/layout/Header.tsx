import Link from "next/link";

export default function Header() {
  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        borderBottom: "1px solid #e5e7eb",
        background: "rgba(255,255,255,0.85)",
        backdropFilter: "blur(8px)",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 1.5rem",
          height: "60px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Logo / brand */}
        <Link
          href="/"
          style={{ fontWeight: 800, fontSize: "1.1rem", letterSpacing: "-0.02em" }}
        >
          TEST PELIONS
        </Link>

        {/* Nav links */}
        <nav style={{ display: "flex", gap: "1.5rem", fontSize: "0.9rem" }}>
          <Link href="/" style={{ color: "#374151" }}>
            Home
          </Link>
          <Link href="/counter" style={{ color: "#374151" }}>
            Counter
          </Link>
          <a
            href="/api/health"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "#374151" }}
          >
            Health
          </a>
        </nav>
      </div>
    </header>
  );
}
