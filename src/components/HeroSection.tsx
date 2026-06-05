import { motion } from "framer-motion";
import heroBg from "@/assets/hero-bg.jpg";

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

        <a
          href="/contrate"
          className="inline-block gradient-gold text-primary-foreground px-10 py-4 rounded-sm text-base font-semibold hover:opacity-90 transition-opacity tracking-wide"
        >
          Fale com o especialista
        </a>
      </motion.div>
    </div>
  </section>
);

export default HeroSection;
