export default function Footer() {
  return (
    <footer style={{
      padding: "2.5rem", textAlign: "center",
      borderTop: "1px solid var(--border)",
      background: "var(--cream)",
      fontFamily: "'Lora', serif", color: "var(--muted)", fontSize: 13,
    }}>
      Hecho con 🌸 y mucho café por{" "}
      <span style={{ color: "var(--terracotta)", fontWeight: 600 }}>Rocío García Belmonte</span>
      {" "}· {new Date().getFullYear()}
    </footer>
  );
}