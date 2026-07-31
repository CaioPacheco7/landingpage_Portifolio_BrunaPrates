"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  Activity,
  Baby,
  ClipboardList,
  HeartPulse,
  Hand,
  Home,
  Infinity as InfinityIcon,
  LineChart,
  Puzzle,
  Target,
  Users,
} from "lucide-react";

const areas = [
  {
    icon: Baby,
    title: "Desenvolvimento Infantil",
    description: "Atrasos no desenvolvimento, brincar e aprendizagem.",
    lift: false,
  },
  {
    icon: Puzzle,
    title: "Integração Sensorial",
    description: "Processamento sensorial e respostas adaptativas.",
    lift: true,
  },
  {
    icon: InfinityIcon,
    title: "Autismo (TEA)",
    description: "Habilidades sociais, comunicação e autonomia.",
    lift: false,
  },
  {
    icon: Hand,
    title: "Coordenação Motora",
    description: "Desempenho motor e planejamento de ações.",
    lift: true,
  },
  {
    icon: Home,
    title: "Atividades de Vida Diária",
    description: "Autonomia para tarefas do dia a dia.",
    lift: false,
  },
  {
    icon: HeartPulse,
    title: "Reabilitação Funcional",
    description: "Recuperação de funções e adaptação de rotina.",
    lift: true,
  },
];

const steps = [
  {
    icon: ClipboardList,
    number: "01",
    title: "Primeira avaliação",
    description: "Conhecemos sua história, necessidades e objetivos.",
  },
  {
    icon: Users,
    number: "02",
    title: "Plano terapêutico",
    description: "Um plano personalizado para alcançar resultados reais.",
  },
  {
    icon: Activity,
    number: "03",
    title: "Sessões individuais",
    description: "Intervenções focadas nas metas com acompanhamento contínuo.",
  },
  {
    icon: LineChart,
    number: "04",
    title: "Acompanhamento contínuo",
    description: "Reavaliações e ajustes para garantir evolução constante.",
  },
];

