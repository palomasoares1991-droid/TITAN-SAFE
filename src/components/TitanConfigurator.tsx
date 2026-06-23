import React, { useState, useTransition } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Sliders, Shield, Check, Info, AlertCircle, 
  Cpu, Camera, Radio, Wind, Plus, Trash2, 
  RefreshCw, DollarSign, Battery, Weight, HelpCircle
} from "lucide-react";
import { IMAGES } from "../types";
import { useLanguage } from "../context/LanguageContext";

interface ModuleConfig {
  id: string;
  name: string;
  category: string;
  icon: any;
  defaultPosition: "front" | "left" | "right" | "top";
  allowedPositions: ("front" | "left" | "right" | "top")[];
  weightG: number;
  powerDrawW: number;
  priceUSD: number;
  description: string;
  x: string; // percentage from left
  y: string; // percentage from top
}

export default function TitanConfigurator() {
  const { language, t } = useLanguage();

  const [accentColor, setAccentColor] = useState({
    id: "lime",
    name: t("Titan Lime", "Verde Titan"),
    hex: "#9FFF00",
    glowClass: "shadow-[#9FFF00]/30",
    textClass: "text-[#9FFF00]",
    bgClass: "bg-[#9FFF00]",
    glowHex: "rgba(159, 255, 0, 0.45)",
    filterColor: "hue-rotate-0 saturate-100",
  });

  const colorPresets = [
    {
      id: "lime",
      name: t("Titan Lime", "Verde Titan"),
      hex: "#9FFF00",
      glowClass: "shadow-[#9FFF00]/30",
      textClass: "text-[#9FFF00]",
      bgClass: "bg-[#9FFF00]",
      glowHex: "rgba(159, 255, 0, 0.45)",
      filterColor: "hue-rotate-0 saturate-100",
    },
    {
      id: "blue",
      name: t("Cyber Blue", "Azul Cyber"),
      hex: "#00F3FF",
      glowClass: "shadow-[#00F3FF]/30",
      textClass: "text-[#00F3FF]",
      bgClass: "bg-[#00F3FF]",
      glowHex: "rgba(0, 243, 255, 0.45)",
      filterColor: "hue-rotate-[180deg] saturate-120",
    },
    {
      id: "orange",
      name: t("Phoenix Orange", "Laranja Fênix"),
      hex: "#FF6B00",
      glowClass: "shadow-[#FF6B00]/30",
      textClass: "text-[#FF6B00]",
      bgClass: "bg-[#FF6B00]",
      glowHex: "rgba(255, 107, 0, 0.45)",
      filterColor: "hue-rotate-[30deg] saturate-150",
    },
    {
      id: "red",
      name: t("Crimson Threat", "Vermelho Alerta"),
      hex: "#FF0055",
      glowClass: "shadow-[#FF0055]/30",
      textClass: "text-[#FF0055]",
      bgClass: "bg-[#FF0055]",
      glowHex: "rgba(255, 0, 85, 0.45)",
      filterColor: "hue-rotate-[120deg] saturate-130",
    },
    {
      id: "purple",
      name: t("Amethyst Pulse", "Roxo Pulsante"),
      hex: "#D800FF",
      glowClass: "shadow-[#D800FF]/30",
      textClass: "text-[#D800FF]",
      bgClass: "bg-[#D800FF]",
      glowHex: "rgba(216, 0, 255, 0.45)",
      filterColor: "hue-rotate-[240deg] saturate-120",
    }
  ];

  // Configurable modular slots on the helmet
  const [activeModules, setActiveModules] = useState<Record<string, { position: "front" | "left" | "right" | "top"; mounted: boolean }>>({
    camera: { position: "front", mounted: true },
    lidar: { position: "left", mounted: true },
    gps: { position: "top", mounted: true },
    cooling: { position: "right", mounted: true },
    sos: { position: "left", mounted: false },
  });

  const availableModules: ModuleConfig[] = [
    {
      id: "camera",
      name: t("4K Optical Vision Pod", "Módulo de Visão Óptica 4K"),
      category: t("Perception", "Percepção"),
      icon: Camera,
      defaultPosition: "front",
      allowedPositions: ["front", "top"],
      weightG: 120,
      powerDrawW: 1.2,
      priceUSD: 180,
      description: t("Low-light 4K video feeds with native computer vision hazard detection.", "Vídeo 4K em baixa luminosidade com IA integrada de detecção de perigos."),
      x: "48%",
      y: "28%",
    },
    {
      id: "lidar",
      name: t("UWB LiDAR Scanner", "Scanner LiDAR Banda Larga (UWB)"),
      category: t("Proximity Alert", "Alerta de Proximidade"),
      icon: Radio,
      defaultPosition: "left",
      allowedPositions: ["left", "right"],
      weightG: 95,
      powerDrawW: 0.8,
      priceUSD: 220,
      description: t("Maps blind spots, tracks surrounding machinery, and measures elevation structures.", "Mapeia pontos cegos, rastreia máquinas e avalia elevações estruturais."),
      x: "35%",
      y: "75%",
    },
    {
      id: "gps",
      name: t("Multi-Band GNSS Antenna", "Antena GNSS Banda Múltipla"),
      category: t("Geolocalization", "Geolocalização"),
      icon: Sliders,
      defaultPosition: "top",
      allowedPositions: ["top", "right"],
      weightG: 45,
      powerDrawW: 0.3,
      priceUSD: 110,
      description: t("Schedules high-accuracy sub-meter tracking and coordinate uploads.", "Permite rastreamento de altíssima precisão e envio de coordenadas."),
      x: "70%",
      y: "35%",
    },
    {
      id: "cooling",
      name: t("Active Vent Impeller", "Exaustor de Ventilação Ativo"),
      category: t("Thermoregulation", "Termorregulação"),
      icon: Wind,
      defaultPosition: "right",
      allowedPositions: ["right", "top"],
      weightG: 80,
      powerDrawW: 0.6,
      priceUSD: 95,
      description: t("Dual micro brushless fans active on dynamic high humiture environments.", "Duas microventoinhas para circulação de ar em climas quentes e úmidos."),
      x: "55%",
      y: "14%",
    },
    {
      id: "sos",
      name: t("Mechanical SOS Module", "Módulo de SOS Mecânico"),
      category: t("Emergency System", "Sistema de Emergência"),
      icon: Shield,
      defaultPosition: "left",
      allowedPositions: ["left", "right"],
      weightG: 30,
      powerDrawW: 0.1,
      priceUSD: 65,
      description: t("Glove-friendly physical alert override linked to a backup power circuit.", "Botão físico de emergência fácil de apertar com luvas, ligado a circuito reserva."),
      x: "40%",
      y: "85%",
    }
  ];

  const handleToggleModule = (moduleId: string) => {
    setActiveModules(prev => ({
      ...prev,
      [moduleId]: {
        ...prev[moduleId],
        mounted: !prev[moduleId].mounted
      }
    }));
  };

  const handleChangePosition = (moduleId: string, newPos: "front" | "left" | "right" | "top") => {
    setActiveModules(prev => ({
      ...prev,
      [moduleId]: {
        ...prev[moduleId],
        position: newPos
      }
    }));
  };

  const handleResetConfig = () => {
    setAccentColor(colorPresets[0]);
    setActiveModules({
      camera: { position: "front", mounted: true },
      lidar: { position: "left", mounted: true },
      gps: { position: "top", mounted: true },
      cooling: { position: "right", mounted: true },
      sos: { position: "left", mounted: false },
    });
  };

  // Dynamically calculate build specifications
  const basePrice = 450; // Helmet carbon chassis base price
  const baseWeight = 780; // grams
  const basePowerDraw = 0.2; // W for core systems

  const totalModulesMounted = Object.keys(activeModules).filter(id => activeModules[id].mounted);
  
  const totalPrice = basePrice + totalModulesMounted.reduce((acc, id) => {
    const mod = availableModules.find(m => m.id === id);
    return acc + (mod ? mod.priceUSD : 0);
  }, 0);

  const totalWeight = baseWeight + totalModulesMounted.reduce((acc, id) => {
    const mod = availableModules.find(m => m.id === id);
    return acc + (mod ? mod.weightG : 0);
  }, 0);

  const totalPowerDraw = basePowerDraw + totalModulesMounted.reduce((acc, id) => {
    const mod = availableModules.find(m => m.id === id);
    return acc + (mod ? mod.powerDrawW : 0);
  }, 0);

  // 12Ah high density battery estimate
  const estimatedBatteryLife = (12000 * 3.7 / 1000) / totalPowerDraw; // in hours

  return (
    <section 
      id="configurator" 
      className="py-24 bg-[#EDEEF5] relative overflow-hidden"
    >
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#e2e5f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e5f0_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-60" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs font-bold text-titan-dark/50 uppercase tracking-widest block mb-2">
            {t("Interactive Studio", "Estúdio Interativo")}
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-black tracking-tight text-titan-dark mb-4">
            {t("TitanSafe X Customizer", "Personalizador TitanSafe X")}
          </h2>
          <p className="text-titan-text/70 text-sm md:text-base">
            {t("Configure your enterprise helmet build in real-time. Choose your high-visibility glowing LED profile, toggle specialized sensory modules, and adapt positions to fit your crew's roles perfectly.", "Monte seu capacete industrial em tempo real. Escolha perfis de cores LED de alta visibilidade, ative sensores modulares e altere posições de montagem para suas equipes.")}
          </p>
        </div>

        {/* Studio Workspace Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Interactive Helmet Preview Stage (lg:col-span-7) */}
          <div className="lg:col-span-7 bg-white rounded-[2.5rem] border border-titan-dark/5 p-6 shadow-sm flex flex-col items-center justify-between min-h-[500px] md:min-h-[580px] relative">
            
            {/* Upper Status indicators */}
            <div className="w-full flex justify-between items-center z-10">
              <div className="flex items-center gap-2 bg-titan-dark/5 border border-titan-dark/5 rounded-full px-3 py-1 text-[10px] font-mono font-extrabold text-titan-dark uppercase">
                <span className="w-2 h-2 rounded-full bg-brand animate-pulse" />
                <span>{t("3D Render Engine Active", "Motor 3D Ativo")}</span>
              </div>
              <button 
                onClick={handleResetConfig}
                className="flex items-center gap-1 text-[10px] uppercase font-mono font-bold text-titan-text/55 hover:text-titan-dark transition-colors cursor-pointer"
              >
                <RefreshCw className="w-3 h-3" />
                <span>{t("Reset Build", "Resetar Projeto")}</span>
              </button>
            </div>

            {/* Simulated Helmet Image Container */}
            <div className="relative w-full max-w-[420px] aspect-square flex items-center justify-center my-6">
              
              {/* Dynamic light rays pointing to the helmet */}
              <div 
                className="absolute w-[300px] h-[300px] rounded-full blur-[80px] transition-all duration-500 pointer-events-none opacity-40" 
                style={{ backgroundColor: accentColor.hex }}
              />

              {/* Base Helmet Image */}
              <img
                src={IMAGES.product}
                alt="TitanSafe X Configurator Base"
                className="w-full h-full object-contain select-none z-10 filter drop-shadow-[0_15px_30px_rgba(18,20,28,0.15)] transition-all duration-500"
                referrerPolicy="no-referrer"
              />

              {/* Decorative dynamic glows on accent channels */}
              <svg 
                className="absolute inset-0 w-full h-full pointer-events-none z-20" 
                viewBox="0 0 500 500"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Accent glow stripes corresponding to colors */}
                <motion.path 
                  d="M180,310 Q250,335 320,310" 
                  fill="none" 
                  stroke={accentColor.hex} 
                  strokeWidth="4" 
                  strokeLinecap="round"
                  className="opacity-95"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.8 }}
                  style={{
                    filter: `drop-shadow(0 0 8px ${accentColor.hex})`
                  }}
                />
                
                {/* Dynamic holographic visor line representing color filter */}
                <motion.path 
                  d="M170,260 Q250,285 330,260 L320,295 Q250,315 180,295 Z" 
                  fill={accentColor.hex} 
                  fillOpacity="0.08" 
                  stroke={accentColor.hex} 
                  strokeWidth="1"
                  style={{
                    filter: `drop-shadow(0 0 4px ${accentColor.hex})`
                  }}
                />
              </svg>

              {/* Render dynamic module nodes if mounted on correct coordinates */}
              <AnimatePresence>
                {availableModules.map((module) => {
                  const state = activeModules[module.id];
                  if (!state || !state.mounted) return null;
                  
                  return (
                    <motion.div
                      key={`preview-mod-${module.id}`}
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      className="absolute z-30 pointer-events-none"
                      style={{ left: module.x, top: module.y }}
                    >
                      <div 
                        className="w-7 h-7 rounded-full flex items-center justify-center text-white border text-[10px] font-bold shadow-md relative"
                        style={{
                          backgroundColor: "#12141C",
                          borderColor: accentColor.hex,
                          boxShadow: `0 0 12px ${accentColor.glowHex}`
                        }}
                      >
                        <module.icon className="w-3.5 h-3.5" style={{ color: accentColor.hex }} />
                        
                        {/* Dynamic position indicator */}
                        <span className="absolute -top-1.5 -right-1.5 bg-brand text-titan-dark text-[7px] px-1 rounded-full font-black font-mono leading-none border border-titan-dark/10">
                          {state.position.toUpperCase()}
                        </span>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>

            </div>

            {/* Color accent switch row */}
            <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-4 mt-4 pt-4 border-t border-titan-dark/5 z-10">
              <div className="text-left">
                <span className="block text-[9px] font-mono font-bold uppercase text-titan-text/45">
                  {t("VISUAL SIGNATURE PROFILE", "PERFIL DE ASSINATURA VISUAL")}
                </span>
                <span className="font-display font-black text-sm text-titan-dark">
                  {t("LED Preset:", "Predefinição LED:")} <span style={{ color: accentColor.hex }}>{accentColor.name}</span>
                </span>
              </div>

              <div className="flex gap-2.5">
                {colorPresets.map((preset) => {
                  const isSelected = preset.id === accentColor.id;
                  return (
                    <button
                      key={preset.id}
                      onClick={() => setAccentColor(preset)}
                      className="relative w-8 h-8 rounded-full border-2 cursor-pointer flex items-center justify-center transition-all hover:scale-105"
                      style={{ 
                        backgroundColor: preset.hex,
                        borderColor: isSelected ? "#12141C" : "transparent"
                      }}
                      title={preset.name}
                    >
                      {isSelected && (
                        <Check className="w-4 h-4 text-titan-dark font-extrabold stroke-[3px]" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Configuration Panel & Specifications Summary (lg:col-span-5) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* Live stats summary */}
            <div className="bg-titan-dark text-white rounded-3xl p-6 border border-white/5 shadow-lg relative overflow-hidden">
              <div className="absolute top-[-20%] right-[-10%] w-48 h-48 bg-brand/5 rounded-full blur-[40px] pointer-events-none" />
              
              <h3 className="font-display font-black text-md text-white mb-4 flex items-center justify-between">
                <span>{t("Enterprise Build Invoice", "Orçamento de Customização")}</span>
                <span className="text-[10px] font-mono bg-brand text-titan-dark font-extrabold px-2.5 py-0.5 rounded-full">
                  Config ID: TSX-{totalModulesMounted.length}-{accentColor.id.toUpperCase()}
                </span>
              </h3>

              <div className="grid grid-cols-2 gap-4 mb-4">
                
                {/* Total Price */}
                <div className="bg-white/5 border border-white/5 p-3 rounded-2xl">
                  <div className="flex items-center gap-1.5 text-white/50 text-[10px] uppercase font-mono font-bold mb-1">
                    <DollarSign className="w-3 h-3 text-brand" />
                    <span>{t("Unit Price", "Preço Unitário")}</span>
                  </div>
                  <div className="text-xl font-black text-white">
                    ${totalPrice} USD
                  </div>
                </div>

                {/* Battery Hours */}
                <div className="bg-white/5 border border-white/5 p-3 rounded-2xl">
                  <div className="flex items-center gap-1.5 text-white/50 text-[10px] uppercase font-mono font-bold mb-1">
                    <Battery className="w-3 h-3 text-emerald-400" />
                    <span>{t("Est. Runtime", "Duração da Bateria")}</span>
                  </div>
                  <div className="text-xl font-black text-white">
                    {estimatedBatteryLife.toFixed(1)} {t("Hrs", "Horas")}
                  </div>
                </div>

                {/* Weight */}
                <div className="bg-white/5 border border-white/5 p-3 rounded-2xl">
                  <div className="flex items-center gap-1.5 text-white/50 text-[10px] uppercase font-mono font-bold mb-1">
                    <Weight className="w-3 h-3 text-cyan-400" />
                    <span>{t("Total Weight", "Peso Total")}</span>
                  </div>
                  <div className="text-xl font-black text-white">
                    {totalWeight} g
                  </div>
                </div>

                {/* Power Draw */}
                <div className="bg-white/5 border border-white/5 p-3 rounded-2xl">
                  <div className="flex items-center gap-1.5 text-white/50 text-[10px] uppercase font-mono font-bold mb-1">
                    <Cpu className="w-3 h-3 text-purple-400" />
                    <span>{t("Power Load", "Carga Energética")}</span>
                  </div>
                  <div className="text-xl font-black text-white">
                    {totalPowerDraw.toFixed(1)} W
                  </div>
                </div>

              </div>

              {/* Prompt warning for weight safety */}
              {totalWeight > 1050 && (
                <div className="flex items-start gap-2 bg-amber-500/10 border border-amber-500/20 rounded-xl p-2.5 text-[10px] font-medium leading-relaxed text-amber-300">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>
                    {t(
                      "Warning: Total build weight exceeds 1050g. Extended shifts may cause minor neck fatigue. Reconsider dismounting secondary sensors.",
                      "Alerta: O peso do capacete ultrapassou 1050g. Turnos estendidos podem causar fadiga muscular. Considere remover sensores secundários."
                    )}
                  </span>
                </div>
              )}
            </div>

            {/* Module selection & alignment drawer */}
            <div className="bg-white rounded-3xl p-6 border border-titan-dark/5 shadow-sm">
              <h3 className="font-display font-extrabold text-md text-titan-dark mb-4 flex items-center justify-between">
                <span>{t("Configure Hardware Modules", "Configurar Módulos de Hardware")}</span>
                <Sliders className="w-4 h-4 text-titan-dark" />
              </h3>

              <div className="flex flex-col gap-3">
                {availableModules.map((module) => {
                  const state = activeModules[module.id];
                  const isMounted = state ? state.mounted : false;
                  const currentPos = state ? state.position : module.defaultPosition;

                  return (
                    <div 
                      key={module.id} 
                      className="border border-titan-dark/5 rounded-2xl p-4 flex flex-col gap-3 hover:bg-titan-bg/10 transition-colors"
                    >
                      {/* Header row with Mount toggle */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-titan-dark/5 rounded-lg text-titan-dark">
                            <module.icon className="w-4 h-4" />
                          </div>
                          <div>
                            <h4 className="font-display font-bold text-xs text-titan-dark leading-tight">
                              {module.name}
                            </h4>
                            <span className="text-[9px] font-mono text-titan-text/50 uppercase">
                              {module.category} • +${module.priceUSD}
                            </span>
                          </div>
                        </div>

                        {/* Mount Toggle Button */}
                        <button
                          onClick={() => handleToggleModule(module.id)}
                          className={`px-3 py-1.5 rounded-xl text-[10px] font-black uppercase font-mono tracking-wider transition-all cursor-pointer ${
                            isMounted 
                              ? "bg-rose-500/10 hover:bg-rose-500 text-rose-500 hover:text-white" 
                              : "bg-titan-dark text-white hover:bg-black"
                          }`}
                        >
                          {isMounted ? t("Dismount", "Desmontar") : t("Mount", "Montar")}
                        </button>
                      </div>

                      {/* Info & Position Swap (Show only when mounted) */}
                      {isMounted && (
                        <div className="bg-titan-bg/30 p-2.5 rounded-xl border border-titan-dark/5 flex flex-col gap-2">
                          <p className="text-[10px] text-titan-text/60 leading-normal">
                            {module.description}
                          </p>
                          
                          {/* Position select row */}
                          <div className="flex items-center justify-between mt-1 pt-1.5 border-t border-titan-dark/5 text-[9px] font-mono">
                            <span className="text-titan-text/40 font-bold uppercase">{t("Mount Alignment:", "Alinhamento:")}</span>
                            <div className="flex gap-1">
                              {module.allowedPositions.map((pos) => {
                                const isPosActive = currentPos === pos;
                                return (
                                  <button
                                    key={pos}
                                    onClick={() => handleChangePosition(module.id, pos)}
                                    className={`px-2 py-0.5 rounded-md font-bold uppercase ${
                                      isPosActive 
                                        ? "bg-titan-dark text-white font-black" 
                                        : "bg-white/60 text-titan-text/40 hover:bg-white"
                                    }`}
                                  >
                                    {t(pos, pos)}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
