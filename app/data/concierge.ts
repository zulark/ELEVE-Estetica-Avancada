export type Option = {
  label: string;
  next?: string;
  service?: string;
};

export type Step = {
  id: string;
  messages: string[];
  options: Option[];
};

export const steps: Record<string, Step> = {
  start: {
    id: "start",
    messages: [
      "Oi! Eu sou a concierge virtual da ÉLEVÉ.",
      "Em três perguntas rápidas eu te indico o tratamento que mais combina com você. O que você gostaria de cuidar hoje?",
    ],
    options: [
      { label: "Meu rosto", next: "face" },
      { label: "Meu corpo", next: "body" },
      { label: "Ainda não sei", next: "history", service: "avaliacao" },
    ],
  },
  face: {
    id: "face",
    messages: ["Ótima escolha. E o que mais te incomoda na pele hoje?"],
    options: [
      { label: "Acne e oleosidade", next: "history", service: "limpeza-premium" },
      { label: "Manchas e textura irregular", next: "history", service: "peeling-quimico" },
      { label: "Flacidez e linhas finas", next: "history", service: "radiofrequencia-facial" },
      { label: "Pele opaca ou ressecada", next: "history", service: "hidratacao-facial" },
    ],
  },
  body: {
    id: "body",
    messages: ["Entendi. Qual é o seu principal objetivo?"],
    options: [
      { label: "Diminuir inchaço e retenção", next: "history", service: "drenagem-linfatica" },
      { label: "Firmeza e textura da pele", next: "history", service: "tratamento-corporal" },
    ],
  },
  history: {
    id: "history",
    messages: ["Última pergunta: você já fez algum tratamento estético antes?"],
    options: [
      { label: "Já fiz, sim", next: "result" },
      { label: "Seria a primeira vez", next: "result" },
    ],
  },
};
