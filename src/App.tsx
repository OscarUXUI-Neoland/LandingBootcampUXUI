import { useState, type ReactNode } from "react";

type IconProps = {
  children: ReactNode;
  className?: string;
};

function Icon({ children, className = "h-5 w-5" }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
}

const modules = [
  {
    number: "01",
    title: "Fundamentos de UX",
    text: "Aprende a detectar problemas reales y a diseñar pensando en las personas.",
    topics: ["Design thinking", "Research", "User personas"],
  },
  {
    number: "02",
    title: "Diseño de producto",
    text: "Convierte los insights en experiencias claras, útiles y fáciles de usar.",
    topics: ["User flows", "Wireframes", "Arquitectura"],
  },
  {
    number: "03",
    title: "UI y sistemas",
    text: "Crea interfaces consistentes y domina las bases del diseño visual.",
    topics: ["Figma", "Design systems", "Prototipado"],
  },
  {
    number: "04",
    title: "Portfolio y carrera",
    text: "Presenta tu trabajo, gana confianza y prepárate para tu próximo reto.",
    topics: ["Case studies", "Entrevistas", "Marca personal"],
  },
];

const faqs = [
  {
    question: "¿Necesito experiencia previa en diseño?",
    answer:
      "No. Empezamos desde los fundamentos y avanzamos paso a paso. Solo necesitas curiosidad, constancia y un ordenador.",
  },
  {
    question: "¿Puedo compaginarlo con mi trabajo?",
    answer:
      "Sí. Las sesiones en directo son por la tarde y quedan grabadas. La dedicación recomendada es de 12 a 15 horas por semana.",
  },
  {
    question: "¿Qué herramientas voy a utilizar?",
    answer:
      "Trabajarás principalmente con Figma y FigJam, además de herramientas sencillas para research, documentación y presentación.",
  },
  {
    question: "¿Qué incluye el acompañamiento laboral?",
    answer:
      "Revisión de portfolio, simulación de entrevistas, sesiones de carrera y acceso a nuestra red de empresas colaboradoras.",
  },
];

