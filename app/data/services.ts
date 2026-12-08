import type { Service } from "../components/ServiceList";
import { asset } from "../lib/asset";

export const servicesData: Service[] = [
    {
      id: "limpeza-premium",
      title: "Limpeza de Pele Premium",
      description: "Tratamento facial profundo para remoção de impurezas, controle da oleosidade e melhora da textura da pele.",
      duration_min: "60",
      duration_max: "90",
      price: "R$180",
      icon: asset("/img/service_1.jpg")
    },
    {
      id: "radiofrequencia-facial",
      title: "Radiofrequência Facial",
      description: "Procedimento estético que utiliza energia térmica para estimular a produção de colágeno e auxiliar na melhora da firmeza da pele.",
      duration_min: "40",
      duration_max: "60",
      price: "R$250",
      icon: asset("/img/service_2.jpg")
    },
    {
      id: "hidratacao-facial",
      title: "Hidratação Facial Profunda",
      description: "Tratamento voltado à hidratação, revitalização e melhora da aparência da pele.",
      duration: "50",
      price: "R$160",
      icon: asset("/img/service_3.jpg")
    },
    {
      id: "drenagem-linfatica",
      title: "Drenagem Linfática",
      description: "Técnica de massagem que auxilia na circulação linfática e na redução de inchaços.",
      duration: "60",
      price: "R$150",
      icon: asset("/img/service_4.jpg")
    },
    {
      id: "tratamento-corporal",
      title: "Tratamento Corporal",
      description: "Protocolos personalizados voltados à melhora da aparência da pele e ao cuidado corporal.",
      duration: "Conforme protocolo",
      price: "R$220",
      icon: asset("/img/service_5.jpg")
    },
    {
      id: "peeling-quimico",
      title: "Peeling Químico",
      description: "Procedimento realizado mediante avaliação profissional, com foco na renovação da superfície da pele.",
      duration_min: "40",
      duration_max: "60",
      price: "R$200",
      icon: asset("/img/service_6.jpg")
    }
  ]