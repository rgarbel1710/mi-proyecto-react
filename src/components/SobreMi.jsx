 
 export default function SobreMi() {
  return (
    <section id="Sobre mí" style={{ padding: "6rem 2rem", maxWidth: 860, margin: "0 auto" }}>
        <span className="section-label">un poco sobre mí</span>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 4vw, 3rem)", color: "var(--brown-dark)", fontWeight: 700, letterSpacing: "-0.5px" }}>
          Hola, soy Rocío 👋
        </h2>
        <div className="deco-line" />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "1.25rem" }}>
          {[
            { icon: "🎯", title: "Mi objetivo", text: "Convertirme en desarrolladora frontend, creando interfaces que sean bonitas, accesibles y con buena experiencia de usuario." },
            { icon: "📖", title: "Ahora mismo", text: "Cursando ASIR y aprendiendo React con TypeScript. Cada proyecto es una nueva aventura de aprendizaje." },
            { icon: "💛", title: "Lo que me mueve", text: "El diseño web, los retos que me hacen pensar y ver cómo el código cobra vida en la pantalla. ¡Me encanta!" },
            { icon: "🌍", title: "Extras", text: "Inglés B1 alto, carnet de conducir y muchísima iniciativa. Lista para colaborar en proyectos reales." },
          ].map(c => (
            <div key={c.title} style={{
              background: "white", border: "1px solid var(--border)", borderRadius: 18,
              padding: "1.5rem", boxShadow: "0 2px 16px var(--shadow)",
              transition: "transform 0.25s, box-shadow 0.25s",
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 8px 28px var(--shadow)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 2px 16px var(--shadow)"; }}
            >
              <span style={{ fontSize: 32, display: "block", marginBottom: "0.75rem" }}>{c.icon}</span>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 600, fontSize: 17, color: "var(--brown-dark)", marginBottom: "0.5rem" }}>{c.title}</h3>
              <p style={{ fontFamily: "'Lora', serif", color: "var(--muted)", fontSize: 14, lineHeight: 1.8 }}>{c.text}</p>
            </div>
          ))}
        </div>
      </section>
  );
}

 
