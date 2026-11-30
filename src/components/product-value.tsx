import {
  ArrowRight, BarChart3, Bot, Check, CircleDot, ContactRound, Flame,
  FolderOpen, Layers3, MapPin, Megaphone, MessageSquareReply, Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { LINKS } from "@/config/links";
import { formatOfferPrice, PRODUCT_OFFER, productSavings } from "@/lib/product-offer";

const resourceGroups = [
  { title: "Campanhas e automação", icons: [Megaphone, MessageSquareReply], resources: ["Gerenciamento de campanhas", "Respostas automáticas"] },
  { title: "Contatos e organização", icons: [ContactRound, FolderOpen], resources: ["Gerenciamento de contatos", "Filtros e organização de números"] },
  { title: "Status e grupos", icons: [CircleDot, Users], resources: ["Publicação de status", "Captura e gerenciamento de grupos"] },
  { title: "Contas e resultados", icons: [Flame, BarChart3], resources: ["Aquecimento de contas", "Relatórios de campanhas"] },
  { title: "Extração e atendimento", icons: [MapPin, Bot], resources: ["Extração Google Maps", "Atendimento com IA"] },
];

export function ProductValue() {
  const buyHref = LINKS.compra || "#contato";

  return (
    <section id="produto-completo" aria-labelledby="product-value-title" className="border-y border-primary-glow/30 bg-deep text-deep-foreground">
      <div className="mx-auto max-w-7xl px-5 py-16 md:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-accent">
            <Layers3 className="h-5 w-5" aria-hidden /> ULTRA PRO
          </div>
          <h2 id="product-value-title" className="text-2xl font-extrabold leading-tight sm:text-3xl md:text-4xl">TUDO O QUE VOCÊ PRECISA, EM UM SÓ LUGAR.</h2>
          <p className="mt-4 text-base text-deep-foreground/80 md:text-lg">Tecnologia, organização e ferramentas para facilitar sua rotina.</p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {resourceGroups.map(({ title, icons, resources }) => (
            <article key={title} className="group rounded-lg border border-primary-glow/30 bg-primary-glow/5 p-5 transition duration-300 motion-safe:hover:-translate-y-1 hover:border-primary-glow/70 hover:shadow-glow">
              <div className="flex h-20 items-center justify-center gap-2 md:h-28" aria-hidden>
                {icons.map((Icon, index) => (
                  <div key={index} className={`product-value-icon ${index === 1 ? "product-value-icon-secondary" : ""}`}>
                    <Icon className="h-8 w-8" strokeWidth={1.6} />
                  </div>
                ))}
              </div>
              <h3 className="mt-3 text-base font-bold">{title}</h3>
              <ul className="mt-4 space-y-3">
                {resources.map((resource) => (
                  <li key={resource} className="flex items-start gap-2 text-sm leading-relaxed text-deep-foreground/80">
                    <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-accent" aria-hidden />
                    {resource}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-12 grid items-center gap-8 border-t border-primary-glow/30 pt-9 text-center md:grid-cols-2 md:text-left">
          <div>
            <p className="text-sm text-deep-foreground/70">De <s>{formatOfferPrice(PRODUCT_OFFER.previousPrice)}</s> por</p>
            <p className="mt-2 flex flex-wrap items-baseline justify-center gap-x-3 gap-y-1 md:justify-start">
              <strong className="font-display text-4xl font-extrabold text-accent sm:text-5xl">{formatOfferPrice(PRODUCT_OFFER.annualPrice)}</strong>
              <span className="text-base text-deep-foreground/85">por ano</span>
            </p>
            <p className="mt-3 text-sm font-bold">SEM MENSALIDADE <span className="mx-2 text-primary-glow" aria-hidden>·</span> <span className="inline-block font-medium text-deep-foreground/80">Economia de {formatOfferPrice(productSavings)}</span></p>
          </div>
          <div className="flex justify-center md:justify-end">
            <Button asChild variant="cta" size="lg" className="h-14 w-full max-w-sm rounded-full px-6 text-base motion-reduce:transform-none">
              <a href={buyHref} {...(buyHref.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                QUERO MEU ULTRA PRO <ArrowRight aria-hidden />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}