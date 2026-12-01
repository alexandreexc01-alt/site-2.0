import { useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Megaphone, Smartphone, MessageSquareReply, Filter, CircleDot, Users, Flame, BarChart3, MapPin,
  Bot, Check, MessageCircle, ShieldCheck, Settings2, Rocket, Play, Home, Headphones, ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductValue } from "@/components/product-value";
import { SoftwareGallery } from "@/components/software-gallery";
import { SalesCta as Cta } from "@/components/sales-cta";
import { SalesBenefits } from "@/components/sales-benefits";
import { MobileOffer } from "@/components/mobile-offer";
import { CustomerTestimonials } from "@/components/customer-testimonials";
import { softwareScreenshots } from "@/lib/software-screenshots";
import { formatOfferPrice, PRODUCT_OFFER, productSavings } from "@/lib/product-offer";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { LINKS } from "@/config/links";
import robot from "@/assets/robot.png";
import destaques from "@/assets/recursos-ultra-pro-em-destaque.png.asset.json";
import video from "@/assets/ultrabot.mp4.asset.json";
import capa from "@/assets/ultrabot-capa.jpg.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    links: [
      { rel: "canonical", href: "https://alex-software-pro.lovable.app/" },
    ],
    meta: [
      { title: "ULTRA PRO — Campanhas de mensagens em massa no WhatsApp" },
      { name: "description", content: "Organize contatos e gerencie campanhas de mensagens em massa com o ULTRA PRO. Conheça o sistema real. R$ 150 por ano, sem mensalidade." },
      { property: "og:title", content: "ULTRA PRO — Campanhas de mensagens em massa no WhatsApp" },
      { property: "og:description", content: "Campanhas, contatos e automação em um software. Veja as capturas reais e a oferta de R$ 150 por ano, sem mensalidade." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://alex-software-pro.lovable.app/" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "ULTRA PRO — Campanhas de mensagens em massa no WhatsApp" },
      { name: "twitter:description", content: "Organize contatos e gerencie campanhas de mensagens em massa com o ULTRA PRO. Conheça o sistema real. R$ 150 por ano, sem mensalidade." },
    ],
  }),
  component: Index,
});

const waHref = LINKS.whatsapp || "#contato";
const ext = (h: string) => (h.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {});

const features = [
  { icon: Megaphone, t: "Gerenciamento de Campanhas", d: "Organize seus envios em massa e acompanhe as campanhas." },
  { icon: Smartphone, t: "Múltiplas Contas e Chips", d: "Reúna suas contas e distribua os envios com praticidade." },
  { icon: MessageSquareReply, t: "Respostas Automáticas", d: "Reduza respostas repetitivas e agilize o atendimento." },
  { icon: Filter, t: "Filtro de Números", d: "Prepare suas listas com mais organização antes dos envios." },
  { icon: CircleDot, t: "Publicador de Status", d: "Centralize a publicação de status na sua rotina." },
  { icon: Users, t: "Capturador de Grupos", d: "Reúna e organize os grupos pelo software." },
  { icon: Flame, t: "Aquecedor de Contas", d: "Gerencie o aquecimento das contas em um só lugar." },
  { icon: BarChart3, t: "Relatórios de Campanhas", d: "Consulte seus resultados para orientar as próximas campanhas." },
  { icon: MapPin, t: "Extrator Google / Google Maps", d: "Organize sua pesquisa com dados de empresas." },
  { icon: Bot, t: "Atendimento com IA", d: "Apoie o atendimento aos contatos com inteligência artificial." },
];

const steps = [
  { icon: Smartphone, t: "Conecte suas contas", d: "Adicione as contas e chips que vai usar." },
  { icon: Settings2, t: "Configure suas estratégias", d: "Crie campanhas, respostas e filtros." },
  { icon: Rocket, t: "Envie e acompanhe", d: "Inicie suas campanhas e consulte os relatórios." },
];

