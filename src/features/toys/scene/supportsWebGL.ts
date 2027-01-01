export function supportsWebGL(): boolean {
  return document.createElement("canvas").getContext("webgl2") !== null;
}
