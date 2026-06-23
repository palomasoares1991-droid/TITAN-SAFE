import React, { useMemo } from "react";
import { Shield, Github, Twitter, Linkedin } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const { language } = useLanguage();

  const productLinks = useMemo(() => [
    { label: language === "en" ? "TitanSafe X Visor" : "Visor TitanSafe X", id: "visor" },
    { label: language === "en" ? "Hardware Anatomy" : "Anatomia do Hardware", id: "hardware" },
    { label: language === "en" ? "Enterprise Pricing" : "Preços Corporativos", id: "cta" },
    { label: language === "en" ? "Live Simulation" : "Simulação ao Vivo", id: "sos" },
  ], [language]);

  const techLinks = useMemo(() => [
    { label: language === "en" ? "Edge AI Neuro-Core" : "Núcleo Neural de IA", id: "tech" },
    { label: language === "en" ? "5G & Satellite Link" : "Link 5G e Satélite", id: "tech" },
    { label: language === "en" ? "UWB Radar Sensors" : "Sensores de Radar UWB", id: "tech" },
    { label: language === "en" ? "Active Thermoregulation" : "Termorregulação Ativa", id: "tech" },
  ], [language]);

  const industryLinks = useMemo(() => [
    { label: language === "en" ? "Heavy Construction" : "Construção Pesada", id: "hero" },
    { label: language === "en" ? "Steel Refining" : "Refino de Aço", id: "hero" },
    { label: language === "en" ? "Offshore Mining" : "Mineração Offshore", id: "hero" },
    { label: language === "en" ? "Chemical Processing" : "Processamento Químico", id: "hero" },
  ], [language]);

  const resourcesLinks = useMemo(() => [
    { label: language === "en" ? "Safety Whitepaper" : "Whitepaper de Segurança", id: "command" },
    { label: language === "en" ? "Deployment Manual" : "Manual de Implantação", id: "command" },
    { label: language === "en" ? "API Reference Docs" : "Documentação da API", id: "tech" },
    { label: language === "en" ? "Enterprise Support" : "Suporte Corporativo", id: "cta" },
  ], [language]);

  const handleLinkClick = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    onNavigate(id);
  };

  return (
    <footer className="bg-titan-dark text-white pt-20 pb-12 relative overflow-hidden" id="titan-footer">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        
        {/* Main Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-16">
          
          {/* Logo & Pitch Column (lg:col-span-4) */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <div className="flex items-center gap-2 text-xl md:text-2xl font-black tracking-tighter select-none">
              <div className="w-8 h-8 bg-brand rounded-xs flex items-center justify-center shrink-0 shadow-sm shadow-brand/10">
                <div className="w-4 h-4 bg-titan-dark rounded-full" />
              </div>
              <span className="font-display text-white">
                TITANSAFE <span className="text-brand bg-white/10 px-1.5 py-0.5 rounded ml-0.5 font-black text-xs md:text-sm shadow-sm inline-block leading-none">X</span>
              </span>
            </div>

            <p className="text-white/50 text-xs leading-relaxed max-w-sm font-medium">
              {language === "en"
                ? "The premium, AI-powered industrial safety helmet. Fusing military-grade physical protection with augmented reality and proactive edge diagnostics to protect, prevent, and save lives in every scenario."
                : "O capacete inteligente e premium de segurança industrial movido a IA. Unindo proteção física de nível militar com realidade aumentada e diagnósticos proativos para proteger, prevenir e salvar vidas em todos os cenários."}
            </p>

            {/* Social Links */}
            <div className="flex gap-4">
              <a href="#" className="p-2.5 bg-white/5 hover:bg-white/10 rounded-lg text-white/60 hover:text-white transition-colors" aria-label="LinkedIn">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#" className="p-2.5 bg-white/5 hover:bg-white/10 rounded-lg text-white/60 hover:text-white transition-colors" aria-label="Twitter">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="p-2.5 bg-white/5 hover:bg-white/10 rounded-lg text-white/60 hover:text-white transition-colors" aria-label="GitHub">
                <Github className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Links Columns (lg:col-span-8) */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
            
            {/* Product column */}
            <div className="flex flex-col gap-4">
              <h4 className="font-display font-black text-xs uppercase tracking-widest text-brand">
                {language === "en" ? "Product" : "Produto"}
              </h4>
              <ul className="flex flex-col gap-2.5 text-xs font-semibold text-white/60">
                {productLinks.map((link) => (
                  <li key={link.label}>
                    <a href={`#${link.id}`} onClick={(e) => handleLinkClick(link.id, e)} className="hover:text-white transition-colors">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Technology column */}
            <div className="flex flex-col gap-4">
              <h4 className="font-display font-black text-xs uppercase tracking-widest text-brand">
                {language === "en" ? "Technology" : "Tecnologia"}
              </h4>
              <ul className="flex flex-col gap-2.5 text-xs font-semibold text-white/60">
                {techLinks.map((link) => (
                  <li key={link.label}>
                    <a href={`#${link.id}`} onClick={(e) => handleLinkClick(link.id, e)} className="hover:text-white transition-colors">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Industries column */}
            <div className="flex flex-col gap-4">
              <h4 className="font-display font-black text-xs uppercase tracking-widest text-brand">
                {language === "en" ? "Industries" : "Indústrias"}
              </h4>
              <ul className="flex flex-col gap-2.5 text-xs font-semibold text-white/60">
                {industryLinks.map((link) => (
                  <li key={link.label}>
                    <a href={`#${link.id}`} onClick={(e) => handleLinkClick(link.id, e)} className="hover:text-white transition-colors">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources column */}
            <div className="flex flex-col gap-4">
              <h4 className="font-display font-black text-xs uppercase tracking-widest text-brand">
                {language === "en" ? "Resources" : "Recursos"}
              </h4>
              <ul className="flex flex-col gap-2.5 text-xs font-semibold text-white/60">
                {resourcesLinks.map((link) => (
                  <li key={link.label}>
                    <a href={`#${link.id}`} onClick={(e) => handleLinkClick(link.id, e)} className="hover:text-white transition-colors">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

          </div>

        </div>

        {/* Lower copyright bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] font-mono uppercase font-bold text-white/30">
          <div>
            {language === "en" 
              ? "TitanSafe X © 2026. All rights reserved." 
              : "TitanSafe X © 2026. Todos os direitos reservados."}
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">
              {language === "en" ? "Privacy Policy" : "Política de Privacidade"}
            </a>
            <a href="#" className="hover:text-white transition-colors">
              {language === "en" ? "Terms of Deployment" : "Termos de Implantação"}
            </a>
            <a href="#" className="hover:text-white transition-colors">
              {language === "en" ? "Security Audit" : "Auditoria de Segurança"}
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
