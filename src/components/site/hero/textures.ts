"use client";

import * as THREE from "three";

function canvas(width: number, height: number) {
  const element = document.createElement("canvas");
  element.width = width;
  element.height = height;
  return element;
}

function finish(element: HTMLCanvasElement) {
  const texture = new THREE.CanvasTexture(element);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function roundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
) {
  ctx.beginPath();
  ctx.roundRect(x, y, width, height, radius);
}

export function createScreenTexture() {
  const element = canvas(1024, 640);
  const ctx = element.getContext("2d");
  if (!ctx) return finish(element);

  const gradient = ctx.createLinearGradient(0, 0, 1024, 640);
  gradient.addColorStop(0, "#07101f");
  gradient.addColorStop(1, "#0b0720");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 1024, 640);

  ctx.fillStyle = "rgba(139,92,246,0.14)";
  ctx.beginPath();
  ctx.arc(880, 90, 260, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(56,189,248,0.08)";
  ctx.beginPath();
  ctx.arc(140, 560, 220, 0, Math.PI * 2);
  ctx.fill();

  // Window chrome
  ctx.fillStyle = "#0d1528";
  roundedRect(ctx, 0, 0, 1024, 58, 0);
  ctx.fill();
  ["#fb7185", "#fbbf24", "#34d399"].forEach((color, index) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(30 + index * 26, 29, 7, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.fillStyle = "rgba(226,232,240,0.5)";
  ctx.font = "500 18px monospace";
  ctx.fillText("vijay-narasingam / developer.ts", 120, 36);

  ctx.font = "500 21px monospace";
  const lines: Array<[number, string, string]> = [
    [96, "// full stack developer", "#64748b"],
    [142, "const vijay = {", "#c4b5fd"],
    [184, '  role: "Full Stack Developer",', "#e2e8f0"],
    [226, '  stack: ["React", "Next.js", "Node"],', "#93c5fd"],
    [268, '  database: "PostgreSQL",', "#86efac"],
    [310, '  location: "Tamil Nadu, India",', "#fcd34d"],
    [352, "  available: true,", "#f0abfc"],
    [394, "};", "#c4b5fd"],
    [448, "// building considered products", "#64748b"],
    [494, "export default vijay;", "#67e8f9"],
  ];

  for (const [y, text, color] of lines) {
    ctx.fillStyle = color;
    ctx.fillText(text, 64, y);
  }

  ctx.fillStyle = "rgba(56,189,248,0.9)";
  ctx.fillRect(64, 528, 12, 24);
  ctx.fillStyle = "rgba(148,163,184,0.35)";
  ctx.fillRect(82, 528, 9, 24);

  // Status bar
  ctx.fillStyle = "rgba(139,92,246,0.16)";
  ctx.fillRect(0, 592, 1024, 48);
  ctx.fillStyle = "rgba(226,232,240,0.6)";
  ctx.font = "500 17px monospace";
  ctx.fillText("● online", 28, 622);
  ctx.fillText("TypeScript  ·  UTF-8", 760, 622);

  return finish(element);
}

export function createPanelTexture() {
  const element = canvas(720, 480);
  const ctx = element.getContext("2d");
  if (!ctx) return finish(element);

  ctx.clearRect(0, 0, 720, 480);
  const gradient = ctx.createLinearGradient(0, 0, 720, 480);
  gradient.addColorStop(0, "rgba(18,24,58,0.96)");
  gradient.addColorStop(1, "rgba(8,11,28,0.9)");
  ctx.fillStyle = gradient;
  roundedRect(ctx, 8, 8, 704, 464, 34);
  ctx.fill();

  ctx.strokeStyle = "rgba(139,92,246,0.5)";
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = "rgba(167,139,250,0.16)";
  roundedRect(ctx, 40, 40, 250, 42, 21);
  ctx.fill();
  ctx.fillStyle = "#c4b5fd";
  ctx.font = "600 20px monospace";
  ctx.fillText("FULL STACK", 66, 68);

  ctx.fillStyle = "#f8fafc";
  ctx.font = "700 58px sans-serif";
  ctx.fillText("Developer", 40, 168);

  ctx.fillStyle = "rgba(226,232,240,0.62)";
  ctx.font = "400 24px sans-serif";
  ctx.fillText("Design-minded engineering", 40, 212);
  ctx.fillText("for the modern web.", 40, 248);

  const stats: Array<[string, string]> = [
    ["3+", "YEARS"],
    ["04", "PROJECTS"],
    ["26", "SKILLS"],
  ];

  stats.forEach(([value, label], index) => {
    const x = 40 + index * 218;
    ctx.fillStyle = "rgba(148,163,255,0.12)";
    roundedRect(ctx, x, 296, 190, 118, 22);
    ctx.fill();
    ctx.fillStyle = "#a5b4fc";
    ctx.font = "700 40px monospace";
    ctx.fillText(value, x + 22, 352);
    ctx.fillStyle = "rgba(226,232,240,0.5)";
    ctx.font = "500 16px monospace";
    ctx.fillText(label, x + 24, 388);
  });

  ctx.fillStyle = "rgba(56,189,248,0.8)";
  ctx.beginPath();
  ctx.arc(660, 62, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(226,232,240,0.45)";
  ctx.font = "500 16px monospace";
  ctx.fillText("LIVE", 622, 100);

  return finish(element);
}

export function createLogoTexture() {
  const element = canvas(512, 256);
  const ctx = element.getContext("2d");
  if (!ctx) return finish(element);

  ctx.clearRect(0, 0, 512, 256);
  const gradient = ctx.createLinearGradient(80, 40, 432, 216);
  gradient.addColorStop(0, "#a78bfa");
  gradient.addColorStop(0.55, "#818cf8");
  gradient.addColorStop(1, "#38bdf8");

  ctx.fillStyle = "rgba(139,92,246,0.14)";
  roundedRect(ctx, 76, 36, 360, 184, 48);
  ctx.fill();
  ctx.strokeStyle = "rgba(167,139,250,0.4)";
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = gradient;
  ctx.font = "800 126px monospace";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("VN", 256, 132);

  ctx.fillStyle = "rgba(226,232,240,0.55)";
  ctx.font = "500 19px monospace";
  ctx.fillText("FULL STACK DEVELOPER", 256, 206);

  return finish(element);
}

export function createKeyboardTexture() {
  const element = canvas(512, 320);
  const ctx = element.getContext("2d");
  if (!ctx) return finish(element);

  ctx.fillStyle = "#0a0f1e";
  ctx.fillRect(0, 0, 512, 320);
  ctx.fillStyle = "#111a31";
  roundedRect(ctx, 14, 14, 484, 292, 20);
  ctx.fill();

  for (let row = 0; row < 5; row += 1) {
    const keys = row === 4 ? 6 : 12;
    const keyWidth = row === 4 ? 66 : 32;
    const gap = 6;
    const total = keys * keyWidth + (keys - 1) * gap;
    const startX = (512 - total) / 2;
    for (let column = 0; column < keys; column += 1) {
      ctx.fillStyle = row === 4 ? "#1b2645" : "#18223c";
      roundedRect(ctx, startX + column * (keyWidth + gap), 30 + row * 52, keyWidth, 38, 7);
      ctx.fill();
      ctx.fillStyle = "rgba(148,163,255,0.16)";
      ctx.fillRect(startX + column * (keyWidth + gap) + 4, 32 + row * 52, keyWidth - 8, 2);
    }
  }

  ctx.fillStyle = "rgba(56,189,248,0.5)";
  ctx.fillRect(60, 286, 392, 3);

  return finish(element);
}

export function createFloorTexture() {
  const element = canvas(1024, 1024);
  const ctx = element.getContext("2d");
  if (!ctx) return finish(element);

  ctx.clearRect(0, 0, 1024, 1024);
  const gradient = ctx.createRadialGradient(512, 512, 40, 512, 512, 500);
  gradient.addColorStop(0, "rgba(79,70,229,0.36)");
  gradient.addColorStop(0.42, "rgba(49,46,129,0.2)");
  gradient.addColorStop(1, "rgba(5,6,15,0)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 1024, 1024);

  ctx.strokeStyle = "rgba(139,92,246,0.18)";
  ctx.lineWidth = 2;
  for (let radius = 120; radius < 500; radius += 76) {
    ctx.beginPath();
    ctx.arc(512, 512, radius, 0, Math.PI * 2);
    ctx.stroke();
  }

  return finish(element);
}
