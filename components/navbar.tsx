"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { navLinks, whatsappLink } from "@/lib/site-config";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("#inicio");
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleMobileNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    window.setTimeout(() => {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
      window.history.pushState(null, "", href);
    }, 350);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.querySelector(link.href))
      .filter(Boolean) as Element[];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled ? "py-0 sm:py-3" : "py-0 sm:py-6"
      )}
    >
      <div className="mx-auto max-w-[1640px] px-0 sm:px-6 lg:px-12 xl:px-16">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className={cn(
            "flex items-center justify-between px-4 transition-all duration-500 sm:rounded-full sm:px-6",
            scrolled
              ? "border-b border-white/60 bg-white/80 py-2.5 shadow-soft backdrop-blur-xl sm:border"
              : "border-b border-transparent bg-transparent py-3"
          )}
        >
          <a href="#inicio" className="flex items-center gap-2.5">
            <span className="relative -my-3 flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden">
              <Image
                src="/images/logo-bruna-icon.png"
                alt="Logo Bruna Prates"
                width={220}
                height={220}
                className={cn(
                  "h-full w-full object-contain transition-all duration-500",
                  !scrolled && "brightness-0 invert"
                )}
                style={{ transform: "translateY(9%)" }}
              />
            </span>
            <span
              className={cn(
                "text-[19px] transition-colors duration-500",
                scrolled ? "text-navy-dark" : "text-white"
              )}
              style={{ fontFamily: "var(--font-dm-serif)" }}
            >
              Bruna Prates
            </span>
          </a>

          <nav className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={cn(
                  "relative rounded-full px-4 py-2 text-[14.5px] font-semibold transition-colors duration-300",
                  scrolled
                    ? activeSection === link.href
                      ? "text-navy-dark"
                      : "text-navy-dark/75 hover:text-navy-dark"
                    : activeSection === link.href
                      ? "text-white"
                      : "text-white/90 hover:text-white"
                )}
              >
                {activeSection === link.href && (
                  <motion.span
                    layoutId="navbar-active"
                    className={cn(
                      "absolute inset-0 rounded-full",
                      scrolled ? "bg-beige" : "bg-white/15"
                    )}
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            ))}
          </nav>

          <div className="hidden lg:block">
            <Button
              variant={scrolled ? "primary" : "light"}
              className="px-6 py-3 text-[15px]"
              onClick={() => window.open(whatsappLink, "_blank")}
            >
              Falar com a Bruna
            </Button>
          </div>

          <button
            className={cn(
              "flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors duration-500 lg:hidden",
              scrolled ? "text-navy-dark" : "text-white"
            )}
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Abrir menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </motion.div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="mx-6 mt-2 max-h-[calc(100vh-6rem)] overflow-y-auto rounded-3xl border border-beige bg-white/95 shadow-soft-lg backdrop-blur-xl lg:hidden"
          >
            <nav className="flex flex-col gap-1 p-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleMobileNavClick(e, link.href)}
                  className="rounded-2xl px-4 py-3 text-[15px] font-medium text-navy-dark/80 transition-colors hover:bg-beige hover:text-navy-dark"
                >
                  {link.label}
                </a>
              ))}
              <Button
                variant="primary"
                className="mt-2 w-full py-3 text-[15px]"
                onClick={() => window.open(whatsappLink, "_blank")}
              >
                Falar com a Bruna
              </Button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
