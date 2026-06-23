import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Play, Pause, ShieldAlert, Cpu, Radio, Heart, Activity, 
  Volume2, VolumeX, RefreshCw, Layers, CheckCircle2, AlertTriangle
} from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function PromoVideoSection() {
  const { language, t } = useLanguage();
  const videoRef = useRef<HTMLVideoElement>(null);
  
  // Player states
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [videoSrc, setVideoSrc] = useState<string>("https://assets.mixkit.co/videos/preview/mixkit-industrial-worker-in-a-helmet-at-a-work-site-41687-large.mp4");
  const [videoName, setVideoName] = useState<string>("");
  const [isDragging, setIsDragging] = useState(false);

  // HUD Interactive Overlays
  const [gasAlert, setGasAlert] = useState(true);
  const [proximityAlert, setProximityAlert] = useState(true);
  const [biometricsActive, setBiometricsActive] = useState(true);
  const [fatigueAlert, setFatigueAlert] = useState(true);

  // Heartbeat state to simulate real-time metrics
  const [bpm, setBpm] = useState(115);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (biometricsActive) {
      interval = setInterval(() => {
        setBpm(prev => {
          const change = Math.floor(Math.random() * 5) - 2;
          const target = gasAlert ? 118 : 78;
          // Slowly drift towards target based on current alert states
          if (prev < target) return prev + 1;
          if (prev > target) return prev - 1;
          return prev + change;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [biometricsActive, gasAlert]);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play().catch(() => {});
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      const current = videoRef.current.currentTime;
      const total = videoRef.current.duration || 1;
      setProgress((current / total) * 100);
    }
  };

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      setDuration(videoRef.current.duration);
    }
  };

  const handleSeekBarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (videoRef.current) {
      const percentage = parseFloat(e.target.value);
      const newTime = (percentage / 100) * (videoRef.current.duration || 0);
      videoRef.current.currentTime = newTime;
      setProgress(percentage);
    }
  };

  const handleFileChange = (file: File) => {
    const url = URL.createObjectURL(file);
    setVideoSrc(url);
    setVideoName(file.name);
    setIsPlaying(true);
    if (videoRef.current) {
      videoRef.current.load();
      const playPromise = videoRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          setIsPlaying(false);
        });
      }
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (file.type.startsWith("video/")) {
        handleFileChange(file);
      }
    }
  };

  return (
    <section id="promo-video" className="py-24 bg-titan-dark relative overflow-hidden text-white">
      {/* Decorative digital scanline background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(159,255,0,0.03)_0%,transparent_60%)] pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs font-bold text-brand uppercase tracking-widest block mb-2">
            {t("TITANSAFE X PROMO & HUD SIMULATOR", "PROMOÇÃO & SIMULADOR DE HUD TITANSAFE X")}
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-black tracking-tight text-white mb-4">
            {t("See the HUD in Action", "Veja o HUD em Ação Real")}
          </h2>
          <p className="text-white/60 text-sm md:text-base leading-relaxed">
            {t(
              "Experience the smart helmet warnings exactly as operators perceive them on-site. Play the video demonstration and toggle interactive overlays to test emergency gas alarms, collision protection, and biometric health metrics.",
              "Experimente os alertas do capacete inteligente exatamente como os operadores percebem em campo. Reproduza a demonstração em vídeo e ative os painéis interativos para testar alarmes de gás, prevenção de colisões e leituras de saúde."
            )}
          </p>
        </div>

        {/* Outer Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* LEFT: Cinematic Simulated Video Player with High-Tech AR Glass Overlay (Col-span 8) */}
          <div className="lg:col-span-8 flex flex-col gap-4">
            
            {/* The Screen Frame */}
            <div 
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={`relative w-full aspect-video rounded-[2rem] overflow-hidden bg-black border shadow-2xl group transition-all duration-300 ${
                isDragging ? "border-brand border-dashed scale-[1.01] shadow-brand/20 shadow-2xl" : "border-white/15"
              }`}
            >
              
              {/* Underlying Video Stream */}
              <video
                ref={videoRef}
                src={videoSrc}
                className="w-full h-full object-cover opacity-90 transition-opacity duration-500"
                autoPlay
                loop
                muted={isMuted}
                playsInline
                onTimeUpdate={handleTimeUpdate}
                onLoadedMetadata={handleLoadedMetadata}
                referrerPolicy="no-referrer"
              />

              {/* Drag over indicator overlay */}
              <AnimatePresence>
                {isDragging && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-titan-dark/95 backdrop-blur-sm z-30 flex flex-col items-center justify-center border-4 border-dashed border-brand/50 rounded-[2rem] p-6 text-center"
                  >
                    <div className="w-16 h-16 rounded-full bg-brand/10 border-2 border-dashed border-brand flex items-center justify-center mb-4 animate-bounce">
                      <Layers className="w-8 h-8 text-brand" />
                    </div>
                    <p className="font-display font-black text-xl text-white">
                      {t("Drop your video here!", "Solte o seu vídeo aqui!")}
                    </p>
                    <p className="text-xs text-white/60 font-mono mt-2">
                      {t("Accepts MP4, WEBM, MOV...", "Aceita formatos MP4, WEBM, MOV...")}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Sci-Fi Ambient Color Tint based on active alerts */}
              <div className={`absolute inset-0 transition-colors duration-500 pointer-events-none ${
                gasAlert 
                  ? "bg-red-500/10" 
                  : proximityAlert 
                  ? "bg-amber-500/5" 
                  : "bg-brand/5"
              }`} />

              {/* INTERACTIVE HUD OVERLAYS (Simulating the user's video) */}
              <div className="absolute inset-0 pointer-events-none flex flex-col justify-between p-6 md:p-8 font-sans select-none">
                
                {/* HUD Top Bar Telemetry */}
                <div className="flex items-start justify-between">
                  {/* Local Coordinates / Identity */}
                  <div className="flex items-center gap-2.5 bg-black/45 backdrop-blur-md rounded-full px-3 py-1.5 border border-white/10">
                    <span className="w-2 h-2 rounded-full bg-brand animate-pulse" />
                    <div className="text-left">
                      <p className="text-[10px] font-mono font-bold uppercase tracking-wider leading-none text-white">
                        {videoName ? `OP-04 // ${videoName.substring(0, 18).toUpperCase()}` : "OP-04 // SILVA, J."}
                      </p>
                      <p className="text-[8px] font-mono text-white/50 leading-none">
                        {videoName ? `${t("Custom video feed loaded", "Canal de vídeo carregado")}` : "GPS Map: Site B4 → Zone 3"}
                      </p>
                    </div>
                  </div>

                  {/* Battery and Signal */}
                  <div className="flex items-center gap-3 bg-black/45 backdrop-blur-md rounded-full px-3 py-1.5 border border-white/10 text-[9px] font-mono font-bold">
                    <span className="text-brand">5G CONNECTED</span>
                    <span className="text-white/40">|</span>
                    <span className="text-emerald-400">BATT: 94%</span>
                  </div>
                </div>

                {/* HUD CENTER ALERTS (GAS & MACHINERY WARNINGS) */}
                <div className="flex flex-col items-center justify-center gap-4 my-auto">
                  
                  {/* Flashing RED - TOXIC GAS DETECTED */}
                  <AnimatePresence>
                    {gasAlert && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ 
                          opacity: [0.8, 1, 0.8], 
                          scale: [0.98, 1, 0.98],
                        }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={{ 
                          repeat: Infinity, 
                          duration: 1.2,
                          ease: "easeInOut"
                        }}
                        className="bg-red-950/80 backdrop-blur-md border border-red-500 shadow-[0_0_25px_rgba(239,68,68,0.4)] px-6 py-4 rounded-2xl flex flex-col items-center gap-2 max-w-sm md:max-w-md text-center"
                      >
                        <div className="w-10 h-10 rounded-full bg-red-500/20 border border-red-500 flex items-center justify-center">
                          <ShieldAlert className="w-5 h-5 text-red-500" />
                        </div>
                        <div>
                          <h3 className="font-display font-black text-sm md:text-base uppercase tracking-wider text-red-400">
                            {t("TOXIC GAS DETECTED", "GÁS TÓXICO DETECTADO")}
                          </h3>
                          <p className="text-[10px] md:text-xs text-white/80 font-medium mt-1">
                            {t("CO2 levels exceeding 1200ppm. Evacuate immediately to Zone Alpha.", "Níveis de CO2 excedendo 1200ppm. Evacue imediatamente para Área Segura.")}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Flashing AMBER - PROXIMITY WARNING */}
                  <AnimatePresence>
                    {proximityAlert && !gasAlert && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ 
                          opacity: [0.8, 1, 0.8], 
                          scale: [0.98, 1, 0.98],
                        }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={{ 
                          repeat: Infinity, 
                          duration: 1.5,
                          ease: "easeInOut"
                        }}
                        className="bg-amber-950/80 backdrop-blur-md border border-amber-500 shadow-[0_0_20px_rgba(245,158,11,0.3)] px-6 py-3 rounded-2xl flex items-center gap-3 max-w-sm text-left"
                      >
                        <div className="w-8 h-8 rounded-full bg-amber-500/20 border border-amber-500 flex items-center justify-center shrink-0">
                          <AlertTriangle className="w-4 h-4 text-amber-500" />
                        </div>
                        <div>
                          <h4 className="font-display font-black text-xs uppercase tracking-wider text-amber-400 leading-none">
                            {t("PROXIMITY WARNING", "ALERTA DE PROXIMIDADE")}
                          </h4>
                          <p className="text-[9px] text-white/80 font-medium mt-1 leading-normal">
                            {t("Overhead heavy machinery active within 5 meters.", "Guindaste e maquinário pesado ativos a menos de 5 metros.")}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                </div>

                {/* HUD Bottom Panel (Biometrics + Fatigue indicators) */}
                <div className="flex items-end justify-between">
                  
                  {/* BIOMETRIC TELEMETRY FEED */}
                  <div className="flex items-center gap-3 bg-black/45 backdrop-blur-md rounded-2xl p-2.5 border border-white/10 min-w-[150px]">
                    <AnimatePresence>
                      {biometricsActive ? (
                        <motion.div 
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -10 }}
                          className="flex items-center gap-2.5"
                        >
                          <div className="relative">
                            <Heart className={`w-5 h-5 text-red-500 ${gasAlert ? "animate-[ping_0.6s_infinite]" : "animate-[ping_1.2s_infinite]"}`} />
                            <Heart className="w-5 h-5 text-red-500 absolute inset-0" />
                          </div>
                          <div>
                            <p className="text-[8px] font-mono text-white/50 leading-none uppercase">Heart Rate</p>
                            <p className="text-xs font-mono font-black text-white mt-0.5">
                              {bpm} <span className="text-[8px] font-normal text-white/60">BPM</span>
                            </p>
                          </div>
                          <div className="w-14 h-6 overflow-hidden hidden sm:block">
                            <svg className="w-full h-full text-red-500/80" viewBox="0 0 100 30">
                              <path 
                                d="M0,15 L30,15 L35,5 L40,25 L45,15 L100,15" 
                                fill="none" 
                                stroke="currentColor" 
                                strokeWidth="2" 
                                strokeDasharray="100" 
                                strokeDashoffset="0"
                                className="animate-[dash_1.5s_linear_infinite]"
                              />
                            </svg>
                          </div>
                        </motion.div>
                      ) : (
                        <span className="text-[9px] font-mono text-white/40 italic">Biometrics Muted</span>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* FATIGUE INDEX PANEL */}
                  <div className="flex items-center gap-2 bg-black/45 backdrop-blur-md rounded-2xl p-2.5 border border-white/10">
                    <AnimatePresence>
                      {fatigueAlert ? (
                        <motion.div 
                          initial={{ opacity: 0, x: 10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 10 }}
                          className="text-right"
                        >
                          <p className="text-[8px] font-mono text-white/50 leading-none uppercase">{t("Fatigue Level", "Nível de Estafa")}</p>
                          <p className="text-[10px] font-mono font-bold text-amber-400 mt-1 uppercase">
                            {t("HIGH - TAKE BREAK", "ALTO - RECOMENDADO PAUSA")}
                          </p>
                        </motion.div>
                      ) : (
                        <span className="text-[9px] font-mono text-white/40 italic">Normal Index</span>
                      )}
                    </AnimatePresence>
                  </div>

                </div>

              </div>

              {/* Edge red strobe blink overlay for Gas Warning */}
              {gasAlert && (
                <div className="absolute inset-0 pointer-events-none border-[3px] border-red-500 animate-[pulse_0.8s_infinite] rounded-[2rem] z-20" />
              )}

              {/* Holographic grid scan lines */}
              <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[size:100%_4px,6px_100%] opacity-15" />
            </div>

            {/* VIDEO PLAYER MANUAL CONTROLS */}
            <div className="bg-white/5 border border-white/5 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center justify-between sm:justify-start gap-3 w-full sm:w-auto">
                <div className="flex items-center gap-3">
                  <button
                    onClick={togglePlay}
                    className="w-10 h-10 rounded-full bg-brand hover:bg-brand/90 text-titan-dark flex items-center justify-center cursor-pointer transition-colors"
                  >
                    {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current ml-0.5" />}
                  </button>
                  <button
                    onClick={toggleMute}
                    className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/15 flex items-center justify-center cursor-pointer transition-colors"
                  >
                    {isMuted ? <VolumeX className="w-4 h-4 text-white" /> : <Volume2 className="w-4 h-4 text-brand" />}
                  </button>
                </div>

                {/* Upload Button */}
                <label className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-brand/10 hover:bg-brand/20 border border-brand/30 hover:border-brand/60 text-[11px] font-mono font-bold text-brand cursor-pointer transition-all select-none">
                  <Layers className="w-3.5 h-3.5" />
                  <span>{t("Upload Video", "Carregar Vídeo")}</span>
                  <input
                    type="file"
                    accept="video/*"
                    onChange={(e) => {
                      if (e.target.files && e.target.files[0]) {
                        handleFileChange(e.target.files[0]);
                      }
                    }}
                    className="hidden"
                  />
                </label>
              </div>

              {/* Progress Bar / Seek bar */}
              <div className="flex-1 flex items-center gap-3 w-full">
                <input 
                  type="range"
                  min="0"
                  max="100"
                  value={progress}
                  onChange={handleSeekBarChange}
                  className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-brand"
                />
              </div>

              {/* Telemetry Indicator */}
              <span className="text-[10px] font-mono text-white/40 select-none hidden md:inline shrink-0">
                SIMULATION LIVE FEED
              </span>
            </div>

          </div>

          {/* RIGHT: Interactive HUD Customization / Trigger Deck (Col-span 4) */}
          <div className="lg:col-span-4 flex flex-col gap-5">
            
            {/* The Trigger Panel Title */}
            <div className="bg-white/5 border border-white/5 p-6 rounded-3xl relative overflow-hidden flex flex-col justify-between">
              <div>
                <span className="text-[9px] font-mono font-extrabold text-brand/80 uppercase tracking-widest block mb-1">
                  {t("HOLOGRAPHIC CONTROL DECK", "MESA DE CONTROLE HOLOGRÁFICA")}
                </span>
                <h3 className="font-display font-black text-xl text-white mb-2">
                  {t("HUD Telemetry Simulator", "Simulador de Telemetria")}
                </h3>
                <p className="text-xs text-white/60 leading-relaxed font-medium mb-4">
                  {t(
                    "Manually trigger the alerts and monitor feeds shown in the demonstration video. Click the modules below to test our smart defense sensors in real time.",
                    "Dispare manualmente os alertas e sensores exibidos no vídeo demonstrativo. Clique nos módulos abaixo para testar nossas defesas em tempo real."
                  )}
                </p>
              </div>

              {/* Toggle Buttons list */}
              <div className="flex flex-col gap-3">
                
                {/* 1. Toxic Gas Trigger */}
                <button
                  onClick={() => setGasAlert(!gasAlert)}
                  className={`p-4 rounded-2xl border transition-all duration-300 text-left flex items-center justify-between cursor-pointer ${
                    gasAlert 
                      ? "bg-red-500/10 border-red-500/40 shadow-lg" 
                      : "bg-white/5 border-white/5 hover:bg-white/10"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center border ${
                      gasAlert ? "bg-red-500/20 border-red-500/30 text-red-500" : "bg-white/5 border-white/10 text-white/60"
                    }`}>
                      <ShieldAlert className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="block text-xs font-bold text-white">
                        {t("Toxic Gas Leak Warning", "Alerta de Gás Tóxico")}
                      </span>
                      <span className="block text-[10px] text-white/50">
                        {gasAlert ? t("Simulating: Active Threat", "Simulando: Alerta Ativo") : t("Off / No Alerts", "Desligado")}
                      </span>
                    </div>
                  </div>
                  <div className={`w-2.5 h-2.5 rounded-full ${gasAlert ? "bg-red-500 animate-pulse" : "bg-white/20"}`} />
                </button>

                {/* 2. Proximity Machinery Trigger */}
                <button
                  onClick={() => setProximityAlert(!proximityAlert)}
                  className={`p-4 rounded-2xl border transition-all duration-300 text-left flex items-center justify-between cursor-pointer ${
                    proximityAlert 
                      ? "bg-amber-500/10 border-amber-500/40 shadow-lg" 
                      : "bg-white/5 border-white/5 hover:bg-white/10"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center border ${
                      proximityAlert ? "bg-amber-500/20 border-amber-500/30 text-amber-500" : "bg-white/5 border-white/10 text-white/60"
                    }`}>
                      <AlertTriangle className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="block text-xs font-bold text-white">
                        {t("Proximity Sensor Alert", "Alerta de Proximidade")}
                      </span>
                      <span className="block text-[10px] text-white/50">
                        {proximityAlert ? t("Simulating: Machinery Active", "Simulando: Máquina Ativa") : t("Off / No Alerts", "Desligado")}
                      </span>
                    </div>
                  </div>
                  <div className={`w-2.5 h-2.5 rounded-full ${proximityAlert ? "bg-amber-500 animate-pulse" : "bg-white/20"}`} />
                </button>

                {/* 3. Live Biometrics Feed Toggle */}
                <button
                  onClick={() => setBiometricsActive(!biometricsActive)}
                  className={`p-4 rounded-2xl border transition-all duration-300 text-left flex items-center justify-between cursor-pointer ${
                    biometricsActive 
                      ? "bg-emerald-500/10 border-emerald-500/40 shadow-lg" 
                      : "bg-white/5 border-white/5 hover:bg-white/10"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center border ${
                      biometricsActive ? "bg-emerald-500/20 border-emerald-500/30 text-emerald-400" : "bg-white/5 border-white/10 text-white/60"
                    }`}>
                      <Activity className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="block text-xs font-bold text-white">
                        {t("Live Biometrics (PPG Sensors)", "Biometria Ativa")}
                      </span>
                      <span className="block text-[10px] text-white/50">
                        {biometricsActive ? t("Streaming: ECG Wave", "Transmitindo: Pulso Vital") : t("Muted Feed", "Desativado")}
                      </span>
                    </div>
                  </div>
                  <div className={`w-2.5 h-2.5 rounded-full ${biometricsActive ? "bg-emerald-500 animate-pulse" : "bg-white/20"}`} />
                </button>

                {/* 4. Fatigue Warning Toggle */}
                <button
                  onClick={() => setFatigueAlert(!fatigueAlert)}
                  className={`p-4 rounded-2xl border transition-all duration-300 text-left flex items-center justify-between cursor-pointer ${
                    fatigueAlert 
                      ? "bg-orange-500/10 border-orange-500/40 shadow-lg" 
                      : "bg-white/5 border-white/5 hover:bg-white/10"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center border ${
                      fatigueAlert ? "bg-orange-500/20 border-orange-500/30 text-orange-400" : "bg-white/5 border-white/10 text-white/60"
                    }`}>
                      <RefreshCw className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="block text-xs font-bold text-white">
                        {t("Fatigue Index Warning", "Alerta de Fadiga/Estresse")}
                      </span>
                      <span className="block text-[10px] text-white/50">
                        {fatigueAlert ? t("Simulating: Wearer Tired", "Simulando: Alerta de Pausa") : t("Off / Stable Operator", "Estável")}
                      </span>
                    </div>
                  </div>
                  <div className={`w-2.5 h-2.5 rounded-full ${fatigueAlert ? "bg-orange-500 animate-pulse" : "bg-white/20"}`} />
                </button>

              </div>
            </div>

            {/* Video Script / Slogan Transcript card */}
            <div className="bg-gradient-to-br from-brand/10 to-titan-dark border border-brand/20 p-6 rounded-3xl relative overflow-hidden flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-mono font-black text-brand uppercase tracking-wider block mb-2">
                  {t("TITANSAFE X CORE PHILOSOPHY", "FILOSOFIA TITANSAFE X")}
                </span>
                <div className="border-l-2 border-brand/50 pl-4 py-1.5 my-3">
                  <p className="text-sm font-display font-black text-white italic tracking-wide leading-relaxed">
                    &ldquo;{t("Protects. Prevents. Saves lives.", "Protege. Previne. Salva vidas.")}&rdquo;
                  </p>
                </div>
                <p className="text-[11px] text-white/70 leading-relaxed">
                  {t(
                    "Silva J. states: 'Every single day we face risks on the construction site. That is why I rely on my TitanSafe X. It monitors invisible gases, warns me of heavy loads above, and gives our safety team peace of mind.'",
                    "Como diz Silva J.: 'Todos os dias enfrentamos riscos severos no canteiro de obras. É por isso que utilizo o TitanSafe X. Ele monitora gases invisíveis, avisa sobre cargas suspensas e traz tranquilidade para toda a equipe.'"
                  )}
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
