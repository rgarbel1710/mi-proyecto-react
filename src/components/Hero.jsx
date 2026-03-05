export default function Hero({ scrollTo }) {
  const EXTRAS = [
    { icon: "🇬🇧", label: "Inglés B1 Alto" },
    { icon: "🚗", label: "Carnet de conducir" },
    { icon: "🌱", label: "En constante aprendizaje" },
    { icon: "✨", label: "Muchas ganas" },
  ];

  return (
     <section id="Inicio" style={{
        minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
        flexDirection: "column", textAlign: "center", padding: "7rem 2rem 5rem",
        background: "linear-gradient(160deg, #fdf6ee 50%, #f5e6d3 100%)",
        position: "relative", overflow: "hidden",
      }}>
        <div className="blob" style={{ width: 400, height: 400, background: "#e8a882", top: -100, right: -100 }} />
        <div className="blob" style={{ width: 300, height: 300, background: "#c8d9be", bottom: 0, left: -80 }} />

        <div className="float fade-up-1" style={{
          width: 110, height: 110, borderRadius: "50%",
          background: "linear-gradient(135deg, #c4714a, #e8c4a0)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 44, marginBottom: "2rem",
          boxShadow: "0 12px 40px #c4714a44",
        }}>
          🌸
        </div>

        <span className="section-label fade-up-2" style={{ fontSize: 13 }}>bienvenida a mi espacio</span>
        <h1 className="fade-up-2" style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
          fontWeight: 700, lineHeight: 1.1,
          color: "var(--brown-dark)", letterSpacing: "-1px",
          marginBottom: "0.5rem",
        }}>
          Rocío García
        </h1>
        <h2 className="fade-up-3" style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: "clamp(1.5rem, 3vw, 2.2rem)",
          fontWeight: 400, fontStyle: "italic",
          color: "var(--terracotta)", marginBottom: "1.5rem",
        }}>
          Belmonte
        </h2>
        <p className="fade-up-3" style={{
          fontFamily: "'Lora', serif", color: "var(--muted)",
          fontSize: 17, maxWidth: 460, lineHeight: 1.8, marginBottom: "2.5rem",
        }}>
          Estudiante de ASIR apasionada por el frontend. Creo interfaces bonitas con React y mucho cariño. 🍵
        </p>

        <div className="fade-up-4" style={{ display: "flex", gap: "1rem", flexWrap: "wrap", justifyContent: "center", marginBottom: "3rem" }}>
          <button onClick={() => scrollTo("Contacto")} style={{
            background: "var(--terracotta)", color: "white", border: "none",
            borderRadius: 99, padding: "0.8rem 2rem", fontSize: 15,
            fontFamily: "'Lora', serif", cursor: "pointer", fontWeight: 500,
            boxShadow: "0 4px 20px #c4714a44", transition: "all 0.25s",
          }}
            onMouseEnter={e => e.currentTarget.style.transform = "translateY(-2px)"}
            onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}
          >
            Contáctame ✉️
          </button>
          <button onClick={() => scrollTo("Habilidades")} style={{
            background: "white", color: "var(--terracotta)",
            border: "1.5px solid var(--terracotta)", borderRadius: 99,
            padding: "0.8rem 2rem", fontSize: 15,
            fontFamily: "'Lora', serif", cursor: "pointer", fontWeight: 500,
            transition: "all 0.25s",
          }}
            onMouseEnter={e => e.currentTarget.style.background = "var(--warm)"}
            onMouseLeave={e => e.currentTarget.style.background = "white"}
          >
            Mis habilidades 🌿
          </button>
        </div>

        <div className="fade-up-4" style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
          {EXTRAS.map(e => <span key={e.label} className="tag">{e.icon} {e.label}</span>)}
        </div>

        {/* decorative dots */}
        <div style={{ position: "absolute", bottom: 40, left: "50%", transform: "translateX(-50%)", display: "flex", gap: 6 }}>
          {[0,1,2].map(i => <div key={i} style={{ width: 6, height: 6, borderRadius: "50%", background: i === 0 ? "var(--terracotta)" : "var(--border)" }} />)}
        </div>
      </section>
  );
}