"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";

/* ────────────────────────────────────────────────
   TYPES
──────────────────────────────────────────────── */
interface Project {
  id: number;
  title: string;
  desc: string;
  category: string;
  badge: string;
  icon: string;
  gradient: string;
  tech: string[];
}

const PROJECTS: Project[] = [
  {
    id: 1,
    title: "Sistema ERP Empresarial",
    desc: "Plataforma integral de gestión para empresa manufacturera con módulos de inventario, ventas y RRHH.",
    category: "web",
    badge: "Web App",
    icon: "🏢",
    gradient: "linear-gradient(135deg,#7c3aed,#3b82f6)",
    tech: ["React", "Node.js", "PostgreSQL"],
  },
  {
    id: 2,
    title: "Bot de Facturación DIAN",
    desc: "Automatización del proceso de facturación electrónica con integración directa a la plataforma DIAN Colombia.",
    category: "auto",
    badge: "Automatización",
    icon: "🤖",
    gradient: "linear-gradient(135deg,#06b6d4,#10b981)",
    tech: ["Python", "Selenium", "API DIAN"],
  },
  {
    id: 3,
    title: "App E-Commerce",
    desc: "Aplicación de comercio electrónico con catálogo dinámico, pasarela de pago y seguimiento de pedidos en tiempo real.",
    category: "app",
    badge: "App Móvil",
    icon: "🛒",
    gradient: "linear-gradient(135deg,#f59e0b,#ef4444)",
    tech: ["Flutter", "Firebase", "Stripe"],
  },
  {
    id: 4,
    title: "Asistente IA para Clínica",
    desc: "Chatbot inteligente para agendamiento de citas, consulta de resultados y atención al paciente 24/7.",
    category: "ia",
    badge: "Inteligencia Artificial",
    icon: "💬",
    gradient: "linear-gradient(135deg,#8b5cf6,#ec4899)",
    tech: ["GPT-4", "LangChain", "WhatsApp API"],
  },
  {
    id: 5,
    title: "LMS Educativo Online",
    desc: "Plataforma de aprendizaje con cursos, evaluaciones automáticas, certificados y reportes de progreso.",
    category: "web",
    badge: "Plataforma",
    icon: "📚",
    gradient: "linear-gradient(135deg,#0ea5e9,#6366f1)",
    tech: ["Next.js", "Django", "AWS"],
  },
  {
    id: 6,
    title: "Dashboard de Analytics",
    desc: "Panel de control con datos en tiempo real, gráficas interactivas e integración con múltiples fuentes.",
    category: "auto",
    badge: "Dashboard",
    icon: "📊",
    gradient: "linear-gradient(135deg,#10b981,#3b82f6)",
    tech: ["Vue.js", "Python", "BigQuery"],
  },
];

const FILTERS = [
  { key: "all", label: "Todos" },
  { key: "web", label: "Web" },
  { key: "auto", label: "Automatización" },
  { key: "app", label: "Apps" },
  { key: "ia", label: "IA" },
];

const TYPED_WORDS = [
  "futuro digital",
  "software ideal",
  "próximo nivel",
  "ventaja competitiva",
  "app perfecta",
];

/* ────────────────────────────────────────────────
   NAVBAR
──────────────────────────────────────────────── */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className={`nd-navbar${scrolled ? " nd-scrolled" : ""}`}>
      <div className="nd-nav-inner">
        <a href="#inicio" className="nd-logo" onClick={(e) => { e.preventDefault(); scrollTo("inicio"); }}>
          <span className="nd-logo-diamond">◆</span>
          Nova<span className="nd-logo-accent">Digital</span>
        </a>

        <ul className={`nd-nav-links${open ? " nd-open" : ""}`}>
          {[
            ["inicio", "Inicio"],
            ["nosotros", "Nosotros"],
            ["servicios", "Servicios"],
            ["proyectos", "Proyectos"],
            ["tecnologias", "Tecnologías"],
          ].map(([id, label]) => (
            <li key={id}>
              <span
                className="nd-nav-link"
                onClick={() => scrollTo(id)}
              >
                {label}
              </span>
            </li>
          ))}
          <li>
            <span
              className="nd-nav-link nd-nav-cta"
              onClick={() => scrollTo("cotizacion")}
            >
              Cotizar
            </span>
          </li>
        </ul>

        <button
          className={`nd-hamburger${open ? " active" : ""}`}
          onClick={() => setOpen((o) => !o)}
          aria-label="Menú"
        >
          <span /><span /><span />
        </button>
      </div>
    </nav>
  );
}

