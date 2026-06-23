import React from "react";
import { motion } from "motion/react";
import { 
  Sparkles, AlertTriangle, MapPin, Video, Mic, Heart, 
  Wind, ShieldAlert, Eye, Wifi, Compass, Zap 
} from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function TechnologySection() {
  const { language, t } = useLanguage();

  const technologies = [
    {
      titleEn: "Artificial Intelligence",
      titlePt: "Inteligência Artificial",
      descEn: "On-device edge AI processor analyzing worker fatigue, predicting hazard vulnerabilities, and delivering localized, immediate vocal assistance.",
      descPt: "Processador de IA de borda no próprio dispositivo que analisa a fadiga do trabalhador, prevê vulnerabilidades a perigos e fornece assistência vocal imediata.",
      icon: Sparkles,
      color: "text-purple-400 border-purple-500/10 hover:shadow-purple-500/10",
      glow: "rgba(192, 132, 252, 0.15)",
    },
    {
      titleEn: "Emergency SOS",
      titlePt: "SOS de Emergência",
      descEn: "Immediate safety broadcast system that triggers within milliseconds of severe accidents. Secures automatic supervisor contact & GPS sharing.",
      descPt: "Sistema imediato de transmissão de segurança que é acionado em milissegundos após acidentes graves. Garante contato automático com supervisores e GPS.",
      icon: AlertTriangle,
      color: "text-rose-400 border-rose-500/10 hover:shadow-rose-500/10",
      glow: "rgba(244, 63, 94, 0.15)",
    },
    {
      titleEn: "GPS Tracking",
      titlePt: "Rastreamento GPS",
      descEn: "Dual-band multi-constellation GNSS engine connected with Low Earth Orbit (LEO) satellite links. Pins locations down to centimeter-accuracy.",
      descPt: "Motor GNSS de dupla banda e multi-constelação conectado com links de satélite LEO. Fixa localizações com precisão centimétrica.",
      icon: MapPin,
      color: "text-lime-400 border-brand/10 hover:shadow-brand/10",
      glow: "rgba(159, 255, 0, 0.15)",
    },
    {
      titleEn: "Video Calls",
      titlePt: "Chamadas de Vídeo",
      descEn: "Ultra-high definition, hands-free video uplink streaming. Directly coordinates on-site conditions with remote structural engineers and supervisors.",
      descPt: "Transmissão de vídeo de ultra-alta definição mãos-livres. Coordena diretamente as condições do local com engenheiros e supervisores remotos.",
      icon: Video,
      color: "text-blue-400 border-blue-500/10 hover:shadow-blue-500/10",
      glow: "rgba(59, 130, 246, 0.15)",
    },
    {
      titleEn: "Voice Commands",
      titlePt: "Comandos de Voz",
      descEn: "Advanced microphone array with hardware-level background noise cancellation. Enables verbal site check-ins and device operations.",
      descPt: "Matriz de microfones avançada com cancelamento de ruído de fundo em nível de hardware. Permite check-ins verbais no local e operações do dispositivo.",
      icon: Mic,
      color: "text-teal-400 border-teal-500/10 hover:shadow-teal-500/10",
      glow: "rgba(20, 184, 166, 0.15)",
    },
    {
      titleEn: "Biometric Monitoring",
      titlePt: "Monitoramento Biométrico",
      descEn: "Non-invasive optical and thermal sensors embedded in the sweatband. Tracks heart rate variability, skin temperature, and relative dehydration.",
      descPt: "Sensores ópticos e térmicos não invasivos integrados na testeira. Rastreia variabilidade da frequência cardíaca, temperatura da pele e desidratação.",
      icon: Heart,
      color: "text-red-400 border-red-500/10 hover:shadow-red-500/10",
      glow: "rgba(239, 68, 68, 0.15)",
    },
    {
      titleEn: "Smart Cooling",
      titlePt: "Resfriamento Inteligente",
      descEn: "Micro-ventilation active thermoregulation system. Intelligently accelerates or decelerates flow based on ambient heat and worker vitals.",
      descPt: "Sistema de termorregulação ativa por microventilação. Acelera ou desacelera de forma inteligente o fluxo com base no calor ambiente e sinais vitais.",
      icon: Wind,
      color: "text-cyan-400 border-cyan-500/10 hover:shadow-cyan-500/10",
      glow: "rgba(6, 182, 212, 0.15)",
    },
    {
      titleEn: "Gas Detection",
      titlePt: "Detecção de Gás",
      descEn: "Electrochemical micro-sensors identifying gas peaks. Instantly triggers audible and visual HUD warnings for H2S, CO, and volatile organic vapors.",
      descPt: "Microsensores eletroquímicos que identificam picos de gás. Dispara instantaneamente avisos sonoros e visuais de HUD para H2S, CO e vapores orgânicos.",
      icon: ShieldAlert,
      color: "text-amber-400 border-amber-500/10 hover:shadow-amber-500/10",
      glow: "rgba(245, 158, 11, 0.15)",
    },
    {
      titleEn: "Machine Detection",
      titlePt: "Detecção de Máquinas",
      descEn: "LiDAR and Ultra-Wideband (UWB) scanner mapping machinery movements. Alerts to backing vehicles or overhead cranes entering the hazard sphere.",
      descPt: "Scanner LiDAR e de banda ultralarga (UWB) que mapeia movimentos de maquinário. Alerta sobre veículos em marcha ré ou guindastes na área.",
      icon: Eye,
      color: "text-orange-400 border-orange-500/10 hover:shadow-orange-500/10",
      glow: "rgba(249, 115, 22, 0.15)",
    },
    {
      titleEn: "5G Connectivity",
      titlePt: "Conectividade 5G",
      descEn: "Ultra-low latency industrial-grade 5G and Wi-Fi 7 chipset. Backed up with satellite links to maintain communication in subterranean zones.",
      descPt: "Chipset industrial 5G e Wi-Fi 7 de latência ultrabaixa. Apoiado com conexões via satélite para manter comunicações em zonas subterrâneas.",
      icon: Wifi,
      color: "text-indigo-400 border-indigo-500/10 hover:shadow-indigo-500/10",
      glow: "rgba(99, 102, 241, 0.15)",
    },
    {
      titleEn: "Augmented Reality",
      titlePt: "Realidade Aumentada",
      descEn: "High-contrast transparent micro-OLED visor displaying active warning states, real-time navigational maps, and checklist requirements.",
      descPt: "Visor micro-OLED transparente de alto contraste que exibe estados de aviso ativos, mapas de navegação em tempo real e listas de verificação.",
      icon: Compass,
      color: "text-brand border-brand/10 hover:shadow-brand/10",
      glow: "rgba(159, 255, 0, 0.15)",
    },
    {
      titleEn: "Impact Detection",
      titlePt: "Detecção de Impacto",
      descEn: "Integrated high-G accelerometer and structural strain gauges. Measures drop forces, impact angles, and evaluates composite safety integrity.",
      descPt: "Acelerômetro de alto G integrado e medidores de deformação estrutural. Mede forças de queda, ângulos de impacto e avalia a integridade do casco.",
      icon: Zap,
      color: "text-fuchsia-400 border-fuchsia-500/10 hover:shadow-fuchsia-500/10",
      glow: "rgba(217, 70, 239, 0.15)",
    },
  ];

  return (
    <section 
      id="tech" 
      className="py-24 bg-[#EDEEF5] relative overflow-hidden"
    >
      {/* Background grids */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#e2e5f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e5f0_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-40" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div className="max-w-xl">
            <span className="font-mono text-xs font-bold text-titan-dark/50 uppercase tracking-widest block mb-2">
              {language === "en" ? "Technology Stack" : "Pilha de Tecnologia"}
            </span>
            <h2 className="font-display text-3xl md:text-5xl font-black tracking-tight text-titan-dark">
              {language === "en" ? "The Architecture of Industrial Safety" : "A Arquitetura da Segurança Industrial"}
            </h2>
          </div>
          <p className="text-titan-text/70 text-sm md:text-base max-w-md">
            {language === "en"
              ? "Twelve integrated high-performance technologies, working in perfect concert on a single composite platform to preserve human life under any hazard scenario."
              : "Doze tecnologias integradas de alto desempenho, trabalhando em perfeita harmonia em uma única plataforma para preservar a vida humana sob qualquer cenário de risco."}
          </p>
        </div>

        {/* 12 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" id="tech-cards-grid">
          {technologies.map((tech, index) => {
            const Icon = tech.icon;
            const activeTitle = language === "en" ? tech.titleEn : tech.titlePt;
            const activeDesc = language === "en" ? tech.descEn : tech.descPt;
            return (
              <motion.div
                key={tech.titleEn}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                whileHover={{ 
                  y: -8, 
                  scale: 1.01,
                  backgroundColor: "rgba(18, 20, 28, 0.98)",
                  color: "#FFFFFF"
                }}
                className={`bg-white hover:bg-titan-dark/95 border-2 rounded-3xl p-6 transition-all duration-300 flex flex-col justify-between shadow-sm min-h-[250px] group cursor-pointer ${tech.color}`}
                style={{
                  "--hover-glow": tech.glow,
                } as React.CSSProperties}
              >
                <div>
                  {/* Icon Frame */}
                  <div className="w-12 h-12 rounded-2xl bg-titan-dark/5 group-hover:bg-white/10 flex items-center justify-center mb-6 transition-colors">
                    <Icon className="w-6 h-6" />
                  </div>

                  {/* Title */}
                  <h3 className="font-display font-black text-lg text-titan-dark group-hover:text-white mb-2 leading-tight">
                    {activeTitle}
                  </h3>

                  {/* Description */}
                  <p className="text-xs text-titan-text/70 group-hover:text-white/60 leading-relaxed font-medium">
                    {activeDesc}
                  </p>
                </div>

                {/* Micro Details */}
                <div className="flex items-center justify-between mt-6 pt-4 border-t border-titan-dark/5 group-hover:border-white/10 text-[10px] font-mono uppercase font-bold tracking-wider opacity-60 group-hover:opacity-100 group-hover:text-brand transition-all">
                  <span>{language === "en" ? "TitanSafe Core v2" : "Núcleo TitanSafe v2"}</span>
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
