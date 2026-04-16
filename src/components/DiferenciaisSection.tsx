import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";

const items = [
  "Experiência profissional consolidada.",
  "Elevado padrão técnico.",
  "Laudos e pareceres claros, objetivos e didáticos.",
  "Capacidade de atuação em diferentes áreas da economia e de finanças.",
  "Precisão, confiabilidade e personalização dos serviços.",
  "Ética e metodologia aplicadas.",
];

const DiferenciaisSection = () => (
  <section id="diferenciais" className="py-24 bg-background">
    <div className="container mx-auto px-6">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-gold text-sm font-semibold tracking-[0.2em] uppercase">
            Por que nos escolher
          </span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mt-3 mb-6">
            Nossos Diferenciais
          </h2>
          <div className="h-px w-16 gradient-gold mb-8" />
          <p className="text-muted-foreground leading-relaxed mb-8">
            Combinamos profundo conhecimento técnico com décadas de experiência
            prática para entregar soluções sob medida com o mais alto nível de
            excelência e confiabilidade.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-5"
        >
          {items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="flex items-start gap-4 p-4 rounded-sm bg-muted border border-border"
            >
              <CheckCircle className="text-gold shrink-0 mt-0.5" size={20} />
              <span className="text-foreground text-sm font-medium">{item}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  </section>
);

export default DiferenciaisSection;
