import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Compass, Heart, Thermometer, User, Video, 
  AlertTriangle, Battery, ShieldAlert, Radio, Sparkles, 
  CheckCircle2, BellRing, Activity
} from "lucide-react";
import { IMAGES } from "../types";
import { useLanguage } from "../context/LanguageContext";

export default function ImmersiveHelmet() {
  const { language, t } = useLanguage();
  // Visor Simulation State
  // Modes: 'normal' | 'gas' | 'proximity' | 'sos'
  const [simulationMode, setSimulationMode] = useState<"normal" | "gas" | "proximity" | "sos">("normal");
  const [activeWidget, setActiveWidget] = useState<string | null>(null);

  // Widget information mapping (dynamically translated)
  const widgets = [
    {
      id: "gps",
      title: language === "en" ? "GPS Navigation & Tracking" : "Navegação e Rastreamento GPS",
      description: language === "en" 
        ? "Direct real-time 3D routing map overlays. Tracks location within 0.1m precision via multi-band LEO satellite constellations."
        : "Sobreposição de mapas de rota 3D em tempo real. Rastreia a localização com precisão de 0,1m via constelações de satélites LEO de banda múltipla.",
      icon: Compass,
      status: language === "en" ? "Stable Connection" : "Conexão Estável",
      color: "border-brand/40 text-brand",
    },
    {
      id: "vitals",
      title: language === "en" ? "Biometric Diagnostics" : "Diagnósticos Biométricos",
      description: language === "en"
        ? "Continuous tracking of Heart Rate (78 BPM) and Body Temp (36.7°C). AI detects fatigue, stress, dehydration, and anomalous cardiac rhythms."
        : "Rastreamento contínuo da frequência cardíaca (78 BPM) e temperatura corporal (36,7°C). A IA detecta fadiga, estresse, desidratação e ritmos cardíacos anômalos.",
      icon: Heart,
      status: language === "en" ? "Vitals Nominal" : "Sinais Vitais Nominais",
      color: "border-emerald-500/40 text-emerald-400",
    },
    {
      id: "assistant",
      title: language === "en" ? "Titan AI Assistant" : "Assistente de IA Titan",
      description: language === "en"
        ? "On-visor voice-guided copilot. Transcribes site checklists, alerts to procedural errors, and handles hand-free operations."
        : "Copiloto guiado por voz diretamente no visor. Transcreve listas de verificação do local, alerta para erros de procedimento e gerencia operações mãos-livres.",
      icon: Sparkles,
      status: language === "en" ? "AI Copilot Online" : "Copiloto de IA Online",
      color: "border-purple-500/40 text-purple-400",
    },
    {
      id: "video",
      title: language === "en" ? "5G Live Video Uplink" : "Uplink de Vídeo 5G ao Vivo",
      description: language === "en"
        ? "Hands-free video calling with site management or engineering experts. High-definition low-latency streaming."
        : "Chamada de vídeo mãos-livres com a gerência do local ou especialistas de engenharia. Transmissão em alta definição e baixíssima latência.",
      icon: Video,
      status: language === "en" ? "Call Ready" : "Chamada Pronta",
      color: "border-blue-500/40 text-blue-400",
    },
    {
      id: "safety",
      title: language === "en" ? "Machine Proximity Warning" : "Alerta de Proximidade de Máquinas",
      description: language === "en"
        ? "Uses Ultra-Wideband (UWB) and LiDAR to spot heavy machinery, cranes, or vehicles in blind spots, providing instant visual alerts."
        : "Usa banda ultralarga (UWB) e LiDAR para detectar maquinário pesado, guindastes ou veículos em pontos cegos, fornecendo alertas visivos imediatos.",
      icon: Radio,
      status: language === "en" ? "Scanning Radius" : "Escaneando Raio",
      color: "border-amber-500/40 text-amber-400",
    },
    {
      id: "gas",
      title: language === "en" ? "Atmospheric Gas Detection" : "Detecção de Gás Atmosférico",
      description: language === "en"
        ? "Solid-state sensors monitor Oxygen, Carbon Monoxide, and Hydrogen Sulfide. Triggers HUD alerts instantly if hazardous gas peaks."
        : "Sensores de estado sólido monitoram Oxigênio, Monóxido de Carbono e Sulfeto de Hidrogênio. Dispara alertas no HUD instantaneamente se o gás perigoso atingir o pico.",
      icon: ShieldAlert,
      status: language === "en" ? "Air Quality Excellent" : "Qualidade do Ar Excelente",
      color: "border-emerald-500/40 text-emerald-400",
    }
  ];

  return (
    <section 
      id="visor" 
      className="py-24 bg-titan-dark text-white relative overflow-hidden"
    >
      {/* HUD Hologram Scan Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(159,255,0,0.04)_0%,transparent_70%)] pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-mono text-xs font-bold text-brand uppercase tracking-widest block mb-3"
          >
            {t("hud.tag")}
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-display text-3xl md:text-5xl font-black tracking-tight mb-4"
          >
            {t("hud.title")}
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-white/60 text-base md:text-lg"
          >
            {t("hud.desc")}
          </motion.p>
        </div>

        {/* Visor Interface Simulation Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Side: Controller / Vision Pro Control Panel */}
          <div className="lg:col-span-4 flex flex-col gap-6 order-2 lg:order-1">
            <div className="dark-glass-effect p-6 rounded-3xl border border-white/10 shadow-2xl">
              <h3 className="font-display font-bold text-lg text-white mb-4 flex items-center gap-2">
                <Activity className="w-5 h-5 text-brand" />
                <span>{language === "en" ? "HUD Simulation Control" : "Controle de Simulação HUD"}</span>
              </h3>
              <p className="text-sm text-white/50 mb-6">
                {language === "en" 
                  ? "Click any scenario below to change the visor's alert feeds and simulate instant hazard-response actions."
                  : "Clique em qualquer cenário abaixo para alterar os alertas do visor e simular ações de resposta a perigos instantâneas."}
              </p>

              <div className="flex flex-col gap-3">
                {/* Normal Mode Button */}
                <button
                  onClick={() => {
                    setSimulationMode("normal");
                    setActiveWidget("gps");
                  }}
                  className={`w-full p-4 rounded-2xl border text-left flex items-center justify-between transition-all cursor-pointer ${
                    simulationMode === "normal"
                      ? "bg-brand/10 border-brand text-brand"
                      : "bg-white/5 border-white/5 text-white/80 hover:bg-white/10"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5" />
                    <span className="font-semibold text-sm">
                      {language === "en" ? "Nominal State (Normal)" : "Estado Nominal (Normal)"}
                    </span>
                  </div>
                  <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-white/10">
                    {language === "en" ? "Active" : "Ativo"}
                  </span>
                </button>

                {/* Gas Detection Mode Button */}
                <button
                  onClick={() => {
                    setSimulationMode("gas");
                    setActiveWidget("gas");
                  }}
                  className={`w-full p-4 rounded-2xl border text-left flex items-center justify-between transition-all cursor-pointer ${
                    simulationMode === "gas"
                      ? "bg-amber-500/10 border-amber-500 text-amber-400"
                      : "bg-white/5 border-white/5 text-white/80 hover:bg-white/10"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <ShieldAlert className="w-5 h-5" />
                    <span className="font-semibold text-sm">
                      {language === "en" ? "Hazardous Gas Alert" : "Alerta de Gás Perigoso"}
                    </span>
                  </div>
                  <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-amber-500/20 text-amber-400">
                    {language === "en" ? "Trigger" : "Disparar"}
                  </span>
                </button>

                {/* Proximity Warning Mode Button */}
                <button
                  onClick={() => {
                    setSimulationMode("proximity");
                    setActiveWidget("safety");
                  }}
                  className={`w-full p-4 rounded-2xl border text-left flex items-center justify-between transition-all cursor-pointer ${
                    simulationMode === "proximity"
                      ? "bg-orange-500/10 border-orange-500 text-orange-400"
                      : "bg-white/5 border-white/5 text-white/80 hover:bg-white/10"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Radio className="w-5 h-5" />
                    <span className="font-semibold text-sm">
                      {language === "en" ? "Proximity Warning (Crane)" : "Alerta de Proximidade (Guindaste)"}
                    </span>
                  </div>
                  <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-orange-500/20 text-orange-400">
                    {language === "en" ? "Trigger" : "Disparar"}
                  </span>
                </button>

                {/* SOS Emergency Mode Button */}
                <button
                  onClick={() => {
                    setSimulationMode("sos");
                    setActiveWidget("vitals");
                  }}
                  className={`w-full p-4 rounded-2xl border text-left flex items-center justify-between transition-all cursor-pointer ${
                    simulationMode === "sos"
                      ? "bg-rose-500/15 border-rose-500 text-rose-400"
                      : "bg-white/5 border-white/5 text-white/80 hover:bg-white/10"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="w-5 h-5 animate-pulse" />
                    <span className="font-semibold text-sm">
                      {language === "en" ? "Impact Detected & SOS" : "Impacto Detectado e SOS"}
                    </span>
                  </div>
                  <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-rose-500/20 text-rose-400 animate-pulse">
                    {language === "en" ? "Critical" : "Crítico"}
                  </span>
                </button>
              </div>
            </div>

            {/* Selected Technology Tooltip */}
            <div className="dark-glass-effect p-6 rounded-3xl border border-white/10 min-h-[160px]">
              {(() => {
                const widgetObj = widgets.find((w) => w.id === (activeWidget || "gps"));
                if (!widgetObj) return null;
                const WidgetIcon = widgetObj.icon;
                return (
                  <motion.div
                    key={widgetObj.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className="flex flex-col gap-2"
                  >
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 bg-white/10 rounded-lg text-brand">
                        <WidgetIcon className="w-4 h-4" />
                      </div>
                      <span className="text-xs uppercase font-bold tracking-wider text-white/50 font-mono">
                        {language === "en" ? "AR Core Integration" : "Integração do Núcleo AR"}
                      </span>
                    </div>
                    <h4 className="font-display font-extrabold text-white text-md">
                      {widgetObj.title}
                    </h4>
                    <p className="text-xs text-white/70 leading-relaxed">
                      {widgetObj.description}
                    </p>
                  </motion.div>
                );
              })()}
            </div>
          </div>

          {/* Right Side: Massive Holographic Visor Screen */}
          <div className="lg:col-span-8 flex flex-col gap-4 order-1 lg:order-2">
            
            {/* The Visor Screen Viewport */}
            <div className="relative w-full aspect-[16/10] bg-black rounded-[2rem] overflow-hidden border-2 border-white/10 shadow-3xl group" id="visor-hud-container">
              
              {/* Visor Image Background */}
              <img
                src={IMAGES.hud}
                alt="See Through The Future - Immersive Visor Hud View"
                className="w-full h-full object-cover select-none transition-all duration-700"
                style={{
                  filter: simulationMode === "sos" 
                    ? "brightness(0.65) saturate(1.2)" 
                    : simulationMode === "gas"
                      ? "brightness(0.7) sepia(0.15)"
                      : "brightness(0.9)",
                }}
                referrerPolicy="no-referrer"
              />

              {/* Holographic Visor Frame / Outer Boundary Glow */}
              <div className="absolute inset-0 border-[16px] border-black/35 rounded-[2rem] pointer-events-none" />

              {/* Dynamic HUD Grid Overlays (Framer Motion) */}
              <div className="absolute inset-0 p-6 flex flex-col justify-between pointer-events-none z-20">
                
                {/* TOP BAR: Signals, Battery, Time, SOS State */}
                <div className="flex justify-between items-start w-full">
                  <div className="flex items-center gap-3 bg-black/40 backdrop-blur-md px-4 py-2 rounded-xl border border-white/10">
                    <Radio className="w-4 h-4 text-brand" />
                    <span className="font-mono text-[10px] tracking-widest font-bold">
                      {language === "en" ? "5G LINK: ULTRA-SECURE" : "CONEXÃO 5G: ULTRA-SEGURA"}
                    </span>
                  </div>

                  {/* Mode specific dynamic center warning overlay */}
                  <AnimatePresence mode="wait">
                    {simulationMode === "gas" && (
                      <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.8, opacity: 0 }}
                        className="bg-amber-600/90 text-white backdrop-blur-md px-6 py-2.5 rounded-2xl border border-amber-400 flex items-center gap-3 animate-pulse pointer-events-auto"
                      >
                        <ShieldAlert className="w-5 h-5 text-white" />
                        <div className="flex flex-col">
                          <span className="font-mono text-[10px] font-black uppercase tracking-wider">
                            {language === "en" ? "TOXIC GAS DETECTED" : "GÁS TÓXICO DETECTADO"}
                          </span>
                          <span className="text-[12px] font-bold">
                            {language === "en" ? "H2S Level: 14 PPM - Evacuate Zone 4" : "Nível H2S: 14 PPM - Evacue a Zona 4"}
                          </span>
                        </div>
                      </motion.div>
                    )}

                    {simulationMode === "proximity" && (
                      <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.8, opacity: 0 }}
                        className="bg-orange-600/90 text-white backdrop-blur-md px-6 py-2.5 rounded-2xl border border-orange-400 flex items-center gap-3 animate-pulse pointer-events-auto"
                      >
                        <AlertTriangle className="w-5 h-5 text-white" />
                        <div className="flex flex-col">
                          <span className="font-mono text-[10px] font-black uppercase tracking-wider">
                            {language === "en" ? "PROXIMITY ALERT" : "ALERTA DE PROXIMIDADE"}
                          </span>
                          <span className="text-[12px] font-bold">
                            {language === "en" ? "Overhead Crane Approaching • 4 Meters" : "Guindaste de Carga se Aproximando • 4 Metros"}
                          </span>
                        </div>
                      </motion.div>
                    )}

                    {simulationMode === "sos" && (
                      <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.8, opacity: 0 }}
                        className="bg-red-600/95 text-white backdrop-blur-md px-6 py-3 rounded-2xl border border-red-400 flex items-center gap-3 animate-pulse pointer-events-auto"
                      >
                        <AlertTriangle className="w-6 h-6 text-white animate-bounce" />
                        <div className="flex flex-col">
                          <span className="font-mono text-[10px] font-black uppercase tracking-wider">
                            {language === "en" ? "CRITICAL IMPACT DETECTED" : "IMPACTO CRÍTICO DETECTADO"}
                          </span>
                          <span className="text-[12px] font-bold">
                            {language === "en" ? "Automatic SOS Triggered. Dispatching Emergency EMS." : "SOS Automático Disparado. Enviando Socorro Médico."}
                          </span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="flex items-center gap-4 bg-black/40 backdrop-blur-md px-4 py-2 rounded-xl border border-white/10">
                    <div className="flex items-center gap-1.5 text-emerald-400">
                      <Battery className="w-4 h-4" />
                      <span className="font-mono text-[11px] font-bold">89%</span>
                    </div>
                    <span className="text-white/40">|</span>
                    <span className="font-mono text-[11px] font-bold text-white/70">14:22 UTC</span>
                  </div>
                </div>

                {/* MIDDLE SECTION: First Person HUD overlays & Clicking points */}
                <div className="flex justify-between items-center w-full px-4">
                  {/* Left-side HUD components (Navigation, Vitals) */}
                  <div className="flex flex-col gap-3">
                    <button 
                      onClick={() => setActiveWidget("gps")}
                      className={`pointer-events-auto bg-black/50 backdrop-blur-md p-4 rounded-2xl border transition-all text-left max-w-[190px] cursor-pointer hover:bg-black/70 ${
                        activeWidget === "gps" ? "border-brand shadow-lg shadow-brand/10 scale-105" : "border-white/10"
                      }`}
                    >
                      <div className="flex items-center gap-2 mb-1.5 text-brand">
                        <Compass className="w-4 h-4" />
                        <span className="font-mono text-[9px] font-bold tracking-widest uppercase">
                          {language === "en" ? "GPS PATHFINDER" : "ROTAS GPS"}
                        </span>
                      </div>
                      <div className="text-[11px] font-extrabold text-white">ROUTE 7A • SITE B4</div>
                      <div className="text-[10px] text-white/60 font-mono mt-0.5">ETA: 14:36 | 230m</div>
                    </button>

                    <button 
                      onClick={() => setActiveWidget("vitals")}
                      className={`pointer-events-auto bg-black/50 backdrop-blur-md p-4 rounded-2xl border transition-all text-left max-w-[190px] cursor-pointer hover:bg-black/70 ${
                        activeWidget === "vitals" ? "border-brand shadow-lg shadow-brand/10 scale-105" : "border-white/10"
                      }`}
                    >
                      <div className="flex items-center gap-2 mb-1.5 text-red-500">
                        <Heart className="w-4 h-4 animate-pulse" />
                        <span className="font-mono text-[9px] font-bold tracking-widest uppercase">
                          {language === "en" ? "VITALS ENGINE" : "SINAIS VITAIS"}
                        </span>
                      </div>
                      <div className="flex justify-between gap-4">
                        <div>
                          <div className="text-[12px] font-black text-white">78 BPM</div>
                          <span className="text-[8px] uppercase font-mono text-white/50">
                            {language === "en" ? "Pulse Rate" : "Pulso"}
                          </span>
                        </div>
                        <div>
                          <div className="text-[12px] font-black text-white">36.7°C</div>
                          <span className="text-[8px] uppercase font-mono text-white/50">
                            {language === "en" ? "Body Temp" : "Temp"}
                          </span>
                        </div>
                      </div>
                    </button>
                  </div>

                  {/* Target Crosshairs in Center */}
                  <div className="relative flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full border border-brand/20 flex items-center justify-center animate-[spin_12s_linear_infinite]">
                      <div className="w-8 h-8 rounded-full border border-dashed border-brand/45" />
                    </div>
                    <div className="absolute w-2 h-2 bg-brand rounded-full shadow-brand/50 shadow-md" />
                  </div>

                  {/* Right-side HUD components (AI, Video Call, Gas Sensors) */}
                  <div className="flex flex-col gap-3">
                    <button 
                      onClick={() => setActiveWidget("assistant")}
                      className={`pointer-events-auto bg-black/50 backdrop-blur-md p-4 rounded-2xl border transition-all text-left max-w-[190px] cursor-pointer hover:bg-black/70 ${
                        activeWidget === "assistant" ? "border-brand shadow-lg shadow-brand/10 scale-105" : "border-white/10"
                      }`}
                    >
                      <div className="flex items-center gap-2 mb-1 text-purple-400">
                        <Sparkles className="w-4 h-4" />
                        <span className="font-mono text-[9px] font-bold tracking-widest uppercase">TITAN AI</span>
                      </div>
                      <p className="text-[10px] text-white/90 font-semibold leading-snug">
                        {language === "en" 
                          ? '"Secure harness and confirm beam placement"'
                          : '"Prenda o arnês e confirme o encaixe da viga"'}
                      </p>
                    </button>

                    <button 
                      onClick={() => setActiveWidget("video")}
                      className={`pointer-events-auto bg-black/50 backdrop-blur-md p-3 rounded-2xl border transition-all text-left max-w-[190px] cursor-pointer hover:bg-black/70 ${
                        activeWidget === "video" ? "border-brand shadow-lg shadow-brand/10 scale-105" : "border-white/10"
                      }`}
                    >
                      <div className="flex items-center gap-2 mb-1.5 text-blue-400">
                        <Video className="w-3.5 h-3.5" />
                        <span className="font-mono text-[9px] font-bold tracking-widest uppercase">
                          {language === "en" ? "SITE MANAGER" : "SUPERVISOR"}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-lg bg-white/20 overflow-hidden flex items-center justify-center border border-white/10">
                          <User className="w-4 h-4 text-white" />
                        </div>
                        <div className="flex flex-col">
                          <span className="text-[9px] font-black text-white leading-none">Eric J.</span>
                          <span className="text-[7px] text-emerald-400 font-bold font-mono">
                            {language === "en" ? "ON CALL" : "EM CHAMADA"}
                          </span>
                        </div>
                      </div>
                    </button>
                  </div>
                </div>

                {/* BOTTOM BAR: Environment & Coordinates */}
                <div className="flex justify-between items-end w-full">
                  <div className="flex flex-col bg-black/40 backdrop-blur-md px-4 py-2.5 rounded-xl border border-white/10">
                    <span className="font-mono text-[8px] text-white/40 font-bold tracking-widest">
                      {language === "en" ? "CURRENT LOCATION" : "COORDENADAS ATUAIS"}
                    </span>
                    <span className="font-mono text-[10px] font-bold text-white">37.7749° N, 122.4194° W</span>
                  </div>

                  <div className="flex gap-4">
                    <button
                      onClick={() => setActiveWidget("gas")}
                      className={`pointer-events-auto bg-black/50 backdrop-blur-md px-4 py-2.5 rounded-xl border flex items-center gap-2 transition-all cursor-pointer ${
                        activeWidget === "gas" ? "border-brand scale-105" : "border-white/10"
                      }`}
                    >
                      <ShieldAlert className="w-4 h-4 text-emerald-400" />
                      <div className="text-left">
                        <span className="block font-mono text-[8px] text-white/50 leading-none">
                          {language === "en" ? "AIR OXYGEN" : "OXIGÊNIO DO AR"}
                        </span>
                        <span className="font-mono text-[10px] font-black text-white">O2: 20.9%</span>
                      </div>
                    </button>

                    <button
                      onClick={() => setActiveWidget("safety")}
                      className={`pointer-events-auto bg-black/50 backdrop-blur-md px-4 py-2.5 rounded-xl border flex items-center gap-2 transition-all cursor-pointer ${
                        activeWidget === "safety" ? "border-brand scale-105" : "border-white/10"
                      }`}
                    >
                      <Radio className="w-4 h-4 text-amber-400" />
                      <div className="text-left">
                        <span className="block font-mono text-[8px] text-white/50 leading-none">
                          {language === "en" ? "PROXIMITY" : "PROXIMIDADE"}
                        </span>
                        <span className="font-mono text-[10px] font-black text-white">RADAR OK</span>
                      </div>
                    </button>
                  </div>
                </div>

              </div>

              {/* Visor Glare overlay (Vision Pro style glass reflections) */}
              <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/15 pointer-events-none select-none z-10 mix-blend-overlay" />
              <div className="absolute -inset-full bg-gradient-to-r from-transparent via-brand/5 to-transparent pointer-events-none skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-[2000ms]" />

            </div>

            {/* Simulated Voice Transcribe bar */}
            <div className="dark-glass-effect px-6 py-4 rounded-2xl border border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-2.5 h-2.5 rounded-full bg-brand animate-ping" />
                <span className="font-mono text-xs font-bold text-white/40">
                  {language === "en" ? "HUD VOICE CONTROL:" : "COMANDO DE VOZ HUD:"}
                </span>
                <span className="font-display font-medium text-xs text-white">
                  {simulationMode === "normal" && (language === "en" ? '"Show site blueprints on upper right panel"' : '"Mostrar plantas do local no painel superior direito"')}
                  {simulationMode === "gas" && (language === "en" ? '"Safety Protocol 4 activated. Oxygen level nominal, hydrogen sulfide gas identified."' : '"Protocolo de Segurança 4 ativado. Nível de oxigênio nominal, gás sulfeto de hidrogênio detectado."')}
                  {simulationMode === "proximity" && (language === "en" ? '"Crane 4 proximity alert verified. Pausing operations."' : '"Alerta de proximidade do guindaste 4 verificado. Operações suspensas."')}
                  {simulationMode === "sos" && (language === "en" ? '"ALERT: Incident detected. Initiating Emergency Protocol. Relaying vitals."' : '"ALERTA: Incidente detectado. Iniciando protocolo de emergência. Transmitindo dados vitais."')}
                </span>
              </div>
              <span className="text-[10px] uppercase font-mono bg-brand/10 text-brand px-2 py-0.5 rounded-full font-bold">
                {language === "en" ? "READY" : "PRONTO"}
              </span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
