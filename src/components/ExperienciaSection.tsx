import { motion } from "framer-motion";
import { GraduationCap, Briefcase, Award } from "lucide-react";

const ExperienciaSection = () => (
  <section id="experiencia" className="py-24 bg-primary text-primary-foreground">
    <div className="container mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <span className="text-gold text-sm font-semibold tracking-[0.2em] uppercase">
          Trajetória
        </span>
        <h2 className="font-heading text-3xl md:text-4xl font-bold mt-3">
          Experiência
        </h2>
        <div className="h-px w-16 mx-auto mt-4 gradient-gold" />
      </motion.div>

      <div className="grid md:grid-cols-3 gap-10 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <div className="w-14 h-14 rounded-full gradient-gold flex items-center justify-center mx-auto mb-5">
            <GraduationCap className="text-primary" size={24} />
          </div>
          <h3 className="font-heading text-xl font-semibold mb-4">Formação Acadêmica</h3>
          <p className="text-primary-foreground/70 text-sm leading-relaxed">
            Graduado em Ciências Econômicas pela UFPI. MBA em Formação para Altos
            Executivos pela UFRJ (COPPEAD) e em Finanças pela USP. Especialização
            em Economia e Gestão pela UERN. Formação em Engenharia Elétrica (UFJF)
            e Engenharia Civil (UFPI).
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="text-center"
        >
          <div className="w-14 h-14 rounded-full gradient-gold flex items-center justify-center mx-auto mb-5">
            <Award className="text-primary" size={24} />
          </div>
          <h3 className="font-heading text-xl font-semibold mb-4">Certificações</h3>
          <p className="text-primary-foreground/70 text-sm leading-relaxed">
            Diversas certificações em finanças (CPA-20 pela ANBID), controles
            internos, comércio exterior, administração judicial, perícia judicial,
            cálculos financeiros e trabalhistas, entre outros.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center"
        >
          <div className="w-14 h-14 rounded-full gradient-gold flex items-center justify-center mx-auto mb-5">
            <Briefcase className="text-primary" size={24} />
          </div>
          <h3 className="font-heading text-xl font-semibold mb-4">Carreira</h3>
          <p className="text-primary-foreground/70 text-sm leading-relaxed">
            Diretor Financeiro e de Controladoria no Grupo Servi-San desde 2014.
            Ex-CEO do Grupo Carvalho, Gerente Executivo na CFH, Consultor de
            Expansão Internacional. Quase 30 anos no Banco do Brasil,
            aposentando-se como Superintendente Regional em 2011.
          </p>
        </motion.div>
      </div>
    </div>
  </section>
);

export default ExperienciaSection;
