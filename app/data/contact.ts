const whatsappNumber = "5541999999999";

export const contact = {
  phone: "(41) 3333-3333",
  phoneHref: "tel:+554133333333",
  whatsapp: "(41) 99999-9999",
  email: "contato@eleveestetica.com.br",
  instagram: "@eleve.estetica",
  instagramUrl: "https://instagram.com/eleve.estetica",
  address: "Rua Comendador Araújo, 731",
  district: "Batel, Curitiba – PR",
  mapEmbed: "https://www.google.com/maps?q=Rua+Comendador+Ara%C3%BAjo+731+Batel+Curitiba&z=16&output=embed",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=Rua+Comendador+Ara%C3%BAjo+731+Batel+Curitiba",
};

export const openingHours = [
  { days: "Segunda a sexta", hours: "09h às 19h" },
  { days: "Sábado", hours: "09h às 14h" },
  { days: "Domingo", hours: "Fechado" },
];

export function whatsappLink(message = "Olá! Gostaria de agendar uma avaliação.") {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}
