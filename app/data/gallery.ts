export type GalleryImage = {
  src: string;
  alt: string;
  span?: "default" | "wide" | "big";
};

export const galleryImages: GalleryImage[] = [
  { src: "/img/structure_1.jpg", alt: "Ambiente da ÉLEVÉ", span: "big" },
  { src: "/img/structure_2.jpg", alt: "Ambiente da ÉLEVÉ", span: "wide" },
  { src: "/img/structure_3.jpg", alt: "Ambiente da ÉLEVÉ", span: "wide" },
  { src: "/img/structure_4.jpg", alt: "Ambiente da ÉLEVÉ" },
  { src: "/img/structure_5.jpg", alt: "Ambiente da ÉLEVÉ" },
  { src: "/img/structure_6.jpg", alt: "Ambiente da ÉLEVÉ", span: "wide" },
  { src: "/img/structure_7.jpg", alt: "Ambiente da ÉLEVÉ", span: "wide" },
  { src: "/img/structure_8.jpg", alt: "Ambiente da ÉLEVÉ", span: "wide" },
];

export const amenities = [
  "Recepção confortável e climatizada",
  "Salas individuais para procedimentos",
  "Equipamentos modernos",
  "Ambiente higienizado e organizado",
  "Atendimento com horário agendado",
  "Avaliação individual antes dos tratamentos",
];
