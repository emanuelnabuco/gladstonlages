import { motion } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";
import { PHONE_DISPLAY, EMAIL, WHATSAPP_URL, MAILTO_URL } from "@/lib/contact";

const ContatoSection = () => (
  <section id="contato" className="py-24 bg-muted">
    <div className="container mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <span className="text-gold text-sm font-semibold tracking-[0.2em] uppercase">
          Contato
        </span>
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mt-3">
          Fale com o Especialista
        </h2>
        <div className="h-px w-16 mx-auto mt-4 gradient-gold" />
      </motion.div>

      <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="space-y-8"
        >
          <p className="text-muted-foreground leading-relaxed">
            Entre em contato para agendar uma consulta ou solicitar um
            orçamento personalizado. Estamos prontos para atendê-lo com
            excelência e dedicação.
          </p>

          <div className="space-y-5">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-sm gradient-gold flex items-center justify-center shrink-0">
                <Phone className="text-primary-foreground" size={18} />
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider">Telefone</p>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground font-medium hover:text-primary transition-colors"
                >
                  {PHONE_DISPLAY}
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-sm gradient-gold flex items-center justify-center shrink-0">
                <Mail className="text-primary-foreground" size={18} />
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider">E-mail</p>
                <a
                  href={MAILTO_URL}
                  className="text-foreground font-medium hover:text-primary transition-colors break-all"
                >
                  {EMAIL}
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-sm gradient-gold flex items-center justify-center shrink-0">
                <MapPin className="text-primary-foreground" size={18} />
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider">Localização</p>
                <p className="text-foreground font-medium">Teresina - PI</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="space-y-5"
          onSubmit={(e) => e.preventDefault()}
        >
          <input
            type="text"
            placeholder="Seu nome"
            className="w-full px-4 py-3 rounded-sm border border-border bg-card text-foreground text-sm focus:outline-none focus:border-gold transition-colors"
          />
          <input
            type="email"
            placeholder="Seu e-mail"
            className="w-full px-4 py-3 rounded-sm border border-border bg-card text-foreground text-sm focus:outline-none focus:border-gold transition-colors"
          />
          <input
            type="tel"
            placeholder="Seu telefone"
            className="w-full px-4 py-3 rounded-sm border border-border bg-card text-foreground text-sm focus:outline-none focus:border-gold transition-colors"
          />
          <textarea
            rows={4}
            placeholder="Sua mensagem"
            className="w-full px-4 py-3 rounded-sm border border-border bg-card text-foreground text-sm focus:outline-none focus:border-gold transition-colors resize-none"
          />
          <button
            type="submit"
            className="w-full gradient-gold text-primary-foreground py-3.5 rounded-sm text-sm font-semibold hover:opacity-90 transition-opacity tracking-wide"
          >
            Enviar Mensagem
          </button>
        </motion.form>
      </div>
    </div>
  </section>
);

export default ContatoSection;
