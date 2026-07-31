export const siteConfig = {
  name: "Bruna Prates",
  role: "Terapeuta Ocupacional",
  crto: "CRTO 00000",
  whatsappNumber: "557791507102",
  whatsappMessage:
    "Olá, Bruna! Vi seu site e gostaria de agendar uma avaliação de Terapia Ocupacional.",
  email: "contato@drabrunaprates.com.br",
  instagram: "@futurato_brunaprates",
  address: {
    line1: "Av. T-2, 471 - St. Bueno",
    line2: "Edifício Focus Business Center",
    city: "Goiânia - GO, 74210-005",
  },
};

export const whatsappLink = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
  siteConfig.whatsappMessage
)}`;

export const navLinks = [
  { label: "Início", href: "#inicio" },
  { label: "Sobre", href: "#sobre" },
  { label: "Especialidades", href: "#especialidades" },
  { label: "Depoimentos", href: "#depoimentos" },
  { label: "Contato", href: "#contato" },
];
