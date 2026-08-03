"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Brain,
  Hand,
  Heart,
  Home,
  Sparkles,
  Target,
  Waves,
} from "lucide-react";

const pillars = [
  {
    icon: Brain,
    number: "01",
    title: "Funções cognitivas",
    description: "Trabalha atenção, memória, raciocínio e planejamento para o dia a dia.",
    accent: "#AFC3AE",
  },
  {
    icon: Hand,
    number: "02",
    title: "Habilidades motoras",
    description: "Estimula a coordenação, movimento e destreza com segurança e autonomia.",
    accent: "#DCEAF6",
  },
  {
    icon: Waves,
    number: "03",
    title: "Aspectos sensoriais",
    description: "Regula e organiza respostas aos estímulos do ambiente, trazendo mais conforto.",
    accent: "#EADFCF",
  },
  {
    icon: Home,
    number: "04",
    title: "Vida diária e participação",
    description: "Promove independência em atividades práticas e sociais, dentro e fora de casa.",
    accent: "#DCEAF6",
  },
];

const ages = [
  { image: "/images/ftparaosite/CRIANÇAfotodefrente.png", label: "Crianças" },
  { image: "/images/ftparaosite/JOVEM.png", label: "Adolescentes" },
  { image: "/images/ftparaosite/ADULTO.png", label: "Adultos" },
  { image: "/images/ftparaosite/IDOSO.png", label: "Idosos" },
];

function useParallax(range = 14) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 55, damping: 20 });
  const springY = useSpring(y, { stiffness: 55, damping: 20 });

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(px * range);
    y.set(py * range);
  };

  const onMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return { springX, springY, onMouseMove, onMouseLeave };
}

