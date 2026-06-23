import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Sparkles, Camera, Shield, Compass, Wind, AlertTriangle, 
  Cpu, CheckCircle2, ChevronRight, Info
} from "lucide-react";
import { IMAGES } from "../types";
import { useLanguage } from "../context/LanguageContext";

export default function ProductShowcase() {
  const { language } = useLanguage();
  const [activeFeature, setActiveFeature] = useState("visor");

  const features = useMemo(() => [
    {
      id: "visor",
      title: language === "en" ? "Smart Visor" : "Visor Inteligente",
      sub: language === "en" ? "Transparent Micro-OLED AR Display" : "Display AR Micro-OLED Transparente",
      description: language === "en"
        ? "A dual-layered transparent display boasting 5000 nits of peak brightness for crystal clear legibility even in direct desert sunlight. Projects essential navigational guides, gas warnings, and critical vital statistics directly into the worker's eye line."
        : "Um display transparente de camada dupla com brilho máximo de 5000 nits para legibilidade cristalina mesmo sob luz solar direta do deserto. Projeta guias de navegação essenciais, avisos de gases e estatísticas vitais diretamente na linha de visão do trabalhador.",
      specs: language === "en" ? [
        "5000 nits high-contrast brightness", 
        "Dual-layered impact-resistant composite", 
        "Anti-fog & anti-glare hydrophobic coating"
      ] : [
        "Brilho de alto contraste de 5000 nits", 
        "Composto de camada dupla resistente a impactos", 
        "Revestimento hidrofóbico antiembaçante e antirreflexo"
      ],
      icon: Compass,
      x: "30%", // Hotspot coordinates on the product image
      y: "55%",
    },
    {
      id: "cameras",
      title: language === "en" ? "4K Safety Cameras" : "Câmeras de Segurança 4K",
      sub: language === "en" ? "360° Vision & AI Perception" : "Visão 360° e Percepção por IA",
      description: language === "en"
        ? "Integrated low-light 4K camera arrays capturing high-fidelity streams. Uses computer vision to actively map site assets, recognize scaffolding safety defects, and check harness locks."
        : "Matrizes integradas de câmeras 4K de baixa luminosidade que capturam transmissões de alta fidelidade. Usa visão computacional para mapear ativos do local de forma ativa, reconhecer defeitos de segurança em andaimes e verificar travas de cintos.",
      specs: language === "en" ? [
        "160° super-wide angle field of view", 
        "Sony Starvis low-light sensor core", 
        "Local AI hazard framing stream"
      ] : [
        "Campo de visão super amplo de 160°", 
        "Núcleo de sensor de baixa luminosidade Sony Starvis", 
        "Fluxo local de enquadramento de riscos por IA"
      ],
      icon: Camera,
      x: "48%",
      y: "28%",
    },
    {
      id: "sensors",
      title: language === "en" ? "Vitals Sensors" : "Sensores Vitais",
      sub: language === "en" ? "Contact Sweatband Biometrics" : "Biometria de Contato na Faixa de Suor",
      description: language === "en"
        ? "Advanced medical-grade photoplethysmography (PPG) sensors integrated directly into the helmet's padded suspension band. Constantly tracks heart rate, stress variance, skin temperature, and tracks early signs of heatstroke."
        : "Sensores avançados de fotopletismografia (PPG) de nível médico integrados diretamente na faixa de suspensão acolchoada do capacete. Rastreia constantemente a frequência cardíaca, variabilidade de estresse, temperatura da pele e primeiros sinais de insolação.",
      specs: language === "en" ? [
        "Continuous non-invasive heart rate tracking", 
        "0.05°C precision thermal reading", 
        "Predictive dehydration algorithms"
      ] : [
        "Rastreamento contínuo e não invasivo de frequência cardíaca", 
        "Leitura térmica de precisão de 0,05°C", 
        "Algoritmos preditivos de desidratação"
      ],
      icon: Shield,
      x: "35%",
      y: "75%",
    },
    {
      id: "gps",
      title: language === "en" ? "GNSS GPS Module" : "Módulo GPS GNSS",
      sub: language === "en" ? "Centimeter-Accuracy Pathfinder" : "Localizador com Precisão Centimétrica",
      description: language === "en"
        ? "A compact ceramic multi-band GNSS receiver capable of receiving L1, L2, and L5 frequencies. Synchronizes with satellite networks and RTK ground stations to establish worker coordinates with 0.1-meter horizontal and vertical precision."
        : "Um receptor GNSS multibanda de cerâmica compacto capaz de receber frequências L1, L2 e L5. Sincroniza com redes de satélite e estações terrestres RTK para estabelecer coordenadas do trabalhador com precisão de 0,1 metro horizontal e vertical.",
      specs: language === "en" ? [
        "Multi-frequency L1/L2/L5 GNSS", 
        "RTK centimeter-accuracy correction", 
        "Elevation altimeter precision mapping"
      ] : [
        "GNSS multifrequência L1/L2/L5", 
        "Correção de precisão centimétrica RTK", 
        "Mapeamento de precisão do altímetro de elevação"
      ],
      icon: Compass,
      x: "70%",
      y: "35%",
    },
    {
      id: "cooling",
      title: language === "en" ? "Micro Cooling System" : "Micro Sistema de Resfriamento",
      sub: language === "en" ? "Active Dual Vent Terminals" : "Terminais Ativos de Ventilação Dupla",
      description: language === "en"
        ? "Two brushless micro-ventilation fans circulating clean air through dedicated carbon composite internal channels. Thermally regulates humidity and heat index directly inside the helmet shell, reducing fatigue by up to 34%."
        : "Dois microventiladores sem escovas circulando ar limpo através de canais internos dedicados de composto de carbono. Regula termicamente a umidade e o índice de calor diretamente dentro do casco do capacete, reduzindo a fadiga em até 34%.",
      specs: language === "en" ? [
        "Quiet brushless dual-bearing design", 
        "Active thermal feedback throttle", 
        "IP67 dust and splash waterproof rating"
      ] : [
        "Design silencioso de rolamento duplo sem escovas", 
        "Acelerador de feedback térmico ativo", 
        "Classificação IP67 à prova de poeira e respingos"
      ],
      icon: Wind,
      x: "55%",
      y: "14%",
    },
    {
      id: "sos",
      title: language === "en" ? "SOS Panic Module" : "Módulo de Pânico SOS",
      sub: language === "en" ? "Manual Rescue Trigger" : "Gatilho de Resgate Manual",
      description: language === "en"
        ? "A tactile, glove-operable red safety button on the underside of the ear pad. Instantly overrides other communication streams to transmit priority distress logs and high-definition local microphone audio feed to site managers."
        : "Um botão de segurança vermelho tátil, operável com luvas, na parte inferior da almofada do ouvido. Substitui instantaneamente outros fluxos de comunicação para transmitir registros de socorro prioritários e áudio de microfone local de alta definição para gerentes de canteiro.",
      specs: language === "en" ? [
        "Glove-friendly textured mechanical button", 
        "Accidental activation guard gate", 
        "Self-charging backup capacitor loop"
      ] : [
        "Botão mecânico texturizado fácil de usar com luvas", 
        "Grade protetora contra ativação acidental", 
        "Loop de capacitor de backup autorecarregável"
      ],
      icon: AlertTriangle,
      x: "40%",
      y: "85%",
    },
    {
      id: "processor",
      title: language === "en" ? "AI Edge Processor" : "Processador Edge IA",
      sub: language === "en" ? "Titanium Neuro-Core Chip" : "Chip de Núcleo Neural de Titânio",
      description: language === "en"
        ? "A localized edge TPU computing module executing safety neural nets natively on the helmet. Processes computer vision streams, atmospheric gas levels, and inertial falls instantly without requiring high-speed cloud link latency."
        : "Um módulo de computação TPU edge localizado que executa redes neurais de segurança nativamente no capacete. Processa fluxos de visão computacional, níveis de gases atmosféricos e quedas inerciais instantaneamente, sem exigir latência de link em nuvem de alta velocidade.",
      specs: language === "en" ? [
        "4.2 TOPS safety performance chip", 
        "Military-grade encryption safety loop", 
        "Sips power - less than 0.5W consumption"
      ] : [
        "Chip de desempenho de segurança com 4,2 TOPS", 
        "Loop de segurança de criptografia de nível militar", 
        "Baixo consumo de energia - menos de 0,5W"
      ],
      icon: Cpu,
      x: "72%",
      y: "55%",
    }
  ], [language]);

  const currentFeature = useMemo(() => features.find((f) => f.id === activeFeature) || features[0], [features, activeFeature]);

  return (
    <section 
      id="hardware" 
      className="py-24 bg-titan-dark text-white relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(159,255,0,0.03)_0%,transparent_65%)] pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        
        {/* Title */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="font-mono text-xs font-bold text-brand uppercase tracking-widest block mb-2">
            {language === "en" ? "Industrial Hardware Core" : "Núcleo de Hardware Industrial"}
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-black tracking-tight mb-4">
            {language === "en" ? "TitanSafe X Product Anatomy" : "Anatomia do Produto TitanSafe X"}
          </h2>
          <p className="text-white/60 text-sm md:text-base font-medium">
            {language === "en"
              ? "Hover or click on the interactive glowing hotspots on the helmet below to explore the specs of its seven carbon and titanium integrated hardware subsystems."
              : "Passe o mouse ou clique nos pontos ativos brilhantes e interativos no capacete abaixo para explorar as especificações de seus sete subsistemas de hardware integrados de carbono e titânio."}
          </p>
        </div>

        {/* Visual Showcase Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Interactive Image Frame (lg:col-span-7) */}
          <div className="lg:col-span-7 flex items-center justify-center relative min-h-[400px] md:min-h-[500px]">
            
            {/* The Product Image container */}
            <div className="relative w-full max-w-[500px] aspect-square rounded-[3rem] overflow-hidden bg-gradient-to-br from-white/5 to-white/0 border border-white/10 shadow-3xl flex items-center justify-center">
              
              <img
                src={IMAGES.hud}
                alt="TitanSafe X Smart Helmet Premium Carbon Fiber Product Shot"
                className="w-full h-full object-cover select-none filter hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />

              {/* Glowing Vector Connection Lines (rendered as decorative rings on hotspots) */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
                {features.map((feature) => {
                  const isActive = feature.id === activeFeature;
                  if (!isActive) return null;
                  return (
                    <motion.g key={`svg-line-${feature.id}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
                      {/* Interactive indicator circle on top of active item */}
                      <circle cx={feature.x} cy={feature.y} r="18" fill="none" stroke="#9FFF00" strokeWidth="1.5" strokeDasharray="4,4" className="animate-[spin_8s_linear_infinite]" />
                    </motion.g>
                  );
                })}
              </svg>

              {/* Hotspots */}
              {features.map((feature) => {
                const isActive = feature.id === activeFeature;
                return (
                  <button
                    key={feature.id}
                    onClick={() => setActiveFeature(feature.id)}
                    className="absolute p-2 pointer-events-auto transform -translate-x-1/2 -translate-y-1/2 cursor-pointer z-20 group"
                    style={{ left: feature.x, top: feature.y }}
                  >
                    {/* Ring Glow outer */}
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                      isActive 
                        ? "bg-brand text-titan-dark scale-110 shadow-lg shadow-brand/40" 
                        : "bg-black/80 hover:bg-white text-white hover:text-titan-dark border border-white/20 hover:scale-105 shadow-md"
                    }`}>
                      <feature.icon className="w-4 h-4" />
                    </div>

                    {/* Ping Animation ring */}
                    {!isActive && (
                      <span className="absolute inset-0 rounded-full bg-brand/30 animate-ping pointer-events-none" />
                    )}

                    {/* Tooltip on Hover */}
                    <span className="absolute bottom-10 left-1/2 transform -translate-x-1/2 bg-titan-dark/95 border border-white/10 px-3 py-1 rounded-lg text-[10px] font-bold font-mono tracking-wider whitespace-nowrap text-white opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-md">
                      {feature.title}
                    </span>
                  </button>
                );
              })}

            </div>

          </div>

          {/* Technical Specs & Details Drawer (lg:col-span-5) */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            
            <AnimatePresence mode="wait">
              <motion.div
                key={currentFeature.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="dark-glass-effect p-8 rounded-[2rem] border border-white/10 shadow-2xl relative"
                id="product-specs-drawer"
              >
                {/* Upper Tag */}
                <div className="flex items-center gap-2 text-brand mb-4">
                  <currentFeature.icon className="w-5 h-5" />
                  <span className="font-mono text-xs font-bold tracking-widest uppercase">
                    {language === "en" ? "System Diagnostic" : "Diagnóstico do Sistema"}
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-display font-black text-2xl mb-1 text-white">
                  {currentFeature.title}
                </h3>
                <p className="text-xs font-bold font-mono text-white/40 mb-6 uppercase tracking-wider">
                  {currentFeature.sub}
                </p>

                {/* Main description */}
                <p className="text-xs text-white/70 leading-relaxed font-medium mb-8">
                  {currentFeature.description}
                </p>

                {/* Sub specs listing */}
                <div className="flex flex-col gap-3">
                  <span className="text-[10px] font-mono text-white/40 font-bold uppercase tracking-wider">
                    {language === "en" ? "SPECIFICATIONS:" : "ESPECIFICAÇÕES:"}
                  </span>
                  {currentFeature.specs.map((spec, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs text-white/80 font-medium">
                      <CheckCircle2 className="w-4 h-4 text-brand shrink-0 mt-0.5" />
                      <span>{spec}</span>
                    </div>
                  ))}
                </div>

                {/* Bottom interactive nav dots for ease of use */}
                <div className="flex items-center gap-2 mt-8 pt-6 border-t border-white/5">
                  <span className="text-[10px] font-mono text-white/30 font-bold uppercase mr-2">
                    {language === "en" ? "Quick Navigate:" : "Navegação Rápida:"}
                  </span>
                  <div className="flex gap-1.5">
                    {features.map((feature) => (
                      <button
                        key={feature.id}
                        onClick={() => setActiveFeature(feature.id)}
                        className={`w-2.5 h-2.5 rounded-full transition-all cursor-pointer ${
                          feature.id === activeFeature ? "bg-brand w-5" : "bg-white/20 hover:bg-white/40"
                        }`}
                        title={feature.title}
                      />
                    ))}
                  </div>
                </div>

              </motion.div>
            </AnimatePresence>

          </div>

        </div>

      </div>
    </section>
  );
}
