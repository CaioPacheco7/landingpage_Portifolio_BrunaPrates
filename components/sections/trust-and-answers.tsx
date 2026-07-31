"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, Plus, Quote, Star } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { OrganicBlob } from "@/components/ui/organic-blob";
import { whatsappLink } from "@/lib/site-config";
import { cn } from "@/lib/utils";

const testimonials = [
  {
    name: "Maria Oliveira",
    role: "Mãe de paciente",
    text: "A terapia ocupacional mudou a vida do meu filho. Hoje ele é mais confiante, independente e feliz.",
  },
  {
    name: "Carlos Andrade",
    role: "Paciente adulto",
    text: "Profissionalismo e acolhimento em cada sessão. Recuperei habilidades que achei que tinha perdido para sempre.",
  },
  {
    name: "Fernanda Lima",
    role: "Mãe de paciente",
    text: "O cuidado com a família é o que mais me marcou. Sinto que somos parte do processo, não apenas espectadores.",
  },
  {
    name: "Ana Beatriz Souza",
    role: "Filha de paciente idosa",
    text: "Minha mãe recuperou autonomia para tarefas simples do dia a dia. Isso não tem preço para nossa família.",
  },
];

const faqs = [
  {
    question: "O que é Terapia Ocupacional?",
    answer:
      "É uma área da saúde que promove autonomia e independência nas atividades do dia a dia, trabalhando funções motoras, sensoriais, cognitivas e sociais.",
  },
  {
    question: "A partir de que idade meu filho pode iniciar?",
    answer:
      "O acompanhamento pode começar ainda nos primeiros meses de vida. Cada avaliação é individual e considera as necessidades específicas da criança.",
  },
  {
    question: "Como funciona a primeira avaliação?",
    answer:
      "Na primeira sessão, conhecemos a história, as necessidades e os objetivos do paciente para construir um plano terapêutico personalizado.",
  },
  {
    question: "O plano de tratamento é personalizado?",
    answer:
      "Sim. Cada paciente recebe um plano exclusivo, construído a partir da avaliação inicial e ajustado ao longo do acompanhamento.",
  },
  {
    question: "Os atendimentos são particulares ou convênio?",
    answer:
      "Os atendimentos são particulares. Entre em contato para conhecer valores e formas de pagamento.",
  },
  {
    question: "Qual a frequência das sessões?",
    answer:
      "A frequência é definida conforme o plano terapêutico, geralmente entre uma e duas sessões semanais.",
  },
];

