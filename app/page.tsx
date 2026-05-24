"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

const problemCards = [
  {
    title: "Hospitales saturados",
    stat: "+61%",
    detail: "de picos de demanda en horarios criticos.",
    copy: "Todos los casos entran por el mismo canal.",
    bars: [88, 70, 54],
  },
  {
    title: "Esperas prolongadas",
    stat: "4.2 h",
    detail: "de espera promedio antes de una derivacion util.",
    copy: "La falta de triage temprano retrasa decisiones criticas.",
    bars: [92, 84, 61],
  },
  {
    title: "Acceso ineficiente",
    stat: "38%",
    detail: "de derivaciones terminan siendo evitables o tardias.",
    copy: "Falta una capa inteligente para ordenar la demanda.",
    bars: [42, 76, 90],
  },
];

const flowSteps = [
  "Paciente",
  "Analisis con IA",
  "Deteccion de prioridad",
  "Asistencia medica",
  "Seguimiento",
];

const flowDescriptions = [
  "Carga sintomas y contexto en segundos.",
  "La IA interpreta el caso en lenguaje natural.",
  "Define urgencia y mejor recurso disponible.",
  "Activa telemedicina, centro medico o emergencia.",
  "Mantiene control, alertas y prevencion.",
];

const heroHighlights = [
  { value: "< 5 min", label: "Clasificacion IA" },
  { value: "24/7", label: "Cobertura digital" },
  { value: "84%", label: "Seguimiento" },
];

const statusCards = [
  { title: "Ritmo cardiaco", value: "96 bpm", progress: "78%" },
  { title: "Saturacion", value: "98%", progress: "92%" },
  { title: "Triages activos", value: "14", progress: "64%" },
  { title: "Tiempo estimado", value: "4 min", progress: "71%" },
];

const dashboardStats = [
  { label: "Pacientes activos", value: "1.248", delta: "+12%" },
  { label: "Alta prioridad", value: "126", delta: "-8%" },
  { label: "Respuesta media", value: "06:42", delta: "-21%" },
  { label: "Seguimientos IA", value: "84%", delta: "+19%" },
];

const queue = [
  { name: "Lucia M.", issue: "Dolor toracico y mareos", level: "Alta", eta: "02 min" },
  { name: "Diego R.", issue: "Fiebre y dificultad respiratoria", level: "Media", eta: "08 min" },
  { name: "Carla A.", issue: "Control post operatorio remoto", level: "Baja", eta: "18 min" },
];

const impactCards = [
  {
    title: "Impacto social",
    copy: "Mas personas reciben ayuda antes y con menos barreras.",
    metric: "Acceso rapido y equitativo",
  },
  {
    title: "Impacto economico",
    copy: "Menos costos evitables y mejor uso de recursos clinicos.",
    metric: "Menos saturacion, mas eficiencia",
  },
  {
    title: "Impacto ambiental",
    copy: "Menos traslados innecesarios y mas resolucion remota.",
    metric: "Atencion mas inteligente y sostenible",
  },
];

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

