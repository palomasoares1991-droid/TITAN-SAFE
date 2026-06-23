import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ShieldCheck, Heart, Users, MapPin, AlertCircle, 
  Sparkles, FileText, Activity, Terminal, ShieldAlert,
  BatteryCharging, TrendingUp
} from "lucide-react";
import { IMAGES } from "../types";
import { useLanguage } from "../context/LanguageContext";

export default function MobileApp() {
  const [selectedWorker, setSelectedWorker] = useState("W01");
  const { language, t } = useLanguage();

  const workers = [
    {
      id: "W01",
      name: "Marcus Aurelius",
      role: t("Steel Welder • Site B4", "Soldador de Aço • Canteiro B4"),
      status: "nominal",
      bpm: "78 BPM",
      temp: "36.7°C",
      oxygen: "20.9%",
      battery: "92%",
      fatigue: t("Low", "Baixa"),
      lastAlert: t("None", "Nenhum"),
      location: t("Zone 3 (Elev: 45m)", "Zona 3 (Alt: 45m)"),
      aiInsight: t(
        "Vitals stable. Smart cooling system operating at low speed. Recommended attention state: High.",
        "Sinais vitais estáveis. Sistema de resfriamento inteligente operando em velocidade baixa. Nível de atenção recomendado: Alto."
      )
    },
    {
      id: "W02",
      name: "Sarah Jenkins",
      role: t("Crane Operator • Crane 4", "Operadora de Guindaste • Guindaste 4"),
      status: "warning",
      bpm: "102 BPM",
      temp: "37.5°C",
      oxygen: "20.8%",
      battery: "74%",
      fatigue: t("Medium", "Média"),
      lastAlert: t("Machinery Proximity Limit", "Limite de Proximidade de Máquina"),
      location: t("Zone 1 (Elev: 62m)", "Zona 1 (Alt: 62m)"),
      aiInsight: t(
        "Attention levels drooping slightly. Proximity alert issued for Crane 4 rotation path. Smart cooling increased to level 2.",
        "Níveis de atenção caindo levemente. Alerta de proximidade emitido para a rotação do Guindaste 4. Resfriamento inteligente aumentado para nível 2."
      )
    },
    {
      id: "W03",
      name: "Alex Carter",
      role: t("Concrete Pourer • Basement", "Mestre de Obras • Subsolo"),
      status: "hazard",
      bpm: "118 BPM",
      temp: "38.1°C",
      oxygen: "19.8%",
      battery: "48%",
      fatigue: t("Critical", "Crítica"),
      lastAlert: t("Gas Detected (CO)", "Gás Detectado (CO)"),
      location: t("Zone 4 (Elev: -12m)", "Zona 4 (Alt: -12m)"),
      aiInsight: t(
        "CO concentration approaching threshold limit (20 PPM). Immediate evacuation checklist dispatched to HUD. cooling maxed.",
        "Concentração de CO aproximando-se do limite tolerável (20 PPM). Lista de evacuação enviada ao HUD. Resfriamento configurado no máximo."
      )
    },
    {
      id: "W04",
      name: "Elena Rostova",
      role: t("Site Inspector • Sector A", "Inspetora da Obra • Setor A"),
      status: "nominal",
      bpm: "72 BPM",
      temp: "36.5°C",
      oxygen: "20.9%",
      battery: "96%",
      fatigue: t("Low", "Baixa"),
      lastAlert: t("None", "Nenhum"),
      location: t("Zone 2 (Elev: 10m)", "Zona 2 (Alt: 10m)"),
      aiInsight: t(
        "Optimal heart rate variability. Atmospheric conditions optimal. AI Assistant scanning checklist item #12.",
        "Variabilidade cardíaca ideal. Condições atmosféricas ótimas. Assistente de IA escaneando o item de checklist nº 12."
      )
    }
  ];

  const selectedWorkerData = workers.find((w) => w.id === selectedWorker) || workers[0];

  const activeAlerts = [
    { 
      time: "14:21:05", 
      worker: "Alex Carter", 
      msg: t("CO concentration alert - 22 PPM", "Alerta de concentração de CO - 22 PPM"), 
      type: "hazard" 
    },
    { 
      time: "14:18:42", 
      worker: "Sarah Jenkins", 
      msg: t("UWB proximity caution - Crane 4 rotation", "Alerta de proximidade UWB - Rotação do Guindaste 4"), 
      type: "warning" 
    },
    { 
      time: "13:54:12", 
      worker: "Elena Rostova", 
      msg: t("Inspection checklist item #12 complete", "Item de checklist de inspeção nº 12 concluído"), 
      type: "nominal" 
    }
  ];

  return (
    <section 
      id="command" 
      className="py-24 bg-[#EDEEF5] relative overflow-hidden"
    >
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#e2e5f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e5f0_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-50" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs font-bold text-titan-dark/50 uppercase tracking-widest block mb-2">
            {t("Central Safety Console", "Console Central de Segurança")}
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-black tracking-tight text-titan-dark mb-4">
            {t("SpaceX-Style Enterprise Dashboard", "Painel Corporativo Estilo SpaceX")}
          </h2>
          <p className="text-titan-text/70 text-base md:text-lg">
            {t(
              "Monitor entire industrial workforces from a single mission control command center. View active coordinates, real-time biometric metrics, active alerts, and AI insights.",
              "Monitore frentes de trabalho inteiras a partir de um centro de controle unificado. Visualize coordenadas, biometria em tempo real, alertas ativos e insights de IA."
            )}
          </p>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
          
          {/* LEFT SIDEBAR: Worker list (xl:col-span-4) */}
          <div className="xl:col-span-4 flex flex-col gap-4">
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-titan-dark/5 flex flex-col h-full">
              <h3 className="font-display font-extrabold text-md text-titan-dark mb-4 flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-brand bg-titan-dark p-1 rounded-lg" />
                  <span>{t("On-Site Personnel", "Pessoal no Canteiro")}</span>
                </span>
                <span className="text-[10px] uppercase font-mono font-bold bg-titan-dark/5 px-2 py-0.5 rounded-full text-titan-text/60">
                  {t("4 Active", "4 Ativos")}
                </span>
              </h3>

              <div className="flex flex-col gap-2.5">
                {workers.map((worker) => {
                  const isSelected = worker.id === selectedWorker;
                  return (
                    <button
                      key={worker.id}
                      onClick={() => setSelectedWorker(worker.id)}
                      className={`w-full p-4 rounded-2xl border text-left flex items-center justify-between transition-all cursor-pointer ${
                        isSelected
                          ? "bg-titan-dark text-white border-titan-dark shadow-md"
                          : "bg-titan-bg/30 border-titan-dark/5 hover:bg-white text-titan-text"
                      }`}
                    >
                      <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-2">
                          <span className="font-display font-bold text-sm">
                            {worker.name}
                          </span>
                          {worker.status === "nominal" && (
                            <span className="w-2 h-2 rounded-full bg-brand" />
                          )}
                          {worker.status === "warning" && (
                            <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                          )}
                          {worker.status === "hazard" && (
                            <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
                          )}
                        </div>
                        <span className={`text-[10px] font-medium ${isSelected ? "text-white/60" : "text-titan-text/50"}`}>
                          {worker.role}
                        </span>
                      </div>

                      <div className="flex flex-col items-end gap-1 font-mono text-[10px]">
                        <span className={`font-black ${isSelected ? "text-brand" : "text-titan-dark"}`}>
                          {worker.bpm}
                        </span>
                        <span className="opacity-60">{worker.location.split(" ")[0]}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* MAIN CENTER SCREEN: Live Visual & Vitals (xl:col-span-8) */}
          <div className="xl:col-span-8 flex flex-col gap-6">
            
            {/* Upper Grid Layout: Live Dashboard Viewer & Stats Panel */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
              
              {/* Center Screen: Dashboard visual mockup (md:col-span-7) */}
              <div className="md:col-span-7 bg-white rounded-3xl overflow-hidden border border-titan-dark/5 p-4 shadow-sm flex flex-col gap-3">
                <div className="flex items-center justify-between px-2">
                  <div className="flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-brand bg-titan-dark p-0.5 rounded" />
                    <span className="font-mono text-[10px] font-bold text-titan-dark/80 uppercase">
                      {t("Telemetry Stream // Site Map", "Fluxo de Telemetria // Mapa")}
                    </span>
                  </div>
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                </div>

                <div className="relative w-full aspect-[16/10] bg-titan-dark rounded-2xl overflow-hidden shadow-inner">
                  <img
                    src={IMAGES.dashboard}
                    alt="SpaceX style mission control safety dashboard visual"
                    className="w-full h-full object-cover select-none filter brightness-90 saturate-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-titan-dark/40 to-transparent pointer-events-none" />
                  
                  {/* Absolute positioning indicator showing active tracking coordinates overlay */}
                  <div className="absolute bottom-3 left-3 bg-titan-dark/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10 text-white font-mono text-[9px] flex flex-col gap-0.5">
                    <span className="text-white/40">{t("LOCK COORDINATES", "COORDENADAS FIXADAS")}</span>
                    <span className="font-bold text-brand">{selectedWorkerData.location}</span>
                  </div>
                </div>
              </div>

              {/* Stats Panel: Selected Worker Real-time Vitals (md:col-span-5) */}
              <div className="md:col-span-5 bg-white rounded-3xl p-6 border border-titan-dark/5 shadow-sm flex flex-col justify-between">
                
                {/* Header info */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] font-mono font-bold uppercase text-titan-text/50">
                      {t("Live Telemetries", "Telemetria em Tempo Real")}
                    </span>
                    <span className="text-[10px] font-mono bg-titan-dark text-white px-2 py-0.5 rounded">
                      ID: {selectedWorkerData.id}
                    </span>
                  </div>

                  <h4 className="font-display font-black text-lg text-titan-dark">
                    {selectedWorkerData.name}
                  </h4>
                  <p className="text-xs text-titan-text/60 font-medium mb-6">
                    {selectedWorkerData.role}
                  </p>
                </div>

                {/* Vitals Grid */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  
                  {/* Heart rate vitals box */}
                  <div className="bg-titan-bg/30 p-3 rounded-2xl border border-titan-dark/5 flex flex-col justify-between">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[9px] font-mono uppercase font-bold tracking-wider text-titan-text/50">{t("Heart Rate", "Frequência")}</span>
                      <Heart className="w-3.5 h-3.5 text-red-500 animate-pulse" />
                    </div>
                    <span className="text-md font-black text-titan-dark">{selectedWorkerData.bpm}</span>
                  </div>

                  {/* Body Temp box */}
                  <div className="bg-titan-bg/30 p-3 rounded-2xl border border-titan-dark/5 flex flex-col justify-between">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[9px] font-mono uppercase font-bold tracking-wider text-titan-text/50">{t("Body Temp", "Temperatura")}</span>
                      <TrendingUp className="w-3.5 h-3.5 text-amber-500" />
                    </div>
                    <span className="text-md font-black text-titan-dark">{selectedWorkerData.temp}</span>
                  </div>

                  {/* Gas detection O2 box */}
                  <div className="bg-titan-bg/30 p-3 rounded-2xl border border-titan-dark/5 flex flex-col justify-between">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[9px] font-mono uppercase font-bold tracking-wider text-titan-text/50">{t("Oxygen Level", "Nível de Oxigênio")}</span>
                      <ShieldCheck className="w-3.5 h-3.5 text-brand" />
                    </div>
                    <span className="text-md font-black text-titan-dark">{selectedWorkerData.oxygen}</span>
                  </div>

                  {/* Battery level box */}
                  <div className="bg-titan-bg/30 p-3 rounded-2xl border border-titan-dark/5 flex flex-col justify-between">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[9px] font-mono uppercase font-bold tracking-wider text-titan-text/50">{t("Helmet Battery", "Bateria")}</span>
                      <BatteryCharging className="w-3.5 h-3.5 text-blue-500" />
                    </div>
                    <span className="text-md font-black text-titan-dark">{selectedWorkerData.battery}</span>
                  </div>

                </div>

                {/* Bottom active fatigue status indicator */}
                <div className="flex items-center justify-between text-xs font-semibold text-titan-text/70">
                  <span>{t("Fatigue index:", "Índice de fadiga:")}</span>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase ${
                    selectedWorkerData.fatigue === "Low" || selectedWorkerData.fatigue === "Baixa"
                      ? "bg-brand/20 text-titan-dark border border-brand/30" 
                      : selectedWorkerData.fatigue === "Medium" || selectedWorkerData.fatigue === "Média"
                        ? "bg-amber-500/10 text-amber-500 border border-amber-500/20"
                        : "bg-red-500/10 text-red-500 border border-red-500/20 animate-pulse"
                  }`}>
                    {selectedWorkerData.fatigue}
                  </span>
                </div>

              </div>

            </div>

            {/* AI Insights & Active Site Logs Panel (Lower Horizontal section) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Titan AI Insights Widget */}
              <div className="bg-titan-dark text-white p-6 rounded-3xl shadow-lg relative overflow-hidden flex flex-col justify-between min-h-[160px]">
                <div className="absolute top-[-20%] right-[-10%] w-48 h-48 bg-brand/5 rounded-full blur-[40px] pointer-events-none" />
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles className="w-5 h-5 text-brand" />
                  <span className="font-mono text-[10px] tracking-widest font-bold uppercase text-white/50">{t("AI Copilot Analysis", "Análise do Copiloto de IA")}</span>
                </div>
                <p className="font-display font-medium text-xs text-white/90 leading-relaxed italic pr-6">
                  "{selectedWorkerData.aiInsight}"
                </p>
                <div className="flex items-center justify-between text-[9px] font-mono uppercase tracking-widest text-brand/80 font-bold mt-4 pt-3 border-t border-white/5">
                  <span>{t("Site B4 • Supervisor console", "Canteiro B4 • Console do Supervisor")}</span>
                  <span>v2.4 Live</span>
                </div>
              </div>

              {/* Safety Logs & Reports */}
              <div className="bg-white rounded-3xl p-6 border border-titan-dark/5 shadow-sm flex flex-col justify-between min-h-[160px]">
                <div className="flex items-center gap-2 mb-3">
                  <FileText className="w-5 h-5 text-titan-dark bg-brand p-1 rounded" />
                  <span className="font-mono text-[10px] tracking-widest font-bold uppercase text-titan-text/50">{t("Active Incident Feed", "Feed de Incidentes Ativos")}</span>
                </div>

                <div className="flex flex-col gap-2">
                  {activeAlerts.map((alert, idx) => (
                    <div key={idx} className="flex items-center justify-between text-[11px] py-1 border-b border-titan-dark/5 last:border-0">
                      <div className="flex items-center gap-2">
                        {alert.type === "hazard" ? (
                          <ShieldAlert className="w-3.5 h-3.5 text-red-500" />
                        ) : alert.type === "warning" ? (
                          <AlertCircle className="w-3.5 h-3.5 text-amber-500" />
                        ) : (
                          <ShieldCheck className="w-3.5 h-3.5 text-brand bg-titan-dark rounded p-0.5" />
                        )}
                        <span className="font-bold text-titan-dark">{alert.worker}</span>
                        <span className="text-titan-text/60 font-medium truncate max-w-[170px]">{alert.msg}</span>
                      </div>
                      <span className="font-mono text-[9px] text-titan-text/40">{alert.time}</span>
                    </div>
                  ))}
                </div>

                <div className="text-[9px] font-mono text-titan-text/40 text-right mt-2">
                  {t("All systems logging securely.", "Sistemas registrando com segurança.")}
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