const faqs = [
  { q: "O que é o ULTRA PRO?", a: "Um software para gerenciar campanhas e atendimento no WhatsApp: múltiplas contas e chips, respostas automáticas, filtros de números, status, grupos, aquecimento de contas, relatórios, extração do Google / Google Maps e atendimento com IA." },
  { q: "Quanto custa o ULTRA PRO?", a: "Plano anual de R$ 150,00 por ano, sem mensalidade. O valor normal é R$ 450,00 — economia de R$ 300,00." },
  { q: "Tem mensalidade?", a: "Não. Você paga uma vez por ano." },
  { q: "Como faço para contratar?", a: "Escolha a oferta anual e use o botão “Quero aproveitar a promoção”. Para confirmar as condições de pagamento e contratação, fale com a equipe pelo WhatsApp." },
  { q: "Posso enviar para qualquer número?", a: "As campanhas devem ser destinadas a contatos que autorizaram o recebimento, conforme as regras do WhatsApp." },
  { q: "Como recebo suporte?", a: "Fale com nossa equipe pelo botão de WhatsApp nesta página." },
];

function Logo() {
  return (
    <span className="flex shrink-0 items-center gap-2">
      <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand"><Bot className="h-6 w-6" aria-hidden /></span>
      <span className="leading-none">
        <span className="font-display text-xl font-extrabold">ULTRA <span className="text-accent">PRO</span></span>
        <span className="block text-[10px] opacity-70">Automação para WhatsApp</span>
      </span>
    </span>
  );
}

function SectionTitle({ title, sub }: { title: string; sub?: string }) {
  return (
    <div className="text-center">
      <div className="flex items-center justify-center gap-4">
        <span className="hidden h-0.5 w-16 bg-accent sm:block" />
        <h2 className="text-3xl font-bold text-secondary-foreground md:text-4xl">{title}</h2>
        <span className="hidden h-0.5 w-16 bg-accent sm:block" />
      </div>
      {sub && <p className="mt-2 text-muted-foreground">{sub}</p>}
    </div>
  );
}

