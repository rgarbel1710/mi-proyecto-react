export default function Nav({ active, scrollTo }) {
  const NAV = ["Inicio", "Sobre mí", "Habilidades", "Estudios", "Contacto"];

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      background: "rgba(253,246,238,0.88)", backdropFilter: "blur(16px)",
      borderBottom: "1px solid var(--border)",
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "0 2rem", height: 60,
    }}>
      <span style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: 20, color: "var(--terracotta)" }}>
        Rocío<span style={{ color: "var(--brown-dark)" }}>.</span>
      </span>
      <div style={{ display: "flex", gap: 4 }}>
        {NAV.map(n => (
          <button key={n} className={`nav-link${active === n ? " active" : ""}`} onClick={() => scrollTo(n)}>{n}</button>
        ))}
      </div>
    </nav>
  );
}