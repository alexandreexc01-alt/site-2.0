import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { formatOfferPrice, PRODUCT_OFFER } from "@/lib/product-offer";

export function MobileOffer() {
  return (
    <aside aria-label="Oferta ULTRA PRO" className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-3 border-t border-primary-glow/40 bg-deep/95 px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] text-deep-foreground backdrop-blur-sm md:hidden">
      <div className="text-sm"><strong>{formatOfferPrice(PRODUCT_OFFER.annualPrice)}</strong><span className="text-deep-foreground/75"> / ano</span><span className="block text-xs text-accent">Sem mensalidade</span></div>
      <Button asChild variant="cta" className="h-11 rounded-lg px-4"><a href="#oferta">Ver oferta <ArrowRight aria-hidden /></a></Button>
    </aside>
  );
}