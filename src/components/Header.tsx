import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Shield, Menu, X, ArrowRight, ExternalLink, Globe } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

interface HeaderProps {
  onNavigate: (sectionId: string) => void;
}

export default function Header({ onNavigate }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  const navItems = [
    { label: t("nav.product"), id: "hero" },
    { label: t("nav.product") === "Produto" ? "Visor" : "Visor Experience", id: "visor" },
    { label: t("nav.technology"), id: "tech" },
    { label: t("nav.safety") === "Segurança" ? "Sistema SOS" : "SOS System", id: "sos" },
    { label: t("nav.product") === "Produto" ? "Dashboard" : "Command Center", id: "command" },
    { label: t("nav.product") === "Produto" ? "Anatomia" : "Hardware Showcase", id: "hardware" },
    { label: t("nav.product") === "Produto" ? "Galeria 4K" : "4K Gallery", id: "gallery" },
    { label: t("nav.build"), id: "configurator" },
  ];

  const handleNavClick = (id: string) => {
    onNavigate(id);
    setIsOpen(false);
  };

  const toggleLanguage = () => {
    setLanguage(language === "en" ? "pt" : "en");
  };

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 px-4 md:px-8 py-4"
      id="titan-header"
    >
      <div className="max-w-7xl mx-auto glass-effect rounded-2xl px-6 py-4 flex items-center justify-between shadow-sm border border-white/40">
        {/* Logo */}
        <div 
          onClick={() => handleNavClick("hero")}
          className="flex items-center gap-2 cursor-pointer group text-xl md:text-2xl font-black tracking-tighter select-none"
          id="header-logo-container"
        >
          <div className="w-8 h-8 bg-brand rounded-xs flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-300 shadow-sm shadow-brand/10">
            <div className="w-4 h-4 bg-titan-dark rounded-full" />
          </div>
          <span className="font-display text-titan-dark">
            TITANSAFE <span className="text-brand bg-titan-dark px-1.5 py-0.5 rounded ml-0.5 font-black text-xs md:text-sm shadow-sm inline-block leading-none">X</span>
          </span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1" id="header-nav-desktop">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className="px-3 py-2 text-xs xl:text-sm font-medium text-titan-text/70 hover:text-titan-dark transition-colors relative group"
            >
              {item.label}
              <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-brand scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center" />
            </button>
          ))}
        </nav>

        {/* Desktop Call to Actions & Language Select */}
        <div className="hidden lg:flex items-center gap-4" id="header-ctas-desktop">
          {/* Language Switcher */}
          <button
            onClick={toggleLanguage}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-titan-dark/10 bg-white/40 hover:bg-white/80 text-titan-text hover:text-titan-dark text-xs font-bold font-mono tracking-wider transition-all shadow-xs cursor-pointer"
          >
            <Globe className="w-3.5 h-3.5 text-brand" />
            <span>{language.toUpperCase()}</span>
          </button>

          <button 
            onClick={() => handleNavClick("cta")}
            className="px-4 py-2 text-sm font-medium text-titan-text hover:text-titan-dark transition-colors"
          >
            {language === "en" ? "Contact Sales" : "Falar com Vendas"}
          </button>
          <button 
            onClick={() => handleNavClick("cta")}
            className="px-5 py-2.5 bg-titan-dark text-white rounded-xl text-sm font-semibold hover:bg-black transition-all flex items-center gap-2 group hover:shadow-lg hover:shadow-brand/20 active:scale-95"
          >
            <span>{t("nav.demo")}</span>
            <ArrowRight className="w-4 h-4 text-brand group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Mobile Navigation & Language Toggles */}
        <div className="flex items-center gap-2 lg:hidden">
          {/* Language switcher for mobile (always visible) */}
          <button
            onClick={toggleLanguage}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-titan-dark/10 bg-white/40 text-titan-text text-xs font-black font-mono transition-all cursor-pointer"
          >
            <Globe className="w-3 h-3 text-brand" />
            <span>{language.toUpperCase()}</span>
          </button>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 text-titan-dark hover:bg-white/50 rounded-xl transition-colors"
            aria-label="Toggle menu"
            id="header-menu-toggle"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="absolute top-24 left-4 right-4 z-40 glass-effect p-6 rounded-2xl border border-white/50 shadow-xl flex flex-col gap-4 md:hidden"
            id="header-mobile-drawer"
          >
            <div className="flex flex-col gap-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className="w-full text-left py-3 px-4 rounded-xl hover:bg-white/60 text-base font-semibold text-titan-text transition-colors flex items-center justify-between group"
                >
                  <span>{item.label}</span>
                  <ArrowRight className="w-4 h-4 text-brand opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </button>
              ))}
            </div>

            <hr className="border-titan-text/10 my-1" />

            <div className="flex flex-col gap-3">
              <button
                onClick={() => handleNavClick("cta")}
                className="w-full py-3 text-center text-sm font-bold text-titan-text hover:bg-white/50 rounded-xl transition-all"
              >
                {language === "en" ? "Contact Sales" : "Falar com Vendas"}
              </button>
              <button
                onClick={() => handleNavClick("cta")}
                className="w-full py-3 bg-titan-dark text-white rounded-xl text-sm font-bold hover:bg-black transition-all flex items-center justify-center gap-2"
              >
                <span>{t("nav.demo")}</span>
                <ArrowRight className="w-4 h-4 text-brand" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
