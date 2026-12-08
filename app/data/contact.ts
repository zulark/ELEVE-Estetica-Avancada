const whatsappNumber = "5541999992020";

export const contact = {
  phone: "(41) 3333-2020",
  whatsapp: "(41) 99999-2020",
  email: "contato@eleveestetica.com.br",
  instagram: "@eleve.estetica",
  address: "Rua Comendador Araújo, 731",
  district: "Batel, Curitiba – PR",
};

export function whatsappLink(message = "Olá! Gostaria de agendar uma avaliação.") {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}
