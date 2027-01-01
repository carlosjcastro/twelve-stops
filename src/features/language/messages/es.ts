import type { Messages } from "@/features/language/messages/en";

export const es: Messages = {
  metadata: {
    title: "Doce paradas",
    description:
      "Un recorrido por las doce cosas que empecé en 2026, hayan salido bien o no",
  },
  navigation: {
    skipToContent: "Ir al contenido",
    changeLanguage: "Read in English",
  },
  home: {
    title: "Doce cosas que empecé en 2026",
    lead: "Algunas salieron bien, otras quedaron en el camino y unas pocas todavía están en marcha",
  },
  workshop: {
    title: "El taller de juguetes",
    lead: "Cada parada del camino es un juguete armado con piezas simples, y acá se revisa cada uno antes de salir",
    loading: "Armando el juguete",
    unavailable:
      "Este navegador no puede dibujar en 3D, así que acá va la descripción del juguete",
    robot:
      "Un robot verde azulado con ojos amarillos, dos luces en el pecho y una antena",
  },
  notFound: {
    title: "Esta parada no existe",
    text: "Puede que la dirección tenga un error o que la página haya cambiado de lugar",
    back: "Volver al camino",
  },
};
