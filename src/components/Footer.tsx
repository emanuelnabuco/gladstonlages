import { PHONE_DISPLAY, EMAIL, WHATSAPP_URL, MAILTO_URL } from "@/lib/contact";

const Footer = () => (
  <footer className="bg-primary py-10">
    <div className="container mx-auto px-6 text-center">
      <span className="font-heading text-xl font-bold text-primary-foreground">
        Gladston <span className="text-gradient-gold">Lages</span>
      </span>
      <p className="text-primary-foreground/70 text-sm mt-3 flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-4">
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-primary-foreground transition-colors"
        >
          {PHONE_DISPLAY}
        </a>
        <a href={MAILTO_URL} className="hover:text-primary-foreground transition-colors">
          {EMAIL}
        </a>
      </p>
      <p className="text-primary-foreground/50 text-sm mt-3">
        © {new Date().getFullYear()} Gladston Lages Consultoria. Todos os direitos reservados.
      </p>
    </div>
  </footer>
);

export default Footer;