function VideoShowcase() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  const start = () => {
    setPlaying(true);
    videoRef.current?.play().catch(() => {});
  };

  return (
    <div className="w-full max-w-[340px]">
      <div className="rounded-[2rem] bg-brand p-[3px] shadow-glow">
        <div className="relative overflow-hidden rounded-[calc(2rem-3px)] bg-deep ring-1 ring-accent/40">
          <video
            ref={videoRef}
            src={video.url}
            poster={capa.url}
            controls={playing}
            playsInline
            preload="metadata"
            className="aspect-[9/16] w-full bg-deep object-contain"
            onPlay={() => setPlaying(true)}
          />
          {!playing && (
            <Button variant="ghost"
              type="button"
              onClick={start}
              aria-label="Assistir ao vídeo de apresentação do ULTRA PRO"
              className="absolute inset-0 flex h-full w-full items-center justify-center rounded-none bg-deep/55 p-0 transition hover:bg-deep/35"
            >
              <span className="flex h-20 w-20 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-cta">
                <Play className="ml-1 h-9 w-9" aria-hidden />
              </span>
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

function Index() {
  return (
    <main id="conteudo" className="min-h-screen pb-20 md:pb-0">
      <a href="#inicio" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-deep focus:p-4 focus:text-deep-foreground">Ir para o conteúdo</a>
      <header className="bg-hero text-deep-foreground">
        <nav aria-label="Navegação principal" className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-5 py-5">
          <Logo />
          <div className="hidden items-center gap-7 text-sm lg:flex">
            <a href="#inicio" className="flex items-center gap-1 hover:text-accent"><Home className="h-4 w-4" aria-hidden />Início</a>
            <a href="#funcionalidades" className="hover:text-accent">Funcionalidades</a>
            <a href="#oferta" className="hover:text-accent">Planos</a>
            <a href="#faq" className="hover:text-accent">FAQ</a>
            <a href="#contato" className="hover:text-accent">Contato</a>
          </div>
          <Button asChild variant="cta" size="sm" className="shrink-0 rounded-lg"><a href={waHref} {...ext(waHref)} aria-label="Falar no WhatsApp"><MessageCircle aria-hidden /><span className="hidden sm:inline">Falar no WhatsApp</span></a></Button>
        </nav>
        <section id="inicio" className="mx-auto max-w-7xl px-5 pb-12 pt-8 md:pt-10">
          <div className="mx-auto max-w-4xl text-center">
            <p className="text-sm font-semibold text-accent">Campanhas de mensagens em massa no WhatsApp</p>
            <h1 className="mt-3 font-display text-5xl font-extrabold text-deep-foreground md:text-6xl">ULTRA <span className="text-accent">PRO</span></h1>
            <h2 className="mt-5 text-2xl font-bold leading-tight md:text-3xl">POTENCIALIZE SEUS RESULTADOS COM <span className="text-accent">CAMPANHAS DE MENSAGENS EM MASSA.</span></h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-deep-foreground/85">Menos tarefas repetidas, mais organização. Gerencie campanhas, reúna contatos e automatize sua rotina com ferramentas que apoiam seus envios em escala.</p>
            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Cta />
              <Button asChild variant="glass" size="lg" className="h-14 rounded-lg px-5"><a href="#funcionalidades">Conhecer as funcionalidades <ArrowRight aria-hidden /></a></Button>
            </div>
            <p className="mt-4 text-sm"><strong className="text-accent">{formatOfferPrice(PRODUCT_OFFER.annualPrice)} por ano</strong><span className="mx-2 text-deep-foreground/50" aria-hidden>·</span>Sem mensalidade</p>
          </div>
          <div className="mx-auto mt-9 max-w-4xl">
            <a href="#por-dentro" className="block overflow-hidden rounded-lg border border-primary-glow/50 shadow-glow" aria-label="Conhecer as capturas reais do ULTRA PRO">
              <img src={softwareScreenshots[0]?.url} alt="Tela real de gerenciamento de campanhas do ULTRA PRO" width={1838} height={1094} fetchPriority="high" className="aspect-[1838/1094] w-full object-contain" />
            </a>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-deep-foreground/75">
              <span className="flex items-center gap-2"><Megaphone className="h-4 w-4 text-accent" aria-hidden />Campanhas em massa</span>
              <span className="flex items-center gap-2"><Smartphone className="h-4 w-4 text-accent" aria-hidden />Múltiplas contas</span>
              <span className="flex items-center gap-2"><BarChart3 className="h-4 w-4 text-accent" aria-hidden />Relatórios</span>
            </div>
            <p className="mt-4 text-center text-xs leading-relaxed text-deep-foreground/65">Campanhas para contatos que autorizaram o recebimento, conforme as regras do WhatsApp.</p>
          </div>
        </section>
      </header>

      <SalesBenefits />

      <section id="funcionalidades" className="mx-auto max-w-7xl px-5 py-20">
        <SectionTitle title="Campanhas no centro. Ferramentas ao seu lado." sub="Conheça cada ferramenta do ULTRA PRO e o que ela facilita na sua rotina." />
        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
          {features.map(({ icon: Icon, t, d }) => (
            <div key={t} className={`rounded-lg border bg-card p-4 text-left transition motion-safe:hover:-translate-y-1 hover:shadow-glow ${t === "Gerenciamento de Campanhas" ? "border-primary ring-1 ring-primary/20" : ""}`}>
              <Icon className="h-8 w-8 text-primary" aria-hidden />
              <h3 className="mt-3 text-sm font-bold md:text-base">{t}</h3>
              <p className="mt-1 text-xs text-muted-foreground md:text-sm">{d}</p>
            </div>
          ))}
        </div>
        <div className="mt-9 text-center"><Cta /></div>
        <p className="mt-8 flex items-center justify-center gap-2 text-center text-sm text-muted-foreground">
          <ShieldCheck className="h-4 w-4 shrink-0 text-primary" aria-hidden />
          Campanhas destinadas a contatos que autorizaram o recebimento, conforme as regras do WhatsApp.
        </p>
      </section>

      <section id="video" className="bg-deep text-deep-foreground">
        <div className="mx-auto max-w-4xl px-5 py-20">
          <div className="text-center">
            <div className="flex items-center justify-center gap-4">
              <span className="hidden h-0.5 w-16 bg-accent sm:block" />
              <h2 className="text-2xl font-bold md:text-4xl">CONHEÇA O ULTRA PRO NA PRÁTICA</h2>
              <span className="hidden h-0.5 w-16 bg-accent sm:block" />
            </div>
            <p className="mt-3 text-deep-foreground/90">Veja as ferramentas e conheça o sistema funcionando de verdade.</p>
          </div>
          <div className="mt-12 flex justify-center">
            <VideoShowcase />
          </div>
        </div>
      </section>

      <ProductValue />

      <section className="bg-secondary py-20">
        <div className="mx-auto max-w-7xl px-5">
          <SectionTitle title="Como funciona?" sub="Em poucos passos você começa a usar o ULTRA PRO." />
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {steps.map(({ icon: Icon, t, d }, i) => (
              <div key={t} className="flex items-start gap-4">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-brand text-primary-foreground shadow-glow"><Icon className="h-8 w-8" aria-hidden /></div>
                <div>
                  <h3 className="flex items-center gap-2 font-bold"><span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-sm text-primary-foreground">{i + 1}</span>{t}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="ia" className="bg-deep text-deep-foreground">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 md:grid-cols-2">
          <div>
            <span className="text-sm font-semibold uppercase tracking-widest text-accent">Inteligência artificial</span>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">Atendimento por IA no WhatsApp</h2>
            <p className="mt-4 opacity-80">Conte com inteligência artificial para atender seus contatos pelo WhatsApp e ganhar agilidade no dia a dia.</p>
          </div>
          <img src={robot} alt="Mascote robô do ULTRA PRO" width={816} height={816} loading="lazy" className="mx-auto w-56 md:w-72" />
        </div>
      </section>

      <section id="demonstracao" className="mx-auto max-w-7xl px-5 py-20">
        <h2 className="sr-only">Veja o ULTRA PRO em ação</h2>
        <div className="overflow-x-auto rounded-2xl border border-border">
          <img
            src={destaques.url}
            alt="As 10 ferramentas do ULTRA PRO em destaque: Painel Geral, Campanhas, Respostas Automáticas, Filtro de Números, Publicador de Status, Capturador de Grupos, Aquecedor de Contas, Relatórios de Campanhas, Extrator do Google Maps e Atendimento com IA."
            width={1672}
            height={941}
            loading="lazy"
            className="w-full min-w-[900px] md:min-w-0"
          />
        </div>
      </section>

      <SoftwareGallery />

      <CustomerTestimonials />

      <section id="oferta" aria-labelledby="offer-title" className="bg-hero text-deep-foreground">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-2 md:py-20">
          <div>
            <p className="text-sm font-bold uppercase text-accent">Oferta especial · plano anual</p>
            <h2 id="offer-title" className="mt-4 text-3xl font-extrabold md:text-4xl">Sua rotina de campanhas, em um só software.</h2>
            <p className="mt-4 max-w-lg leading-relaxed text-deep-foreground/80">As ferramentas do ULTRA PRO reunidas para organizar contatos, gerenciar envios e acompanhar campanhas.</p>
            <ul className="mt-7 space-y-4">
              {["Gerenciamento de campanhas e múltiplas contas", "Respostas automáticas, filtros e organização", "Status, grupos e aquecimento de contas", "Relatórios, extração Google Maps e atendimento com IA"].map((item) => <li key={item} className="flex items-start gap-3 text-sm"><Check className="h-5 w-5 shrink-0 text-accent" aria-hidden />{item}</li>)}
            </ul>
            <p className="mt-7 flex items-center gap-2 text-sm text-deep-foreground/75"><Headphones className="h-5 w-5 text-accent" aria-hidden />Equipe disponível para contato pelo WhatsApp.</p>
          </div>
          <div className="flex flex-col justify-center border-t border-primary-glow/40 pt-8 md:border-l md:border-t-0 md:pl-10 md:pt-0">
            <p className="text-base text-deep-foreground/65">De <s>{formatOfferPrice(PRODUCT_OFFER.previousPrice)}</s> por</p>
            <p className="mt-3 font-display text-5xl font-extrabold text-accent sm:text-6xl">{formatOfferPrice(PRODUCT_OFFER.annualPrice)}</p>
            <p className="mt-2 text-lg">por ano <span className="mx-2 text-primary-glow" aria-hidden>·</span><strong className="text-sm">SEM MENSALIDADE</strong></p>
            <p className="mt-4 flex items-center gap-2 text-sm"><ShieldCheck className="h-5 w-5 text-accent" aria-hidden />Economia de {formatOfferPrice(productSavings)}</p>
            <Cta className="mt-8 w-full" />
            <Button asChild variant="glass" className="mt-3 h-12 rounded-lg"><a href={waHref} {...ext(waHref)}><MessageCircle aria-hidden />FALAR COM A EQUIPE</a></Button>
            <p className="mt-4 text-center text-xs text-deep-foreground/65">Confirme as condições de pagamento com a equipe.</p>
          </div>
        </div>
      </section>

      <section id="faq" className="mx-auto max-w-7xl px-5 py-20">
        <h2 className="text-3xl font-bold text-secondary-foreground">Perguntas Frequentes</h2>
        <p className="mt-1 text-muted-foreground">Tire suas dúvidas sobre o ULTRA PRO.</p>
        <Accordion type="single" collapsible className="mt-8 grid gap-x-8 md:grid-cols-2">
          {faqs.map((f) => (
            <AccordionItem key={f.q} value={f.q}>
              <AccordionTrigger className="text-left font-semibold">{f.q}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        <div className="mt-8"><Cta /></div>
      </section>

      <section id="contato" className="mx-auto max-w-7xl px-5 pb-20">
        <div className="relative overflow-hidden rounded-3xl bg-accent p-8 text-accent-foreground md:p-12">
          <div className="max-w-md">
            <h2 className="text-3xl font-bold">Pronto para organizar sua próxima campanha?</h2>
            <p className="mt-2 opacity-90">Conheça as condições de contratação e tire suas dúvidas com a equipe do ULTRA PRO.</p>
            <Button asChild size="lg" variant="outline" className="mt-6 h-12 rounded-full border-0 px-6 font-bold">
              <a href={waHref} {...ext(waHref)}><MessageCircle className="text-accent" aria-hidden />Falar no WhatsApp</a>
            </Button>
          </div>
          <img src={robot} alt="" width={816} height={816} loading="lazy" className="absolute -bottom-6 right-4 hidden w-56 md:block" />
        </div>
      </section>

      <footer className="bg-deep text-deep-foreground">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-5 py-8 md:flex-row">
          <Logo />
          <div className="flex flex-wrap justify-center gap-6 text-sm opacity-85">
            <span className="flex items-center gap-2"><ShieldCheck className="h-4 w-4" aria-hidden />Sem mensalidade</span>
            <span className="flex items-center gap-2"><Headphones className="h-4 w-4" aria-hidden />Atendimento pelo WhatsApp</span>
          </div>
          <p className="text-sm opacity-70">© {new Date().getFullYear()} ULTRA PRO. Todos os direitos reservados.</p>
        </div>
      </footer>
      <MobileOffer />
    </main>
  );
}
