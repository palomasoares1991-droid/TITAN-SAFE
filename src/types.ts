export interface TechCard {
  id: string;
  title: string;
  description: string;
  iconName: string;
  category: "AI" | "Hardware" | "Safety" | "Connectivity";
}

export interface FloatingCard {
  id: string;
  label: string;
  value: string;
  status: "active" | "warning" | "stable";
  iconName: string;
}

export interface SOSStep {
  step: number;
  title: string;
  description: string;
  timeOffset: string;
  status: "idle" | "active" | "completed";
}

export interface Hotspot {
  id: string;
  title: string;
  description: string;
  x: number; // percentage from left
  y: number; // percentage from top
}

export const IMAGES = {
  hero: "/src/assets/images/titansafe_hero_1782242988005.jpg",
  hud: "/src/assets/images/titansafe_hud_1782243002552.jpg",
  sos: "/src/assets/images/titansafe_emergency_rescue_1782244628253.jpg",
  product: "/src/assets/images/titansafe_product_hud_1782244014432.jpg",
  dashboard: "/src/assets/images/titansafe_dashboard_1782243042944.jpg",
};
