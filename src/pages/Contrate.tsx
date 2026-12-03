import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  AlertCircle, TrendingUp, Layers, Wallet, DollarSign, BarChart3,
  Target, Lightbulb, LineChart, Settings, AlertTriangle, Map,
  ClipboardCheck, FileText, CheckCircle2, ArrowRight
} from "lucide-react";
import { z } from "zod";
import heroBg from "@/assets/hero-bg.jpg";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { toast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { PHONE_DISPLAY, EMAIL, WHATSAPP_URL, MAILTO_URL } from "@/lib/contact";

const desafios = [
  { icon: Wallet, text: "Fluxo de Caixa, Viabilidade Econômica, apuração de lucratividade, rentabilidade, liquidez etc." },
  { icon: Target, text: "Planos, Projetos, Programas, Acordos e Tratados." },
  { icon: FileText, text: "Perícia econômica-financeira judicial e extra judicial." },
  { icon: Settings, text: "Assistência técnica econômica-financeira judicial e extra judicial." },
  { icon: Lightbulb, text: "Assessoria econômica-financeira, emissões de pareceres técnicos e periciais, negociação de dívidas bancárias etc." },
  { icon: BarChart3, text: "Emissão de planilhas financeiras, cálculos diversos etc." },
];

const entregas = [
  { icon: LineChart, title: "Planejamento, projeção, programação e análise econômico-financeira", desc: "Planejamento estratégico e análise técnica de cenários econômico-financeiros." },
  { icon: TrendingUp, title: "Investimentos e financiamentos de qualquer natureza", desc: "Avaliação de investimentos e estruturação de financiamentos." },
  { icon: BarChart3, title: "Estudos, análises e pareceres pertinentes à macro e microeconomia", desc: "Análises macro e microeconômicas para decisões estratégicas." },
  { icon: AlertTriangle, title: "Perícias, assistência técnica e mediações econômicas", desc: "Atuação em perícias, assistências técnicas e mediações." },
  { icon: Lightbulb, title: "Assessoria econômico-financeira", desc: "Assessoria completa em economia e finanças para pessoas e empresas." },
  { icon: FileText, title: "Pareceres técnicos, cálculos e planilhas diversas", desc: "Elaboração de pareceres, cálculos e planilhas especializadas." },
];

const schema = z.object({
  nome: z.string().trim().min(2, "Informe seu nome").max(100),
  whatsapp: z.string().trim().min(8, "Informe um WhatsApp válido").max(20),
  email: z.string().trim().email("E-mail inválido").max(255),
  empresa: z.string().trim().min(2, "Informe a empresa").max(120),
  cargo: z.string().trim().min(2, "Informe seu cargo").max(80),
  faturamento: z.string().min(1, "Selecione uma opção"),
  colaboradores: z.string().min(1, "Selecione uma opção"),
  desafio: z.string().min(1, "Selecione uma opção"),
  urgencia: z.string().min(1, "Selecione uma opção"),
  descricao: z.string().trim().max(1000).optional().or(z.literal("")),
  autorizo: z.literal(true, { errorMap: () => ({ message: "Autorização obrigatória" }) }),
});

const scrollToForm = () => {
  document.getElementById("formulario")?.scrollIntoView({ behavior: "smooth" });
};

const Contrate = () => {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    nome: "", whatsapp: "", email: "", empresa: "", cargo: "",
    faturamento: "", colaboradores: "", desafio: "", urgencia: "",
    descricao: "", autorizo: false,
  });

  const update = (k: string, v: string | boolean) =>
    setForm((f) => ({ ...f, [k]: v }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = schema.safeParse(form);
    if (!result.success) {
      toast({
        title: "Verifique os campos",
        description: result.error.issues[0]?.message ?? "Dados inválidos",
        variant: "destructive",
      });
      return;
    }
    const d = result.data;
    const { error } = await supabase.from("diagnostico_requests").insert({
      nome: d.nome, whatsapp: d.whatsapp, email: d.email, empresa: d.empresa,
      cargo: d.cargo, faturamento: d.faturamento, colaboradores: d.colaboradores,
      desafio: d.descricao ? `${d.desafio} — ${d.descricao}` : d.desafio,
      urgencia: d.urgencia,
    });
    if (error) {
      toast({ title: "Erro ao enviar", description: "Tente novamente em instantes.", variant: "destructive" });
      return;
    }
    setSubmitted(true);
    setTimeout(() => document.getElementById("sucesso")?.scrollIntoView({ behavior: "smooth" }), 50);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Top bar */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md shadow-sm">
        <div className="container mx-auto px-6 flex items-center justify-between h-20">
          <Link to="/" className="font-heading text-2xl font-bold tracking-tight text-primary">
            Gladston <span className="text-gradient-gold">Lages</span>
          </Link>
          <div className="flex items-center gap-3">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block border border-primary/30 text-primary px-4 sm:px-6 py-2.5 rounded-sm text-sm font-semibold hover:bg-primary/5 transition-colors"
            >
              <span className="sm:hidden">WhatsApp</span>
              <span className="hidden sm:inline">WhatsApp {PHONE_DISPLAY}</span>
            </a>
            <button
              onClick={scrollToForm}
              className="hidden sm:inline-block gradient-gold text-primary-foreground px-6 py-2.5 rounded-sm text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              Solicitar diagnóstico
            </button>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
        <img src={heroBg} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-primary/85" />
        <div className="relative z-10 container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center py-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-gold text-sm font-semibold tracking-[0.2em] uppercase">
              Diagnósticos para Pessoas Físicas e Pessoas Jurídicas
            </span>
            <div className="h-px w-16 mt-2 mb-6 gradient-gold" />
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-6">
              Diagnóstico Financeiro e{" "}
              <span className="text-gradient-gold">Estratégico</span>
            </h1>
            <p className="text-primary-foreground/80 text-lg md:text-xl mb-10 font-light leading-relaxed">
              Descubra os gargalos que estão limitando o seu crescimento financeiro
              e/ou da sua empresa, recebendo análises estratégicas para melhoria dos
              resultados.
            </p>
            <button
              onClick={scrollToForm}
              className="inline-flex items-center gap-2 gradient-gold text-primary-foreground px-8 py-4 rounded-sm text-base font-semibold hover:opacity-90 transition-opacity tracking-wide"
            >
              QUERO SOLICITAR MEU DIAGNÓSTICO <ArrowRight size={18} />
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden lg:block"
          >
            <div className="bg-background/10 backdrop-blur-md border border-gold/30 rounded-lg p-8">
              <div className="grid grid-cols-2 gap-4">
                {[
                  { v: "+15", l: "Anos de experiência" },
                  { v: "100%", l: "Análise personalizada" },
                  { v: "360°", l: "Visão estratégica" },
                  { v: "Premium", l: "Padrão de entrega" },
                ].map((s) => (
                  <div key={s.l} className="bg-primary/30 rounded p-5 border border-gold/20">
                    <div className="font-heading text-3xl text-gold font-bold">{s.v}</div>
                    <div className="text-primary-foreground/70 text-sm mt-1">{s.l}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SEÇÃO 02 */}
      <section className="py-20 md:py-28 bg-muted">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-accent text-sm font-semibold tracking-[0.2em] uppercase">
              Para quem é
            </span>
            <h2 className="font-heading text-3xl md:text-5xl font-bold text-primary mt-3 mb-4">
              Você e/ou sua empresa enfrentam alguns desses desafios ligados à
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {desafios.map((d) => (
              <div
                key={d.text}
                className="bg-card border border-border p-6 rounded-md hover:border-accent/50 hover:shadow-md transition-all"
              >
                <d.icon className="text-accent mb-4" size={28} />
                <p className="text-foreground font-medium leading-snug">{d.text}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-muted-foreground mt-12 max-w-2xl mx-auto text-lg">
            Se você se identificou com um ou mais desses pontos, o diagnóstico
            pode ajudar a encontrar soluções e oportunidades de melhoria.
          </p>
          <div className="text-center mt-8">
            <button
              onClick={scrollToForm}
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3.5 rounded-sm font-semibold hover:bg-primary/90 transition"
            >
              Solicitar diagnóstico <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* SEÇÃO 03 */}
      <section className="py-20 md:py-28 bg-background">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-accent text-sm font-semibold tracking-[0.2em] uppercase">
              Atividades
            </span>
            <h2 className="font-heading text-3xl md:text-5xl font-bold text-primary mt-3">
              Quais atividades serão abrangidas
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {entregas.map((e) => (
              <div
                key={e.title}
                className="bg-card border border-border p-7 rounded-md hover:shadow-lg transition-all group"
              >
                <div className="w-12 h-12 rounded-sm gradient-gold flex items-center justify-center mb-5">
                  <e.icon className="text-primary-foreground" size={22} />
                </div>
                <h3 className="font-heading text-xl text-primary font-semibold mb-2">
                  {e.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">{e.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SEÇÃO 04 */}
      <section className="py-20 md:py-28 bg-primary text-primary-foreground">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-gold text-sm font-semibold tracking-[0.2em] uppercase">
              Processo
            </span>
            <h2 className="font-heading text-3xl md:text-5xl font-bold mt-3">
              Como funciona o processo
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              { n: "01", t: "Preencha o formulário", d: "Envie as informações da sua empresa pelo formulário abaixo." },
              { n: "02", t: "Análise inicial", d: "Nossa equipe realiza uma análise do cenário apresentado." },
              { n: "03", t: "Contato e próximos passos", d: "Entramos em contato apresentando oportunidades e direcionamentos." },
            ].map((p) => (
              <div key={p.n} className="relative bg-primary-foreground/5 border border-gold/20 p-8 rounded-md">
                <div className="font-heading text-5xl text-gold font-bold mb-4">{p.n}</div>
                <h3 className="font-heading text-xl font-semibold mb-3">{p.t}</h3>
                <p className="text-primary-foreground/70 leading-relaxed">{p.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SEÇÃO 05 - Autoridade */}
      <section className="py-20 md:py-28 bg-background">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <span className="text-accent text-sm font-semibold tracking-[0.2em] uppercase">
            Autoridade
          </span>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-primary mt-3 mb-8">
            Experiência externa para otimizar resultados
          </h2>
          <div className="h-px w-24 mx-auto gradient-gold mb-8" />
          <p className="text-lg md:text-xl text-foreground/80 leading-relaxed mb-6">
            Nosso trabalho é ajudar pessoas e empresas a tomarem decisões mais inteligentes
            através da análise financeira, planejamento estratégico e gestão orientada para resultados.
          </p>
          <p className="text-lg md:text-xl text-foreground/80 leading-relaxed">
            Acreditamos que as melhores decisões são tomadas quando embasadas tecnicamente e direcionadas de forma estratégica.
          </p>
        </div>
      </section>

      {/* SEÇÃO 06 - Formulário */}
      <section id="formulario" className="py-20 md:py-28 bg-muted">
        <div className="container mx-auto px-6 max-w-3xl">
          {submitted ? (
            <div id="sucesso" className="bg-card border border-accent/30 rounded-lg p-10 md:p-14 text-center shadow-lg">
              <CheckCircle2 className="text-accent mx-auto mb-6" size={64} />
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mb-4">
                Solicitação recebida com sucesso
              </h2>
              <p className="text-muted-foreground text-lg">
                Nossa equipe analisará as informações enviadas e entrará em
                contato em breve.
              </p>
            </div>
          ) : (
            <>
              <div className="text-center mb-10">
                <span className="text-accent text-sm font-semibold tracking-[0.2em] uppercase">
                  Diagnóstico
                </span>
                <h2 className="font-heading text-3xl md:text-5xl font-bold text-primary mt-3">
                  Solicite seu Diagnóstico Financeiro e Estratégico
                </h2>
              </div>
              <form
                onSubmit={handleSubmit}
                className="bg-card border border-border rounded-lg p-6 md:p-10 shadow-md space-y-5"
              >
                <div className="grid md:grid-cols-2 gap-5">
                  <div>
                    <Label htmlFor="nome">Nome completo *</Label>
                    <Input id="nome" value={form.nome} onChange={(e) => update("nome", e.target.value)} maxLength={100} className="mt-1.5" />
                  </div>
                  <div>
                    <Label htmlFor="whatsapp">WhatsApp *</Label>
                    <Input id="whatsapp" value={form.whatsapp} onChange={(e) => update("whatsapp", e.target.value)} maxLength={20} className="mt-1.5" />
                  </div>
                  <div>
                    <Label htmlFor="email">E-mail *</Label>
                    <Input id="email" type="email" value={form.email} onChange={(e) => update("email", e.target.value)} maxLength={255} className="mt-1.5" />
                  </div>
                  <div>
                    <Label htmlFor="empresa">Nome da empresa *</Label>
                    <Input id="empresa" value={form.empresa} onChange={(e) => update("empresa", e.target.value)} maxLength={120} className="mt-1.5" />
                  </div>
                  <div>
                    <Label htmlFor="cargo">Cargo na empresa *</Label>
                    <Input id="cargo" value={form.cargo} onChange={(e) => update("cargo", e.target.value)} maxLength={80} className="mt-1.5" />
                  </div>
                  <div>
                    <Label>Faturamento mensal *</Label>
                    <Select value={form.faturamento} onValueChange={(v) => update("faturamento", v)}>
                      <SelectTrigger className="mt-1.5"><SelectValue placeholder="Selecione" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="ate-50k">Até R$ 50 mil</SelectItem>
                        <SelectItem value="50-200k">R$ 50 mil a R$ 200 mil</SelectItem>
                        <SelectItem value="200k-1m">R$ 200 mil a R$ 1 milhão</SelectItem>
                        <SelectItem value="acima-1m">Acima de R$ 1 milhão</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Quantidade de colaboradores *</Label>
                    <Select value={form.colaboradores} onValueChange={(v) => update("colaboradores", v)}>
                      <SelectTrigger className="mt-1.5"><SelectValue placeholder="Selecione" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1-5">1 a 5</SelectItem>
                        <SelectItem value="6-20">6 a 20</SelectItem>
                        <SelectItem value="21-50">21 a 50</SelectItem>
                        <SelectItem value="50+">Mais de 50</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Urgência *</Label>
                    <Select value={form.urgencia} onValueChange={(v) => update("urgencia", v)}>
                      <SelectTrigger className="mt-1.5"><SelectValue placeholder="Selecione" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="imediata">Imediata</SelectItem>
                        <SelectItem value="30">Próximos 30 dias</SelectItem>
                        <SelectItem value="90">Próximos 90 dias</SelectItem>
                        <SelectItem value="info">Apenas buscando informações</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label>Principal desafio da empresa *</Label>
                  <Select value={form.desafio} onValueChange={(v) => update("desafio", v)}>
                    <SelectTrigger className="mt-1.5"><SelectValue placeholder="Selecione" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="controle">Falta de controle financeiro</SelectItem>
                      <SelectItem value="fluxo">Fluxo de caixa</SelectItem>
                      <SelectItem value="planejamento">Planejamento estratégico</SelectItem>
                      <SelectItem value="crescimento">Crescimento da empresa</SelectItem>
                      <SelectItem value="custos">Redução de custos</SelectItem>
                      <SelectItem value="estruturacao">Estruturação financeira</SelectItem>
                      <SelectItem value="patrimonial">Gestão patrimonial</SelectItem>
                      <SelectItem value="outro">Outro</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="descricao">Descreva brevemente o momento atual da sua empresa</Label>
                  <Textarea id="descricao" rows={4} maxLength={1000} value={form.descricao} onChange={(e) => update("descricao", e.target.value)} className="mt-1.5" />
                </div>

                <div className="flex items-start gap-3 pt-2">
                  <Checkbox id="autorizo" checked={form.autorizo} onCheckedChange={(c) => update("autorizo", c === true)} className="mt-1" />
                  <Label htmlFor="autorizo" className="font-normal leading-relaxed cursor-pointer">
                    Autorizo o contato da equipe para retorno sobre minha solicitação.
                  </Label>
                </div>

                <Button type="submit" size="lg" className="w-full gradient-gold text-primary-foreground hover:opacity-90 text-base font-semibold tracking-wide h-14">
                  SOLICITAR DIAGNÓSTICO
                </Button>
              </form>
            </>
          )}
        </div>
      </section>

      {/* Seção Final */}
      <section className="py-20 md:py-28 bg-primary text-primary-foreground text-center">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="font-heading text-3xl md:text-5xl font-bold leading-tight mb-6">
            Empresas bem-sucedidas tomam decisões baseadas em{" "}
            <span className="text-gradient-gold">informações</span>, não em suposições.
          </h2>
          <p className="text-primary-foreground/80 text-lg mb-10">
            Solicite seu diagnóstico e descubra oportunidades para fortalecer a
            gestão financeira e estratégica da sua empresa.
          </p>
          <button
            onClick={scrollToForm}
            className="inline-flex items-center gap-2 gradient-gold text-primary-foreground px-10 py-4 rounded-sm text-base font-semibold hover:opacity-90 transition tracking-wide"
          >
            QUERO RECEBER MEU DIAGNÓSTICO <ArrowRight size={18} />
          </button>
          <p className="mt-6 text-primary-foreground/80 text-sm">
            Prefere falar direto?{" "}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 hover:text-primary-foreground"
            >
              Chame no WhatsApp {PHONE_DISPLAY}
            </a>
          </p>
        </div>
      </section>

      <footer className="bg-background border-t border-border py-8 text-center text-sm text-muted-foreground">
        <p className="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-4 mb-2">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground transition-colors"
          >
            {PHONE_DISPLAY}
          </a>
          <a href={MAILTO_URL} className="hover:text-foreground transition-colors">
            {EMAIL}
          </a>
        </p>
        © {new Date().getFullYear()} Gladston Lages — Consultoria Empresarial
      </footer>
    </div>
  );
};

export default Contrate;
