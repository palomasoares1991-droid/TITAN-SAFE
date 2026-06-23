import React from "react";
import { motion } from "motion/react";
import { 
  MapPin, Heart, Thermometer, Video, AlertTriangle, 
  Sparkles, Eye, ShieldAlert, Cpu, ArrowDown 
} from "lucide-react";
import { IMAGES } from "../types";
import { useLanguage } from "../context/LanguageContext";

interface HeroProps {
  onLearnMore: () => void;
}

export default function Hero({ onLearnMore }: HeroProps) {
  const { language, t } = useLanguage();

  // Floating HUD cards configuration (fully translated)
  const floatingCards = [
    {
      label: language === "en" ? "GPS Tracking" : "Rastreamento GPS",
      value: language === "en" ? "Connected" : "Conectado",
      icon: MapPin,
      color: "text-brand",
      bgGlow: "rgba(159, 255, 0, 0.15)",
      position: "top-[10%] left-[-8%] md:left-[-12%]",
      delay: 0,
    },
    {
      label: language === "en" ? "Heart Rate" : "Frequência Cardíaca",
      value: "84 BPM",
      icon: Heart,
      color: "text-red-500 animate-pulse",
      bgGlow: "rgba(239, 68, 68, 0.15)",
      position: "top-[25%] right-[-10%] md:right-[-12%]",
      delay: 0.3,
    },
    {
      label: language === "en" ? "Temperature" : "Temperatura",
      value: "37.1°C",
      icon: Thermometer,
      color: "text-amber-500",
      bgGlow: "rgba(245, 158, 11, 0.15)",
      position: "bottom-[35%] left-[-15%] md:left-[-18%]",
      delay: 0.6,
    },
    {
      label: language === "en" ? "Video Call" : "Chamada de Vídeo",
      value: language === "en" ? "Active (5G)" : "Ativo (5G)",
      icon: Video,
      color: "text-blue-500",
      bgGlow: "rgba(59, 130, 246, 0.15)",
      position: "top-[50%] left-[-10%] md:left-[-15%]",
      delay: 0.9,
    },
    {
      label: language === "en" ? "Emergency SOS" : "SOS de Emergência",
      value: language === "en" ? "Ready" : "Pronto",
      icon: AlertTriangle,
      color: "text-rose-500",
      bgGlow: "rgba(244, 63, 94, 0.15)",
      position: "bottom-[15%] right-[-12%] md:right-[-15%]",
      delay: 1.2,
    },
    {
      label: language === "en" ? "AI Safety Monitor" : "Monitor de IA",
      value: language === "en" ? "Active" : "Ativo",
      icon: Sparkles,
      color: "text-purple-400",
      bgGlow: "rgba(192, 132, 252, 0.15)",
      position: "top-[5%] right-[-5%]",
      delay: 1.5,
    },
    {
      label: language === "en" ? "Machine Detection" : "Sensor de Colisão",
      value: language === "en" ? "Crane @ 4m" : "Guindaste @ 4m",
      icon: Eye,
      color: "text-amber-400",
      bgGlow: "rgba(251, 191, 36, 0.15)",
      position: "bottom-[55%] right-[-15%] md:right-[-18%]",
      delay: 1.8,
    },
    {
      label: language === "en" ? "Gas Detection" : "Detector de Gás",
      value: "H2S: 0 PPM (OK)",
      icon: ShieldAlert,
      color: "text-emerald-400",
      bgGlow: "rgba(16, 185, 129, 0.15)",
      position: "bottom-[5%] left-[-5%] md:left-[-10%]",
      delay: 2.1,
    },
    {
      label: language === "en" ? "Fatigue Monitor" : "Monitor de Fadiga",
      value: language === "en" ? "Attention High" : "Atenção Alta",
      icon: Cpu,
      color: "text-brand",
      bgGlow: "rgba(159, 255, 0, 0.15)",
      position: "bottom-[20%] left-[45%]",
      delay: 2.4,
    },
  ];

  return (
    <section 
      id="hero" 
      className="relative min-h-screen pt-32 pb-20 flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#EDEEF5] via-[#E4E7F2] to-[#EDEEF5] px-4 md:px-8"
    >
      {/* Background Decorative Grid */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#e2e5f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e5f0_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-80" />

      {/* Decorative Blur Orbs */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-brand/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/10 w-[450px] h-[450px] bg-blue-500/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">
        
        {/* Left Column: Headline & Value Proposition */}
        <div className="lg:col-span-6 flex flex-col justify-center text-center lg:text-left">
          {/* Tag */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 bg-titan-dark/5 border border-titan-dark/10 rounded-full self-center lg:self-start mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-brand animate-pulse" />
            <span className="font-mono text-xs font-semibold tracking-wider text-titan-dark/80 uppercase">
              {t("hero.tag")}
            </span>
          </motion.div>

          {/* Main Animated Headline */}
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-black tracking-tight text-titan-dark leading-[1.05] mb-6">
            <span className="block overflow-hidden py-1">
              <motion.span
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="block"
              >
                {t("hero.title1")}
              </motion.span>
            </span>
            <span className="block overflow-hidden py-1">
              <motion.span
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="block text-titan-dark/80"
              >
                {t("hero.title2")}
              </motion.span>
            </span>
            <span className="block overflow-hidden py-1">
              <motion.span
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="block"
              >
                <span className="bg-titan-dark text-brand px-4 py-1.5 rounded-2xl shadow-xl inline-block font-extrabold relative overflow-hidden">
                  <span className="relative z-10">{language === "en" ? "Save" : "Salvar"}</span>
                  <span className="absolute inset-0 bg-brand/5 animate-pulse" />
                </span>{" "}
                {language === "en" ? "Lives." : "Vidas."}
              </motion.span>
            </span>
          </h1>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-base sm:text-lg md:text-xl text-titan-text/80 max-w-lg mx-auto lg:mx-0 font-normal leading-relaxed mb-8"
          >
            {t("hero.desc")}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-12"
          >
            <button
              onClick={onLearnMore}
              className="w-full sm:w-auto px-8 py-4 bg-titan-dark hover:bg-black text-white font-bold rounded-2xl transition-all shadow-xl hover:shadow-brand/20 active:scale-95 flex items-center justify-center gap-2 group cursor-pointer"
            >
              <span>{t("hero.cta_learn")}</span>
              <ArrowDown className="w-4 h-4 text-brand group-hover:translate-y-1 transition-transform" />
            </button>
            <a
              href="#configurator"
              className="w-full sm:w-auto px-8 py-4 bg-white/70 hover:bg-white text-titan-dark font-bold rounded-2xl transition-all border border-white/80 text-center hover:shadow-md cursor-pointer"
            >
              {t("hero.cta_build")}
            </a>
          </motion.div>

          {/* Trust Metrics */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.7 }}
            className="border-t border-titan-dark/10 pt-6 flex flex-wrap justify-center lg:justify-start gap-8"
          >
            <div>
              <div className="font-display text-2xl font-black text-titan-dark">99.8%</div>
              <div className="text-xs text-titan-text/60 uppercase font-bold tracking-wider font-mono">
                {language === "en" ? "Incident Prevention" : "Prevenção de Acidentes"}
              </div>
            </div>
            <div>
              <div className="font-display text-2xl font-black text-titan-dark">&lt; 3.2s</div>
              <div className="text-xs text-titan-text/60 uppercase font-bold tracking-wider font-mono">
                {language === "en" ? "SOS Response Dispatch" : "Envio de Resposta SOS"}
              </div>
            </div>
            <div>
              <div className="font-display text-2xl font-black text-titan-dark">5G / LEO</div>
              <div className="text-xs text-titan-text/60 uppercase font-bold tracking-wider font-mono">
                {language === "en" ? "Ubiquitous Link" : "Link Global"}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Workers Hero Image & HUD floating Cards */}
        <div className="lg:col-span-6 flex items-center justify-center relative mt-10 lg:mt-0 min-h-[480px] md:min-h-[550px]" id="hero-interactive-stage">
          
          {/* Main Visual Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative w-full max-w-[420px] aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white/60 bg-white"
          >
            {/* The Image */}
            <img
              src={IMAGES.hero}
              alt="TitanSafe X Worker Helmet in Sprawling Construction Site"
              className="w-full h-full object-cover object-center"
              referrerPolicy="no-referrer"
            />
            {/* Soft Ambient Overlay on image */}
            <div className="absolute inset-0 bg-gradient-to-t from-titan-dark/40 via-transparent to-titan-dark/25 pointer-events-none" />

            {/* Micro holographic scanline overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(18,20,28,0)_97%,rgba(159,255,0,0.15)_98%,rgba(159,255,0,0.15)_100%)] bg-[size:100%_24px] pointer-events-none opacity-40 animate-[pulse_4s_infinite]" />
          </motion.div>

          {/* Floating Holographic Cards Layer */}
          <div className="absolute inset-0 pointer-events-none w-full h-full z-20">
            {floatingCards.map((card, i) => {
              const CardIcon = card.icon;
              return (
                <motion.div
                  key={card.label}
                  className={`absolute ${card.position} pointer-events-auto hidden sm:flex items-center gap-3 glass-effect hover:bg-white/80 hover:scale-105 transition-all duration-300 rounded-2xl px-4 py-3 shadow-lg border border-white/60 max-w-[180px]`}
                  style={{
                    boxShadow: `0 8px 30px -4px ${card.bgGlow}`,
                  }}
                  animate={{
                    y: [0, -8, 0],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: card.delay,
                  }}
                >
                  <div className={`p-2 bg-titan-dark/5 rounded-lg flex items-center justify-center ${card.color}`}>
                    <CardIcon className="w-4 h-4" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] uppercase tracking-wider text-titan-text/50 font-bold font-mono">
                      {card.label}
                    </span>
                    <span className="text-xs font-black text-titan-dark">
                      {card.value}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Mobile Specific Indicator Overlay (for screens too small for full layout) */}
          <div className="absolute bottom-4 left-4 right-4 sm:hidden bg-titan-dark/80 backdrop-blur-md px-4 py-3 rounded-2xl flex items-center justify-between pointer-events-none text-white border border-white/10 shadow-lg">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-brand animate-spin" />
              <span className="text-xs font-bold font-mono">AI SafeHUD Active</span>
            </div>
            <span className="text-[10px] px-2 py-0.5 bg-brand text-titan-dark font-extrabold rounded-full">
              {language === "en" ? "9 Telemetries Live" : "9 Telemetrias Ativas"}
            </span>
          </div>

        </div>

      </div>
    </section>
  );
}
