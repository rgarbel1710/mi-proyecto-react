export default function Estudios() {
  const EDUCATION = [
    {
      icon: "💻",
      title: "ASIR",
      full: "Administración de Sistemas Informáticos en Red",
      institution: "Formación Profesional",
      year: "2024 – Actualidad",
      desc: "Gestión de sistemas, redes, seguridad informática y administración de servidores.",
      color: "#c4714a",
    },
    {
      icon: "⚛️",
      title: "React + TypeScript",
      full: "Curso de desarrollo web moderno",
      institution: "Formación Online",
      year: "2024 – Actualidad",
      desc: "Componentes, hooks, estado, TypeScript y buenas prácticas de frontend.",
      color: "#8a9e7a",
    },
    {
      icon: "📚",
      title: "Bachillerato",
      full: "Educación Secundaria Postobligatoria",
      institution: "Instituto",
      year: "Completado",
      desc: "Formación académica general con base sólida para continuar en el mundo tech.",
      color: "#c4a882",
    },
  ];

  return (
      <section id="Estudios" style={{ padding: "6rem 2rem", maxWidth: 860, margin: "0 auto" }}>
        <span className="section-label">mi camino</span>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 4vw, 3rem)", color: "var(--brown-dark)", fontWeight: 700, letterSpacing: "-0.5px" }}>
          Formación
        </h2>
        <div className="deco-line" />
        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem", position: "relative" }}>
          <div style={{ position: "absolute", left: 27, top: 0, bottom: 0, width: 2, background: "var(--border)", borderRadius: 99 }} />
          {EDUCATION.map((e, i) => (
            <div key={i} style={{ display: "flex", gap: "1.5rem", alignItems: "flex-start" }}>
              <div style={{
                width: 56, height: 56, borderRadius: "50%",
                background: `${e.color}22`, border: `2px solid ${e.color}`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 22, flexShrink: 0, position: "relative", zIndex: 1,
                boxShadow: `0 0 0 4px var(--cream)`,
              }}>{e.icon}</div>
              <div className="edu-card" style={{ flex: 1 }}>
                <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 8, marginBottom: "0.25rem" }}>
                  <h3 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 600, fontSize: 17, color: "var(--brown-dark)" }}>{e.title}</h3>
                  <span style={{
                    background: `${e.color}18`, color: e.color,
                    padding: "0.2rem 0.85rem", borderRadius: 99,
                    fontSize: 12, fontWeight: 600, fontFamily: "'Lora', serif", whiteSpace: "nowrap",
                  }}>{e.year}</span>
                </div>
                <p style={{ fontFamily: "'Lora', serif", fontSize: 13, fontStyle: "italic", color: e.color, marginBottom: "0.5rem" }}>{e.full}</p>
                <p style={{ fontFamily: "'Lora', serif", color: "var(--muted)", fontSize: 14, lineHeight: 1.7 }}>{e.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
  );
}