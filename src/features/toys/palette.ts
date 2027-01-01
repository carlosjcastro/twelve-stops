export const palette = {
  cream: "#fff1dc",
  white: "#ffffff",
  yellow: "#ffc93c",
  orange: "#f08a3c",
  coral: "#e8623f",
  red: "#c8402f",
  pink: "#eb9fb4",
  plum: "#6d2c53",
  violet: "#8f7bb8",
  blue: "#4f8fc9",
  sky: "#a9dbe8",
  teal: "#0f7f86",
  green: "#5c9a5a",
  wood: "#a06c48",
  brown: "#6b4a34",
  gray: "#9aa3ad",
  dark: "#2b1026",
} as const;

export type PaletteColor = keyof typeof palette;

export const paletteColors = Object.keys(palette) as PaletteColor[];
