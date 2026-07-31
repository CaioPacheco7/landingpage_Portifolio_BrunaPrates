"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { InstagramIcon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/reveal";
import { siteConfig } from "@/lib/site-config";

export function VideoSpotlight() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  const handlePlay = () => {
    setPlaying(true);
    requestAnimationFrame(() => videoRef.current?.play());
  };

  return (
    <section className="relative overflow-hidden bg-beige/60 py-28 lg:py-36">
      <div className="pointer-events-none absolute inset-0 opacity-[0.5]" aria-hidden>
        <div className="absolute -left-24 top-[10%] h-72 w-72 rounded-full bg-[radial-gradient(circle,_rgba(58,110,165,0.12)_0%,_transparent_70%)] blur-3xl" />
        <div className="absolute -right-24 bottom-[10%] h-80 w-80 rounded-full bg-[radial-gradient(circle,_rgba(174,197,174,0.25)_0%,_transparent_70%)] blur-3xl" />
      </div>

      <svg className="pointer-events-none absolute right-0 top-0 h-64 w-64 text-navy/10" viewBox="0 0 200 200" aria-hidden>
        <path d="M190 10 C 140 20, 110 60, 100 110 C 130 90, 160 100, 190 190" fill="none" stroke="currentColor" strokeWidth="1" />
      </svg>
      <svg className="pointer-events-none absolute -left-6 bottom-0 h-56 w-56 text-navy/10" viewBox="0 0 200 200" aria-hidden>
        <path d="M10 190 C 30 140, 70 120, 110 110 C 90 140, 100 170, 10 190 Z" fill="none" stroke="currentColor" strokeWidth="1" />
      </svg>

      <div className="relative mx-auto max-w-[1500px] px-6 sm:px-10 lg:px-12 xl:px-16">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[1fr_0.9fr] lg:items-center lg:gap-20 xl:gap-28">
          {/* LEFT: text */}
          <Reveal>
            <div className="relative flex flex-col items-center gap-7 rounded-[36px] border border-navy/10 bg-white/80 p-8 text-center shadow-[0_40px_80px_-32px_rgba(15,42,74,0.18)] backdrop-blur-sm sm:p-10 lg:items-start lg:p-12 lg:text-left xl:p-14">
              <span
                className="pointer-events-none absolute -top-6 left-10 text-[110px] leading-none text-navy/[0.06] sm:text-[140px]"
                style={{ fontFamily: "var(--font-dm-serif)" }}
                aria-hidden
              >
                &ldquo;
              </span>

              <span className="relative inline-flex items-center gap-2 rounded-full border border-navy/10 bg-beige px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-navy">
                Conteúdo
              </span>

              <h2 className="relative text-balance leading-[1.1] text-navy-dark">
                <span
                  className="block text-[36px] font-normal sm:text-[46px] lg:text-[42px] xl:text-[50px]"
                  style={{ fontFamily: "var(--font-dm-serif)" }}
                >
                  Telas na infância:
                </span>
                <span
                  className="mt-2 block text-[26px] italic text-navy sm:text-[34px] lg:text-[32px] xl:text-[38px]"
                  style={{ fontFamily: "var(--font-dm-serif)" }}
                >
                  um assunto que merece atenção.
                </span>
              </h2>

              <div className="hidden h-px w-16 bg-navy/20 lg:block" />

              <p className="max-w-md text-[17px] leading-relaxed text-gray">
                O uso excessivo de telas na infância impacta diretamente o
                desenvolvimento, os vínculos e a qualidade de vida. Assista
                ao vídeo e entenda por que refletir sobre isso também é
                promover cuidado e consciência.
              </p>

              <a
                href={`https://instagram.com/${siteConfig.instagram.replace("@", "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-2 rounded-full bg-navy-dark px-7 py-4 text-[15px] font-semibold text-white shadow-[0_16px_40px_-14px_rgba(15,42,74,0.35)] transition-transform duration-300 hover:scale-[1.03]"
              >
                <InstagramIcon size={17} />
                Ver mais vídeos no Instagram
              </a>

              <div className="mt-2 flex items-center gap-4 border-t border-navy/10 pt-6">
                <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border-2 border-white shadow-soft">
                  <Image
                    src="/images/bruna/bruna-cta.jpg"
                    alt="Bruna Prates"
                    fill
                    sizes="48px"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col text-left">
                  <span className="font-display text-[14.5px] font-semibold text-navy-dark">
                    Bruna Prates
                  </span>
                  <span className="text-[13px] text-gray">
                    Terapeuta Ocupacional · {siteConfig.instagram}
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* RIGHT: video card */}
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="relative mx-auto w-full max-w-[300px] sm:max-w-[360px] lg:max-w-[440px] lg:mt-4"
          >
            <div
              className="absolute left-1/2 top-1/2 h-[85%] w-[85%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,_rgba(143,183,243,0.24)_0%,_transparent_70%)] blur-3xl"
              aria-hidden
            />

            <div className="relative aspect-[9/16] max-h-[72vh] w-full overflow-hidden rounded-[28px] border border-white/15 bg-[#0A1E38] shadow-[0_50px_100px_-24px_rgba(0,0,0,0.6)]">
              {playing ? (
                <video
                  ref={videoRef}
                  src="/images/post_instaDRBRUNA/VIDEO_REELS.mp4"
                  className="h-full w-full object-cover"
                  playsInline
                  autoPlay
                  controls
                />
              ) : (
                <>
                  <Image
                    src="/images/ftparaosite/CAPA_VIDEO_VERTICAL.png"
                    alt="Bruna Prates falando sobre telas na infância"
                    fill
                    quality={95}
                    sizes="(max-width: 1024px) 90vw, 42vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A1E38]/90 via-[#0A1E38]/10 to-[#0A1E38]/40" />

                  <div className="absolute left-5 right-5 top-5 flex items-center justify-between">
                    <span className="flex items-center gap-1.5 rounded-full bg-black/35 px-3 py-1.5 text-[11px] font-semibold text-white backdrop-blur-sm">
                      <InstagramIcon size={12} />
                      {siteConfig.instagram}
                    </span>
                  </div>

                  <button
                    onClick={handlePlay}
                    aria-label="Reproduzir vídeo"
                    className="group absolute inset-0 flex items-center justify-center"
                  >
                    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-[0_16px_40px_-10px_rgba(0,0,0,0.6)] transition-transform duration-300 group-hover:scale-110 sm:h-20 sm:w-20">
                      <Play size={26} className="ml-1 text-navy-dark" fill="currentColor" />
                    </span>
                  </button>

                  <div className="absolute inset-x-0 bottom-0 px-6 pb-6 pt-16">
                    <p className="max-w-md text-[16px] font-semibold leading-snug text-white sm:text-[19px]">
                      &ldquo;Seu filho passa muito tempo em frente às
                      telas?&rdquo;
                    </p>
                  </div>
                </>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
