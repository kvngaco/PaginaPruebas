export type SupportVariant = "cr" | "us-en" | "us-es";

export interface SupportPlan {
  id: "soporte-horas" | "soporte-contrato";
  name: string;
  summary: string;
  details: string[];
  cta: string;
  whatsappContext: string;
}

export interface SupportContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  plans: SupportPlan[];
}

export const supportContent: Record<SupportVariant, SupportContent> = {
  cr: {
    eyebrow: "Soporte técnico",
    title: "Soporte por horas o por contrato fijo.",
    subtitle:
      "Equipos, servidores, correo, redes y respaldos. Contratá solo las horas que necesitás o dejá un cupo reservado cada mes.",
    plans: [
      {
        id: "soporte-horas",
        name: "Por horas",
        summary: "Para un problema puntual o un trabajo específico.",
        details: [
          "Pagás las horas trabajadas, sin mensualidad",
          "Aprobás el estimado de horas antes de empezar",
          "Remoto, o presencial en el GAM",
        ],
        cta: "Cotizar por horas",
        whatsappContext: "Hola, vengo de su sitio. Quiero cotizar soporte técnico por horas.",
      },
      {
        id: "soporte-contrato",
        name: "Contrato fijo con horas limitadas",
        summary: "Para empresas que necesitan soporte todos los meses.",
        details: [
          "Mensualidad fija con un cupo de horas definido",
          "Servicios incluidos y límites por escrito en el contrato",
          "Las horas adicionales se cotizan y aprueban aparte",
        ],
        cta: "Cotizar un contrato",
        whatsappContext:
          "Hola, vengo de su sitio. Quiero cotizar un contrato fijo de soporte técnico con horas limitadas.",
      },
    ],
  },

  "us-en": {
    eyebrow: "IT support",
    title: "Technical support, hourly or on a fixed contract",
    subtitle:
      "Remote help with computers, servers, email, networks and backups. Pay for the hours you need, or reserve a set number every month.",
    plans: [
      {
        id: "soporte-horas",
        name: "Hourly support",
        summary: "For a one-time issue or a specific job.",
        details: [
          "Pay for the hours worked, with no monthly fee",
          "You approve the estimated hours before we start",
          "Remote support in English or Spanish",
        ],
        cta: "Get an hourly quote",
        whatsappContext: "Hi, I saw your US page. I'd like a quote for hourly IT support.",
      },
      {
        id: "soporte-contrato",
        name: "Fixed contract, limited hours",
        summary: "For businesses that need support every month.",
        details: [
          "Fixed monthly fee with a set number of hours",
          "Covered services and limits written into the contract",
          "Extra hours are quoted and approved separately",
        ],
        cta: "Get a contract quote",
        whatsappContext:
          "Hi, I saw your US page. I'd like a quote for a fixed monthly IT support contract with limited hours.",
      },
    ],
  },

  "us-es": {
    eyebrow: "Soporte técnico",
    title: "Soporte técnico por horas o por contrato fijo",
    subtitle:
      "Ayuda remota con computadoras, servidores, correo, redes y respaldos. Pagá las horas que necesitás o reservá un cupo cada mes.",
    plans: [
      {
        id: "soporte-horas",
        name: "Por horas",
        summary: "Para un problema puntual o un trabajo específico.",
        details: [
          "Pagás las horas trabajadas, sin mensualidad",
          "Aprobás el estimado de horas antes de empezar",
          "Soporte remoto en español o inglés",
        ],
        cta: "Cotizar por horas",
        whatsappContext:
          "Hola, vi su página para Estados Unidos. Quiero cotizar soporte técnico por horas.",
      },
      {
        id: "soporte-contrato",
        name: "Contrato fijo con horas limitadas",
        summary: "Para empresas que necesitan soporte todos los meses.",
        details: [
          "Mensualidad fija con un cupo de horas definido",
          "Servicios incluidos y límites por escrito en el contrato",
          "Las horas adicionales se cotizan y aprueban aparte",
        ],
        cta: "Cotizar un contrato",
        whatsappContext:
          "Hola, vi su página para Estados Unidos. Quiero cotizar un contrato fijo de soporte técnico con horas limitadas.",
      },
    ],
  },
};