/* ────────────────────────────────────────────────
   HERO
──────────────────────────────────────────────── */
function Hero() {
  const [typed, setTyped] = useState("");
  const [wordIdx, setWordIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const particlesRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  // typing effect
  useEffect(() => {
    const word = TYPED_WORDS[wordIdx];
    let delay = deleting ? 45 : 85;
    if (!deleting && charIdx === word.length) delay = 1800;
    else if (deleting && charIdx === 0) delay = 400;

    const t = setTimeout(() => {
      if (!deleting && charIdx === word.length) {
        setDeleting(true);
      } else if (deleting && charIdx === 0) {
        setDeleting(false);
        setWordIdx((i) => (i + 1) % TYPED_WORDS.length);
      } else {
        setCharIdx((c) => c + (deleting ? -1 : 1));
        setTyped(word.slice(0, charIdx + (deleting ? -1 : 1)));
      }
    }, delay);
    return () => clearTimeout(t);
  }, [typed, charIdx, deleting, wordIdx]);

  // particles
  useEffect(() => {
    const container = particlesRef.current;
    if (!container) return;
    const symbols = ["◆", "◇", "○", "□", "▷", "{}", "</>", "=>", "&&", "01"];
    const frags: HTMLSpanElement[] = [];
    for (let i = 0; i < 26; i++) {
      const el = document.createElement("span");
      el.textContent = symbols[Math.floor(Math.random() * symbols.length)];
      Object.assign(el.style, {
        position: "absolute",
        left: `${Math.random() * 100}%`,
        fontSize: `${Math.random() * 12 + 10}px`,
        color: `rgba(${Math.random() > 0.5 ? "124,58,237" : "6,182,212"},${(Math.random() * 0.25 + 0.05).toFixed(2)})`,
        fontFamily: "JetBrains Mono, monospace",
        animation: `nd-particle ${Math.random() * 18 + 14}s linear ${Math.random() * 10}s infinite`,
        pointerEvents: "none",
        userSelect: "none",
      });
      container.appendChild(el);
      frags.push(el);
    }
    return () => frags.forEach((el) => el.remove());
  }, []);

  // counter animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const container = entry.target;
          container.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
            const target = parseInt(el.dataset.count || "0");
            let val = 0;
            const step = target / 80;
            const interval = setInterval(() => {
              val = Math.min(val + step, target);
              el.textContent = Math.floor(val).toString();
              if (val >= target) clearInterval(interval);
            }, 16);
          });
          observer.unobserve(container);
        });
      },
      { threshold: 0.5 }
    );
    if (statsRef.current) observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="inicio" style={{ position: "relative" }}>
      {/* Background */}
      <div className="nd-hero-bg">
        <div className="nd-grid-overlay" />
        <div className="nd-hero-glow" />
        <div className="nd-hero-glow2" />
        <div className="nd-particles" ref={particlesRef} />
      </div>

      <div className="nd-hero">
        {/* Content */}
        <div className="nd-hero-content nd-reveal nd-visible">
          <div className="nd-hero-badge">
            <span className="nd-badge-dot" />
            Colombia · Tecnología · Innovación
          </div>

          <h1 className="nd-hero-title">
            Construimos el<br />
            <span className="nd-typed-wrap">
              <span className="nd-typed">{typed}</span>
              <span className="nd-cursor">|</span>
            </span>
            <br />de tu empresa
          </h1>

          <p className="nd-hero-sub">
            Somos <strong>Nova Digital Colombia</strong> — expertos en transformar
            ideas en soluciones digitales potentes: software a la medida,
            automatización inteligente e integraciones de alto impacto.
          </p>

          <div className="nd-hero-actions">
            <button
              className="nd-btn nd-btn-primary"
              onClick={() => scrollTo("cotizacion")}
              style={{ animation: "nd-glow 3s ease-in-out 2s infinite" }}
            >
              Cotiza tu proyecto
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
            <button className="nd-btn nd-btn-ghost" onClick={() => scrollTo("proyectos")}>
              Ver proyectos
            </button>
          </div>

          <div className="nd-hero-stats" ref={statsRef}>
            <div className="nd-stat">
              <span className="nd-stat-num" data-count="50">0</span>
              <span className="nd-stat-plus">+</span>
              <span className="nd-stat-label">Proyectos</span>
            </div>
            <div className="nd-stat-divider" />
            <div className="nd-stat">
              <span className="nd-stat-num" data-count="30">0</span>
              <span className="nd-stat-plus">+</span>
              <span className="nd-stat-label">Clientes</span>
            </div>
            <div className="nd-stat-divider" />
            <div className="nd-stat">
              <span className="nd-stat-num" data-count="5">0</span>
              <span className="nd-stat-plus">+</span>
              <span className="nd-stat-label">Años de experiencia</span>
            </div>
          </div>
        </div>

        {/* Code window */}
        <div className="nd-hero-visual nd-reveal nd-visible" style={{ transitionDelay: "0.2s" }}>
          <div className="nd-code-window">
            <div className="nd-window-bar">
              <span className="nd-dot nd-dot-r" />
              <span className="nd-dot nd-dot-y" />
              <span className="nd-dot nd-dot-g" />
              <span className="nd-win-title">novadigital.ts</span>
            </div>
            <pre className="nd-code-body">
              <code>
                <span className="ck">const</span>{" "}
                <span className="cv">novaDigital</span> = {"{"}{"\n"}
                {"  "}empresa: <span className="cs">&quot;Nova Digital Colombia&quot;</span>,{"\n"}
                {"  "}mision: <span className="cs">&quot;Transformar ideas en código&quot;</span>,{"\n"}
                {"  "}servicios: [{"\n"}
                {"    "}<span className="cs">&quot;Desarrollo a la medida&quot;</span>,{"\n"}
                {"    "}<span className="cs">&quot;Automatización RPA&quot;</span>,{"\n"}
                {"    "}<span className="cs">&quot;Inteligencia Artificial&quot;</span>,{"\n"}
                {"    "}<span className="cs">&quot;Apps Móviles&quot;</span>,{"\n"}
                {"  "}],{"\n"}
                {"  "}<span className="cf">init</span>() {"{"}{"\n"}
                {"    "}<span className="ck">return</span>{" "}
                <span className="cs">&quot;🚀 Listo para innovar!&quot;</span>;{"\n"}
                {"  "}{"}"},{"\n"}
                {"}"};<br />{"\n"}
                novaDigital.<span className="cf">init</span>();{"\n"}
                <span className="cc">{"// → \"🚀 Listo para innovar!\""}</span>
              </code>
            </pre>
          </div>
        </div>
      </div>

      <button
        className="nd-scroll-down"
        onClick={() => scrollTo("nosotros")}
        aria-label="Ir a Nosotros"
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
      </button>
    </section>
  );
}

