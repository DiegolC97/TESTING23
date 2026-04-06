export default function Loading() {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
      }}
      aria-label="Loading"
    >
      <span
        style={{
          width: "2.5rem",
          height: "2.5rem",
          borderRadius: "50%",
          border: "3px solid #e5e7eb",
          borderTopColor: "#000",
          display: "inline-block",
          animation: "spin 0.7s linear infinite",
        }}
      />
      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