export function CareJourney() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 55%"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="especialidades"
      className="relative overflow-hidden bg-[#F8F6F2] py-28 lg:py-36"
    >
      <DecorativeBackground />

      {/* TOP: heading */}
      <div className="relative mx-auto max-w-3xl px-6 text-center sm:px-10">
        <Reveal>
          <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#173B63]">
            Como posso ajudar
          </span>
        </Reveal>
        <Reveal delay={0.08}>
          <h2
            className="mt-4 text-balance text-[40px] font-normal leading-[1.05] text-[#173B63] sm:text-[52px]"
            style={{ fontFamily: "var(--font-dm-serif)" }}
          >
            Áreas de atuação
          </h2>
        </Reveal>
        <Reveal delay={0.16}>
          <p className="mx-auto mt-4 max-w-xl text-[15.5px] leading-relaxed text-[#707070]">
            Atuação especializada para promover autonomia, desenvolvimento e
            qualidade de vida em cada fase da jornada.
          </p>
        </Reveal>
      </div>

      {/* Areas of practice — organic staggered row */}
      <div className="relative mx-auto mt-16 max-w-[1680px] px-6 sm:px-10 lg:px-10 xl:px-14">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {areas.map((area, i) => (
            <motion.div
              key={area.title}
              initial={{ opacity: 0, y: 28, filter: "blur(6px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.7,
                delay: (i % 3) * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={{ y: -8 }}
              className={`group relative flex flex-col gap-5 rounded-[26px] border border-white/70 bg-white/80 p-7 shadow-[0_4px_24px_-8px_rgba(23,59,99,0.08)] backdrop-blur-md transition-all duration-400 hover:border-white hover:shadow-[0_24px_48px_-16px_rgba(23,59,99,0.16)] ${
                area.lift ? "xl:-translate-y-4" : ""
              }`}
            >
              <span className="flex h-13 w-13 items-center justify-center rounded-2xl bg-[#DCEAF6] transition-colors duration-400 group-hover:bg-[#173B63]">
                <area.icon
                  size={22}
                  strokeWidth={1.6}
                  className="text-[#173B63] transition-colors duration-400 group-hover:text-white"
                />
              </span>
              <div className="flex flex-col gap-1.5">
                <h3 className="font-display text-[16.5px] font-semibold text-[#173B63]">
                  {area.title}
                </h3>
                <p className="text-[13px] leading-relaxed text-[#707070]">
                  {area.description}
                </p>
              </div>
              <span className="mt-auto flex h-9 w-9 items-center justify-center rounded-full border border-[#173B63]/15 transition-all duration-300 group-hover:border-[#173B63] group-hover:bg-[#173B63]">
                <ArrowRight
                  size={14}
                  className="text-[#173B63] transition-colors duration-300 group-hover:text-white"
                />
              </span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Organic transition line */}
      <div className="relative mx-auto mt-24 h-24 max-w-[1680px] px-6 sm:px-10 lg:px-10 xl:px-14">
        <svg viewBox="0 0 1600 100" className="h-full w-full" preserveAspectRatio="none" aria-hidden>
          <motion.path
            d="M0 50 Q 400 10 800 55 T 1600 45"
            fill="none"
            stroke="#173B63"
            strokeWidth="1.5"
            strokeOpacity="0.18"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
          />
          <circle cx="800" cy="55" r="4" fill="#AFC3AE" />
        </svg>
      </div>

      {/* Care journey: photo + timeline */}
      <div className="relative mx-auto mt-8 max-w-[1680px] px-6 sm:px-10 lg:px-10 xl:px-14">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-[0.62fr_1fr] lg:gap-14 xl:gap-20">
          {/* LEFT: blob photo with floating badges */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="relative mx-auto aspect-[4/5] w-full max-w-xs lg:aspect-auto lg:h-[420px] lg:max-w-none"
          >
            <div
              className="absolute left-1/2 top-1/2 h-[90%] w-[90%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,_rgba(23,59,99,0.1)_0%,_transparent_68%)] blur-3xl"
              aria-hidden
            />

            <div className="absolute inset-[4%] overflow-hidden rounded-[44px] bg-white shadow-[0_40px_90px_-30px_rgba(23,59,99,0.26)]">
              <Image
                src="/images/ftparaosite/TO.CRIANÇA.png"
                alt="Bruna Prates em atendimento de Terapia Ocupacional"
                fill
                quality={95}
                sizes="(max-width: 1024px) 90vw, 38vw"
                className="object-cover object-[50%_30%]"
              />
            </div>
          </motion.div>

          {/* RIGHT: timeline */}
          <div className="flex flex-col justify-center gap-10">
            <div>
              <Reveal>
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#173B63]">
                  Como funciona
                </span>
              </Reveal>
              <Reveal delay={0.08}>
                <h3
                  className="mt-3 text-balance text-[32px] font-normal leading-[1.1] text-[#173B63] sm:text-[38px]"
                  style={{ fontFamily: "var(--font-dm-serif)" }}
                >
                  O acompanhamento
                </h3>
              </Reveal>
              <Reveal delay={0.16}>
                <p className="mt-3 max-w-md text-[15px] leading-relaxed text-[#707070]">
                  Cada tratamento é individualizado, construído junto com você
                  e sua família, do primeiro encontro à evolução contínua.
                </p>
              </Reveal>
            </div>

            <div ref={timelineRef} className="relative grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-4">
              <div className="absolute left-0 right-0 top-6 hidden h-px bg-[#173B63]/10 sm:block" />
              <motion.div
                style={{ scaleX: lineScale }}
                className="absolute left-0 right-0 top-6 hidden h-px origin-left bg-[#173B63] sm:block"
              />

              {steps.map((step, i) => (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
                  whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.7, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
                  className="relative flex flex-col gap-3"
                >
                  <motion.span
                    whileInView={{ scale: [1, 1.12, 1] }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3 + i * 0.15 }}
                    className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-[#173B63]/20 bg-white text-[13px] font-display font-semibold text-[#173B63] shadow-[0_4px_16px_-4px_rgba(23,59,99,0.15)]"
                  >
                    {step.number}
                  </motion.span>
                  <step.icon size={19} strokeWidth={1.6} className="text-[#173B63]" />
                  <div className="flex flex-col gap-1">
                    <h4 className="font-display text-[14.5px] font-semibold text-[#173B63]">
                      {step.title}
                    </h4>
                    <p className="text-[12.5px] leading-relaxed text-[#707070]">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Footer strip */}
      <div className="relative mx-auto mt-20 max-w-[1680px] px-6 sm:px-10 lg:px-10 xl:px-14">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative flex flex-col items-start gap-5 overflow-hidden rounded-[30px] bg-[#173B63] p-8 sm:flex-row sm:items-center sm:gap-6 lg:p-10"
        >
          <svg className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.12]" aria-hidden>
            <circle cx="30" cy="20" r="50" fill="none" stroke="white" strokeWidth="1" />
            <circle cx="97%" cy="90%" r="36" fill="none" stroke="white" strokeWidth="1" />
          </svg>

          <span className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white/10">
            <Target size={24} className="text-[#DCEAF6]" strokeWidth={1.6} />
          </span>
          <p className="relative text-[16px] leading-relaxed text-white/90 lg:text-[17px]">
            Cada atendimento é planejado para respeitar{" "}
            <strong className="font-semibold text-white">
              o ritmo, as necessidades e os objetivos individuais
            </strong>{" "}
            de cada paciente.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function Reveal({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

function DecorativeBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <div className="absolute -left-24 top-[2%] h-72 w-72 rounded-full bg-[radial-gradient(circle,_rgba(220,234,246,0.5)_0%,_transparent_70%)] blur-3xl" />
      <div className="absolute -right-24 top-[30%] h-80 w-80 rounded-full bg-[radial-gradient(circle,_rgba(175,195,174,0.14)_0%,_transparent_70%)] blur-3xl" />
      <div className="absolute -left-16 bottom-[4%] h-96 w-96 rounded-full bg-[radial-gradient(circle,_rgba(23,59,99,0.06)_0%,_transparent_70%)] blur-3xl" />
      <div className="absolute right-[6%] bottom-[10%] h-64 w-64 rounded-full bg-[#173B63]/[0.04] blur-3xl" />

      {/* dot pattern */}
      <svg className="absolute left-[4%] top-[2%] h-24 w-24 opacity-50" aria-hidden>
        <pattern id="cj-dots" width="14" height="14" patternUnits="userSpaceOnUse">
          <circle cx="1.5" cy="1.5" r="1.5" fill="#173B63" fillOpacity="0.25" />
        </pattern>
        <rect width="100%" height="100%" fill="url(#cj-dots)" />
      </svg>
      <svg className="absolute right-[6%] top-[4%] h-28 w-28 opacity-40" aria-hidden>
        <pattern id="cj-dots-2" width="14" height="14" patternUnits="userSpaceOnUse">
          <circle cx="1.5" cy="1.5" r="1.5" fill="#173B63" fillOpacity="0.25" />
        </pattern>
        <rect width="100%" height="100%" fill="url(#cj-dots-2)" />
      </svg>

      {/* thin organic line accents */}
      <svg className="absolute right-[10%] top-[10%] h-20 w-20 opacity-40" aria-hidden>
        <path d="M4 4 Q 40 0 50 40" fill="none" stroke="#173B63" strokeWidth="1" strokeLinecap="round" />
      </svg>
      <svg className="absolute left-[8%] bottom-[6%] h-24 w-24 opacity-40" aria-hidden>
        <path d="M60 4 Q 20 20 30 60" fill="none" stroke="#AFC3AE" strokeWidth="1.25" strokeLinecap="round" />
      </svg>

      {/* minimal leaf accent */}
      <svg className="absolute right-[3%] bottom-[26%] h-20 w-20 opacity-35" aria-hidden>
        <path
          d="M10 60 Q 10 20 50 10 Q 40 40 10 60 Z"
          fill="none"
          stroke="#AFC3AE"
          strokeWidth="1"
        />
        <path d="M12 58 L 46 14" stroke="#AFC3AE" strokeWidth="0.75" />
      </svg>

      <svg className="absolute inset-0 h-full w-full opacity-[0.02]" xmlns="http://www.w3.org/2000/svg">
        <filter id="cj-noise">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter="url(#cj-noise)" />
      </svg>
    </div>
  );
}