export function WhatIsTo() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { springX, springY, onMouseMove, onMouseLeave } = useParallax(14);
  const imageX = useTransform(springX, (v) => v * -0.6);
  const imageY = useTransform(springY, (v) => v * -0.6);

  return (
    <section
      ref={sectionRef}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className="relative overflow-hidden bg-[#F8F6F2] py-28 lg:py-36"
    >
      <DecorativeBackground parallaxX={springX} parallaxY={springY} />

      <div className="relative mx-auto max-w-[1680px] px-6 sm:px-10 lg:px-10 xl:px-14">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-[0.68fr_0.9fr_1fr] lg:items-stretch lg:gap-12 xl:gap-16">
          {/* LEFT: editorial intro */}
          <div className="flex flex-col gap-6 lg:pt-2">
            <Reveal>
              <div className="flex items-center gap-3">
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#183B63]">
                  Entenda a especialidade
                </span>
                <span className="h-px flex-1 max-w-16 bg-[#183B63]/25" />
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <h2
                className="text-balance text-[42px] font-normal leading-[0.98] text-[#183B63] sm:text-[56px] md:text-[68px] lg:text-[66px] xl:text-[76px]"
                style={{ fontFamily: "var(--font-dm-serif)", letterSpacing: "-0.01em" }}
              >
                Terapia
                <br />
                Ocupacional
              </h2>
            </Reveal>

            <Reveal delay={0.18}>
              <p
                className="-mt-1 text-balance text-[24px] leading-tight text-[#183B63]/70 sm:text-[34px] md:text-[38px]"
                style={{ fontFamily: "var(--font-caveat)" }}
              >
                muito além de atividades
              </p>
            </Reveal>

            <Reveal delay={0.26}>
              <div className="h-px w-14 bg-[#183B63]/30" />
            </Reveal>

            <Reveal delay={0.32}>
              <p className="max-w-sm text-[17px] leading-relaxed text-[#707070]">
                A Terapia Ocupacional promove autonomia, independência e
                qualidade de vida por meio de atividades significativas do dia
                a dia.
              </p>
            </Reveal>

            <Reveal delay={0.38}>
              <p className="max-w-sm text-[17px] leading-relaxed text-[#707070]">
                Atuamos no desenvolvimento de funções motoras, cognitivas e
                sensoriais, sempre respeitando o ritmo, a história e os
                objetivos de cada pessoa.
              </p>
            </Reveal>

            <Reveal delay={0.46}>
              <motion.a
                href="#sobre"
                whileHover={{ scale: 1.035 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 400, damping: 22 }}
                className="group mt-1 inline-flex h-14 w-fit items-center gap-2.5 rounded-full bg-[#183B63] px-7 font-display text-[16px] font-medium text-white shadow-[0_8px_24px_-8px_rgba(24,59,99,0.35)] transition-shadow duration-300 hover:shadow-[0_12px_32px_-8px_rgba(24,59,99,0.45)]"
              >
                Saiba mais sobre o trabalho
                <ArrowUpRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </motion.a>
            </Reveal>

            <Reveal delay={0.56}>
              <div className="mt-4 flex max-w-sm items-center gap-4 rounded-[26px] bg-[#AFC3AE]/25 p-5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#AFC3AE]/70">
                  <Sparkles size={19} className="text-[#183B63]" strokeWidth={1.6} />
                </span>
                <p className="text-[15.5px] leading-snug text-[#183B63]">
                  Mais que reabilitar, nosso propósito é{" "}
                  <strong className="font-semibold">
                    transformar possibilidades em conquistas reais.
                  </strong>
                </p>
              </div>
            </Reveal>
          </div>

          {/* CENTER: floating organic photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            className="relative mx-auto aspect-[4/5] w-full max-w-md lg:aspect-auto lg:h-full lg:min-h-[640px] lg:max-w-none"
          >
            <motion.div
              style={{ x: imageX, y: imageY }}
              className="pointer-events-none absolute -inset-10 h-[calc(100%+5rem)] w-[calc(100%+5rem)]"
              aria-hidden
            >
              <svg viewBox="0 0 600 720" className="h-full w-full">
                <motion.circle
                  cx="300" cy="360" r="290"
                  fill="none" stroke="#183B63" strokeWidth="1" strokeOpacity="0.12"
                  initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }} transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
                />
                <circle cx="300" cy="360" r="250" fill="none" stroke="#183B63" strokeWidth="0.5" strokeOpacity="0.08" />
                <motion.path
                  d="M 30 540 Q 130 460 100 320 T 180 90"
                  fill="none" stroke="#AFC3AE" strokeWidth="1.25" strokeOpacity="0.4" strokeLinecap="round"
                  initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }} transition={{ duration: 1.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                />
                <motion.path
                  d="M 560 150 Q 500 260 540 380"
                  fill="none" stroke="#183B63" strokeWidth="1" strokeOpacity="0.14" strokeLinecap="round"
                  initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }} transition={{ duration: 1.6, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
                />
                <circle cx="60" cy="90" r="3.5" fill="#183B63" fillOpacity="0.3" />
                <circle cx="540" cy="620" r="3" fill="#AFC3AE" fillOpacity="0.6" />
                <path d="M498 96 L498 108 M492 102 L504 102" stroke="#183B63" strokeWidth="1.25" strokeOpacity="0.35" strokeLinecap="round" />
                <path d="M52 610 L52 622 M46 616 L58 616" stroke="#183B63" strokeWidth="1.25" strokeOpacity="0.25" strokeLinecap="round" />
              </svg>
            </motion.div>

            <div
              className="absolute left-1/2 top-1/2 h-[90%] w-[90%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,_rgba(24,59,99,0.1)_0%,_transparent_68%)] blur-3xl"
              aria-hidden
            />

            <motion.div
              style={{ x: imageX, y: imageY }}
              className="absolute inset-[6%] overflow-hidden shadow-[0_40px_90px_-30px_rgba(24,59,99,0.28)]"
              initial={{ scale: 1.08 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="relative h-full w-full overflow-hidden rounded-[48px] bg-white">
                <Image
                  src="/images/ftparaosite/CRIANÇA2.png"
                  alt="Bruna Prates em atendimento de Terapia Ocupacional com criança"
                  fill
                  quality={95}
                  sizes="(max-width: 1024px) 95vw, 45vw"
                  className="object-cover object-[42%_42%]"
                />
              </div>
            </motion.div>

            {/* Floating card: care message */}
            <motion.div
              initial={{ opacity: 0, y: -14, x: 10 }}
              whileInView={{ opacity: 1, y: 0, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="absolute right-[2%] top-[10%] max-w-[190px] rounded-[22px] border border-white/60 bg-white/75 p-4 shadow-[0_20px_50px_-16px_rgba(24,59,99,0.25)] backdrop-blur-xl"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#183B63]">
                <Heart size={15} className="text-white" fill="white" strokeWidth={0} />
              </span>
              <p className="mt-2.5 text-[14.5px] font-semibold leading-snug text-[#183B63]">
                Cuidado que acompanha cada etapa da sua jornada.
              </p>
            </motion.div>

            {/* Floating card: ages served */}
            <motion.div
              initial={{ opacity: 0, y: 14, x: -10 }}
              whileInView={{ opacity: 1, y: 0, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="absolute bottom-[4%] left-[4%] rounded-[22px] border border-white/60 bg-white/75 p-4 shadow-[0_20px_50px_-16px_rgba(24,59,99,0.25)] backdrop-blur-xl"
            >
              <p className="text-[14px] font-semibold text-[#183B63]">
                Para todas as idades.
              </p>
              <div className="mt-2.5 flex -space-x-2">
                {ages.map((age) => (
                  <span
                    key={age.label}
                    className="relative h-8 w-8 overflow-hidden rounded-full border-2 border-white bg-[#DCEAF6]"
                    title={age.label}
                  >
                    <Image
                      src={age.image}
                      alt={age.label}
                      fill
                      sizes="32px"
                      className="object-cover"
                    />
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Dot pattern accent */}
            <svg className="absolute bottom-[-4%] left-[8%] h-20 w-20 opacity-50" aria-hidden>
              <pattern id="whatisto-dots" width="12" height="12" patternUnits="userSpaceOnUse">
                <circle cx="1.5" cy="1.5" r="1.5" fill="#183B63" fillOpacity="0.25" />
              </pattern>
              <rect width="100%" height="100%" fill="url(#whatisto-dots)" />
            </svg>
          </motion.div>

          {/* RIGHT: 2x2 grid + navy strip */}
          <div className="flex flex-col gap-5 lg:pt-2">
            <Reveal>
              <div className="flex items-center gap-3">
                <h3 className="font-display text-[22px] font-bold text-[#183B63]">
                  O que trabalhamos na prática
                </h3>
              </div>
              <div className="mt-2 h-px w-10 bg-[#183B63]/30" />
            </Reveal>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {pillars.map((pillar, i) => (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
                  whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{
                    duration: 0.7,
                    delay: i * 0.1,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  whileHover={{ y: -6 }}
                  className="group relative flex flex-col gap-4 overflow-hidden rounded-[26px] border border-white/70 bg-white/70 p-6 shadow-[0_4px_24px_-8px_rgba(24,59,99,0.08)] backdrop-blur-md transition-all duration-400 hover:border-white hover:bg-white hover:shadow-[0_24px_48px_-16px_rgba(24,59,99,0.18)]"
                >
                  <div
                    className="pointer-events-none absolute -inset-x-full top-0 h-full -translate-x-full bg-gradient-to-r from-transparent via-white/50 to-transparent transition-transform duration-1000 group-hover:translate-x-full"
                    aria-hidden
                  />

                  <span
                    className="flex h-12 w-12 items-center justify-center rounded-2xl transition-transform duration-400 group-hover:scale-105"
                    style={{ backgroundColor: `${pillar.accent}60` }}
                  >
                    <pillar.icon size={21} strokeWidth={1.6} className="text-[#183B63]" />
                  </span>

                  <div className="flex flex-col gap-2">
                    <h4 className="font-display text-[19px] font-semibold text-[#183B63]">
                      {pillar.title}
                    </h4>
                    <p className="text-[15px] leading-relaxed text-[#707070]">
                      {pillar.description}
                    </p>
                  </div>

                  <div className="mt-auto flex items-end justify-between pt-2">
                    <span
                      className="font-display text-[34px] font-bold leading-none text-[#183B63]/10"
                      aria-hidden
                    >
                      {pillar.number}
                    </span>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#183B63]/15 transition-all duration-300 group-hover:border-[#183B63] group-hover:bg-[#183B63]">
                      <ArrowRight
                        size={14}
                        className="text-[#183B63] transition-colors duration-300 group-hover:text-white"
                      />
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Bottom navy strip */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="relative mt-1 flex items-center gap-5 overflow-hidden rounded-[26px] bg-[#183B63] p-6"
            >
              <svg className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.14]" aria-hidden>
                <circle cx="20" cy="20" r="40" fill="none" stroke="white" strokeWidth="1" />
                <circle cx="96%" cy="88%" r="30" fill="none" stroke="white" strokeWidth="1" />
                <path d="M6 340 Q 40 280 20 210" fill="none" stroke="white" strokeWidth="1" />
              </svg>

              <span className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/10">
                <Target size={21} className="text-[#DCEAF6]" strokeWidth={1.6} />
              </span>
              <p className="relative text-[16px] leading-relaxed text-white/90">
                Nosso objetivo é simples:{" "}
                <strong className="font-semibold text-white">
                  ajudar cada pessoa a viver com mais autonomia, propósito e
                  qualidade de vida.
                </strong>
              </p>
            </motion.div>
          </div>
        </div>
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
      initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

function DecorativeBackground({
  parallaxX,
  parallaxY,
}: {
  parallaxX: MotionValue<number>;
  parallaxY: MotionValue<number>;
}) {
  const glowX = useTransform(parallaxX, (v) => v * -1.2);
  const glowY = useTransform(parallaxY, (v) => v * -1.2);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <motion.div
        style={{ x: glowX, y: glowY }}
        className="absolute -left-32 top-[-8%] h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,_rgba(24,59,99,0.06)_0%,_transparent_70%)] blur-3xl"
      />
      <motion.div
        style={{ x: glowX, y: glowY }}
        className="absolute -right-32 bottom-[-10%] h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,_rgba(175,195,174,0.18)_0%,_transparent_70%)] blur-3xl"
      />
      <div className="absolute left-[4%] top-[10%] h-28 w-28 rounded-full border border-[#183B63]/[0.06]" />
      <div className="absolute bottom-[16%] right-[6%] h-16 w-16 rounded-full border border-[#183B63]/[0.06]" />
      <svg className="absolute left-[46%] top-[4%] h-16 w-16 opacity-40" aria-hidden>
        <path d="M8 8 Q 30 2 40 24" fill="none" stroke="#183B63" strokeWidth="1" strokeLinecap="round" />
      </svg>
      <svg className="absolute inset-0 h-full w-full opacity-[0.025]" xmlns="http://www.w3.org/2000/svg">
        <filter id="whatisto-noise">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter="url(#whatisto-noise)" />
      </svg>
    </div>
  );
}