function App() {
  const [openFaq, setOpenFaq] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main className="overflow-hidden bg-[#f7f6f1] text-[#17241f]">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-[#17241f]/10 bg-[#f7f6f1]/90 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
          <a
            href="#inicio"
            className="flex items-center gap-2.5 font-bold tracking-tight"
            onClick={closeMenu}
          >
            <span className="grid h-9 w-9 place-items-center rounded-full bg-[#ff5a3d] text-white">
              ux
            </span>
            <span className="text-lg">nexo.</span>
          </a>

          <nav className="hidden items-center gap-8 text-sm font-semibold md:flex">
            <a className="nav-link" href="#programa">
              Programa
            </a>
            <a className="nav-link" href="#metodologia">
              Metodología
            </a>
            <a className="nav-link" href="#opiniones">
              Opiniones
            </a>
            <a className="nav-link" href="#faq">
              FAQ
            </a>
          </nav>

          <a
            href="#inscripcion"
            className="hidden rounded-full bg-[#17241f] px-6 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#ff5a3d] md:inline-flex"
          >
            Reservar mi plaza
          </a>

          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full border border-[#17241f]/15 md:hidden"
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((value) => !value)}
          >
            <Icon>
              {menuOpen ? (
                <>
                  <path d="M6 6l12 12" />
                  <path d="M18 6L6 18" />
                </>
              ) : (
                <>
                  <path d="M4 7h16" />
                  <path d="M4 12h16" />
                  <path d="M4 17h16" />
                </>
              )}
            </Icon>
          </button>
        </div>

        {menuOpen && (
          <nav className="border-t border-[#17241f]/10 bg-[#f7f6f1] px-5 py-5 md:hidden">
            <div className="mx-auto flex max-w-7xl flex-col gap-1 font-semibold">
              {[
                ["Programa", "#programa"],
                ["Metodología", "#metodologia"],
                ["Opiniones", "#opiniones"],
                ["Preguntas frecuentes", "#faq"],
              ].map(([label, href]) => (
                <a
                  key={href}
                  href={href}
                  className="rounded-xl px-4 py-3 hover:bg-white"
                  onClick={closeMenu}
                >
                  {label}
                </a>
              ))}
              <a
                href="#inscripcion"
                className="mt-2 rounded-full bg-[#17241f] px-5 py-3 text-center text-white"
                onClick={closeMenu}
              >
                Reservar mi plaza
              </a>
            </div>
          </nav>
        )}
      </header>

      <section
        id="inicio"
        className="relative flex min-h-[800px] items-center pt-28 sm:min-h-screen"
      >
        <div className="hero-orb pointer-events-none absolute -right-40 top-24 h-[580px] w-[580px] rounded-full bg-[#c9ff68]" />
        <div className="mx-auto grid w-full max-w-7xl items-center gap-14 px-5 py-16 sm:px-8 lg:grid-cols-[1.05fr_.95fr] lg:py-20">
          <div className="relative z-10">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#17241f]/15 bg-white/70 px-4 py-2 text-xs font-bold uppercase tracking-[0.14em]">
              <span className="h-2 w-2 rounded-full bg-[#ff5a3d]" />
              Nueva edición · 14 de octubre
            </div>
            <h1 className="max-w-3xl text-[clamp(3.5rem,8vw,7rem)] font-bold leading-[0.92] tracking-[-0.065em]">
              Diseña el futuro.
              <span className="mt-1 block font-serif font-normal italic text-[#ff5a3d]">
                Empieza por ti.
              </span>
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-[#52605a] sm:text-xl">
              Conviértete en diseñador/a UX/UI en 16 semanas. Aprende haciendo, crea tu portfolio y
              da el salto a una nueva carrera.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href="#inscripcion"
                className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#17241f] px-7 py-4 font-bold text-white transition hover:-translate-y-1 hover:bg-[#ff5a3d]"
              >
                Quiero más información
                <Icon className="h-5 w-5 transition group-hover:translate-x-1">
                  <path d="M5 12h14" />
                  <path d="m14 7 5 5-5 5" />
                </Icon>
              </a>
              <a
                href="#programa"
                className="inline-flex items-center justify-center rounded-full border border-[#17241f]/20 bg-white/50 px-7 py-4 font-bold transition hover:bg-white"
              >
                Ver el programa
              </a>
            </div>
            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm font-semibold text-[#52605a]">
              {["100% online", "Clases en directo", "Financiación flexible"].map((item) => (
                <span key={item} className="flex items-center gap-2">
                  <span className="grid h-5 w-5 place-items-center rounded-full bg-[#c9ff68] text-[#17241f]">
                    <Icon className="h-3.5 w-3.5">
                      <path d="m5 12 4 4L19 6" />
                    </Icon>
                  </span>
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[520px] lg:justify-self-end">
            <div className="relative aspect-[4/4.5] rounded-[2.5rem] bg-[#17241f] p-7 text-white shadow-[0_30px_90px_rgba(23,36,31,.18)] sm:p-10">
              <div className="flex items-start justify-between">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-white/50">
                  Tu ruta de aprendizaje
                </span>
                <span className="h-3 w-3 rounded-full bg-[#c9ff68]" />
              </div>
              <div className="mt-14 space-y-3">
                {[
                  ["Investiga", "01"],
                  ["Imagina", "02"],
                  ["Diseña", "03"],
                  ["Comparte", "04"],
                ].map(([label, number], index) => (
                  <div
                    key={label}
                    className={`flex items-center justify-between rounded-2xl px-5 py-4 ${
                      index === 2
                        ? "rotate-[-2deg] bg-[#ff5a3d] text-white shadow-xl"
                        : "border border-white/15 text-white/70"
                    }`}
                  >
                    <span className="text-xl font-bold">{label}</span>
                    <span className="font-serif text-lg italic opacity-60">{number}</span>
                  </div>
                ))}
              </div>
              <div className="absolute -bottom-6 -left-5 rounded-2xl bg-white p-4 text-[#17241f] shadow-xl sm:-left-10">
                <div className="flex items-center gap-3">
                  <div className="grid h-11 w-11 place-items-center rounded-full bg-[#c9ff68]">
                    <Icon>
                      <path d="M4 19V9" />
                      <path d="M10 19V5" />
                      <path d="M16 19v-7" />
                      <path d="M22 19V3" />
                    </Icon>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#52605a]">Empleabilidad</p>
                    <p className="text-xl font-bold">92%</p>
                  </div>
                </div>
              </div>
              <div className="absolute -right-4 top-24 grid h-20 w-20 rotate-12 place-items-center rounded-full bg-[#c9ff68] text-center text-xs font-black uppercase leading-tight text-[#17241f] sm:-right-9">
                Aprende
                <br />
                haciendo
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-[#17241f]/10 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 px-5 py-8 sm:px-8 md:grid-cols-4">
          {[
            ["16", "semanas intensivas"],
            ["220h", "de formación"],
            ["12", "proyectos prácticos"],
            ["1:1", "mentorías personales"],
          ].map(([value, label], index) => (
            <div
              key={label}
              className={`py-4 text-center ${
                index % 2 === 0 ? "border-r border-[#17241f]/10" : ""
              } ${index < 2 ? "md:border-r" : ""} ${index === 3 ? "md:border-r-0" : ""}`}
            >
              <p className="text-3xl font-bold tracking-tight sm:text-4xl">{value}</p>
              <p className="mt-1 text-sm text-[#6d7772]">{label}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="programa" className="section-space">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-14 grid gap-6 md:grid-cols-2 md:items-end">
            <div>
              <p className="eyebrow">El programa</p>
              <h2 className="section-title">
                Todo lo que necesitas.
                <br />
                <span className="font-serif font-normal italic text-[#ff5a3d]">Nada que no.</span>
              </h2>
            </div>
            <p className="max-w-md text-lg leading-relaxed text-[#63706a] md:justify-self-end">
              Un recorrido práctico y directo para dominar el proceso de diseño de principio a fin.
            </p>
          </div>

          <div className="grid gap-px overflow-hidden rounded-[2rem] border border-[#17241f]/10 bg-[#17241f]/10 md:grid-cols-2">
            {modules.map((module) => (
              <article
                key={module.number}
                className="group bg-white p-7 transition hover:bg-[#edffd0] sm:p-10"
              >
                <div className="flex items-start justify-between">
                  <span className="font-serif text-4xl italic text-[#ff5a3d]">{module.number}</span>
                  <span className="grid h-11 w-11 place-items-center rounded-full border border-[#17241f]/15 transition group-hover:rotate-45 group-hover:bg-[#17241f] group-hover:text-white">
                    <Icon>
                      <path d="M7 17 17 7" />
                      <path d="M7 7h10v10" />
                    </Icon>
                  </span>
                </div>
                <h3 className="mt-12 text-2xl font-bold tracking-tight">{module.title}</h3>
                <p className="mt-3 max-w-md leading-relaxed text-[#63706a]">{module.text}</p>
                <div className="mt-7 flex flex-wrap gap-2">
                  {module.topics.map((topic) => (
                    <span
                      key={topic}
                      className="rounded-full border border-[#17241f]/10 bg-[#f7f6f1] px-3 py-1.5 text-xs font-semibold"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="metodologia" className="bg-[#17241f] py-24 text-white sm:py-32">
        <div className="mx-auto grid max-w-7xl gap-16 px-5 sm:px-8 lg:grid-cols-[.85fr_1.15fr] lg:items-center">
          <div>
            <p className="eyebrow text-[#c9ff68]">Cómo aprenderás</p>
            <h2 className="section-title max-w-xl text-white">
              Menos teoría.
              <br />
              Más <span className="font-serif font-normal italic text-[#c9ff68]">diseñar.</span>
            </h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/60">
              Trabajarás como en un equipo de producto real, con retos, entregas y feedback continuo
              de profesionales en activo.
            </p>
            <a
              href="#inscripcion"
              className="mt-9 inline-flex items-center gap-3 border-b border-[#c9ff68] pb-2 font-bold text-[#c9ff68]"
            >
              Conocer la metodología
              <Icon className="h-5 w-5">
                <path d="M5 12h14" />
                <path d="m14 7 5 5-5 5" />
              </Icon>
            </a>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              {
                title: "Clases en directo",
                text: "Dos sesiones semanales para aprender, preguntar y avanzar en grupo.",
                icon: (
                  <>
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="m10 9 5 3-5 3z" />
                  </>
                ),
              },
              {
                title: "Proyectos reales",
                text: "Construye productos digitales para problemas y clientes de verdad.",
                icon: (
                  <>
                    <path d="M4 19V7l8-4 8 4v12" />
                    <path d="M8 19v-6h8v6" />
                  </>
                ),
              },
              {
                title: "Mentoría experta",
                text: "Recibe feedback personalizado para mejorar en cada iteración.",
                icon: (
                  <>
                    <path d="M20 15a4 4 0 0 1-4 4H8l-4 3v-7a4 4 0 0 1-1-2.6V7a4 4 0 0 1 4-4h9a4 4 0 0 1 4 4z" />
                    <path d="M8 9h8M8 13h5" />
                  </>
                ),
              },
              {
                title: "Comunidad",
                text: "Aprende junto a personas con tu misma energía y objetivos.",
                icon: (
                  <>
                    <circle cx="9" cy="8" r="3" />
                    <path d="M3 20a6 6 0 0 1 12 0" />
                    <path d="M16 5a3 3 0 0 1 0 6M18 14a5 5 0 0 1 3 4.6" />
                  </>
                ),
              },
            ].map((item, index) => (
              <article
                key={item.title}
                className={`rounded-3xl border border-white/10 p-7 transition hover:-translate-y-1 hover:border-[#c9ff68]/50 ${
                  index === 1 ? "sm:translate-y-8" : ""
                } ${index === 2 ? "sm:-translate-y-2" : ""}`}
              >
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#c9ff68] text-[#17241f]">
                  <Icon>{item.icon}</Icon>
                </span>
                <h3 className="mt-8 text-xl font-bold">{item.title}</h3>
                <p className="mt-3 leading-relaxed text-white/55">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="opiniones" className="section-space bg-[#ffe6df]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="text-center">
            <p className="eyebrow">Historias reales</p>
            <h2 className="section-title mx-auto max-w-3xl">
              Ellos también empezaron{" "}
              <span className="font-serif font-normal italic text-[#ff5a3d]">desde cero.</span>
            </h2>
          </div>
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {[
              {
                quote:
                  "Entré sin saber qué era un wireframe. Cuatro meses después conseguí mi primer trabajo como product designer.",
                name: "Lucía Martín",
                role: "Product Designer en Kubo",
                initials: "LM",
              },
              {
                quote:
                  "El feedback de los mentores fue el punto de inflexión. Aprendí a defender cada decisión de diseño.",
                name: "Diego Ramos",
                role: "UX Designer en Vitta",
                initials: "DR",
              },
              {
                quote:
                  "No solo sales con un portfolio. Sales con una forma nueva de observar, pensar y resolver problemas.",
                name: "Marta Soler",
                role: "UI Designer en Brava",
                initials: "MS",
              },
            ].map((testimonial, index) => (
              <figure
                key={testimonial.name}
                className={`flex min-h-[350px] flex-col rounded-3xl p-7 sm:p-8 ${
                  index === 1 ? "bg-[#ff5a3d] text-white" : "bg-white"
                }`}
              >
                <div
                  className={`font-serif text-6xl leading-none ${
                    index === 1 ? "text-white/35" : "text-[#ff5a3d]/40"
                  }`}
                >
                  “
                </div>
                <blockquote className="mt-3 text-xl font-semibold leading-relaxed">
                  {testimonial.quote}
                </blockquote>
                <figcaption className="mt-auto flex items-center gap-3 pt-8">
                  <span
                    className={`grid h-11 w-11 place-items-center rounded-full text-xs font-bold ${
                      index === 1 ? "bg-white text-[#ff5a3d]" : "bg-[#c9ff68]"
                    }`}
                  >
                    {testimonial.initials}
                  </span>
                  <span>
                    <span className="block font-bold">{testimonial.name}</span>
                    <span
                      className={`block text-sm ${
                        index === 1 ? "text-white/70" : "text-[#6d7772]"
                      }`}
                    >
                      {testimonial.role}
                    </span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space bg-white">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.05fr] lg:items-center">
          <div>
            <p className="eyebrow">Tu inversión</p>
            <h2 className="section-title max-w-xl">
              Invierte hoy en tu{" "}
              <span className="font-serif font-normal italic text-[#ff5a3d]">
                próximo capítulo.
              </span>
            </h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-[#63706a]">
              Una única inversión con todo incluido. Sin costes ocultos, sin sorpresas.
            </p>
            <div className="mt-9 flex gap-5 rounded-2xl bg-[#f7f6f1] p-5">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#c9ff68]">
                <Icon>
                  <path d="M12 3v18M17 7.5c0-1.9-2.2-3-5-3s-5 1.1-5 3 2 3 5 3 5 1.1 5 3-2.2 3-5 3-5-1.1-5-3" />
                </Icon>
              </span>
              <div>
                <p className="font-bold">Financiación a tu medida</p>
                <p className="mt-1 text-sm leading-relaxed text-[#63706a]">
                  Divide el pago hasta en 12 meses o consulta nuestras becas.
                </p>
              </div>
            </div>
          </div>

          <div className="relative rounded-[2rem] bg-[#17241f] p-7 text-white sm:p-10">
            <span className="absolute right-6 top-6 rounded-full bg-[#c9ff68] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#17241f]">
              Plazas limitadas
            </span>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-white/50">
              Bootcamp completo
            </p>
            <div className="mt-8 flex items-end gap-2">
              <span className="text-6xl font-bold tracking-[-0.06em] sm:text-7xl">2.490€</span>
              <span className="mb-2 text-white/50">pago único</span>
            </div>
            <p className="mt-3 text-sm text-white/50">o desde 219€/mes durante 12 meses</p>
            <div className="my-8 h-px bg-white/10" />
            <ul className="grid gap-4 sm:grid-cols-2">
              {[
                "220 horas de formación",
                "Clases en directo",
                "Mentorías 1:1",
                "Acceso de por vida",
                "Certificado profesional",
                "Bolsa de empleo",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm">
                  <span className="text-[#c9ff68]">
                    <Icon className="h-5 w-5">
                      <path d="m5 12 4 4L19 6" />
                    </Icon>
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <a
              href="#inscripcion"
              className="mt-9 flex w-full items-center justify-center gap-3 rounded-full bg-[#ff5a3d] px-7 py-4 font-bold transition hover:bg-[#c9ff68] hover:text-[#17241f]"
            >
              Solicitar admisión
              <Icon>
                <path d="M5 12h14" />
                <path d="m14 7 5 5-5 5" />
              </Icon>
            </a>
          </div>
        </div>
      </section>

      <section id="faq" className="section-space">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[.7fr_1.3fr]">
          <div>
            <p className="eyebrow">FAQ</p>
            <h2 className="text-4xl font-bold tracking-[-0.045em] sm:text-5xl">¿Tienes dudas?</h2>
            <p className="mt-4 max-w-sm leading-relaxed text-[#63706a]">
              Aquí tienes las respuestas a las preguntas más habituales.
            </p>
            <a
              className="mt-7 inline-block font-bold text-[#ff5a3d] underline decoration-1 underline-offset-4"
              href="mailto:hola@nexo.design"
            >
              Habla con admisiones
            </a>
          </div>
          <div className="divide-y divide-[#17241f]/15 border-y border-[#17241f]/15">
            {faqs.map((faq, index) => {
              const isOpen = index === openFaq;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    className="flex w-full items-center justify-between gap-5 py-6 text-left text-lg font-bold sm:text-xl"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : index)}
                  >
                    {faq.question}
                    <span
                      className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border border-[#17241f]/15 transition ${
                        isOpen ? "rotate-45 bg-[#17241f] text-white" : ""
                      }`}
                    >
                      <Icon className="h-4 w-4">
                        <path d="M12 5v14M5 12h14" />
                      </Icon>
                    </span>
                  </button>
                  <div
                    className={`grid transition-all duration-300 ${
                      isOpen ? "grid-rows-[1fr] pb-6 opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <p className="max-w-2xl overflow-hidden leading-relaxed text-[#63706a]">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="inscripcion" className="px-5 pb-5 sm:px-8 sm:pb-8">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-[#c9ff68] px-6 py-20 text-center sm:px-10 sm:py-24">
          <div className="pointer-events-none absolute -left-16 -top-16 h-48 w-48 rounded-full border-[35px] border-[#17241f]/5" />
          <div className="pointer-events-none absolute -bottom-20 -right-10 h-56 w-56 rounded-full border-[35px] border-[#ff5a3d]/20" />
          <div className="relative z-10 mx-auto max-w-3xl">
            <p className="eyebrow">Próxima edición · 14 de octubre</p>
            <h2 className="text-[clamp(2.7rem,6vw,5.5rem)] font-bold leading-[.98] tracking-[-0.055em]">
              Tu nueva carrera empieza aquí.
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-[#3d4a45]">
              Déjanos tus datos y nuestro equipo te contará todo, sin compromiso y sin presión.
            </p>
            <form
              className="mx-auto mt-9 flex max-w-xl flex-col gap-3 rounded-3xl bg-white p-3 shadow-xl sm:flex-row sm:rounded-full"
              onSubmit={(event) => event.preventDefault()}
            >
              <label className="sr-only" htmlFor="email">
                Tu email
              </label>
              <input
                id="email"
                type="email"
                required
                placeholder="Tu email"
                className="min-w-0 flex-1 rounded-full px-5 py-3 outline-none placeholder:text-[#8b938f]"
              />
              <button
                type="submit"
                className="rounded-full bg-[#17241f] px-7 py-4 font-bold text-white transition hover:bg-[#ff5a3d]"
              >
                Quiero saber más
              </button>
            </form>
            <p className="mt-4 text-xs text-[#52605a]">
              Sin spam. Solo información útil sobre el bootcamp.
            </p>
          </div>
        </div>
      </section>

      <footer className="bg-[#17241f] text-white">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
          <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-center">
            <a href="#inicio" className="flex items-center gap-2.5 font-bold">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-[#ff5a3d]">ux</span>
              <span className="text-lg">nexo.</span>
            </a>
            <div className="flex flex-wrap gap-x-7 gap-y-3 text-sm text-white/60">
              <a className="hover:text-white" href="#programa">
                Programa
              </a>
              <a className="hover:text-white" href="#metodologia">
                Metodología
              </a>
              <a className="hover:text-white" href="#faq">
                FAQ
              </a>
              <a className="hover:text-white" href="mailto:hola@nexo.design">
                Contacto
              </a>
            </div>
          </div>
          <div className="mt-10 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/40 sm:flex-row">
            <p>© 2025 Nexo Design School</p>
            <div className="flex gap-5">
              <a href="#" className="hover:text-white">
                Privacidad
              </a>
              <a href="#" className="hover:text-white">
                Cookies
              </a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}

export default App;
