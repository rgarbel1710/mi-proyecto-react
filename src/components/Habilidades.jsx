function AnimatedBar({ level }) {
    function AnimatedBar({ level }) {
  const [width, setWidth] = useState(0);
  const ref = useRef();
  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setTimeout(() => setWidth(level), 200); observer.disconnect(); }
    }, { threshold: 0.3 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [level]);
  return (
    <div ref={ref} style={{ background: "#f0e8df", borderRadius: 99, height: 7, overflow: "hidden" }}>
      <div style={{
        width: `${width}%`, height: "100%", borderRadius: 99,
        background: "linear-gradient(90deg, #c4714a, #e8a882)",
        transition: "width 1.4s cubic-bezier(.4,0,.2,1)",
      }} />
    </div>
  );
}
}

export default function Habilidades() {
  const SKILLS = [
    { name: "React", level: 70, icon: "⚛️", color: "#61dafb33" },
    { name: "JavaScript", level: 75, icon: "🟡", color: "#f7df1e33" },
    { name: "CSS", level: 80, icon: "🎨", color: "#c4714a22" },
    { name: "TypeScript", level: 60, icon: "🔷", color: "#3178c633" },
    { name: "SQL", level: 65, icon: "🗄️", color: "#8a9e7a33" },
    { name: "Java", level: 55, icon: "☕", color: "#f8981d33" },
    { name: "HTML", level: 85, icon: "🌐", color: "#e34c2633" },
    { name: "Git", level: 60, icon: "🔀", color: "#f0503233" },
  ];

  return (
      <section id="Habilidades" style={{ padding: "6rem 2rem", background: "linear-gradient(180deg, var(--warm) 0%, var(--cream) 100%)" }}>
        <div style={{ maxWidth: 860, margin: "0 auto" }}>
          <span className="section-label">lo que sé hacer</span>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 4vw, 3rem)", color: "var(--brown-dark)", fontWeight: 700, letterSpacing: "-0.5px" }}>
            Mis tecnologías
          </h2>
          <div className="deco-line" />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "1.25rem" }}>
            {SKILLS.map(s => (
              <div key={s.name} className="skill-card" style={{ background: "white" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.9rem" }}>
                  <span style={{ fontFamily: "'Lora', serif", fontWeight: 500, fontSize: 15, color: "var(--brown-dark)", display: "flex", gap: 8, alignItems: "center" }}>
                    <span style={{ fontSize: 22, background: s.color, borderRadius: 8, padding: "2px 6px" }}>{s.icon}</span>
                    {s.name}
                  </span>
                  <span style={{ color: "var(--terracotta)", fontSize: 13, fontWeight: 700, fontFamily: "'Lora', serif" }}>{s.level}%</span>
                </div>
                <AnimatedBar level={s.level} />
              </div>
            ))}
          </div>
        </div>
      </section>
  );
}


