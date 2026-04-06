import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Counter",
};

export default function CounterPage() {
  return (
    <>
      <Header />
      <main
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "calc(100vh - 60px)",
          padding: "2rem",
          gap: "2rem",
          fontFamily: "var(--font-geist-sans), sans-serif",
        }}
      >
        <section style={{ textAlign: "center", maxWidth: "480px" }}>
          <h1
            style={{
              fontSize: "clamp(2rem, 5vw, 3rem)",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              margin: "0 0 1rem",
            }}
          >
            Counter
          </h1>
          <p
            style={{
              fontSize: "1.125rem",
              color: "#6b7280",
              lineHeight: 1.7,
              margin: 0,
            }}
          >
            Counter feature coming soon.
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}
