import { Quote } from "lucide-react";
import { customerTestimonials } from "@/config/testimonials";

export function CustomerTestimonials() {
  if (customerTestimonials.length === 0) return null;
  return (
    <section aria-labelledby="customer-testimonials-title" className="bg-secondary">
      <div className="mx-auto max-w-7xl px-5 py-16">
        <h2 id="customer-testimonials-title" className="text-3xl font-bold">Quem usa o ULTRA PRO</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {customerTestimonials.map((item) => (
            <figure key={`${item.name}-${item.quote}`} className="rounded-lg border bg-card p-6">
              <Quote className="mb-4 h-6 w-6 text-primary" aria-hidden />
              <blockquote className="leading-relaxed">{item.quote}</blockquote>
              <figcaption className="mt-5 text-sm"><strong>{item.name}</strong>{item.role && <span className="mt-1 block text-muted-foreground">{item.role}</span>}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}