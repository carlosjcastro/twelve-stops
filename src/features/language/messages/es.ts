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
    choose: "Elegí un juguete",
    turn: "Girar el juguete",
    touch: "Tocar el juguete",
    loading: "Armando el juguete",
    unavailable: "El juguete no se puede dibujar en 3D acá, así que te contamos cómo es",
    toys: {
      robot: {
        name: "Robot",
        description:
          "Un robot verde azulado con ojos amarillos, una antena y dos luces en el pecho que se prenden al tocarlo",
      },
      shelf: {
        name: "Formas",
        description:
          "Un estante de madera con las ocho formas con las que se arma cada juguete, una caja, un cilindro, un vaso, un cono, una esfera, un disco, un anillo y una varilla",
      },
      table: {
        name: "Movimientos",
        description:
          "Una mesa con una lámpara que se prende, un molinete que gira, una planta que se balancea y una taza con vapor que sube",
      },
    },
  },
  notFound: {
    title: "Esta parada no existe",
    text: "Puede que la dirección tenga un error o que la página haya cambiado de lugar",
    back: "Volver al camino",
  },
};
