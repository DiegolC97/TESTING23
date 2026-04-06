"use client";

import { useEffect } from "react";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    // Log to an error reporting service in production
    console.error(error);
  }, [error]);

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
      <h1 style={{ fontSize: "2rem", fontWeight: 800 }}>
        Something went wrong
      </h1>
      <p style={{ color: "#6b7280" }}>
        {error.message ?? "An unexpected error occurred."}
      </p>
      <button
        onClick={reset}
        style={{
          marginTop: "1rem",
          padding: "0.6rem 1.5rem",
          background: "#000",
          color: "#fff",
          borderRadius: "0.5rem",
          fontWeight: 600,
          cursor: "pointer",
          border: "none",
        }}
      >
        Try again
      </button>
    </main>
  );
}