function Reveal({ children, className, delay = 0 }: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function SectionIntro({
  eyebrow,
  title,
  copy,
}: {
  eyebrow: string;
  title: string;
  copy: string;
}) {
  return (
    <div className="max-w-2xl space-y-4">
      <span className="eyebrow inline-flex rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em]">
        {eyebrow}
      </span>
      <h2 className="section-title text-3xl font-semibold tracking-tight text-white sm:text-4xl">
        {title}
      </h2>
      <p className="text-base leading-7 text-slate-300 sm:text-lg">{copy}</p>
    </div>
  );
}

export default function Home() {
  return (
    <main className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[720px] bg-[radial-gradient(circle_at_top,rgba(14,165,233,0.16),transparent_42%)]" />
      <div className="pointer-events-none absolute left-[-8rem] top-24 h-72 w-72 rounded-full bg-cyan-400/12 blur-3xl" />
      <div className="pointer-events-none absolute right-[-7rem] top-32 h-96 w-96 rounded-full bg-blue-500/14 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 pb-16 pt-6 sm:px-8 lg:px-10 lg:pb-24">
        <header className="glass-card sticky top-4 z-30 mb-6 rounded-full px-5 py-3 sm:px-6 lg:mb-8">
          <div className="flex items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-300 via-sky-400 to-blue-500 text-sm font-extrabold text-slate-950 shadow-cyan">
                P
              </div>
              <div>
                <p className="section-title text-sm font-semibold tracking-[0.34em] text-white">
                  PULSE
                </p>
                <p className="text-xs text-slate-400">Ecosistema inteligente de salud</p>
              </div>
            </div>

            <nav className="hidden items-center gap-8 text-sm text-slate-300 lg:flex">
              <a className="transition hover:text-cyan-300" href="#problema">
                Problema
              </a>
              <a className="transition hover:text-cyan-300" href="#como-funciona">
                Como funciona
              </a>
              <a className="transition hover:text-cyan-300" href="#dashboard">
                Dashboard
              </a>
              <a className="transition hover:text-cyan-300" href="#impacto">
                Impacto
              </a>
            </nav>

            <a
              className="hidden rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm font-semibold text-cyan-200 transition hover:border-cyan-300/40 hover:bg-cyan-300/14 sm:inline-flex"
              href="#cta"
            >
              Solicitar demo
            </a>
          </div>
        </header>

        <section className="grid gap-10 pb-16 pt-2 md:grid-cols-[1.02fr_0.98fr] md:items-start md:gap-8 lg:min-h-[calc(100vh-7.5rem)] lg:pb-16 lg:pt-2 xl:grid-cols-[0.96fr_1.04fr]">
          <Reveal className="space-y-6 pt-2 md:space-y-7 lg:max-w-[36rem] lg:pt-6">
            <span className="eyebrow inline-flex rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em]">
              Demo de producto
            </span>

            <div className="space-y-5">
              <p className="section-title text-sm font-semibold uppercase tracking-[0.42em] text-cyan-200/85">
                PULSE
              </p>
              <h1 className="section-title max-w-[11ch] text-5xl font-semibold leading-[0.9] tracking-[-0.05em] text-white sm:text-[4.5rem] lg:text-[4.9rem]">
                La salud <span className="text-gradient">no deberia esperar</span>.
              </h1>
              <p className="max-w-xl text-lg leading-7 text-slate-300 sm:text-[1.22rem] sm:leading-8">
                PULSE usa IA para priorizar sintomas y conectar a cada persona con la atencion correcta en minutos.
              </p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row">
              <motion.a
                className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-cyan-300 via-sky-400 to-blue-500 px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-[0_20px_50px_rgba(34,211,238,0.28)]"
                href="#cta"
                whileHover={{ y: -2, scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
              >
                Solicitar asistencia
              </motion.a>
              <motion.a
                className="inline-flex items-center justify-center rounded-full border border-white/12 bg-white/6 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur transition hover:border-cyan-300/30 hover:bg-cyan-400/8"
                href="#como-funciona"
                whileHover={{ y: -2, scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
              >
                Ver como funciona
              </motion.a>
            </div>

            <div className="glass-card rounded-[30px] p-4 sm:p-5">
              <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
                <div className="max-w-sm">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-200/80">
                    Demo interactiva
                  </p>
                  <p className="mt-2 text-sm leading-6 text-slate-300">
                    Visual, directa y preparada para presentar la idea con impacto inmediato.
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  {heroHighlights.map((item, index) => (
                    <motion.div
                      key={item.label}
                      className="rounded-[22px] border border-white/8 bg-white/4 px-4 py-3 text-center"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.35 }}
                      transition={{ duration: 0.55, delay: 0.12 + index * 0.08 }}
                      whileHover={{ y: -4 }}
                    >
                      <p className="section-title text-xl font-semibold text-white sm:text-2xl">{item.value}</p>
                      <p className="mt-1 text-xs uppercase tracking-[0.18em] text-slate-400 sm:text-[11px]">
                        {item.label}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal className="relative mx-auto w-full max-w-[340px] sm:max-w-[390px] md:max-w-[430px] lg:mr-0 lg:max-w-[480px] xl:max-w-[620px]" delay={0.12}>
            <div className="pointer-events-none absolute left-1/2 top-16 h-[340px] w-[340px] -translate-x-1/2 rounded-full bg-cyan-400/10 blur-[90px]" />
            <div className="pointer-events-none absolute left-1/2 top-12 h-[420px] w-[420px] -translate-x-1/2 rounded-full border border-cyan-300/10" />

            <motion.div
              className="glass-card float-soft absolute -left-10 top-10 hidden w-44 rounded-3xl p-4 xl:block"
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 7, ease: "easeInOut" }}
            >
              <p className="text-xs uppercase tracking-[0.22em] text-cyan-200/70">Tiempo de respuesta</p>
              <p className="mt-3 section-title text-3xl font-semibold text-white">04 min</p>
              <p className="mt-2 text-sm text-slate-400">Asistencia remota o emergencia segun urgencia.</p>
            </motion.div>

            <motion.div
              className="glass-card float-soft-delay absolute -bottom-2 -right-6 hidden w-48 rounded-3xl p-4 xl:block"
              animate={{ y: [0, 12, 0] }}
              transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
            >
              <div className="flex items-center justify-between">
                <p className="text-xs uppercase tracking-[0.22em] text-cyan-200/70">Monitoreo</p>
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_16px_rgba(74,222,128,0.6)]" />
              </div>
              <p className="mt-3 text-sm text-slate-300">Parametros estables y seguimiento activo.</p>
              <div className="mt-4 flex gap-2">
                {[68, 86, 74, 92].map((height) => (
                  <span
                    key={height}
                    className="w-2 rounded-full bg-gradient-to-t from-cyan-400 to-blue-500"
                    style={{ height }}
                  />
                ))}
              </div>
            </motion.div>

            <div className="glass-card-strong relative mx-auto max-w-[380px] overflow-hidden rounded-[40px] p-3 shadow-[0_30px_120px_rgba(8,47,73,0.24)] sm:max-w-[420px]">
              <div className="pointer-events-none absolute inset-0 rounded-[40px] border border-cyan-300/12" />
              <div className="pointer-events-none absolute inset-x-14 top-4 h-px bg-gradient-to-r from-transparent via-cyan-200/60 to-transparent" />
              <div className="rounded-[32px] border border-white/8 bg-slate-950/90 p-5 sm:p-6">
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.28em] text-slate-400">App PULSE</p>
                    <p className="mt-1 text-lg font-semibold text-white">Asistencia inteligente</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                    <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-200">
                      Online
                    </span>
                  </div>
                </div>

                <div className="glass-card mb-4 rounded-[28px] p-4">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-xs uppercase tracking-[0.22em] text-cyan-200/75">IA triage</p>
                      <p className="mt-2 text-sm text-slate-300">Prioridad alta detectada</p>
                    </div>
                    <span className="rounded-full border border-rose-400/30 bg-rose-400/12 px-3 py-1 text-xs font-semibold text-rose-200">
                      Emergencia
                    </span>
                  </div>

                  <div className="mt-4 space-y-3 text-sm">
                    <div className="ml-auto max-w-[82%] rounded-2xl rounded-br-md bg-cyan-400/12 px-4 py-3 text-slate-100">
                      Tengo dolor en el pecho y mareos desde hace 20 minutos.
                    </div>
                    <div className="max-w-[86%] rounded-2xl rounded-bl-md border border-white/10 bg-white/5 px-4 py-3 text-slate-200">
                      Detectamos un cuadro de alta prioridad. Estamos conectando asistencia de emergencia y un profesional de guardia.
                    </div>
                  </div>
                </div>

                <div className="glass-card mb-4 rounded-[28px] p-4">
                  <div className="mb-3 flex items-center justify-between">
                    <p className="text-sm font-semibold text-white">Mapa medico cercano</p>
                    <span className="text-xs text-slate-400">3 recursos disponibles</span>
                  </div>
                  <div className="relative h-36 overflow-hidden rounded-[22px] border border-white/6 bg-[linear-gradient(135deg,rgba(10,22,44,0.98),rgba(4,10,20,0.8))]">
                    <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(148,163,184,0.15)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.15)_1px,transparent_1px)] [background-size:32px_32px]" />
                    <div className="absolute left-6 top-7 h-18 w-18 rounded-full border border-cyan-300/18 bg-cyan-400/8 blur-md" />
                    <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-cyan-300/22 to-transparent" />
                    <div className="absolute left-[20%] top-[36%] flex flex-col items-center gap-1">
                      <span className="relative flex h-4 w-4">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-300/75" />
                        <span className="relative inline-flex h-4 w-4 rounded-full bg-cyan-300" />
                      </span>
                      <span className="rounded-full bg-slate-950/90 px-2 py-1 text-[10px] text-slate-200">
                        Centro medico
                      </span>
                    </div>
                    <div className="absolute left-[56%] top-[28%] h-4 w-4 rounded-full border-2 border-slate-950 bg-blue-400 shadow-[0_0_18px_rgba(59,130,246,0.65)]" />
                    <div className="absolute left-[72%] top-[64%] h-4 w-4 rounded-full border-2 border-slate-950 bg-emerald-400 shadow-[0_0_18px_rgba(74,222,128,0.65)]" />
                    <div className="absolute left-[24%] top-[41%] h-[2px] w-[34%] origin-left rotate-[12deg] bg-gradient-to-r from-cyan-300 to-blue-500" />
                    <div className="absolute left-[56%] top-[31%] h-[2px] w-[18%] origin-left rotate-[48deg] bg-gradient-to-r from-blue-400 to-emerald-400" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {statusCards.map((card) => (
                    <motion.div
                      key={card.title}
                      className="glass-card rounded-[24px] p-4"
                      whileHover={{ y: -4 }}
                    >
                      <p className="text-xs uppercase tracking-[0.2em] text-slate-400">{card.title}</p>
                      <p className="mt-2 text-lg font-semibold text-white">{card.value}</p>
                      <div className="mt-3 h-1.5 rounded-full bg-white/7">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-cyan-300 to-blue-500"
                          style={{ width: card.progress }}
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>

                <button className="mt-4 w-full rounded-[24px] border border-rose-400/28 bg-gradient-to-r from-rose-500/20 to-orange-400/18 px-4 py-4 text-sm font-semibold text-rose-100 transition hover:from-rose-500/28 hover:to-orange-400/24">
                  Boton de emergencia
                </button>
              </div>
            </div>
          </Reveal>
        </section>

        <Reveal className="pb-6" delay={0.04}>
          <div className="glass-card rounded-[32px] px-6 py-5 sm:px-8">
            <div className="grid gap-4 text-sm text-slate-300 md:grid-cols-[1.2fr_1fr_1fr_1fr] md:items-center">
              <p className="max-w-xl text-slate-200">
                PULSE ordena la demanda medica con una experiencia clara, rapida y escalable.
              </p>
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Guardias liberadas</p>
                <p className="mt-1 text-lg font-semibold text-white">-31%</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Derivacion correcta</p>
                <p className="mt-1 text-lg font-semibold text-white">+47%</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Cobertura digital</p>
                <p className="mt-1 text-lg font-semibold text-white">24/7 LATAM</p>
              </div>
            </div>
          </div>
        </Reveal>

        <section className="space-y-8 py-12" id="problema">
          <Reveal>
            <SectionIntro
              eyebrow="Problema"
              title="Hoy la atencion medica llega tarde y mal distribuida."
              copy="El problema no es solo la demanda: es la falta de prioridad temprana y de un acceso mas claro."
            />
          </Reveal>

          <div className="grid gap-6 lg:grid-cols-3">
            {problemCards.map((card, index) => (
              <motion.article
                key={card.title}
                className="glass-card rounded-[30px] p-6"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.24 }}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                whileHover={{ y: -6 }}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-white">{card.title}</p>
                    <p className="mt-2 max-w-sm text-sm leading-6 text-slate-400">{card.copy}</p>
                  </div>
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-cyan-300/22 bg-cyan-300/10 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-200">
                    0{index + 1}
                  </span>
                </div>

                <div className="mt-6 flex items-end justify-between gap-4">
                  <div>
                    <p className="section-title text-4xl font-semibold text-white">{card.stat}</p>
                    <p className="mt-2 max-w-[12rem] text-sm text-slate-400">{card.detail}</p>
                  </div>
                  <div className="flex h-24 items-end gap-2 rounded-2xl border border-white/6 bg-white/4 px-3 py-3">
                    {card.bars.map((bar) => (
                      <span
                        key={`${card.title}-${bar}`}
                        className="w-3 rounded-full bg-gradient-to-t from-cyan-300 to-blue-500"
                        style={{ height: `${bar}%` }}
                      />
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="space-y-8 py-12" id="como-funciona">
          <Reveal>
            <SectionIntro
              eyebrow="Como funciona"
              title="Un flujo simple para resolver el siguiente paso correcto."
              copy="Menos friccion, mas claridad y una derivacion mucho mas rapida."
            />
          </Reveal>

          <div className="glass-card rounded-[34px] p-6 sm:p-8">
            <div className="grid gap-4 lg:grid-cols-5">
              {flowSteps.map((step, index) => (
                <motion.div
                  key={step}
                  className="relative rounded-[26px] border border-white/8 bg-white/4 p-5"
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5, delay: index * 0.06 }}
                  whileHover={{ y: -5 }}
                >
                  {index < flowSteps.length - 1 ? (
                    <span className="absolute -right-3 top-1/2 hidden h-px w-6 -translate-y-1/2 bg-gradient-to-r from-cyan-300/70 to-blue-500/70 lg:block" />
                  ) : null}
                  <span className="inline-flex rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-cyan-200">
                    0{index + 1}
                  </span>
                  <p className="mt-4 section-title text-xl font-semibold text-white">{step}</p>
                  <p className="mt-3 text-sm leading-6 text-slate-400">{flowDescriptions[index]}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="grid gap-8 py-12 lg:grid-cols-[1fr_0.9fr]" id="ia">
          <Reveal>
            <div className="glass-card rounded-[34px] p-6 sm:p-8">
              <div className="mb-8 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.24em] text-cyan-200/75">Asistente de IA</p>
                  <h3 className="section-title mt-2 text-3xl font-semibold text-white">
                    IA que prioriza y deriva en segundos.
                  </h3>
                </div>
                <span className="rounded-full border border-cyan-300/22 bg-cyan-300/10 px-3 py-1 text-xs font-semibold text-cyan-100">
                  Analisis en tiempo real
                </span>
              </div>

              <div className="space-y-4 text-sm sm:text-base">
                <div className="ml-auto max-w-[88%] rounded-[28px] rounded-br-lg bg-cyan-400/12 px-5 py-4 text-slate-100">
                  Tengo dolor en el pecho y mareos.
                </div>
                <div className="max-w-[92%] rounded-[28px] rounded-bl-lg border border-white/10 bg-white/5 px-5 py-4 text-slate-200">
                  Prioridad alta detectada. Estamos conectando asistencia de emergencia y notificando al centro medico mas cercano.
                </div>
                <div className="grid gap-3 sm:grid-cols-3">
                  {[
                    "Ubicacion verificada",
                    "Prioridad alta",
                    "Seguimiento activo",
                  ].map((item) => (
                    <div key={item} className="rounded-2xl border border-white/8 bg-slate-950/50 px-4 py-3 text-sm text-slate-300">
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="glass-card rounded-[34px] p-6 sm:p-8">
              <p className="text-xs uppercase tracking-[0.24em] text-cyan-200/75">Motor de decision</p>
              <h3 className="section-title mt-2 text-3xl font-semibold text-white">
                Menos friccion. Mas claridad.
              </h3>

              <div className="mt-8 space-y-5">
                {[
                  ["Sintomas clave", "Dolor toracico, mareos, inicio agudo"],
                  ["Riesgo estimado", "Evento de alta urgencia - requiere atencion inmediata"],
                  ["Recurso sugerido", "Emergencia + apoyo remoto inicial + geolocalizacion"],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-[26px] border border-white/8 bg-white/4 p-5">
                    <p className="text-xs uppercase tracking-[0.22em] text-slate-400">{label}</p>
                    <p className="mt-2 text-sm leading-6 text-slate-200">{value}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 rounded-[28px] border border-cyan-300/18 bg-cyan-400/8 p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.22em] text-cyan-200/75">Resultado</p>
                    <p className="mt-2 section-title text-2xl font-semibold text-white">
                      Prioridad alta. Respuesta activada.
                    </p>
                  </div>
                  <span className="rounded-full border border-rose-400/28 bg-rose-400/14 px-3 py-1 text-xs font-semibold text-rose-200">
                    Critico
                  </span>
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-300">
                  La experiencia mantiene claridad para el usuario mientras el sistema distribuye la atencion con criterio medico y operativo.
                </p>
              </div>
            </div>
          </Reveal>
        </section>

        <section className="space-y-8 py-12" id="dashboard">
          <Reveal>
            <SectionIntro
              eyebrow="Dashboard medico"
              title="Operacion simple para equipos medicos."
              copy="Una vista clara para entender demanda, urgencias y tiempos de respuesta sin ruido visual."
            />
          </Reveal>

          <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
            <Reveal>
              <div className="glass-card rounded-[34px] p-6 sm:p-8">
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                  {dashboardStats.map((stat) => (
                    <motion.div
                      key={stat.label}
                      className="rounded-[26px] border border-white/8 bg-white/4 p-5"
                      whileHover={{ y: -4 }}
                    >
                      <p className="text-xs uppercase tracking-[0.22em] text-slate-400">{stat.label}</p>
                      <div className="mt-3 flex items-end justify-between gap-3">
                        <p className="section-title text-3xl font-semibold text-white">{stat.value}</p>
                        <span className="rounded-full border border-cyan-300/18 bg-cyan-300/10 px-2.5 py-1 text-xs font-semibold text-cyan-100">
                          {stat.delta}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_0.9fr]">
                  <div className="rounded-[28px] border border-white/8 bg-slate-950/48 p-5">
                    <div className="mb-5 flex items-center justify-between gap-4">
                      <div>
                        <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Cola de prioridad</p>
                        <p className="mt-2 text-lg font-semibold text-white">Casos activos</p>
                      </div>
                      <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-300">
                        Actualizado hace 12 s
                      </span>
                    </div>

                    <div className="space-y-4">
                      {queue.map((item) => (
                        <div
                          key={item.name}
                          className="rounded-[24px] border border-white/8 bg-white/4 px-4 py-4"
                        >
                          <div className="flex items-start justify-between gap-4">
                            <div>
                              <p className="font-semibold text-white">{item.name}</p>
                              <p className="mt-1 text-sm text-slate-400">{item.issue}</p>
                            </div>
                            <div className="text-right">
                              <span className="rounded-full border border-cyan-300/18 bg-cyan-300/10 px-3 py-1 text-xs font-semibold text-cyan-100">
                                {item.level}
                              </span>
                              <p className="mt-2 text-xs uppercase tracking-[0.18em] text-slate-500">ETA {item.eta}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-[28px] border border-white/8 bg-slate-950/48 p-5">
                    <div className="mb-5 flex items-center justify-between gap-4">
                      <div>
                        <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Analitica</p>
                        <p className="mt-2 text-lg font-semibold text-white">Distribucion de demanda</p>
                      </div>
                      <div
                        className="h-16 w-16 rounded-full"
                        style={{
                          background:
                            "conic-gradient(#67e8f9 0deg 145deg, #3b82f6 145deg 260deg, rgba(148,163,184,0.18) 260deg 360deg)",
                        }}
                      >
                        <div className="m-[8px] flex h-[calc(100%-16px)] w-[calc(100%-16px)] items-center justify-center rounded-full bg-slate-950 text-xs text-slate-300">
                          84%
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      {[
                        ["Emergencias", "04 min", "82%"],
                        ["Telemedicina", "11 min", "63%"],
                        ["Centros medicos", "19 min", "57%"],
                        ["Seguimiento remoto", "2.4 dias", "91%"],
                      ].map(([label, value, width]) => (
                        <div key={label}>
                          <div className="mb-2 flex items-center justify-between text-sm text-slate-300">
                            <span>{label}</span>
                            <span>{value}</span>
                          </div>
                          <div className="h-2 rounded-full bg-white/6">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-cyan-300 to-blue-500"
                              style={{ width }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="glass-card rounded-[34px] p-6 sm:p-8">
                <p className="text-xs uppercase tracking-[0.22em] text-cyan-200/75">Monitoreo continuo</p>
                <h3 className="section-title mt-2 text-3xl font-semibold text-white">
                  Indicadores de salud en una vista limpia y accionable.
                </h3>

                <div className="mt-8 space-y-5">
                  <div className="rounded-[28px] border border-white/8 bg-white/4 p-5">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Monitor paciente</p>
                        <p className="mt-2 text-xl font-semibold text-white">Estado general estable</p>
                      </div>
                      <span className="rounded-full border border-emerald-400/24 bg-emerald-400/12 px-3 py-1 text-xs font-semibold text-emerald-200">
                        Bajo control
                      </span>
                    </div>

                    <div className="mt-6 grid grid-cols-3 gap-3">
                      {[
                        ["Pulso", "96 bpm"],
                        ["Oxigeno", "98%"],
                        ["Riesgo", "12/100"],
                      ].map(([label, value]) => (
                        <div key={label} className="rounded-2xl border border-white/8 bg-slate-950/52 p-4">
                          <p className="text-xs uppercase tracking-[0.18em] text-slate-500">{label}</p>
                          <p className="mt-2 text-lg font-semibold text-white">{value}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-[28px] border border-white/8 bg-white/4 p-5">
                    <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Tendencia de respuestas</p>
                    <div className="mt-5 flex h-44 items-end gap-3">
                      {[48, 68, 58, 82, 74, 91, 86].map((height, index) => (
                        <div key={height} className="flex flex-1 flex-col items-center gap-3">
                          <div className="flex h-36 w-full items-end rounded-t-[22px] bg-gradient-to-t from-white/3 to-white/8 px-2 pb-2">
                            <div
                              className="w-full rounded-t-2xl bg-gradient-to-t from-cyan-300 to-blue-500"
                              style={{ height: `${height}%` }}
                            />
                          </div>
                          <span className="text-xs text-slate-500">S{index + 1}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="space-y-8 py-12" id="impacto">
          <Reveal>
            <SectionIntro
              eyebrow="Impacto"
              title="Impacto claro en salud, costos y sostenibilidad."
              copy="Una propuesta simple de entender y fuerte para presentar frente a jurados o inversores."
            />
          </Reveal>

          <div className="grid gap-6 lg:grid-cols-3">
            {impactCards.map((card, index) => (
              <motion.div
                key={card.title}
                className="glass-card rounded-[30px] p-6"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                whileHover={{ y: -6 }}
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-300/22 bg-cyan-300/10 text-cyan-100">
                  0{index + 1}
                </div>
                <h3 className="section-title text-2xl font-semibold text-white">{card.title}</h3>
                <p className="mt-4 text-sm leading-7 text-slate-300">{card.copy}</p>
                <p className="mt-6 text-sm font-semibold text-cyan-200">{card.metric}</p>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="py-12" id="cta">
          <Reveal>
            <div className="glass-card-strong rounded-[36px] px-6 py-10 sm:px-10 sm:py-12">
              <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
                <div>
                  <span className="eyebrow inline-flex rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em]">
                    Demo de producto
                  </span>
                  <h2 className="section-title mt-5 max-w-2xl text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                    El futuro del acceso a la salud empieza ahora.
                  </h2>
                  <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">
                    Esta demo presenta una experiencia de salud digital clara, moderna y creible para mostrar como funcionaria PULSE en operacion.
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
                  <motion.a
                    className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-cyan-300 via-sky-400 to-blue-500 px-6 py-4 text-sm font-semibold text-slate-950"
                    href="#"
                    whileHover={{ y: -2, scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                  >
                    Solicitar asistencia
                  </motion.a>
                  <motion.a
                    className="inline-flex items-center justify-center rounded-full border border-white/12 bg-white/6 px-6 py-4 text-sm font-semibold text-white backdrop-blur transition hover:border-cyan-300/28 hover:bg-cyan-300/8"
                    href="#como-funciona"
                    whileHover={{ y: -2, scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                  >
                    Ver recorrido completo
                  </motion.a>
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        <footer className="border-t border-white/8 py-8 text-sm text-slate-400">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="section-title text-base font-semibold tracking-[0.28em] text-white">PULSE</p>
              <p className="mt-2 max-w-xl text-sm leading-6 text-slate-400">
                Demo de producto centrada en ODS 3, innovacion, sostenibilidad y smart healthcare.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 text-xs uppercase tracking-[0.2em] text-slate-500">
              <span>ODS 3</span>
              <span>Innovacion</span>
              <span>Sostenibilidad</span>
              <span>Smart healthcare</span>
            </div>
          </div>
        </footer>
      </div>
    </main>
  );
}
