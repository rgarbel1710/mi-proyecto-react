import { useState, useEffect, useRef } from "react";

import './Portfolio.css';

import Nav from './components/Nav.jsx';

import Hero from './components/Hero';

import SobreMi from './components/SobreMi';

import Habilidades from './components/Habilidades';

import Estudios from './components/Estudios';

import Contacto from './components/Contacto';

import Footer from './components/Footer';

const SKILLS = [
  { name: "React", level: 70, icon: "⚛️", color: "#61dafb33" },
  { name: "JavaScript", level: 75, icon: "🟡", color: "#f7df1e33" },
  { name: "CSS", level: 80, icon: "🎨", color: "#c4714a22" },
  { name: "TypeScript", level: 60, icon: "🔷", color: "#3178c633" },
  { name: "SQL", level: 65, icon: "🗄️", color: "#8a9e7a33" },
  { name: "Java", level: 55, icon: "☕", color: "#f8981d33" },
  { name: "HTML", level: 85, icon: "🌐", color: "#e34c2633" },
  { name: "Git", level: 60, icon: "🔀", color: "#f05032333" },
];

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

const EXTRAS = [
  { icon: "🇬🇧", label: "Inglés B1 Alto" },
  { icon: "🚗", label: "Carnet de conducir" },
  { icon: "🌱", label: "En constante aprendizaje" },
  { icon: "✨", label: "Muchas ganas" },
];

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

const NAV = ["Inicio", "Sobre mí", "Habilidades", "Estudios", "Contacto"];

export default function Portfolio() {
  const [active, setActive] = useState("Inicio");

  const scrollTo = (s) => {
    setActive(s);
    document.getElementById(s)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <Nav active={active} scrollTo={scrollTo} />
      <Hero scrollTo={scrollTo} />
      <SobreMi />
      <Habilidades />
      <Estudios />
      <Contacto />
      <Footer />

  
    </>
  );
}
