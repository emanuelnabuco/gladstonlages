import { motion } from "framer-motion";
import heroBg from "@/assets/hero-bg.jpg";
import { PHONE_DISPLAY, WHATSAPP_URL } from "@/lib/contact";

const HeroSection = () => (
  <section
    id="inicio"
    className="relative min-h-screen flex items-center justify-center overflow-hidden"
  >
    <img
      src={heroBg}
      alt=""
      className="absolute inset-0 w-full h-full object-cover"
      width={1920}
      height={1080}
    />
    <div className="absolute inset-0 bg-primary/80" />

    <div className="relative z-10 container mx-auto px-6 text-center max-w-4xl">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="inline-block mb-6">
          <span className="text-gold text-sm font-semibold tracking-[0.2em] uppercase">
            Consultoria Especializada
          </span>
          <div className="h-px w-16 mx-auto mt-2 gradient-gold" />
        </div>

        <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-6">
          Consultoria especializada em{" "}
          <span className="text-gradient-gold">Economia e Finanças</span>,
          Administração Judicial, Perícias e Assistência Técnica
        </h1>

        <p className="text-primary-foreground/70 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light">
          Cálculos diversos com precisão, confiabilidade e excelência técnica.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-col items-center gradient-gold text-primary-foreground px-10 py-3 rounded-sm font-semibold hover:opacity-90 transition-opacity tracking-wide"
          >
            <span className="text-base">Fale com o especialista</span>
            <span className="text-xs font-medium opacity-80">{PHONE_DISPLAY}</span>
          </a>
          <a
            href="/contrate"
            className="inline-block border border-primary-foreground/40 text-primary-foreground px-10 py-4 rounded-sm text-base font-semibold hover:bg-primary-foreground/10 transition-colors tracking-wide"
          >
            Solicitar diagnóstico
          </a>
        </div>
      </motion.div>
    </div>
  </section>
);

export default HeroSection;
