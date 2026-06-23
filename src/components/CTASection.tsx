import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, Calendar, Mail, CheckCircle2, ShieldCheck } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function CTASection() {
  const { language, t } = useLanguage();
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim() !== "") {
      setSubmitted(true);
      setEmail("");
    }
  };

  return (
    <section 
      id="cta" 
      className="py-28 bg-[#EDEEF5] relative overflow-hidden"
    >
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#e2e5f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e5f0_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-80" />
      
      {/* Blurs */}
      <div className="absolute top-1/4 right-1/10 w-96 h-96 bg-brand/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/10 w-96 h-96 bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 md:px-8 relative z-10">
        
        {/* Massive Glassmorphism Call-To-Action Box */}
        <div className="bg-titan-dark text-white rounded-[3rem] px-8 py-16 md:p-16 border border-white/10 shadow-3xl text-center relative overflow-hidden" id="cta-stage-box">
          
          {/* Subtle grid on box */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

          <div className="relative z-10 max-w-2xl mx-auto">
            {/* Upper Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-brand/15 border border-brand/20 rounded-full mb-6"
            >
              <ShieldCheck className="w-4 h-4 text-brand" />
              <span className="font-mono text-[10px] font-black text-brand tracking-widest uppercase">
                {language === "en" ? "Secure Enterprise Upgrade" : "Atualização de Segurança Corporativa"}
              </span>
            </motion.div>

            {/* Headline */}
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight mb-6 text-white">
              {language === "en" ? (
                <>
                  Ready to Transform <br className="hidden sm:inline" />
                  <span className="text-brand">Worker Safety?</span>
                </>
              ) : (
                <>
                  Pronto para Transformar a <br className="hidden sm:inline" />
                  <span className="text-brand">Segurança do Trabalho?</span>
                </>
              )}
            </h2>

            {/* Subtext */}
            <p className="text-white/60 text-xs sm:text-sm md:text-base leading-relaxed mb-10 max-w-lg mx-auto font-medium">
              {language === "en"
                ? "Join thousands of pioneering builders and industrial enterprises upgrading their protective standards with the TitanSafe X smart safety helmet today."
                : "Junte-se a milhares de construtoras pioneiras e empresas industriais que estão atualizando seus padrões de proteção com o capacete inteligente TitanSafe X hoje mesmo."}
            </p>

            {/* Input Submission or Success message */}
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form
                  key="cta-form"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  onSubmit={handleSubmit}
                  className="flex flex-col sm:flex-row items-stretch justify-center gap-3 max-w-md mx-auto mb-8"
                >
                  <div className="relative flex-grow">
                    <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-4 h-4 text-white/40" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={language === "en" ? "Enter corporate email..." : "Digite o e-mail corporativo..."}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-sm font-semibold text-white placeholder-white/30 focus:outline-none focus:border-brand transition-colors"
                    />
                  </div>
                  <button
                    type="submit"
                    className="py-4 px-6 bg-brand hover:bg-white text-titan-dark font-extrabold rounded-2xl text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all hover:scale-[1.02] cursor-pointer"
                  >
                    <span>{language === "en" ? "Request Demo" : "Solicitar Demonstração"}</span>
                    <ArrowRight className="w-4 h-4 text-titan-dark" />
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="cta-success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="bg-brand/10 border border-brand/20 rounded-2xl p-6 max-w-md mx-auto mb-8 flex flex-col items-center gap-2"
                >
                  <CheckCircle2 className="w-8 h-8 text-brand animate-bounce" />
                  <h4 className="font-display font-extrabold text-white text-md">
                    {language === "en" ? "Demo Proposal Submitted!" : "Proposta de Demonstração Enviada!"}
                  </h4>
                  <p className="text-xs text-white/70 leading-relaxed max-w-[300px]">
                    {language === "en"
                      ? "An enterprise representative will reach out to schedule your live safety demonstration within 24 hours."
                      : "Um representante corporativo entrará em contato para agendar sua demonstração ao vivo em até 24 horas."}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Buttons Row */}
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
              <button
                onClick={() => setSubmitted(true)}
                className="w-full sm:w-auto px-8 py-3.5 bg-white/5 hover:bg-white/10 text-white font-bold rounded-xl text-xs uppercase tracking-wider transition-all border border-white/10 flex items-center justify-center gap-2 cursor-pointer"
              >
                <Calendar className="w-4 h-4 text-brand" />
                <span>{language === "en" ? "Contact Sales" : "Falar com Vendas"}</span>
              </button>
              <span className="text-white/30 font-mono text-[10px] hidden sm:inline">|</span>
              <div className="text-[10px] text-white/40 font-mono">
                {language === "en" ? (
                  <>
                    Average deployment setup time: <span className="text-brand font-bold">5 business days</span>
                  </>
                ) : (
                  <>
                    Tempo médio de implantação: <span className="text-brand font-bold">5 dias úteis</span>
                  </>
                )}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