export function TrustAndAnswers() {
  return (
    <section id="depoimentos" className="relative overflow-hidden bg-navy-dark py-28 lg:py-36">
      <OrganicBlob className="-left-20 -top-20 h-80 w-80" color="#3A6EA5" />
      <OrganicBlob
        className="-bottom-24 right-0 h-72 w-72"
        color="#3A6EA5"
        floatClass="animate-float-slow"
      />

      <div className="relative mx-auto max-w-[1500px] px-6 sm:px-10 lg:px-12 xl:px-16">
        <Reveal>
          <span className="block text-center text-xs font-semibold uppercase tracking-[0.2em] text-[#8FB6F5]">
            Depoimentos &amp; Dúvidas
          </span>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="mt-4 text-balance text-center font-display text-[32px] font-semibold leading-[1.15] tracking-tight text-white sm:text-[40px] lg:text-[44px]">
            Histórias reais, respostas claras.
          </h2>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-14">
          <TestimonialsColumn />
          <FaqColumn />
        </div>
      </div>

      <div className="relative mx-auto mt-28 max-w-[1500px] border-t border-white/10 px-6 pt-20 sm:px-10 lg:px-12 lg:pt-24 xl:px-16">
        <div id="contato" className="flex flex-col items-center gap-10 lg:flex-row lg:justify-between">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, filter: "blur(8px)" }}
            whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative h-40 w-40 shrink-0 overflow-hidden rounded-full border-4 border-white/20 shadow-soft-lg sm:h-48 sm:w-48"
          >
            <Image
              src="/images/bruna/bruna-cta.jpg"
              alt="Bruna Prates"
              fill
              sizes="192px"
              className="object-cover"
            />
          </motion.div>

          <div className="flex flex-1 flex-col items-center gap-5 text-center lg:items-start lg:text-left">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="text-balance font-display text-[32px] font-semibold leading-[1.15] tracking-tight text-white sm:text-[40px] lg:text-[46px]"
            >
              Sua independência começa com o primeiro passo.
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-lg text-[18px] leading-relaxed text-white/75"
            >
              Agende sua avaliação e descubra como a Terapia Ocupacional pode
              transformar sua rotina.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => window.open(whatsappLink, "_blank")}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-white px-9 py-5 text-[18px] font-semibold text-navy-dark shadow-[0_20px_50px_-12px_rgba(0,0,0,0.35)] transition-shadow hover:shadow-[0_24px_60px_-10px_rgba(255,255,255,0.35)]"
            >
              Agendar avaliação
              <ArrowRight size={20} />
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function TestimonialsColumn() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "center" });
  const [selectedIndex, setSelectedIndex] = useState(0);
  const autoplayRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const scrollTo = useCallback(
    (index: number) => emblaApi?.scrollTo(index),
    [emblaApi]
  );
  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    onSelect();
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    autoplayRef.current = setInterval(() => emblaApi.scrollNext(), 5000);
    return () => {
      if (autoplayRef.current) clearInterval(autoplayRef.current);
    };
  }, [emblaApi]);

  return (
    <div className="flex flex-col">
      <h3 className="text-center font-display text-[20px] font-semibold text-white lg:text-left">
        Histórias de transformação
      </h3>

      <div className="relative mx-auto mt-7 w-full max-w-md lg:mx-0">
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex">
            {testimonials.map((t) => (
              <div key={t.name} className="min-w-0 flex-[0_0_100%] px-1">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="flex flex-col items-center gap-5 rounded-[28px] border border-white/15 bg-white/[0.07] px-7 py-10 text-center shadow-[0_20px_50px_-16px_rgba(0,0,0,0.35)] backdrop-blur-xl"
                >
                  <Quote className="text-[#8FB6F5]/60" size={30} strokeWidth={1.5} />
                  <div className="flex gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} size={14} className="fill-[#8FB6F5] text-[#8FB6F5]" />
                    ))}
                  </div>
                  <p className="text-balance font-display text-[17px] font-medium leading-relaxed text-white">
                    &ldquo;{t.text}&rdquo;
                  </p>
                  <div className="flex flex-col items-center gap-2.5 pt-1">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-sm font-semibold text-white">
                      {t.name.charAt(0)}
                    </span>
                    <div>
                      <p className="font-display text-[14px] font-semibold text-white">
                        {t.name}
                      </p>
                      <p className="text-xs text-white/50">{t.role}</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>

        <button
          onClick={scrollPrev}
          aria-label="Depoimento anterior"
          className="absolute left-0 top-1/2 hidden -translate-x-4 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-white/10 p-2.5 backdrop-blur-md transition-transform hover:scale-105 sm:flex"
        >
          <ChevronLeft size={16} className="text-white" />
        </button>
        <button
          onClick={scrollNext}
          aria-label="Próximo depoimento"
          className="absolute right-0 top-1/2 hidden translate-x-4 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-white/10 p-2.5 backdrop-blur-md transition-transform hover:scale-105 sm:flex"
        >
          <ChevronRight size={16} className="text-white" />
        </button>

        <div className="mt-7 flex justify-center gap-2">
          {testimonials.map((t, i) => (
            <button
              key={t.name}
              onClick={() => scrollTo(i)}
              aria-label={`Ir para depoimento ${i + 1}`}
              className={cn(
                "h-2 rounded-full transition-all duration-300",
                selectedIndex === i ? "w-6 bg-white" : "w-2 bg-white/25"
              )}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function FaqColumn() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="flex flex-col">
      <h3 className="text-center font-display text-[20px] font-semibold text-white lg:text-left">
        Perguntas frequentes
      </h3>

      <div className="mt-7 flex flex-col gap-3">
        {faqs.map((faq, i) => {
          const isOpen = open === i;
          return (
            <Reveal key={faq.question} delay={i * 0.04}>
              <div
                className={cn(
                  "overflow-hidden rounded-3xl border transition-colors duration-300",
                  isOpen
                    ? "border-white/25 bg-white/[0.08]"
                    : "border-white/10 bg-white/[0.04]"
                )}
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-4.5 text-left"
                >
                  <span className="font-display text-[15px] font-semibold text-white">
                    {faq.question}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/10 text-white"
                  >
                    <Plus size={14} />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-5 text-[14px] leading-relaxed text-white/60">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}