/* ────────────────────────────────────────────────
   REVEAL HOOK
──────────────────────────────────────────────── */
function useReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("nd-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );
    document.querySelectorAll(".nd-reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

/* ────────────────────────────────────────────────
   ABOUT
──────────────────────────────────────────────── */
function About() {
  return (
    <section id="nosotros" className="nd-section nd-about">
      <div className="nd-container">
        <div className="nd-section-header nd-reveal">
          <span className="nd-tag">Quiénes Somos</span>
          <h2>
            Más que una empresa,<br />
            <span className="gradient-text">somos tu equipo tech</span>
          </h2>
        </div>
        <div className="nd-about-grid">
          <div className="nd-about-text nd-reveal">
            <p className="nd-lead">
              En <strong>Nova Digital Colombia</strong> combinamos pasión
              tecnológica con visión empresarial para crear soluciones digitales
              que generan impacto real.
            </p>
            <p>
              Nuestro equipo de ingenieros, diseñadores y estrategas trabaja contigo
              desde la idea hasta el lanzamiento, garantizando calidad, escalabilidad
              y resultados medibles en cada proyecto.
            </p>
            <div className="nd-values">
              {[
                ["▲", "Innovación Continua", "Adoptamos las tecnologías más avanzadas para darte ventaja competitiva sobre la competencia."],
                ["▲", "Código de Calidad", "Desarrollamos con las mejores prácticas: clean code, pruebas automatizadas y documentación completa."],
                ["▲", "Compromiso Real", "Tu éxito es nuestro éxito. Soporte continuo y acompañamiento en cada etapa del proyecto."],
              ].map(([icon, title, desc]) => (
                <div className="nd-value nd-reveal" key={title}>
                  <div className="nd-value-icon">{icon}</div>
                  <div>
                    <h4>{title}</h4>
                    <p>{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="nd-about-visual nd-reveal" style={{ transitionDelay: "0.15s" }}>
            <div className="nd-about-card nd-glass">
              <div className="nd-about-emoji">🧠</div>
              <h3>Nuestra Filosofía</h3>
              <p>
                Creemos que la tecnología debe ser accesible, poderosa y transformadora.
                Cada línea de código que escribimos tiene un propósito: hacer avanzar tu negocio.
              </p>
              <div className="nd-tags">
                {["Agile", "Clean Code", "DevOps", "Cloud", "AI-Ready", "Scrum"].map((t) => (
                  <span key={t} className="nd-tag-pill">{t}</span>
                ))}
              </div>
            </div>
            <div className="nd-float-badge nd-badge-top">🏆 Top Dev Agency</div>
            <div className="nd-float-badge nd-badge-bot">🇨🇴 Made in Colombia</div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────
   SERVICES
──────────────────────────────────────────────── */
const SERVICES = [
  {
    n: "01", icon: "💻", title: "Desarrollo a la Medida",
    desc: "Software personalizado que se adapta exactamente a tus procesos. Sistemas web, plataformas empresariales y APIs diseñados desde cero para tu negocio.",
    list: ["Aplicaciones Web Complejas", "Sistemas de Gestión (ERP/CRM)", "Plataformas SaaS", "APIs y Microservicios"],
  },
  {
    n: "02", icon: "⚙️", title: "Automatización de Procesos",
    desc: "Elimina tareas repetitivas y optimiza flujos de trabajo con automatización RPA, bots inteligentes y pipelines que trabajan 24/7 por ti.",
    list: ["Automatización RPA", "Bots & Agentes Inteligentes", "Integración entre Plataformas", "Reportes Automáticos"],
  },
  {
    n: "03", icon: "🤖", title: "Inteligencia Artificial",
    desc: "Incorpora IA en tu empresa: modelos predictivos, NLP, visión por computadora y asistentes conversacionales potenciados por los últimos LLMs.",
    list: ["Chatbots con IA Generativa", "Análisis Predictivo", "OCR & Procesamiento Docs", "Visión por Computadora"],
  },
  {
    n: "04", icon: "📱", title: "Apps Móviles",
    desc: "Aplicaciones nativas y multiplataforma para iOS y Android con experiencias de usuario excepcionales, diseño moderno y alto rendimiento.",
    list: ["Apps React Native / Flutter", "Diseño UI/UX Premium", "Integración con Backend", "Publicación en Stores"],
  },
  {
    n: "05", icon: "☁️", title: "Cloud & DevOps",
    desc: "Infraestructura escalable en la nube, pipelines CI/CD, contenedores y monitoreo para que tu producto esté siempre disponible.",
    list: ["AWS / GCP / Azure", "Docker & Kubernetes", "CI/CD Pipelines", "Monitoreo & Alertas"],
  },
  {
    n: "06", icon: "📊", title: "Consultoría Tecnológica",
    desc: "Acompañamiento estratégico para definir la arquitectura ideal, seleccionar tecnologías y transformar digitalmente tu empresa con bases sólidas.",
    list: ["Arquitectura de Software", "Auditoría Tecnológica", "Transformación Digital", "Capacitación de Equipos"],
  },
];

function Services() {
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  return (
    <section id="servicios" className="nd-section nd-services">
      <div className="nd-container">
        <div className="nd-section-header nd-reveal">
          <span className="nd-tag">Lo que hacemos</span>
          <h2>
            Servicios que <span className="gradient-text">transforman</span>
          </h2>
          <p className="nd-section-desc">
            Soluciones integrales diseñadas para potenciar tu empresa en la era digital
          </p>
        </div>
        <div className="nd-svc-grid">
          {SERVICES.map((svc, i) => (
            <div
              key={svc.n}
              className="nd-svc-card nd-reveal"
              style={{ transitionDelay: `${i * 0.06}s` }}
            >
              <div className="nd-svc-num">{svc.n}</div>
              <div className="nd-svc-icon">{svc.icon}</div>
              <h3>{svc.title}</h3>
              <p>{svc.desc}</p>
              <ul className="nd-svc-list">
                {svc.list.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <button onClick={() => scrollTo("cotizacion")} className="nd-svc-link" style={{ background: "none", border: "none", cursor: "pointer", fontFamily: "var(--font)" }}>
                Solicitar →
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────
   PROCESS
──────────────────────────────────────────────── */
const STEPS = [
  { n: "01", icon: "🔍", title: "Descubrimiento", desc: "Analizamos tu negocio, objetivos y necesidades para definir la solución óptima." },
  { n: "02", icon: "🎨", title: "Diseño", desc: "Creamos wireframes, prototipos y arquitectura técnica antes de escribir código." },
  { n: "03", icon: "⚡", title: "Desarrollo", desc: "Sprints ágiles con entregas incrementales, pruebas continuas y comunicación constante." },
  { n: "04", icon: "🚀", title: "Lanzamiento", desc: "Despliegue, pruebas finales y soporte post-lanzamiento para garantizar el éxito." },
];

function Process() {
  return (
    <section id="proceso" className="nd-section nd-process">
      <div className="nd-container">
        <div className="nd-section-header nd-reveal">
          <span className="nd-tag">Cómo trabajamos</span>
          <h2>
            Nuestro <span className="gradient-text">proceso</span>
          </h2>
        </div>
        <div className="nd-process-steps">
          {STEPS.map((step, i) => (
            <React.Fragment key={step.n}>
              <div
                className="nd-step nd-reveal"
                style={{ transitionDelay: `${i * 0.1}s` }}
              >
                <div className="nd-step-n">{step.n}</div>
                <div className="nd-step-emoji">{step.icon}</div>
                <h4>{step.title}</h4>
                <p>{step.desc}</p>
              </div>
              {i < STEPS.length - 1 && (
                <div className="nd-step-arrow">⟶</div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────
   PROJECTS
──────────────────────────────────────────────── */
function Projects() {
  const [filter, setFilter] = useState("all");

  const visible = PROJECTS.filter(
    (p) => filter === "all" || p.category === filter
  );

  return (
    <section id="proyectos" className="nd-section nd-projects">
      <div className="nd-container">
        <div className="nd-section-header nd-reveal">
          <span className="nd-tag">Nuestro Portafolio</span>
          <h2>
            Proyectos que <span className="gradient-text">hablan solos</span>
          </h2>
          <p className="nd-section-desc">
            Algunos de los trabajos de los que estamos más orgullosos
          </p>
        </div>

        <div className="nd-filter nd-reveal">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              className={`nd-filter-btn${filter === f.key ? " nd-active" : ""}`}
              onClick={() => setFilter(f.key)}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="nd-proj-grid">
          {visible.map((proj, i) => (
            <div
              key={proj.id}
              className="nd-proj-card nd-reveal nd-visible"
              style={{ transitionDelay: `${i * 0.07}s` }}
            >
              <div className="nd-proj-img" style={{ background: proj.gradient }}>
                <span className="nd-proj-badge">{proj.badge}</span>
                <div className="nd-proj-big-icon">{proj.icon}</div>
              </div>
              <div className="nd-proj-info">
                <h4>{proj.title}</h4>
                <p>{proj.desc}</p>
                <div className="nd-proj-tech">
                  {proj.tech.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────
   TECH STACK
──────────────────────────────────────────────── */
const TECH_CATS = [
  { icon: "🎨", title: "Frontend", pills: ["React", "Vue.js", "Next.js", "Angular", "Flutter", "React Native"] },
  { icon: "⚙️", title: "Backend", pills: ["Node.js", "Python", "Django", "FastAPI", "Java Spring", "Laravel"] },
  { icon: "🗄️", title: "Bases de Datos", pills: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Firebase", "BigQuery"] },
  { icon: "☁️", title: "Cloud & DevOps", pills: ["AWS", "Google Cloud", "Azure", "Docker", "Kubernetes", "GitHub Actions"] },
  { icon: "🤖", title: "IA & Datos", pills: ["OpenAI", "LangChain", "TensorFlow", "Scikit-learn", "Hugging Face", "Pandas"] },
];

function TechStack() {
  return (
    <section id="tecnologias" className="nd-section nd-tech">
      <div className="nd-container">
        <div className="nd-section-header nd-reveal">
          <span className="nd-tag">Stack Tecnológico</span>
          <h2>
            Las herramientas que <span className="gradient-text">dominamos</span>
          </h2>
        </div>
        <div className="nd-tech-cats">
          {TECH_CATS.map((cat, ci) => (
            <div key={cat.title} className="nd-reveal" style={{ transitionDelay: `${ci * 0.08}s` }}>
              <h4 className="nd-tech-cat-title">
                <span>{cat.icon}</span> {cat.title}
              </h4>
              <div className="nd-tech-pills">
                {cat.pills.map((p, pi) => (
                  <span
                    key={p}
                    className="nd-tech-pill"
                    style={{ transitionDelay: `${pi * 30}ms` }}
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────
   QUOTE FORM
──────────────────────────────────────────────── */
function QuoteForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");

  const handleSubmit = useCallback((e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");
    setTimeout(() => {
      setStatus("done");
      (e.target as HTMLFormElement).reset();
      setTimeout(() => setStatus("idle"), 6000);
    }, 1800);
  }, []);

  return (
    <section id="cotizacion" className="nd-section nd-quote">
      <div className="nd-container">
        <div className="nd-quote-grid">
          {/* Info */}
          <div className="nd-quote-info nd-reveal">
            <span className="nd-tag">¡Empecemos!</span>
            <h2>
              Cotiza tu <span className="gradient-text">proyecto</span>
            </h2>
            <p>
              Cuéntanos sobre tu idea. Nuestro equipo analizará tu requerimiento
              y te enviaremos una propuesta en menos de 48 horas.
            </p>
            <div className="nd-contacts">
              {[
                ["📧", "Email", "contacto@novadigitalco.com"],
                ["📱", "WhatsApp", "+57 300 000 0000"],
                ["📍", "Ubicación", "Colombia · Trabajo Remoto Global"],
              ].map(([ico, label, val]) => (
                <div className="nd-contact-item" key={label}>
                  <div className="nd-contact-ico">{ico}</div>
                  <div>
                    <span className="nd-contact-label">{label}</span>
                    <span className="nd-contact-val">{val}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="nd-socials">
              {["in", "GH", "IG"].map((s) => (
                <a key={s} href="#" className="nd-social">{s}</a>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="nd-reveal" style={{ transitionDelay: "0.15s" }}>
            <form className="nd-form nd-glass" onSubmit={handleSubmit}>
              <div className="nd-form-row">
                <div className="nd-form-group">
                  <label htmlFor="nombre">Nombre completo *</label>
                  <input id="nombre" name="nombre" type="text" placeholder="Tu nombre" required />
                </div>
                <div className="nd-form-group">
                  <label htmlFor="empresa">Empresa</label>
                  <input id="empresa" name="empresa" type="text" placeholder="Tu empresa" />
                </div>
              </div>
              <div className="nd-form-row">
                <div className="nd-form-group">
                  <label htmlFor="email">Correo electrónico *</label>
                  <input id="email" name="email" type="email" placeholder="tu@correo.com" required />
                </div>
                <div className="nd-form-group">
                  <label htmlFor="telefono">Teléfono / WhatsApp</label>
                  <input id="telefono" name="telefono" type="tel" placeholder="+57 300..." />
                </div>
              </div>
              <div className="nd-form-group">
                <label htmlFor="servicio">Tipo de servicio *</label>
                <select id="servicio" name="servicio" required>
                  <option value="">Selecciona un servicio...</option>
                  <option value="medida">Desarrollo a la Medida</option>
                  <option value="automatizacion">Automatización de Procesos</option>
                  <option value="ia">Inteligencia Artificial</option>
                  <option value="app">App Móvil</option>
                  <option value="cloud">Cloud & DevOps</option>
                  <option value="consultoria">Consultoría Tecnológica</option>
                  <option value="otro">Otro</option>
                </select>
              </div>
              <div className="nd-form-group">
                <label htmlFor="presupuesto">Presupuesto estimado</label>
                <select id="presupuesto" name="presupuesto">
                  <option value="">Selecciona un rango...</option>
                  <option value="basico">Menos de $5.000.000 COP</option>
                  <option value="medio">$5.000.000 – $20.000.000 COP</option>
                  <option value="alto">$20.000.000 – $50.000.000 COP</option>
                  <option value="enterprise">Más de $50.000.000 COP</option>
                </select>
              </div>
              <div className="nd-form-group">
                <label htmlFor="descripcion">Descripción del proyecto *</label>
                <textarea
                  id="descripcion"
                  name="descripcion"
                  rows={4}
                  placeholder="Cuéntanos qué necesitas, qué problema quieres resolver y cualquier detalle relevante..."
                  required
                />
              </div>

              <button
                type="submit"
                className="nd-btn nd-btn-primary nd-btn-full"
                disabled={status === "loading"}
                style={{ opacity: status === "loading" ? 0.7 : 1 }}
              >
                {status === "loading" ? (
                  "Enviando..."
                ) : (
                  <>
                    Enviar solicitud de cotización
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
                    </svg>
                  </>
                )}
              </button>

              {status === "done" && (
                <div className="nd-form-success nd-show">
                  <span>✅</span>
                  <div>
                    <strong>¡Solicitud enviada con éxito!</strong>
                    <p>Nos pondremos en contacto contigo en menos de 48 horas.</p>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────
   FOOTER
──────────────────────────────────────────────── */
function Footer() {
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  return (
    <footer className="nd-footer">
      <div className="nd-container">
        <div className="nd-footer-grid">
          <div className="nd-footer-brand nd-footer-col">
            <button
              onClick={() => scrollTo("inicio")}
              className="nd-logo"
              style={{ background: "none", border: "none", cursor: "pointer" }}
            >
              <span className="nd-logo-diamond">◆</span>
              Nova<span className="nd-logo-accent">Digital</span>
            </button>
            <p>
              Transformamos ideas en soluciones digitales de alto impacto.
              Tu socio tecnológico de confianza en Colombia y el mundo.
            </p>
          </div>
          <div className="nd-footer-col">
            <h5>Navegación</h5>
            <ul>
              {[["inicio","Inicio"], ["nosotros","Nosotros"], ["servicios","Servicios"], ["proyectos","Proyectos"], ["cotizacion","Cotización"]].map(([id, label]) => (
                <li key={id}>
                  <a href="#" onClick={(e) => { e.preventDefault(); scrollTo(id); }}>{label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div className="nd-footer-col">
            <h5>Servicios</h5>
            <ul>
              {["Desarrollo a la Medida","Automatización","Inteligencia Artificial","Apps Móviles","Cloud & DevOps"].map((s) => (
                <li key={s}><a href="#" onClick={(e) => { e.preventDefault(); scrollTo("servicios"); }}>{s}</a></li>
              ))}
            </ul>
          </div>
          <div className="nd-footer-col">
            <h5>Contacto</h5>
            <ul>
              <li>📧 contacto@novadigitalco.com</li>
              <li>📱 +57 300 000 0000</li>
              <li>📍 Colombia · Global</li>
            </ul>
          </div>
        </div>
        <div className="nd-footer-bottom">
          <p>© 2025 Nova Digital Colombia. Todos los derechos reservados.</p>
          <p>Hecho con ❤️ en Colombia 🇨🇴</p>
        </div>
      </div>
    </footer>
  );
}

/* ────────────────────────────────────────────────
   CURSOR GLOW
──────────────────────────────────────────────── */
function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null);
  const mouse = useRef({ x: 0, y: 0 });
  const pos = useRef({ x: 0, y: 0 });
  const raf = useRef<number>(0);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener("mousemove", onMove, { passive: true });

    const loop = () => {
      pos.current.x += (mouse.current.x - pos.current.x) * 0.08;
      pos.current.y += (mouse.current.y - pos.current.y) * 0.08;
      if (glowRef.current) {
        glowRef.current.style.left = pos.current.x + "px";
        glowRef.current.style.top = pos.current.y + "px";
      }
      raf.current = requestAnimationFrame(loop);
    };
    raf.current = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf.current);
    };
  }, []);

  return (
    <div
      ref={glowRef}
      style={{
        position: "fixed",
        pointerEvents: "none",
        zIndex: 9998,
        width: 320,
        height: 320,
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(124,58,237,0.07) 0%, transparent 70%)",
        transform: "translate(-50%,-50%)",
        top: 0,
        left: 0,
      }}
    />
  );
}

/* ────────────────────────────────────────────────
   ROOT PAGE
──────────────────────────────────────────────── */
export default function Page() {
  useReveal();

  return (
    <>
      <CursorGlow />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Process />
        <Projects />
        <TechStack />
        <QuoteForm />
      </main>
      <Footer />
    </>
  );
}
