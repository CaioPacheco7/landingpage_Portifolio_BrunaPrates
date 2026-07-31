"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import {
  GraduationCap,
  Heart,
  Home,
  School,
  Sparkles,
  Users2,
} from "lucide-react";

const timeline = [
  {
    icon: Home,
    title: "Origem",
    text: "Sou natural de Licínio de Almeida – BA, cidade onde cresci, vivi minha infância e construí meus primeiros valores. Foi ali que nasceu meu desejo de cuidar das pessoas e fazer a diferença na vida delas.",
  },
  {
    icon: School,
    title: "Educação",
    text: "Minha trajetória escolar começou na Escola Pingo de Gente, onde cursei o ensino fundamental. Posteriormente concluí o ensino médio no Colégio Duque de Caxias, instituições que contribuíram para minha formação pessoal e acadêmica.",
  },
  {
    icon: GraduationCap,
    title: "Formação",
    text: "Concluí minha formação escolar em 2023 e, movida pelo desejo de seguir uma profissão voltada ao cuidado, ingressei em 2024 no curso de Terapia Ocupacional pela Alpha Polo Unicesumar, em Caetité – BA.",
  },
  {
    icon: Sparkles,
    title: "Atualmente",
    text: "Hoje estou no último ano da graduação, aprofundando meus conhecimentos para oferecer um atendimento cada vez mais humanizado, baseado na ciência, na empatia e no respeito às individualidades de cada paciente.",
  },
  {
    icon: Heart,
    title: "Propósito",
    text: "Acredito que cuidar vai muito além de tratar sintomas. Meu propósito é ajudar pessoas a conquistarem mais autonomia, independência e qualidade de vida, tornando cada pequena evolução uma grande conquista.",
  },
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

export function AboutStory() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const { springX, springY, onMouseMove, onMouseLeave } = useParallax(12);

  const lineInView = useInView(timelineRef, { once: true, margin: "-100px" });

  return (
    <section
      id="sobre"
      ref={sectionRef}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className="relative overflow-hidden bg-[#173B63] py-24 lg:py-28"
    >
      <DecorativeBackground parallaxX={springX} parallaxY={springY} />

      <div className="relative mx-auto max-w-[1680px] px-6 sm:px-10 lg:px-10 xl:px-14">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 xl:gap-16">
          {/* LEFT: narrative + timeline */}
          <div className="flex flex-col justify-between gap-8">
            <div className="flex flex-col gap-5">
              <Reveal>
                <span className="w-fit rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#8FB7F3] backdrop-blur-sm">
                  Sobre a Bruna
                </span>
              </Reveal>

              <Reveal delay={0.08}>
                <h2
                  className="text-balance text-[42px] font-normal leading-[1.08] text-white sm:text-[50px] lg:text-[48px] xl:text-[54px]"
                  style={{ fontFamily: "var(--font-dm-serif)" }}
                >
                  Uma história de cuidado,{" "}
                  <em className="not-italic text-[#8FB7F3]" style={{ fontStyle: "italic" }}>
                    dedicação e propósito.
                  </em>
                </h2>
              </Reveal>

              <Reveal delay={0.16}>
                <p className="max-w-xl text-[17.5px] leading-relaxed text-white/70">
                  Sou <strong className="font-semibold text-white">Bruna Prates</strong>,
                  futura Terapeuta Ocupacional apaixonada por promover
                  autonomia, acolhimento e qualidade de vida. Acredito que
                  cada pessoa possui uma história única e merece um cuidado
                  individualizado, respeitando seu tempo, suas necessidades e
                  seus objetivos.
                </p>
              </Reveal>
            </div>

            {/* Timeline */}
            <div ref={timelineRef} className="relative flex flex-col gap-8 pl-1">
              <div className="absolute left-[19px] top-2 bottom-2 w-px bg-white/15" />
              <motion.div
                initial={{ height: 0 }}
                animate={lineInView ? { height: "100%" } : { height: 0 }}
                transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
                className="absolute left-[19px] top-2 w-px bg-[#8FB7F3]"
              />

              {timeline.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{
                    duration: 0.7,
                    delay: i * 0.15,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="relative flex gap-5 pl-12"
                >
                  <span className="absolute left-0 top-0 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 bg-[#173B63]">
                    <item.icon size={17} className="text-[#8FB7F3]" strokeWidth={1.75} />
                  </span>
                  <div className="flex flex-col gap-2">
                    <h3 className="font-display text-[20px] font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="max-w-lg text-[16.5px] leading-relaxed text-white/60">
                      {item.text}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* RIGHT: photo + floating cards */}
          <div className="relative flex flex-col gap-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
              className="relative mx-auto aspect-[4/5] w-full max-w-md lg:aspect-auto lg:h-[620px] lg:max-w-none"
            >
              <motion.div
                style={{ x: useTransform(springX, (v) => v * -0.5), y: useTransform(springY, (v) => v * -0.5) }}
                className="pointer-events-none absolute -inset-10 h-[calc(100%+5rem)] w-[calc(100%+5rem)]"
                aria-hidden
              >
                <svg viewBox="0 0 560 640" className="h-full w-full">
                  <motion.circle
                    cx="290" cy="320" r="270"
                    fill="none" stroke="#8FB7F3" strokeWidth="1" strokeOpacity="0.18"
                    initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }} transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
                  />
                  <circle cx="290" cy="320" r="235" fill="none" stroke="#8FB7F3" strokeWidth="0.5" strokeOpacity="0.1" />
                  <motion.path
                    d="M 20 520 Q 120 440 90 300 T 170 80"
                    fill="none" stroke="#AEC5AE" strokeWidth="1.25" strokeOpacity="0.35" strokeLinecap="round"
                    initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }} transition={{ duration: 1.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  />
                  <circle cx="60" cy="90" r="3.5" fill="#8FB7F3" fillOpacity="0.4" />
                  <circle cx="520" cy="600" r="3" fill="#AEC5AE" fillOpacity="0.5" />
                  <path d="M 40 30 Q 20 10 45 5 Q 35 25 40 30 Z" fill="none" stroke="#AEC5AE" strokeWidth="0.75" strokeOpacity="0.4" />
                </svg>
              </motion.div>

              <div
                className="absolute left-1/2 top-1/2 h-[92%] w-[92%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,_rgba(143,183,243,0.16)_0%,_transparent_68%)] blur-3xl"
                aria-hidden
              />

              <motion.div
                initial={{ scale: 1.05 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-[4%] overflow-hidden shadow-[0_40px_90px_-30px_rgba(0,0,0,0.4)]"
                style={{ borderRadius: "45% 55% 58% 42% / 44% 42% 58% 56%" }}
              >
                <Image
                  src="/images/bruna/bruna-sobre.jpg"
                  alt="Bruna Prates, futura Terapeuta Ocupacional"
                  fill
                  quality={95}
                  sizes="(max-width: 1024px) 90vw, 42vw"
                  className="object-cover object-[50%_18%]"
                />
              </motion.div>

              {/* Floating card: handwritten quote */}
              <motion.div
                initial={{ opacity: 0, y: -16, x: -10 }}
                whileInView={{ opacity: 1, y: 0, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="absolute left-[2%] top-[5%] w-36 rounded-[18px] border border-white/15 bg-[#173B63]/90 p-3 shadow-[0_20px_50px_-16px_rgba(0,0,0,0.4)] backdrop-blur-xl lg:top-[6%] lg:w-56 lg:rounded-[24px] lg:p-5 lg:left-[-6%]"
              >
                <span className="text-[20px] leading-none text-[#8FB7F3]/50 lg:text-[26px]" style={{ fontFamily: "var(--font-dm-serif)" }}>
                  &ldquo;
                </span>
                <p
                  className="mt-1 text-[14px] leading-snug text-white lg:text-[19px]"
                  style={{ fontFamily: "var(--font-caveat)", fontWeight: 600 }}
                >
                  Acredito que cuidar é abrir caminhos para novas
                  possibilidades.
                </p>
                <Heart size={12} className="mt-1.5 text-[#8FB7F3]/60 lg:mt-2" fill="currentColor" />
              </motion.div>

              {/* Floating card: why OT */}
              <motion.div
                initial={{ opacity: 0, y: 16, x: 10 }}
                whileInView={{ opacity: 1, y: 0, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="absolute bottom-[6%] right-[2%] w-44 rounded-[20px] border border-white/60 bg-[#F8F6F2]/95 p-3.5 shadow-[0_20px_50px_-16px_rgba(0,0,0,0.35)] backdrop-blur-xl lg:bottom-[16%] lg:w-64 lg:rounded-[24px] lg:p-5 lg:right-[-6%]"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#AEC5AE]/40 lg:h-9 lg:w-9">
                  <Users2 size={14} className="text-[#173B63] lg:hidden" strokeWidth={1.75} />
                  <Users2 size={16} className="hidden text-[#173B63] lg:block" strokeWidth={1.75} />
                </span>
                <p className="mt-2 font-display text-[12px] font-semibold leading-snug text-[#173B63] lg:mt-2.5 lg:text-[14px]">
                  Por que escolhi a Terapia Ocupacional?
                </p>
                <p className="mt-1.5 text-[11px] leading-relaxed text-[#173B63]/70 lg:text-[12.5px]">
                  <span className="lg:hidden">
                    Propósito em cuidar e transformar vidas.
                  </span>
                  <span className="hidden lg:inline">
                    Porque sempre encontrei propósito em cuidar das pessoas,
                    ouvir suas histórias e ajudá-las a conquistar mais
                    autonomia e qualidade de vida.
                  </span>
                </p>
              </motion.div>

              <svg className="absolute bottom-[-4%] left-[10%] h-16 w-16 opacity-40" aria-hidden>
                <pattern id="about-dots" width="12" height="12" patternUnits="userSpaceOnUse">
                  <circle cx="1.5" cy="1.5" r="1.5" fill="#8FB7F3" fillOpacity="0.4" />
                </pattern>
                <rect width="100%" height="100%" fill="url(#about-dots)" />
              </svg>
            </motion.div>

            {/* Family photo card — large, full-bleed */}
            <motion.div
              initial={{ opacity: 0, y: 28, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="relative mx-auto aspect-[6/5] w-full max-w-lg overflow-hidden border border-white/10 shadow-[0_30px_70px_-24px_rgba(0,0,0,0.4)] lg:max-w-none"
              style={{ borderRadius: "58% 42% 45% 55% / 55% 58% 42% 45%" }}
            >
              <Image
                src="/images/bruna/bruna-familia.jpg"
                alt="Bruna Prates com sua família"
                fill
                quality={95}
                sizes="(max-width: 1024px) 90vw, 42vw"
                className="object-cover object-[62%_22%]"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="mx-auto w-full max-w-lg rounded-[24px] border border-white/15 bg-white/[0.06] p-5 backdrop-blur-xl lg:max-w-none"
            >
              <span className="flex w-fit items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8FB7F3]">
                <Heart size={11} fill="currentColor" />
                Com quem sempre acreditou
              </span>
              <p className="mt-3 text-[14.5px] leading-relaxed text-white/85">
                O apoio da minha família esteve em cada etapa dessa
                jornada — da infância em Licínio de Almeida até a
                formatura.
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
      initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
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
        className="absolute -left-32 top-[-8%] h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,_rgba(143,183,243,0.14)_0%,_transparent_70%)] blur-3xl"
      />
      <motion.div
        style={{ x: glowX, y: glowY }}
        className="absolute -right-32 bottom-[-10%] h-[600px] w-[600px] rounded-full bg-[radial-gradient(circle,_rgba(174,197,174,0.1)_0%,_transparent_70%)] blur-3xl"
      />
      <div className="absolute left-[4%] top-[10%] h-28 w-28 rounded-full border border-white/[0.06]" />
      <div className="absolute bottom-[14%] right-[6%] h-16 w-16 rounded-full border border-white/[0.06]" />
      <svg className="absolute inset-0 h-full w-full opacity-[0.02]" xmlns="http://www.w3.org/2000/svg">
        <filter id="about-noise">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter="url(#about-noise)" />
      </svg>
    </div>
  );
}
