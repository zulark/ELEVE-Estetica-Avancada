import { CrewProps } from "../components/CrewCard";
import { asset } from "../lib/asset";

export const CrewData: CrewProps[] = [
    {
        id: 1,
        name: "Dra. Mariana Costa",
        role: "Fundadora e especialista em estética facial",
        description: "Graduada em Biomedicina, com especialização em estética avançada. Atua há mais de 8 anos na área.",
        icon: asset("/img/crew_1.jpg")
    },

    {
        id: 2,
        name: "Camila Rodrigues",
        role: "Especialista em tratamentos corporais",
        description: "Atua com protocolos corporais personalizados, drenagem linfática e cuidados com a pele.",
        icon: asset("/img/crew_2.jpg")
    },

    {
        id: 3,
        name: "Juliana Martins",
        role: "Esteticista Facial",
        description: "Especializada em cuidados faciais, limpeza de pele e protocolos de revitalização.",
        icon: asset("/img/crew_3.jpg")
    },

    
]
