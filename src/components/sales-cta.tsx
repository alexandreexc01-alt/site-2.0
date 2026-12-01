import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LINKS } from "@/config/links";
import { cn } from "@/lib/utils";

export function SalesCta({ className, label = "QUERO APROVEITAR A PROMOÇÃO" }: { className?: string; label?: string }) {
  const href = LINKS.whatsapp || LINKS.compra || "#contato";
  return (
    <Button asChild variant="cta" size="lg" className={cn("h-auto min-h-14 max-w-full whitespace-normal rounded-lg px-6 py-3 text-center text-sm motion-reduce:transform-none", className)}>
      <a href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{label}<ArrowRight aria-hidden /></a>
    </Button>
  );
}
