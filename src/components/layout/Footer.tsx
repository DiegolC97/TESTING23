export default function Footer() {
  return (
    <footer
      style={{
        borderTop: "1px solid #e5e7eb",
        padding: "1.5rem",
        textAlign: "center",
        fontSize: "0.8rem",
        color: "#9ca3af",
      }}
    >
      © {new Date().getFullYear()} TEST PELIONS. Built with Next.js, TypeScript &amp; Prisma.
    </footer>
  );
}
