const Footer = () => (
  <footer className="bg-primary py-10">
    <div className="container mx-auto px-6 text-center">
      <span className="font-heading text-xl font-bold text-primary-foreground">
        Gladston <span className="text-gradient-gold">Lages</span>
      </span>
      <p className="text-primary-foreground/50 text-sm mt-3">
        © {new Date().getFullYear()} Gladston Lages Consultoria. Todos os direitos reservados.
      </p>
    </div>
  </footer>
);

export default Footer;
