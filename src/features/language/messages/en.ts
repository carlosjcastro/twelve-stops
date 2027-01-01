export const en = {
  metadata: {
    title: "Twelve Stops",
    description:
      "A walk through the twelve things I started in 2026, whether they worked out or not",
  },
  navigation: {
    skipToContent: "Skip to the content",
    changeLanguage: "Leer en español",
  },
  home: {
    title: "Twelve things I started in 2026",
    lead: "Some of them worked out, others stayed on the road and a few are still on their way",
  },
  workshop: {
    title: "The toy workshop",
    lead: "Every stop on the road is a toy built from simple pieces, and this is where each one is checked before it goes out",
    choose: "Choose a toy",
    turn: "Turn the toy",
    touch: "Touch the toy",
    loading: "Building the toy",
    unavailable: "The toy can't be drawn in 3D here, so this is what it looks like",
    toys: {
      robot: {
        name: "Robot",
        description:
          "A teal robot with yellow eyes, an antenna and two lights on its chest that glow when it's touched",
      },
      shelf: {
        name: "Shapes",
        description:
          "A wooden shelf with the eight shapes every toy is built from, a box, a cylinder, a cup, a cone, a sphere, a disc, a ring and a bar",
      },
      table: {
        name: "Moves",
        description:
          "A table with a lamp that glows, a pinwheel that spins, a plant that sways and a cup with rising steam",
      },
    },
  },
  notFound: {
    title: "This stop doesn't exist",
    text: "The address may have a typo, or the page may have moved to another place",
    back: "Go back to the road",
  },
};

export type Messages = typeof en;
