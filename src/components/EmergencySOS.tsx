import React, { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  AlertTriangle, Shield, MapPin, Phone, UserCheck, 
  Ambulance, HeartHandshake, Play, Pause, RefreshCw,
  Clock, ShieldAlert, CheckCircle, Navigation
} from "lucide-react";
import { IMAGES } from "../types";
import { useLanguage } from "../context/LanguageContext";

export default function EmergencySOS() {
  const { language } = useLanguage();
  const [activeStep, setActiveStep] = useState(1);
  const [isPlaying, setIsPlaying] = useState(false);

  const steps = useMemo(() => [
    {
      id: 1,
      title: language === "en" ? "Accident Detected" : "Acidente Detectado",
      shortTitle: language === "en" ? "Detection" : "Detecção",
      description: language === "en"
        ? "Sensor fusion array identifies abnormal physical deceleration profiles and angular velocity shifts suggesting a severe fall or collision."
        : "Matriz de fusão de sensores identifica perfis anômalos de desaceleração física e desvios de velocidade angular, sugerindo queda grave ou colisão.",
      icon: AlertTriangle,
      alertText: language === "en" ? "CRITICAL COLLISION FORCE RECOGNIZED" : "FORÇA DE COLISÃO CRÍTICA RECONHECIDA",
      alertStatus: language === "en" ? "SENSING INTRUSION" : "DETECTANDO INTRUSÃO",
      color: "border-red-500/30 text-red-500",
      vitals: { 
        pulse: "115 BPM", 
        pressure: "145/95", 
        state: language === "en" ? "STUNNED" : "ATORDUADO" 
      }
    },
    {
      id: 2,
      title: language === "en" ? "Helmet Confirms Impact" : "Capacete Confirma Impacto",
      shortTitle: language === "en" ? "Impact Confirmation" : "Confirmação de Impacto",
      description: language === "en"
        ? "Strain gauges and internal micro-accelerometers verify localized structural shell energy dissipation. Microprocessor validates helmet safety integrity."
        : "Gauges de deformação e microacelerômetros internos verificam a dissipação localizada de energia estrutural do casco. O microprocessador valida a integridade.",
      icon: Shield,
      alertText: language === "en" ? "IMPACT INTEGRITY CORROBORATED: 45G FORCE" : "INTEGRIDADE DE IMPACTO COMPROVADA: FORÇA DE 45G",
      alertStatus: language === "en" ? "SHELL COMPROMISE: LEVEL 1" : "DANOS AO CASCO: NÍVEL 1",
      color: "border-orange-500/30 text-orange-400",
      vitals: { 
        pulse: "128 BPM", 
        pressure: "155/100", 
        state: language === "en" ? "UNRESPONSIVE" : "INCONSCIENTE" 
      }
    },
    {
      id: 3,
      title: language === "en" ? "GPS Location Captured" : "Localização GPS Capturada",
      shortTitle: language === "en" ? "GPS Localization" : "Localização GPS",
      description: language === "en"
        ? "Encrypted dual-band tracking locks the worker's coordinates (37.7749° N, 122.4194° W) in under 1 second, including exact floor elevation."
        : "O rastreamento criptografado de banda dupla fixa as coordenadas do trabalhador (37.7749° N, 122.4194° W) em menos de 1 segundo, incluindo elevação exata.",
      icon: MapPin,
      alertText: language === "en" ? "COORDINATES DEPOSITED SECURELY ON CLOUD" : "COORDENADAS ENVIADAS À NUVEM COM SEGURANÇA",
      alertStatus: language === "en" ? "ELEVATION LOCKED: 45.2 METERS" : "ALTITUDE FIXADA: 45,2 METROS",
      color: "border-amber-500/30 text-amber-500",
      vitals: { 
        pulse: "122 BPM", 
        pressure: "150/98", 
        state: language === "en" ? "UNRESPONSIVE" : "INCONSCIENTE" 
      }
    },
    {
      id: 4,
      title: language === "en" ? "Emergency Services Contacted" : "Serviços de Emergência Acionados",
      shortTitle: language === "en" ? "EMS Link" : "Link de Socorro",
      description: language === "en"
        ? "TitanSafe's automatic communication stack initiates a high-priority digital call with national emergency dispatchers, sharing vitals and GPS."
        : "A pilha automática de comunicação do TitanSafe inicia uma chamada digital de alta prioridade com despachantes de emergência nacionais, compartilhando dados vitais e GPS.",
      icon: Phone,
      alertText: language === "en" ? "DIALING LOCAL DISPATCHER (112 / 911) ACTIVE" : "DISCAGEM PARA SOCORRO LOCAL (192 / 193) ATIVA",
      alertStatus: language === "en" ? "TRANSMITTING DATA METADATA" : "TRANSMITINDO DADOS E METADADOS",
      color: "border-blue-500/30 text-blue-400",
      vitals: { 
        pulse: "118 BPM", 
        pressure: "140/92", 
        state: language === "en" ? "SEMICONSCIOUS" : "SEMICONSCIENTE" 
      }
    },
    {
      id: 5,
      title: language === "en" ? "Supervisor Notified" : "Supervisor Notificado",
      shortTitle: language === "en" ? "Site Warning" : "Aviso no Local",
      description: language === "en"
        ? "Immediate safety breach alarms trigger on the project's central dashboard and supervisor mobile devices. Live camera audio/video link establishes."
        : "Alarmes de violação de segurança imediatos disparam no painel central do projeto e nos celulares dos supervisores. Link de áudio/vídeo da câmera ao vivo estabelecido.",
      icon: UserCheck,
      alertText: language === "en" ? "ALERT TRANSMITTED TO PROJECT CONTROL & ERIC J." : "ALERTA TRANSMITIDO AO CONTROLE DO PROJETO E ERIC J.",
      alertStatus: language === "en" ? "AUDIO STREAM ESTABLISHED (5G)" : "FLUXO DE ÁUDIO ESTABELECIDO (5G)",
      color: "border-purple-500/30 text-purple-400",
      vitals: { 
        pulse: "110 BPM", 
        pressure: "135/90", 
        state: language === "en" ? "CONSCIOUS / TALKING" : "CONSCIENTE / FALANDO" 
      }
    },
    {
      id: 6,
      title: language === "en" ? "Rescue Dispatched" : "Resgate Despachado",
      shortTitle: language === "en" ? "Dispatch" : "Despacho",
      description: language === "en"
        ? "Emergency services and on-site medical response crews receive live turn-by-turn routing directly to the injured worker's elevation coordinates."
        : "Serviços de emergência e equipes de resposta médica no local recebem rotas de navegação ao vivo diretamente para as coordenadas exatas do trabalhador.",
      icon: Ambulance,
      alertText: language === "en" ? "EMS VEHICLE #14 EN ROUTE - ETA 3 MIN" : "VEÍCULO DE RESGATE #14 A CAMINHO - ETA 3 MIN",
      alertStatus: language === "en" ? "NAV ACTIVE FOR EMERGENCY SQUAD" : "ROTAS ATIVAS PARA EQUIPE DE SOCORRO",
      color: "border-cyan-500/30 text-cyan-400",
      vitals: { 
        pulse: "102 BPM", 
        pressure: "130/85", 
        state: language === "en" ? "CONSCIOUS / MEDIC ARRIVING" : "CONSCIENTE / SOCORRISTA CHEGANDO" 
      }
    },
    {
      id: 7,
      title: language === "en" ? "Worker Rescued" : "Trabalhador Resgatado",
      shortTitle: language === "en" ? "Resolution" : "Resolução",
      description: language === "en"
        ? "Medical responder crew secures the worker. Safety logs, biometric timelines, and impact telemetry are uploaded for safety review."
        : "Equipe médica resgata e assegura o trabalhador. Registros de segurança, linha do tempo biométrica e telemetria de impacto são salvos para revisão.",
      icon: HeartHandshake,
      alertText: language === "en" ? "WORKER SECURED & IN MEDEVAC EVACUATION" : "TRABALHADOR ASSEGURADO E EM EVACUAÇÃO MÉDICA",
      alertStatus: language === "en" ? "MISSION RESOLVED: LOG COMPLETED" : "MISSÃO RESOLVIDA: REGISTRO CONCLUÍDO",
      color: "border-brand/30 text-brand",
      vitals: { 
        pulse: "84 BPM", 
        pressure: "120/80", 
        state: language === "en" ? "STABILIZED" : "ESTABILIZADO" 
      }
    }
  ], [language]);

  // Auto-play loop simulation
  useEffect(() => {
    let interval: any = null;
    if (isPlaying) {
      interval = setInterval(() => {
        setActiveStep((prev) => {
          if (prev === steps.length) {
            setIsPlaying(false);
            return 1;
          }
          return prev + 1;
        });
      }, 4000); // 4 seconds per step
    }
    return () => clearInterval(interval);
  }, [isPlaying, steps.length]);

  return (
    <section 
      id="sos" 
      className="py-24 bg-titan-dark text-white relative overflow-hidden"
    >
      {/* Background Orbs */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-red-600/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-rose-500/10 border border-rose-500/20 px-3.5 py-1.5 rounded-full mb-4"
          >
            <ShieldAlert className="w-4 h-4 text-rose-500 animate-pulse" />
            <span className="font-mono text-xs font-black text-rose-400 uppercase tracking-widest">
              {language === "en" ? "Emergency SOS Response Engine" : "Mecanismo de Resposta SOS de Emergência"}
            </span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-display text-3xl md:text-5xl font-black tracking-tight mb-4"
          >
            {language === "en" ? "Active Incident Storytelling" : "Simulação de Incidente Ativo"}
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-white/60 text-base md:text-lg"
          >
            {language === "en"
              ? "In high-stakes industrial zones, seconds represent lives. Play the simulated emergency response log below to see how TitanSafe X handles a fall or injury in real time."
              : "Em zonas industriais de alto risco, segundos salvam vidas. Reproduza a simulação de emergência abaixo para ver como o TitanSafe X gerencia uma queda ou lesão em tempo real."}
          </motion.p>
        </div>

        {/* Interactive Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Visual Screen Showcase */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            
            <div className="relative w-full aspect-[4/3] rounded-[2rem] overflow-hidden border border-white/10 shadow-3xl group" id="sos-canvas-container">
              
              {/* Cinematic SOS image */}
              <img
                src={IMAGES.sos}
                alt="TitanSafe X Worker Injury Rescue Incident Storytelling"
                className="w-full h-full object-cover transition-all duration-700"
                style={{
                  filter: `brightness(${0.5 + (activeStep * 0.05)}) contrast(1.1) saturate(${0.8 + (activeStep * 0.05)})`,
                }}
                referrerPolicy="no-referrer"
              />

              {/* Dynamic Warning Notification Overlay */}
              <div className="absolute inset-0 p-6 flex flex-col justify-between pointer-events-none z-20">
                
                {/* Upper Left Alert Badge */}
                <div className="flex justify-between items-start w-full">
                  <motion.div
                    key={`alert-badge-${activeStep}`}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-red-600/95 backdrop-blur-md px-4 py-2 rounded-xl border border-red-400 flex items-center gap-2"
                  >
                    <AlertTriangle className="w-4 h-4 text-white animate-pulse" />
                    <span className="font-mono text-[10px] font-black tracking-widest text-white">
                      {steps[activeStep - 1].alertStatus}
                    </span>
                  </motion.div>

                  <div className="bg-black/60 backdrop-blur-md px-3.5 py-1.5 rounded-xl border border-white/10 flex items-center gap-2 font-mono text-[10px] font-bold text-white/80">
                    <Clock className="w-3.5 h-3.5 text-brand" />
                    <span>00:00:{steps[activeStep - 1].vitals ? `${activeStep * 3}` : "00"} SEC</span>
                  </div>
                </div>

                {/* Center Target Notification box */}
                <div className="flex items-center justify-center">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`card-${activeStep}`}
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.9, opacity: 0 }}
                      className="bg-black/85 backdrop-blur-md border border-red-500/40 p-5 rounded-2xl max-w-sm flex items-center gap-4 text-left pointer-events-auto shadow-2xl"
                    >
                      <div className="w-10 h-10 rounded-full bg-red-500/10 flex items-center justify-center text-red-500 shrink-0">
                        <AlertTriangle className="w-5 h-5 animate-bounce" />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[9px] font-mono text-red-400 uppercase tracking-wider font-extrabold">
                          {language === "en" ? "EMERGENCY PROTOCOL" : "PROTOCOLO DE EMERGÊNCIA"}
                        </span>
                        <h4 className="text-sm font-black text-white leading-snug">
                          {steps[activeStep - 1].alertText}
                        </h4>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Bottom Vitals Overlay */}
                <motion.div
                  key={`vitals-${activeStep}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-black/60 backdrop-blur-md p-4 rounded-xl border border-white/10 flex justify-between items-center w-full"
                >
                  <div className="flex items-center gap-4">
                    <div>
                      <span className="block text-[8px] font-mono text-white/50">
                        {language === "en" ? "PULSE" : "PULSO"}
                      </span>
                      <span className="text-xs font-black text-red-400 animate-pulse">{steps[activeStep - 1].vitals.pulse}</span>
                    </div>
                    <div className="h-6 w-px bg-white/10" />
                    <div>
                      <span className="block text-[8px] font-mono text-white/50">
                        {language === "en" ? "BLOOD PRESSURE" : "PRESSÃO ARTERIAL"}
                      </span>
                      <span className="text-xs font-black text-white">{steps[activeStep - 1].vitals.pressure}</span>
                    </div>
                    <div className="h-6 w-px bg-white/10" />
                    <div>
                      <span className="block text-[8px] font-mono text-white/50">
                        {language === "en" ? "COGNITION" : "COGNIÇÃO"}
                      </span>
                      <span className="text-xs font-black text-brand">{steps[activeStep - 1].vitals.state}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 bg-brand/10 border border-brand/20 px-2 py-1 rounded-lg">
                    <Navigation className="w-3 h-3 text-brand" />
                    <span className="font-mono text-[9px] font-bold text-brand uppercase">5G TELEM</span>
                  </div>
                </motion.div>

              </div>

              {/* Red warning border overlay if early stages */}
              {activeStep <= 3 && (
                <div className="absolute inset-0 border-2 border-red-500/40 rounded-[2rem] pointer-events-none animate-pulse" />
              )}
            </div>

            {/* Timeline Controls */}
            <div className="flex items-center justify-between bg-white/5 p-4 rounded-2xl border border-white/10">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="px-5 py-2.5 bg-brand text-titan-dark font-extrabold rounded-xl text-xs uppercase tracking-wider flex items-center gap-2 hover:bg-white transition-all hover:scale-105 cursor-pointer"
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-4 h-4 text-titan-dark" />
                    <span>{language === "en" ? "Pause Sim" : "Pausar Sim"}</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 fill-titan-dark text-titan-dark" />
                    <span>{language === "en" ? "Play Sim" : "Iniciar Sim"}</span>
                  </>
                )}
              </button>

              <div className="flex gap-2">
                <button
                  onClick={() => {
                    setIsPlaying(false);
                    setActiveStep(1);
                  }}
                  className="p-2.5 bg-white/5 hover:bg-white/15 border border-white/10 rounded-xl text-white transition-all cursor-pointer"
                  title={language === "en" ? "Reset Simulation" : "Reiniciar Simulação"}
                >
                  <RefreshCw className="w-4 h-4" />
                </button>
              </div>

              <span className="font-mono text-xs text-white/40 font-bold">
                {language === "en" ? `STAGE ${activeStep} / 7` : `ETAPA ${activeStep} / 7`}
              </span>
            </div>

          </div>

          {/* Right Column: Interactive Storytelling Steps */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            
            <div className="flex flex-col gap-3" id="sos-interactive-timeline">
              {steps.map((step) => {
                const StepIcon = step.icon;
                const isCompleted = step.id < activeStep;
                const isActive = step.id === activeStep;

                return (
                  <motion.button
                    key={step.id}
                    onClick={() => {
                      setIsPlaying(false);
                      setActiveStep(step.id);
                    }}
                    className={`w-full p-4 rounded-2xl border text-left flex items-start gap-4 transition-all cursor-pointer ${
                      isActive 
                        ? "bg-white/10 border-brand shadow-lg shadow-brand/10 scale-[1.01]" 
                        : isCompleted
                          ? "bg-white/5 border-emerald-500/30 opacity-75"
                          : "bg-white/0 border-white/5 opacity-55 hover:bg-white/5 hover:opacity-100"
                    }`}
                  >
                    {/* Circle Indicator with Icon */}
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                      isActive 
                        ? "bg-brand text-titan-dark"
                        : isCompleted
                          ? "bg-emerald-500/20 text-emerald-400"
                          : "bg-white/10 text-white/60"
                    }`}>
                      {isCompleted ? <CheckCircle className="w-5 h-5" /> : <StepIcon className="w-5 h-5" />}
                    </div>

                    {/* Step Info */}
                    <div className="flex flex-col gap-0.5 w-full">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[9px] font-bold tracking-widest text-white/40">
                          {language === "en" ? `STAGE 0${step.id}` : `ETAPA 0${step.id}`}
                        </span>
                        {isActive && (
                          <span className="text-[8px] font-bold font-mono px-1.5 py-0.5 bg-brand/20 text-brand rounded animate-pulse">
                            {language === "en" ? "ACTIVE PROTOCOL" : "PROTOCOLO ATIVO"}
                          </span>
                        )}
                        {isCompleted && (
                          <span className="text-[8px] font-bold font-mono px-1.5 py-0.5 bg-emerald-500/10 text-emerald-400 rounded">
                            {language === "en" ? "COMPLETED" : "CONCLUÍDO"}
                          </span>
                        )}
                      </div>
                      <h4 className="font-display font-bold text-sm text-white">
                        {step.title}
                      </h4>
                      {isActive && (
                        <p className="text-xs text-white/60 leading-relaxed mt-1.5">
                          {step.description}
                        </p>
                      )}
                    </div>
                  </motion.button>
                );
              })}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
