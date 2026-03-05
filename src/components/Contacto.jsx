export default function Contacto() {
  return (
     <section id="Contacto" style={{ padding: "6rem 2rem", background: "linear-gradient(160deg, var(--warm) 0%, #fdf6ee 100%)" }}>
        <div style={{ maxWidth: 560, margin: "0 auto", textAlign: "center" }}>
          <span className="section-label">¿charlamos?</span>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 4vw, 3rem)", color: "var(--brown-dark)", fontWeight: 700, letterSpacing: "-0.5px" }}>
            Hablemos 🍵
          </h2>
          <div className="deco-line" style={{ margin: "0.75rem auto 1.5rem" }} />
          <p style={{ fontFamily: "'Lora', serif", color: "var(--muted)", fontSize: 16, lineHeight: 1.8, marginBottom: "2.5rem" }}>
            Estoy buscando prácticas o proyectos donde seguir creciendo. ¡Me encantaría conectar contigo!
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.9rem", textAlign: "left" }}>
            {[
              { icon: "📧", label: "Email", value: "rociogarciabelmonte28@gmail.com", href: "mailto:rociogarciabelmonte28@gmail.com" },
              { icon: "💼", label: "LinkedIn", value: "linkedin.com/in/rociogarciabelmonte", href: "#" },
              { icon: "🐙", label: "GitHub", value: "github.com/rociogarcia", href: "#" },
            ].map(c => (
              <a key={c.label} href={c.href} className="contact-link">
                <span style={{ fontSize: 26, background: "var(--warm)", borderRadius: 10, padding: "6px 10px" }}>{c.icon}</span>
                <div>
                  <p style={{ margin: 0, fontFamily: "'Lora', serif", fontSize: 11, color: "var(--muted)", fontWeight: 600, textTransform: "uppercase", letterSpacing: 1.5 }}>{c.label}</p>
                  <p style={{ margin: 0, fontFamily: "'Lora', serif", fontSize: 15, color: "var(--brown-dark)", fontWeight: 500 }}>{c.value}</p>
                </div>
                <span style={{ marginLeft: "auto", color: "var(--terracotta)", fontSize: 18 }}>→</span>
              </a>
            ))}
          </div>
        </div>
      </section>
  );
}