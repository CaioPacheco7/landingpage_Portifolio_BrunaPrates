"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Calendar, Leaf, Mail } from "lucide-react";
import { InstagramIcon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/reveal";
import { navLinks, siteConfig, whatsappLink } from "@/lib/site-config";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-navy-dark pb-16 pt-20 lg:pb-20 lg:pt-24">
      <svg
        viewBox="0 0 1440 60"
        preserveAspectRatio="none"
        className="absolute inset-x-0 top-0 h-10 w-full text-bg lg:h-14"
        aria-hidden
      >
        <path
          fill="currentColor"
          d="M0,0 L1440,0 L1440,20 C1200,55 960,10 720,25 C480,40 240,5 0,30 Z"
        />
      </svg>

      <div className="pointer-events-none absolute inset-0 opacity-[0.14]" aria-hidden>
        <div className="absolute -left-24 top-[6%] h-72 w-72 rounded-full bg-[radial-gradient(circle,_rgba(143,182,245,0.5)_0%,_transparent_70%)] blur-3xl" />
        <div className="absolute -right-24 bottom-[-10%] h-80 w-80 rounded-full bg-[radial-gradient(circle,_rgba(58,110,165,0.5)_0%,_transparent_70%)] blur-3xl" />
      </div>

      <svg
        viewBox="0 0 200 200"
        className="pointer-events-none absolute left-0 top-8 h-40 w-40 text-[#8FB6F5]/25 lg:h-52 lg:w-52"
        aria-hidden
      >
        <path
          d="M10 10 C 60 20, 90 50, 100 100 C 70 80, 40 70, 10 10 Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
        />
        <path
          d="M20 30 C 55 45, 75 65, 85 95"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
        />
      </svg>
      <svg
        viewBox="0 0 200 200"
        className="pointer-events-none absolute -right-4 bottom-0 h-44 w-44 text-[#8FB6F5]/20 lg:h-60 lg:w-60"
        aria-hidden
      >
        <path
          d="M190 190 C 140 180, 110 150, 100 100 C 130 120, 160 130, 190 190 Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
        />
        <path
          d="M180 170 C 145 155, 125 135, 115 105"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
        />
      </svg>

      <div className="relative mx-auto max-w-[1600px] px-6 sm:px-10 lg:px-12 xl:px-16">
        <div className="grid grid-cols-1 gap-14 border-b border-white/10 pb-14 lg:grid-cols-[1.2fr_1fr_1fr] lg:gap-8">
          {/* Brand */}
          <Reveal className="flex flex-col gap-5">
            <div className="flex items-center gap-3">
              <span className="relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden">
                <Image
                  src="/images/logo-bruna-icon.png"
                  alt="Logo Bruna Prates"
                  width={220}
                  height={220}
                  className="h-full w-full object-contain brightness-0 invert"
                  style={{ transform: "translateY(9%)" }}
                />
              </span>
              <span className="flex flex-col leading-none">
                <span
                  className="text-[22px] text-white"
                  style={{ fontFamily: "var(--font-dm-serif)" }}
                >
                  {siteConfig.name}
                </span>
                <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.16em] text-white/50">
                  {siteConfig.role} · {siteConfig.crto}
                </span>
              </span>
            </div>

            <div className="h-px w-10 bg-[#8FB6F5]/50" />

            <p className="max-w-xs text-[14px] leading-relaxed text-white/60">
              Terapia Ocupacional dedicada a promover autonomia,
              independência e qualidade de vida em cada etapa da jornada.
            </p>

            <div className="flex flex-col gap-3 pt-1">
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/40">
                Conecte-se comigo
              </span>
              <div className="flex items-center gap-3">
                <a
                  href={`https://instagram.com/${siteConfig.instagram.replace("@", "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:border-[#8FB6F5] hover:text-[#8FB6F5]"
                >
                  <InstagramIcon size={17} />
                </a>
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:border-[#8FB6F5] hover:text-[#8FB6F5]"
                >
                  <WhatsAppGlyph size={17} />
                </a>
              </div>
            </div>
          </Reveal>

          {/* Navigation */}
          <Reveal delay={0.08} className="flex flex-col gap-5">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#8FB6F5]">
              <Leaf size={16} />
            </span>
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/40">
              Navegação
            </span>
            <nav className="flex flex-col divide-y divide-white/10">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="group flex items-center justify-between py-2.5 text-[15px] text-white/70 transition-colors first:pt-0 hover:text-white"
                >
                  {link.label}
                  <ArrowRight
                    size={15}
                    className="text-white/30 transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#8FB6F5]"
                  />
                </a>
              ))}
            </nav>
          </Reveal>

          {/* Contact */}
          <Reveal delay={0.16} className="flex flex-col gap-5">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#8FB6F5]">
              <Mail size={16} />
            </span>
            <div className="flex flex-col gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/40">
                Vamos conversar?
              </span>
              <p className="text-[14px] leading-relaxed text-white/60">
                Estou aqui para tirar dúvidas, entender suas necessidades e
                construir juntos o melhor cuidado para você ou para quem
                você ama.
              </p>
            </div>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-[20px] border border-[#8FB6F5]/25 bg-[#8FB6F5]/10 p-4 transition-colors hover:bg-[#8FB6F5]/15"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#8FB6F5]/20 text-[#8FB6F5]">
                <Calendar size={18} />
              </span>
              <span className="flex flex-1 flex-col gap-1">
                <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8FB6F5]">
                  Atendimento personalizado
                </span>
                <span className="text-[14.5px] font-semibold text-white">
                  Agende uma avaliação
                </span>
              </span>
              <ArrowRight size={16} className="shrink-0 text-white" />
            </a>
          </Reveal>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.7, delay: 0.24 }}
          className="flex flex-col-reverse items-start justify-between gap-4 pt-8 text-xs text-white/40 sm:flex-row sm:items-center">
          <p>
            © {year} {siteConfig.name}. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-4">
            <p>{siteConfig.crto}</p>
            <span className="h-3 w-px bg-white/15" />
            <a
              href="https://instagram.com/forja.studio.oficial"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram Forja Studio"
              className="flex items-center gap-1.5 transition-colors hover:text-white/70"
            >
              Desenvolvido por Forja Studio
              <InstagramIcon size={12} />
            </a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}

function WhatsAppGlyph({ size = 16, className }: { size?: number; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      className={className}
      aria-hidden
    >
      <path d="M12.04 2c-5.52 0-10 4.48-10 10 0 1.77.46 3.45 1.27 4.9L2 22l5.24-1.37a9.96 9.96 0 0 0 4.8 1.23h.01c5.52 0 10-4.48 10-10s-4.49-9.86-10.01-9.86Zm0 18.15h-.01a8.2 8.2 0 0 1-4.18-1.14l-.3-.18-3.11.82.83-3.04-.2-.31a8.18 8.18 0 0 1-1.26-4.35c0-4.52 3.68-8.2 8.21-8.2 2.19 0 4.25.86 5.8 2.41a8.15 8.15 0 0 1 2.4 5.8c0 4.52-3.68 8.2-8.18 8.2Zm4.5-6.15c-.25-.12-1.46-.72-1.68-.8-.23-.08-.39-.12-.56.12-.16.25-.64.8-.78.96-.14.16-.29.18-.53.06-.25-.12-1.04-.38-1.98-1.22-.73-.65-1.23-1.46-1.37-1.7-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.16.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.42-.14-.01-.31-.01-.47-.01a.9.9 0 0 0-.65.31c-.23.25-.86.84-.86 2.05 0 1.21.88 2.38 1 2.54.12.16 1.72 2.62 4.16 3.68.58.25 1.04.4 1.39.51.58.19 1.11.16 1.53.1.47-.07 1.46-.6 1.66-1.17.21-.58.21-1.08.15-1.18-.06-.1-.22-.16-.47-.28Z" />
    </svg>
  );
}
