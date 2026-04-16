import { motion } from "framer-motion";
import {
  Scale,
  TrendingUp,
  Search,
  FileText,
  Handshake,
  Calculator,
} from "lucide-react";

const areas = [
  {
    icon: TrendingUp,
    title: "Economia e Finanças",
    desc: "Análises econômico-financeiras, projeções, pareceres e consultorias especializadas.",
  },
  {
    icon: Scale,
    title: "Administração Judicial",
    desc: "Atuação em processos de recuperação judicial, falência e outras demandas judiciais.",
  },
  {
    icon: Search,
    title: "Perícias Judiciais",
    desc: "Produção de laudos periciais com rigor técnico e imparcialidade.",
  },
  {
    icon: FileText,
    title: "Assistência Técnica Judicial",
    desc: "Assistência e parecer técnico em litígios complexos.",
  },
  {
    icon: Handshake,
    title: "Mediações Econômicas",
    desc: "Mediação de conflitos com foco em soluções econômicas eficientes.",
  },
  {
    icon: Calculator,
    title: "Cálculos de Qualquer Natureza",
    desc: "Cálculos financeiros, bancários, cíveis, trabalhistas, previdenciários e tributários.",
  },
];

const AreasSection = () => (
  <section id="areas" className="py-24 bg-muted">
    <div className="container mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <span className="text-gold text-sm font-semibold tracking-[0.2em] uppercase">
          Serviços
        </span>
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mt-3">
          Áreas de Atuação
        </h2>
        <div className="h-px w-16 mx-auto mt-4 gradient-gold" />
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {areas.map((area, i) => (
          <motion.div
            key={area.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="bg-card p-8 rounded-sm border border-border hover:shadow-lg hover:border-gold/30 transition-all duration-300 group"
          >
            <div className="w-12 h-12 rounded-sm gradient-gold flex items-center justify-center mb-5">
              <area.icon className="text-primary-foreground" size={22} />
            </div>
            <h3 className="font-heading text-xl font-semibold text-primary mb-3">
              {area.title}
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              {area.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default AreasSection;
