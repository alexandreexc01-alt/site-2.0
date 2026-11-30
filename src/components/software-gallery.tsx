import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowLeft, ArrowRight, Maximize2, Megaphone, X, ZoomIn, ZoomOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { softwareScreenshots } from "@/lib/software-screenshots";
import { SalesCta } from "@/components/sales-cta";

export function SoftwareGallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [zoomed, setZoomed] = useState(false);
  const active = activeIndex === null ? undefined : softwareScreenshots[activeIndex];
  const move = (direction: number) => {
    setActiveIndex((current) => current === null ? null : (current + direction + softwareScreenshots.length) % softwareScreenshots.length);
    setZoomed(false);
  };

  return (
    <section id="por-dentro" aria-labelledby="software-gallery-title" className="border-y border-primary-glow/30 bg-deep text-deep-foreground">
      <div className="mx-auto max-w-7xl px-5 py-16 md:py-20">
        <div className="mb-10 text-center">
          <h2 id="software-gallery-title" className="text-3xl font-extrabold md:text-4xl">VEJA O ULTRA PRO POR DENTRO</h2>
          <p className="mt-3 text-deep-foreground/75">Campanhas em destaque. Ferramentas reais para apoiar cada etapa.</p>
        </div>
        <Dialog.Root open={active !== undefined} onOpenChange={(open) => { if (!open) { setActiveIndex(null); setZoomed(false); } }}>
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
            {softwareScreenshots.map((screenshot, index) => (
              <article key={screenshot.url} className={`group min-w-0 overflow-hidden rounded-lg border transition duration-300 motion-safe:hover:-translate-y-1 hover:border-primary-glow hover:shadow-glow ${index === 0 ? "col-span-2 w-full max-w-4xl justify-self-center border-accent/60 shadow-glow lg:col-span-3" : "border-primary-glow/30"}`}>
                <Dialog.Trigger asChild>
                  <Button variant="ghost" className="relative block h-auto w-full rounded-none p-0 hover:bg-transparent" aria-label={`Ampliar ${screenshot.title}`} onClick={() => { setActiveIndex(index); setZoomed(false); }}>
                    <img src={screenshot.url} alt={`Captura real do ULTRA PRO: ${screenshot.title}`} width={1838} height={1094} loading="lazy" className="aspect-[1838/1094] h-auto w-full object-contain" />
                    <span className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-lg border border-primary-glow/50 bg-deep/90 text-deep-foreground" aria-hidden><Maximize2 className="h-5 w-5" /></span>
                  </Button>
                </Dialog.Trigger>
                <div className="flex flex-wrap items-center justify-between gap-2 bg-primary-glow/5 px-3 py-3 sm:px-5 sm:py-4">
                  <h3 className={`font-semibold ${index === 0 ? "text-lg text-accent md:text-xl" : "text-xs sm:text-base"}`}>{screenshot.title}</h3>
                  {index === 0 && <span className="flex items-center gap-2 text-sm text-deep-foreground/80"><Megaphone className="h-4 w-4 text-accent" aria-hidden />Campanhas de mensagens em massa</span>}
                </div>
              </article>
            ))}
          </div>
          <Dialog.Portal>
            <Dialog.Overlay className="fixed inset-0 z-50 bg-deep/95 backdrop-blur-sm" />
            <Dialog.Content aria-describedby={undefined} onKeyDown={(event) => { if (event.key === "ArrowLeft") move(-1); if (event.key === "ArrowRight") move(1); }} className="fixed inset-3 z-50 flex min-w-0 flex-col overflow-hidden rounded-lg border border-primary-glow/50 bg-deep text-deep-foreground shadow-glow md:inset-6">
              <div className="flex shrink-0 items-center justify-between gap-3 border-b border-primary-glow/30 p-3 md:p-4">
                <div className="min-w-0">
                  <Dialog.Title className="text-base font-bold md:text-lg">{active?.title}</Dialog.Title>
                  <p className="mt-1 text-xs text-deep-foreground/70">{activeIndex === null ? 0 : activeIndex + 1} / {softwareScreenshots.length}</p>
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  <Button variant="glass" size="icon" aria-label={zoomed ? "Reduzir imagem" : "Ampliar detalhes"} title={zoomed ? "Reduzir imagem" : "Ampliar detalhes"} onClick={() => setZoomed(!zoomed)}>{zoomed ? <ZoomOut /> : <ZoomIn />}</Button>
                  <Dialog.Close asChild><Button variant="glass" size="icon" aria-label="Fechar imagem" title="Fechar imagem"><X /></Button></Dialog.Close>
                </div>
              </div>
              <div className="min-h-0 flex-1 overflow-auto p-2 md:p-4">
                {active && <img src={active.url} alt={`Captura real do ULTRA PRO: ${active.title}`} width={1838} height={1094} className={zoomed ? "h-auto w-[1838px] max-w-none" : "h-full w-full object-contain"} />}
              </div>
              <div className="flex shrink-0 items-center justify-between border-t border-primary-glow/30 p-3">
                <Button variant="glass" size="icon" aria-label="Imagem anterior" title="Imagem anterior" onClick={() => move(-1)}><ArrowLeft /></Button>
                <Button variant="glass" size="icon" aria-label="Próxima imagem" title="Próxima imagem" onClick={() => move(1)}><ArrowRight /></Button>
              </div>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
        <div className="mt-10 text-center"><SalesCta label="QUERO MEU ULTRA PRO" /></div>
      </div>
    </section>
  );
}