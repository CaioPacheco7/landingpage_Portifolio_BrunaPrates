"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  Baby,
  Heart,
  PlayCircle,
  User,
  Users,
} from "lucide-react";
import { whatsappLink } from "@/lib/site-config";

const trustItems = [
  { icon: Baby, label: "Atendimento", strong: "Infantil" },
  { icon: User, label: "", strong: "Adultos" },
  { icon: Users, label: "", strong: "Idosos" },
  { icon: Heart, label: "Atendimento", strong: "Humanizado" },
];

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  return (
    <section
      id="inicio"
      ref={ref}
      className="relative flex min-h-screen flex-col overflow-hidden bg-[#0B1E3D] pt-16 lg:pt-28"
    >
      {/* Ambient backdrop: same photo, blurred + darkened, fills the whole section (desktop only) */}
      <div className="absolute inset-0 hidden lg:block" aria-hidden>
        <Image
          src="/images/bruna/BRUNA_HD4K.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="scale-110 object-cover object-[35%_center] blur-2xl"
        />
        <div className="absolute inset-0 bg-[#0B1E3D]/75" />
      </div>

      {/* Sharp focal photo: right side on desktop, absolute-positioned only on desktop */}
      <motion.div
        style={{ y: imageY, scale: imageScale }}
        className="absolute inset-y-0 right-0 hidden lg:block lg:w-[58%]"
        aria-hidden
      >
        <Image
          src="/images/bruna/BRUNA_HD4K.png"
          alt="Bruna Prates, Terapeuta Ocupacional"
          fill
          priority
          sizes="62vw"
          className="object-cover object-[center_top] [mask-image:linear-gradient(to_right,transparent_0%,black_26%)]"
        />
      </motion.div>

      {/* Legibility gradient — concentrated behind the text, photo stays sharp on the right (desktop) */}
      <div className="absolute inset-0 hidden lg:block" aria-hidden>
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#0B1E3D]/60 to-transparent" />
      </div>

      <div className="relative mx-auto grid w-full max-w-[1640px] flex-1 grid-cols-1 items-start gap-6 px-6 pt-6 sm:px-10 lg:items-center lg:gap-16 lg:px-12 lg:pt-0 xl:px-16">
        {/* Text column */}
        <div className="flex max-w-3xl flex-col gap-5 lg:gap-7 lg:py-10">
          <motion.h1
            initial={{ opacity: 0, y: 28, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-[42px] font-extrabold text-white sm:text-[54px] lg:text-[58px] xl:text-[66px]"
            style={{ lineHeight: 1.18, letterSpacing: "-0.02em" }}
          >
            Terapia Ocupacional
            <br />
            <span className="font-bold">para viver com mais</span>
            <br />
            <em
              className="bg-gradient-to-r from-[#8FB6F5] to-white bg-clip-text font-semibold italic text-transparent"
              style={{ fontStyle: "italic" }}
            >
              autonomia
            </em>
            .
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-[500px] text-[14.5px] leading-relaxed text-white/80 lg:text-[18px]"
          >
            Atendimento infantil, adolescente, adulto e idoso, com foco no
            desenvolvimento funcional, autonomia e qualidade de vida através
            de uma terapia ocupacional{" "}
            <em className="italic text-white">baseada em evidências</em>.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-4 pt-2"
          >
            <motion.button
              whileHover={{ scale: 1.035, boxShadow: "0 12px 32px -8px rgba(0,0,0,0.5)" }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 22 }}
              onClick={() => window.open(whatsappLink, "_blank")}
              className="hidden h-14 items-center justify-center gap-2 rounded-full bg-white px-7 font-display text-[16px] font-medium text-[#153A73] shadow-[0_8px_24px_-8px_rgba(0,0,0,0.4)] lg:inline-flex"
            >
              Falar com a Bruna
              <ArrowRight size={17} />
            </motion.button>
            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="#sobre"
              className="inline-flex h-11 items-center justify-center gap-1.5 rounded-full border border-white/30 bg-white/10 px-5 font-display text-[13.5px] font-medium text-white backdrop-blur-sm transition-colors duration-300 hover:border-white/50 hover:bg-white/15 lg:h-14 lg:gap-2 lg:px-7 lg:text-[16px]"
            >
              <PlayCircle size={15} strokeWidth={1.75} className="lg:hidden" />
              <PlayCircle size={17} strokeWidth={1.75} className="hidden lg:block" />
              Conhecer o trabalho
            </motion.a>
          </motion.div>

          <div className="mt-4 hidden grid-cols-2 gap-3 lg:grid lg:flex-wrap">
            {trustItems.map((item, i) => (
              <motion.div
                key={item.strong}
                initial={{ opacity: 0, y: 18, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  duration: 0.6,
                  delay: 0.6 + i * 0.09,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -4, backgroundColor: "rgba(255,255,255,0.14)" }}
                className="flex animate-float items-center gap-2 rounded-2xl border border-white/15 bg-white/[0.07] px-2.5 py-2 backdrop-blur-md sm:gap-2.5 sm:px-4 sm:py-3"
                style={{ animationDuration: `${6 + i}s`, animationDelay: `${i * 0.4}s` }}
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/10 sm:h-9 sm:w-9">
                  <item.icon size={13} className="text-white sm:hidden" strokeWidth={1.75} />
                  <item.icon size={16} className="hidden text-white sm:block" strokeWidth={1.75} />
                </span>
                <div className="min-w-0 leading-tight">
                  {item.label && (
                    <p className="hidden truncate text-[10.5px] text-white/55 sm:block">{item.label}</p>
                  )}
                  <p className="truncate text-[11.5px] font-semibold text-white sm:whitespace-nowrap sm:text-[13px]">
                    {item.strong}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mobile: photo, flows naturally after the text block — never overlaps it */}
        <div className="relative -mx-6 mt-2 h-[48vh] min-h-[340px] w-[calc(100%+3rem)] overflow-hidden sm:-mx-10 sm:w-[calc(100%+5rem)] lg:hidden">
          <Image
            src="/images/bruna/BRUNA_HD4K.png"
            alt="Bruna Prates, Terapeuta Ocupacional"
            fill
            sizes="100vw"
            className="object-cover object-[50%_15%] [mask-image:linear-gradient(to_bottom,transparent_0%,black_38%)]"
          />
        </div>
      </div>
    </section>
  );
}
