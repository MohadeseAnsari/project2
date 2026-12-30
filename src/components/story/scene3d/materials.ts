import * as THREE from "three";

/** Token-mirrored colors for the 3D diorama (docs/phase-0/design-tokens.json). */
export const COLORS_3D = {
  white: "#FFFFFF",
  ink900: "#0E223D",
  ink700: "#33475F",
  ink600: "#5C6E84",
  ink300: "#CBD5E1",
  ink200: "#E2E8F0",
  ink100: "#F1F5FA",
  brand950: "#071528",
  brand900: "#0B213F",
  brand800: "#11335E",
  brand700: "#17477F",
  brand600: "#1F5FBF",
  brand500: "#2F74D8",
  brand400: "#5B97EB",
  brand200: "#BBD4F8",
  brand100: "#E4EEFC",
  brand50: "#F2F7FE",
  asiyab600: "#0A909D",
  asiyab500: "#18A9B5",
  asiyab200: "#B7E6EB",
  asiyab100: "#DDF4F6",
  asiyab50: "#F0FAFB",
  bejoor600: "#1A836A",
  bejoor500: "#2C9F84",
  bejoor200: "#B5E2D2",
  bejoor100: "#DFF3EC",
  bejoor50: "#F1FAF6",
  ravi600: "#6657CE",
  ravi500: "#8173E0",
  ravi200: "#D6D0F7",
  ravi100: "#ECE9FB",
  ravi50: "#F6F4FD",
  sepidar600: "#B7791F",
  sepidar500: "#D99A2E",
  sepidar200: "#F5DDB4",
  sepidar100: "#FBF0DC",
  sepidar50: "#FEF9F1",
} as const;

/**
 * Crisp Persian labels rendered to a canvas sprite texture.
 * (DOM/SVG labels drive the accessible fallback; the canvas is aria-hidden.)
 */
export function createLabelTexture(text: string): THREE.CanvasTexture {
  const scale = 2;
  const width = 512;
  const height = 144;
  const canvas = document.createElement("canvas");
  canvas.width = width * scale;
  canvas.height = height * scale;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.scale(scale, scale);
    const x = 16;
    const y = 34;
    const w = width - 32;
    const h = 76;
    const r = 38;
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
    ctx.fillStyle = "rgba(255, 255, 255, 0.95)";
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = "rgba(203, 213, 225, 0.95)";
    ctx.stroke();
    ctx.fillStyle = COLORS_3D.ink700;
    ctx.font = '600 50px "IRANSans", "Vazirmatn Variable", Tahoma, sans-serif';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    if ("direction" in ctx) {
      ctx.direction = "rtl";
    }
    ctx.fillText(text, width / 2, y + h / 2 + 2);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}
