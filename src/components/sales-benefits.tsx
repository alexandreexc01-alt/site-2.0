import { Clock3, Workflow, ContactRound, Layers3, BarChart3, MessageSquareReply } from "lucide-react";
import { SalesCta } from "@/components/sales-cta";

const benefits = [
  { icon: Clock3, title: "Menos trabalho repetitivo", text: "Organize campanhas e envios em massa sem repetir o mesmo processo contato por contato." },
  { icon: Workflow, title: "Sua rotina mais produtiva", text: "Gerencie campanhas e múltiplas contas em um mesmo software, com ferramentas reunidas." },
  { icon: ContactRound, title: "Contatos mais organizados", text: "Use filtros e listas para preparar seus contatos e dar mais clareza aos próximos envios." },
  { icon: MessageSquareReply, title: "Mais agilidade no atendimento", text: "Respostas automáticas e atendimento com IA apoiam a rotina de comunicação no WhatsApp." },
  { icon: BarChart3, title: "Campanhas acompanhadas", text: "Consulte relatórios para acompanhar seus envios e orientar os próximos passos." },
  { icon: Layers3, title: "Tudo mais próximo", text: "Acesse campanhas, contatos, status, grupos e relatórios sem dispersar sua rotina entre ferramentas." },
];

export function SalesBenefits() {
  return (
    <section id="beneficios" className="border-b bg-background">
      <div className="mx-auto max-w-7xl px-5 py-16 md:py-20">
        <p className="text-sm font-bold uppercase text-primary">Mais tempo para o seu negócio</p>
        <h2 className="mt-3 max-w-2xl text-3xl font-bold md:text-4xl">Sua próxima campanha não precisa começar do zero.</h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">Organizar listas, repetir mensagens e acompanhar envios manualmente ocupa sua rotina. Reúna esse trabalho no ULTRA PRO.</p>
        <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map(({ icon: Icon, title, text }) => (
            <div key={title} className="border-t pt-5">
              <Icon className="mb-4 h-7 w-7 text-primary" aria-hidden />
              <h3 className="text-lg font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
        <div className="mt-10"><SalesCta label="QUERO MEU ULTRA PRO" /></div>
      </div>
    </section>
  );
}