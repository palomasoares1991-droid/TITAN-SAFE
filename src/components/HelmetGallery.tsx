import React, { useState, useRef, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ZoomIn, Search, Info, Cpu, Eye, ShieldAlert, Radio, Sliders, ChevronRight
} from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { IMAGES } from "../types";

interface HighlightPoint {
  x: string;
  y: string;
  titleEn: string;
  titlePt: string;
  descEn: string;
  descPt: string;
}

interface GalleryItem {
  id: string;
  titleEn: string;
  titlePt: string;
  subtitleEn: string;
  subtitlePt: string;
  descriptionEn: string;
  descriptionPt: string;
  image: string;
  techSpecs: {
    labelEn: string;
    labelPt: string;
    value: string;
  }[];
  highlights: HighlightPoint[];
}

export default function HelmetGallery() {
  const { language, t } = useLanguage();
  const [activeItem, setActiveItem] = useState("visor_view");
  const [zoomFactor, setZoomFactor] = useState(2.5);
  const [lensSize, setLensSize] = useState(120);
  const [showLens, setShowLens] = useState(false);
  const [lensPos, setLensPos] = useState({ x: 0, y: 0 });
  const [bgPos, setBgPos] = useState({ x: "50%", y: "50%" });
  const [containerSize, setContainerSize] = useState({ width: 0, height: 0 });
  const [selectedHighlight, setSelectedHighlight] = useState<HighlightPoint | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);

  const galleryItems: GalleryItem[] = useMemo(() => [
    {
      id: "visor_view",
      titleEn: "Smart AR HUD Visor",
      titlePt: "Visor Smart AR HUD",
      subtitleEn: "Operator HUD Real-Time Interface",
      subtitlePt: "Interface HUD em Tempo Real do Operador",
      descriptionEn: "High-luminance dual-layer Micro-OLED augmented reality display seamlessly projecting map routes, biometric indexes, gas alerts, and local AI hazard predictions directly on the glass surface.",
      descriptionPt: "Display de realidade aumentada Micro-OLED de dupla camada de alta luminosidade que projeta de forma integrada rotas de mapas, índices biométricos, alertas de gás e previsões de perigos por IA de borda diretamente na superfície de vidro.",
      image: IMAGES.hud,
      techSpecs: [
        { labelEn: "Peak Brightness", labelPt: "Brilho Máximo", value: "5000 nits" },
        { labelEn: "AR Refresh Rate", labelPt: "Taxa de Atualização", value: "120 Hz" },
        { labelEn: "Visor Material", labelPt: "Material do Visor", value: "Impact-grade Polycarbonate" },
        { labelEn: "Light Transmittance", labelPt: "Transmitância de Luz", value: "92.4%" }
      ],
      highlights: [
        {
          x: "28%",
          y: "38%",
          titleEn: "Biometric Readings",
          titlePt: "Leituras Biométricas",
          descEn: "Displays 115 BPM heart rate and 37.2°C temperature directly to identify operator stress levels in heavy work shifts.",
          descPt: "Exibe frequência cardíaca de 115 BPM e temperatura de 37.2°C diretamente para identificar níveis de estresse e estafa do operador."
        },
        {
          x: "62%",
          y: "36%",
          titleEn: "Local GPS Mini-Map",
          titlePt: "Mini-Mapa GPS Local",
          descEn: "Centimeter-accurate pathfinder showing safe access zones, equipment location, and exit routes.",
          descPt: "Localizador com precisão centimétrica indicando rotas de fuga seguras, posições de maquinários e rotas aprovadas."
        },
        {
          x: "48%",
          y: "55%",
          titleEn: "Active HUD Overlay",
          titlePt: "Sobreposição de HUD Ativa",
          descEn: "Dynamic user-interface overlay with custom zero-latency contrast compensation based on extreme sunlight levels.",
          descPt: "Painel dinâmico com compensação de contraste com latência zero baseado no nível de brilho do sol externo."
        }
      ]
    },
    {
      id: "carbon_weave",
      titleEn: "Military-Grade Carbon Shell",
      titlePt: "Casco de Carbono Militar",
      subtitleEn: "Full Shell Autoclave Assembly",
      subtitlePt: "Estrutura Trançada de Carbono de Alta Resistência",
      descriptionEn: "Constructed with multi-axial aerospace-grade carbon fiber woven at precise angles for absorbing physical impact forces up to 2.4 tons while remaining extremely lightweight on the wearer's head.",
      descriptionPt: "Construído com fibra de carbono aeroespacial de nível militar, trançada em ângulos de alta precisão para dispersar impactos físicos de até 2.4 toneladas de força com peso ultraleve no pescoço do operador.",
      image: "/src/assets/images/titansafe_product_1782243030178.jpg",
      techSpecs: [
        { labelEn: "Tensile Strength", labelPt: "Resistência de Tensão", value: "4800 MPa" },
        { labelEn: "Impact Absorption", labelPt: "Absorção de Impacto", value: "Up to 24 kN force" },
        { labelEn: "Total Shell Weight", labelPt: "Peso Total do Casco", value: "320g" },
        { labelEn: "Waterproof Standard", labelPt: "Índice de Proteção", value: "IP67 Dust & Splashes" }
      ],
      highlights: [
        {
          x: "52%",
          y: "14%",
          titleEn: "Ventilation Channel",
          titlePt: "Canal de Exaustão Ativo",
          descEn: "Thermoregulated active impeller outlet expelling warm air and sweat index up to 34% more efficiently.",
          descPt: "Exaustor termo-regulado ativo eliminando calor e umidade acumulados de forma 34% mais eficiente."
        },
        {
          x: "48%",
          y: "30%",
          titleEn: "5G & Wi-Fi Telemetry Pod",
          titlePt: "Módulo de Telemetria 5G/Wi-Fi",
          descEn: "Integrated low-profile multi-band antenna array routing real-time data logs and streams securely to base camp.",
          descPt: "Antena integrada de perfil baixo para enviar logs e fluxos de dados de segurança com criptografia de ponta."
        },
        {
          x: "48%",
          y: "71%",
          titleEn: "Adaptive Fit Adjustment Dial",
          titlePt: "Botão de Ajuste Adaptativo",
          descEn: "Steel wire-actuated micrometric adjustment tension system ensuring a safe and slip-proof lock on the worker's head.",
          descPt: "Sistema micrométrico por cabos de aço que garante travamento firme e confortável do capacete mesmo em tombos ou ventanias."
        }
      ]
    },
    {
      id: "side_sensors",
      titleEn: "Sensory & Camera Array",
      titlePt: "Conjunto Lateral de Sensores",
      subtitleEn: "Lateral Electronics Integration",
      subtitlePt: "Integração Eletrônica e Percepção Lateral",
      descriptionEn: "Highly protected side-mount chassis housing the high-accuracy GNSS GPS modules, low-light wide-angle cameras, and conductive sweatband biometric readers for multi-threat industrial environments.",
      descriptionPt: "Chassi lateral reforçado contra poeira e detritos que protege os módulos GNSS GPS multibanda, câmeras olho de peixe para visão noturna e sensores eletrotérmicos de faixa de suor.",
      image: IMAGES.product,
      techSpecs: [
        { labelEn: "Camera Resolution", labelPt: "Resolução de Câmera", value: "4K UHD @ 60 FPS" },
        { labelEn: "GNSS Frequency bands", labelPt: "Bandas de Frequência GPS", value: "L1, L2, L5" },
        { labelEn: "Edge Computing Speed", labelPt: "Desempenho da IA Local", value: "4.2 TOPS" },
        { labelEn: "Sensor Sample Rate", labelPt: "Amostragem do Sensor", value: "250 Hz" }
      ],
      highlights: [
        {
          x: "43%",
          y: "40%",
          titleEn: "360° Safety Camera Module",
          titlePt: "Módulo de Câmera 360°",
          descEn: "Fitted with Sony Starvis low-light sensor and 160° ultra-wide field of view to analyze worker surroundings.",
          descPt: "Equipado com sensor de baixa luz Sony Starvis e lente ultra-angular de 160° para varredura do ambiente."
        },
        {
          x: "62%",
          y: "37%",
          titleEn: "Multi-band GNSS GPS Antenna",
          titlePt: "Antena GPS Multibanda GNSS",
          descEn: "Utilizes RTK corrections to map coordinates with sub-meter 0.1m precision inside steel-dense structures.",
          descPt: "Conecta-se a redes RTK para dar localização em tempo real com precisão de 10cm mesmo entre estruturas metálicas densas."
        },
        {
          x: "53%",
          y: "55%",
          titleEn: "Biometric PPG Sweatband Contact",
          titlePt: "Sensor PPG Contato de Suor",
          descEn: "Direct medical-grade biometric reading sensor on the forehead tracking cardiac activity and thermal metrics.",
          descPt: "Ponto de leitura biométrica de contato na testa para monitorar estafa, batimentos e desidratação."
        }
      ]
    },
    {
      id: "emergency_rescue",
      titleEn: "Construction & Action View",
      titlePt: "Cenário de Ação e Obras",
      subtitleEn: "Real-world Active Emergency",
      subtitlePt: "Emergência Ativa em Campo de Obras",
      descriptionEn: "The TitanSafe X in action on a real construction site. Designed to withstand dust storms, heavy moisture, and automatically activate SOS rescue lines when fatal falls or heavy cranial impact vectors are identified.",
      descriptionPt: "O TitanSafe X em ação real em um canteiro de obras. Projetado para resistir a tempestades de poeira e umidade severa, ativando resgates SOS automaticamente se identificar quedas livres ou impactos extremos no crânio.",
      image: IMAGES.sos,
      techSpecs: [
        { labelEn: "SOS Activation Delay", labelPt: "Atraso do Alerta SOS", value: "3 seconds automatic" },
        { labelEn: "Impact Threshold Trigger", labelPt: "Gatilho de Impacto", value: "G-force > 9.0G" },
        { labelEn: "Satellite Fallback", labelPt: "Reserva de Satélite", value: "Dual redundant array" },
        { labelEn: "Battery Reserve Life", labelPt: "Reserva da Bateria", value: "Up to 72 hours under distress" }
      ],
      highlights: [
        {
          x: "55%",
          y: "33%",
          titleEn: "Carbon Shell Deflector",
          titlePt: "Defletor de Impacto de Carbono",
          descEn: "Reinforced helmet crown reflecting heavy falling debris away from the neck axis to prevent severe spinal column stress.",
          descPt: "Estrutura reforçada de topo de capacete que redireciona detritos que caem de grandes alturas para longe do eixo do pescoço."
        },
        {
          x: "60%",
          y: "50%",
          titleEn: "Active SOS Visual Beacon",
          titlePt: "Sinalizador Visual SOS Ativo",
          descEn: "LED profile switches instantly to flashing strobe hazard colors (Phoenix Orange/Crimson Threat) to alert local personnel.",
          descPt: "O perfil de cores do LED muda instantaneamente para pulsos vermelhos/laranjas de alta intensidade para guiar socorristas locais."
        },
        {
          x: "48%",
          y: "41%",
          titleEn: "Transparent Visor HUD Alerts",
          titlePt: "Alertas Visuais no Visor",
          descEn: "Inner system screen displays active 112 emergency calling logs, vital checks, and location coordinates.",
          descPt: "A tela interna exibe registros de chamada ativa para a central, coordenadas e estado de saúde atual do ferido."
        }
      ]
    }
  ], [language, IMAGES]);

  const activeGalleryItem = useMemo(() => {
    return galleryItems.find(item => item.id === activeItem) || galleryItems[0];
  }, [activeItem, galleryItems]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const container = e.currentTarget;
    const rect = container.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (x < 0 || y < 0 || x > rect.width || y > rect.height) {
      setShowLens(false);
      return;
    }

    setLensPos({ x, y });
    setContainerSize({ width: rect.width, height: rect.height });

    // Calculate background percentages
    const xp = (x / rect.width) * 100;
    const yp = (y / rect.height) * 100;
    setBgPos({ x: `${xp}%`, y: `${yp}%` });
    setShowLens(true);
  };

  const handleMouseLeave = () => {
    setShowLens(false);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 0) return;
    const touch = e.touches[0];
    const container = e.currentTarget;
    const rect = container.getBoundingClientRect();
    const x = touch.clientX - rect.left;
    const y = touch.clientY - rect.top;

    if (x < 0 || y < 0 || x > rect.width || y > rect.height) {
      setShowLens(false);
      return;
    }

    setLensPos({ x, y });
    setContainerSize({ width: rect.width, height: rect.height });

    const xp = (x / rect.width) * 100;
    const yp = (y / rect.height) * 100;
    setBgPos({ x: `${xp}%`, y: `${yp}%` });
    setShowLens(true);
  };

  return (
    <section 
      id="gallery" 
      className="py-24 bg-titan-dark text-white relative overflow-hidden"
    >
      {/* Decorative backdrop gradients */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(159,255,0,0.025)_0%,transparent_55%)] pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs font-bold text-brand uppercase tracking-widest block mb-2">
            {t("4K Deep Inspection Lens", "Lente de Inspeção Profunda 4K")}
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-black tracking-tight text-white mb-4">
            {t("Extreme Detail Helmet Gallery", "Galeria de Detalhes do Capacete")}
          </h2>
          <p className="text-white/60 text-sm md:text-base leading-relaxed">
            {t(
              "Explore every square millimeter of our smart helmet in ultra-high resolution. Select a viewpoint, hover your cursor over the active element to activate the magnifying glass, and configure zoom levels to inspect the carbon weave and electronic subsystems.",
              "Explore cada milímetro quadrado do nosso capacete inteligente em ultra-alta resolução. Escolha uma perspectiva, passe o mouse sobre a imagem para ativar a lupa de zoom e verifique a trama de carbono e os sistemas eletrônicos em detalhes."
            )}
          </p>
        </div>

        {/* Outer Interactive Shell */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* LEFT COLUMN: Perspective thumbnails (Col-span 3) */}
          <div className="lg:col-span-3 flex flex-row lg:flex-col gap-3 overflow-x-auto lg:overflow-x-visible pb-4 lg:pb-0 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
            {galleryItems.map((item) => {
              const isActive = item.id === activeItem;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveItem(item.id);
                    setSelectedHighlight(null);
                  }}
                  className={`flex-1 lg:flex-none text-left min-w-[200px] lg:min-w-0 p-4 rounded-2xl border transition-all duration-300 relative group shrink-0 ${
                    isActive 
                      ? "bg-white/10 border-brand/40 shadow-lg shadow-brand/5" 
                      : "bg-white/5 border-white/5 hover:bg-white/10 hover:border-white/15"
                  }`}
                >
                  <div className="flex gap-3 items-center">
                    {/* Tiny visual thumbnail */}
                    <div className="w-12 h-12 rounded-lg overflow-hidden border border-white/10 shrink-0 relative bg-black">
                      <img 
                        src={item.image} 
                        alt={item.titleEn} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                      {isActive && (
                        <div className="absolute inset-0 bg-brand/10 border border-brand/50" />
                      )}
                    </div>
                    {/* Texts */}
                    <div className="overflow-hidden">
                      <span className="block text-[10px] font-mono font-extrabold text-brand/80 tracking-wider uppercase truncate">
                        {t(item.subtitleEn, item.subtitlePt)}
                      </span>
                      <span className="block font-display font-bold text-xs text-white truncate group-hover:text-brand transition-colors">
                        {t(item.titleEn, item.titlePt)}
                      </span>
                    </div>
                  </div>
                  {isActive && (
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-brand hidden lg:block" />
                  )}
                </button>
              );
            })}

            {/* Micro instructions box */}
            <div className="hidden lg:block mt-6 p-4 rounded-2xl bg-white/5 border border-white/5 text-xs text-white/50 leading-relaxed">
              <div className="flex gap-2 items-start mb-2">
                <Search className="w-4 h-4 text-brand shrink-0 mt-0.5 animate-pulse" />
                <span className="font-bold text-white font-mono text-[10px] uppercase tracking-wider">
                  {t("Interactive Lens Tips", "Dicas de Uso da Lupa")}
                </span>
              </div>
              <p>
                {t(
                  "Move your mouse or finger across the image container to inspect micron-level carbon thread lines, camera lenses, and HUD biometric readings. Use the slider on the right to increase details.",
                  "Passe o mouse ou deslize o dedo sobre a imagem para inspecionar fios de carbono, lentes de câmeras e estatísticas do HUD. Utilize o controle deslizante à direita para ajustar o nível do zoom."
                )}
              </p>
            </div>
          </div>

          {/* MIDDLE COLUMN: Image Container with Real-Time Zoom Lens (Col-span 6) */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            <div 
              ref={containerRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleMouseLeave}
              className="relative w-full aspect-[4/3] rounded-[2rem] overflow-hidden bg-black border border-white/10 shadow-3xl select-none group cursor-crosshair"
            >
              <img 
                src={activeGalleryItem.image} 
                alt={t(activeGalleryItem.titleEn, activeGalleryItem.titlePt)} 
                className="w-full h-full object-cover transition-opacity duration-300"
                referrerPolicy="no-referrer"
              />

              {/* Glowing active hotspots on the actual image */}
              <AnimatePresence>
                {!showLens && activeGalleryItem.highlights.map((hp, index) => {
                  const isSelected = selectedHighlight?.titleEn === hp.titleEn;
                  return (
                    <motion.button
                      key={index}
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      transition={{ delay: index * 0.1, duration: 0.3 }}
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedHighlight(hp);
                      }}
                      style={{ left: hp.x, top: hp.y }}
                      className="absolute w-6 h-6 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center cursor-pointer group/spot z-20"
                    >
                      <span className={`absolute inset-0 rounded-full animate-ping opacity-60 ${isSelected ? "bg-brand" : "bg-white"}`} />
                      <span className={`w-3.5 h-3.5 rounded-full border border-black shadow-lg transition-transform duration-300 group-hover/spot:scale-125 ${isSelected ? "bg-brand" : "bg-white"}`} />
                    </motion.button>
                  );
                })}
              </AnimatePresence>

              {/* Real-time Magnifying Zoom Lens Circular Overlay */}
              <AnimatePresence>
                {showLens && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.15 }}
                    style={{
                      position: "absolute",
                      left: `${lensPos.x}px`,
                      top: `${lensPos.y}px`,
                      pointerEvents: "none",
                      width: `${lensSize}px`,
                      height: `${lensSize}px`,
                      borderRadius: "50%",
                      border: "3px solid #9FFF00",
                      boxShadow: "0 15px 35px -5px rgba(0,0,0,0.7), 0 0 25px rgba(159,255,0,0.5), inset 0 0 15px rgba(0,0,0,0.5)",
                      backgroundImage: `url(${activeGalleryItem.image})`,
                      backgroundPosition: `${bgPos.x} ${bgPos.y}`,
                      backgroundRepeat: "no-repeat",
                      backgroundSize: `${containerSize.width * zoomFactor}px ${containerSize.height * zoomFactor}px`,
                      transform: "translate(-50%, -50%)",
                      zIndex: 30
                    }}
                  >
                    {/* High-tech crosshairs inside the zoom lens */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-40">
                      <div className="w-8 h-px bg-brand" />
                      <div className="h-8 w-px bg-brand absolute" />
                      <div className="w-12 h-12 rounded-full border border-brand/50 border-dashed absolute" />
                    </div>
                    {/* Small tag showing magnification level */}
                    <div className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-titan-dark/90 border border-brand/30 px-2 py-0.5 rounded-full text-[8px] font-mono font-black text-brand uppercase tracking-wider">
                      {zoomFactor.toFixed(1)}X LENS
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Static top-left watermarks/telemetry details */}
              <div className="absolute top-4 left-6 pointer-events-none flex flex-col gap-0.5">
                <span className="text-[9px] font-mono text-brand font-black uppercase tracking-widest leading-none">
                  TITANSAFE-X DEEP-SIGHT
                </span>
                <span className="text-[8px] font-mono text-white/40 uppercase font-bold leading-none">
                  MODE: ULTRA-ZOOM RENDERER
                </span>
              </div>

              {/* Status active banner */}
              <div className="absolute bottom-4 left-6 pointer-events-none flex items-center gap-1.5 bg-titan-dark/80 backdrop-blur-md border border-white/5 rounded-full px-2.5 py-1 text-[8px] font-mono text-white/60">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>{t("4K STREAM RESOLUTION", "TRANSMISSÃO DE DETALHE EM 4K")}</span>
              </div>
            </div>

            {/* LENS CONTROLS (ZOOM & SIZE) */}
            <div className="bg-white/5 border border-white/5 rounded-2xl p-4 flex flex-col gap-4">
              {/* ZOOM LEVEL CONTROLLER SLIDER */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-white/5">
                <div className="flex items-center gap-2">
                  <ZoomIn className="w-4 h-4 text-brand shrink-0" />
                  <span className="text-xs font-mono font-bold uppercase text-white/70">
                    {t("Magnification Level:", "Nível de Ampliação:")}
                  </span>
                  <span className="bg-brand text-titan-dark text-[10px] font-mono font-extrabold px-2 py-0.5 rounded">
                    {zoomFactor.toFixed(1)}x
                  </span>
                </div>
                <div className="flex-1 flex items-center gap-3">
                  <span className="text-[10px] font-mono text-white/40">1.5x</span>
                  <input 
                    type="range"
                    min="1.5"
                    max="4.5"
                    step="0.1"
                    value={zoomFactor}
                    onChange={(e) => setZoomFactor(parseFloat(e.target.value))}
                    className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-brand"
                  />
                  <span className="text-[10px] font-mono text-white/40">4.5x</span>
                </div>
              </div>

              {/* LENS SIZE CONTROLLER SLIDER */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Search className="w-4 h-4 text-brand shrink-0" />
                  <span className="text-xs font-mono font-bold uppercase text-white/70">
                    {t("Lens Size (Diameter):", "Tamanho da Lupa:")}
                  </span>
                  <span className="bg-brand text-titan-dark text-[10px] font-mono font-extrabold px-2 py-0.5 rounded">
                    {lensSize}px
                  </span>
                </div>
                <div className="flex-1 flex items-center gap-3">
                  <span className="text-[10px] font-mono text-white/40">80px</span>
                  <input 
                    type="range"
                    min="80"
                    max="180"
                    step="5"
                    value={lensSize}
                    onChange={(e) => setLensSize(parseInt(e.target.value))}
                    className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-brand"
                  />
                  <span className="text-[10px] font-mono text-white/40">180px</span>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Detailed Specification Drawer & Active Features (Col-span 3) */}
          <div className="lg:col-span-3 flex flex-col gap-5">
            
            {/* Technical description block */}
            <div className="bg-white/5 border border-white/5 p-5 rounded-3xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-brand/5 rounded-full blur-2xl pointer-events-none" />
              <span className="text-[9px] font-mono font-extrabold text-brand/80 uppercase tracking-widest block mb-1">
                {t(activeGalleryItem.subtitleEn, activeGalleryItem.subtitlePt)}
              </span>
              <h3 className="font-display font-black text-lg text-white mb-3">
                {t(activeGalleryItem.titleEn, activeGalleryItem.titlePt)}
              </h3>
              <p className="text-xs text-white/70 leading-relaxed font-medium">
                {t(activeGalleryItem.descriptionEn, activeGalleryItem.descriptionPt)}
              </p>
            </div>

            {/* Technical Specifications Card list */}
            <div className="bg-white/5 border border-white/5 p-5 rounded-3xl">
              <h4 className="text-[10px] font-mono font-extrabold text-white/50 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                <Sliders className="w-3.5 h-3.5 text-brand" />
                <span>{t("PHYSICAL DIAGNOSTICS", "DIAGNÓSTICOS FÍSICOS")}</span>
              </h4>
              <div className="flex flex-col gap-2.5">
                {activeGalleryItem.techSpecs.map((spec, index) => (
                  <div key={index} className="flex items-center justify-between py-1.5 border-b border-white/5 last:border-b-0 text-xs">
                    <span className="text-white/55 font-medium">{t(spec.labelEn, spec.labelPt)}</span>
                    <span className="font-mono font-bold text-white text-[11px]">{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Selected highlight interactive display */}
            <div className="bg-white/5 border border-white/5 p-5 rounded-3xl flex-1 flex flex-col justify-between min-h-[160px] relative overflow-hidden">
              <div className="absolute top-[-10%] left-[-10%] w-16 h-16 bg-brand/10 rounded-full blur-xl pointer-events-none" />
              <div>
                <h4 className="text-[10px] font-mono font-extrabold text-white/40 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <Info className="w-3.5 h-3.5 text-brand" />
                  <span>{t("SUB-MODULE ANALYSIS", "ANÁLISE DE SUBMÓDULO")}</span>
                </h4>

                <AnimatePresence mode="wait">
                  {selectedHighlight ? (
                    <motion.div
                      key={selectedHighlight.titleEn}
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      transition={{ duration: 0.2 }}
                    >
                      <span className="block text-xs font-bold text-brand mb-1">
                        {t(selectedHighlight.titleEn, selectedHighlight.titlePt)}
                      </span>
                      <p className="text-[11px] text-white/70 leading-relaxed font-medium">
                        {t(selectedHighlight.descEn, selectedHighlight.descPt)}
                      </p>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="no-highlight"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-[11px] text-white/40 italic leading-relaxed"
                    >
                      {t(
                        "Click on any glowing white focal point on the image to select and reveal advanced microscopic structural telemetry.",
                        "Clique em qualquer ponto focal branco e brilhante na imagem para ver a telemetria detalhada de cada micro-estrutura."
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {selectedHighlight && (
                <button
                  onClick={() => setSelectedHighlight(null)}
                  className="mt-4 text-left text-[9px] font-mono font-extrabold text-brand uppercase hover:text-white transition-colors flex items-center gap-1 cursor-pointer"
                >
                  <span>{t("Reset Focus Overlay", "Limpar Foco do Submódulo")}</span>
                  <ChevronRight className="w-3 h-3" />
                </button>
              )}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
