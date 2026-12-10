export type FinishKey = "original" | "walnut" | "white" | "black" | "steel";

export type Finish = {
  label: string;
  swatch: string;
  color: string;
  keepTexture: boolean;
  roughness?: number;
  metalness?: number;
};

export const FINISHES: Record<FinishKey, Finish> = {
  original: { label: "Original", swatch: "#c69c6d", color: "#ffffff", keepTexture: true },
  walnut: { label: "Walnut", swatch: "#6b4226", color: "#8a5a3c", keepTexture: true, roughness: 0.7 },
  white: { label: "White", swatch: "#f4f4f4", color: "#f2f2f2", keepTexture: false, roughness: 0.5, metalness: 0 },
  black: { label: "Matte black", swatch: "#1f1f1f", color: "#222222", keepTexture: false, roughness: 0.9, metalness: 0 },
  steel: { label: "Steel", swatch: "#aeb3ba", color: "#b8bcc2", keepTexture: false, roughness: 0.3, metalness: 1 },
};

export const COVER_COLORS = [
  { name: "Original", hex: "#ffffff" },
  { name: "Red", hex: "#c0392b" },
  { name: "Navy", hex: "#2c3e50" },
  { name: "Green", hex: "#27ae60" },
  { name: "Mustard", hex: "#f1c40f" },
  { name: "Purple", hex: "#8e44ad" },
];

export const formatTitle = (name: string) =>
  name.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
