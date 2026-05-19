"use client";

import { ArrowRight, Check, Flame, HeartPulse, Lock, Play, Shield, Zap } from "lucide-react";
import { Analyzer } from "@/components/analyzer";
import { Eyebrow, GlassCard, PrimaryButton, Section } from "@/components/ui";
import { useLiveCounter } from "@/hooks/use-live-counter";

const socialProof = [
  "3.482 conversas analisadas esta semana",
  "Feito para WhatsApp, Instagram e Tinder",
  "Diagnóstico em menos de 30 segundos",
];

const steps = [
  ["Cole o papo", "Copie a conversa do app e cole sem precisar se cadastrar."],
  ["Receba o raio-x", "A IA lê interesse, tom emocional, erros de confiança e sinais de atração."],
  ["Mande melhor", "Você recebe uma resposta pronta, natural e com mais presença."],
];

const faqs = [
  ["Isso substitui terapia ou conselho profissional?", "Não. É um copiloto de comunicação para paquera, com leitura emocional e sugestões práticas."],
  ["Preciso conectar meu WhatsApp ou Instagram?", "Não. Você cola o texto. O fluxo é rápido e sem permissão invasiva."],
  ["Funciona para Tinder?", "Sim. A análise muda conforme a plataforma, porque o ritmo do Tinder é diferente do WhatsApp."],
  ["O checkout já cobra de verdade?", "Ainda não. A estrutura está pronta para Stripe, mas o MVP usa checkout mockado."],
];

export function HomePage() {
  const liveCount = useLiveCounter();

  async function mockCheckout() {
    const response = await fetch("/api/checkout", { method: "POST" });
    const data = await response.json();
    window.history.replaceState(null, "", data.checkoutUrl);
  }

  return (
    <main className="relative overflow-hidden safe-bottom">
      <header className="sticky top-0 z-40 border-b border-white/8 bg-[#08090d]/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <a href="#" className="flex items-center gap-2 text-sm font-bold tracking-tight text-white">
            <span className="grid size-8 place-items-center rounded-2xl bg-gradient-to-br from-rose-400 to-sky-300 text-black">
              <HeartPulse className="size-4" />
            </span>
            Ela Perdeu Interesse?
          </a>
          <a href="#analisar" className="rounded-full bg-white px-4 py-2 text-xs font-semibold text-black transition hover:bg-white/88">
            Analisar
          </a>
        </div>
      </header>

      <Section className="pb-8 pt-10 sm:pt-16">
        <div className="grid gap-8 lg:grid-cols-[1.02fr_.98fr] lg:items-center">
          <div>
            <Eyebrow>
              <span className="mr-2 size-2 rounded-full bg-emerald-300" />
              {liveCount} análises rodando agora
            </Eyebrow>
            <h1 className="mt-5 max-w-3xl text-5xl font-black leading-[0.95] tracking-tight text-white sm:text-7xl">
              Descubra em segundos se ela <span className="gradient-text">perdeu o interesse.</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/65">
              Cole o papo do WhatsApp, Instagram ou Tinder. A IA mostra o nível de atração, onde você errou, a chance de date e a mensagem exata para mandar agora.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <PrimaryButton onClick={() => document.querySelector("#analisar")?.scrollIntoView({ behavior: "smooth" })} className="sm:min-w-52">
                Analisar conversa
                <ArrowRight className="ml-2 size-4" />
              </PrimaryButton>
              <a
                href="#preview"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/12 bg-white/[0.05] px-6 text-sm font-semibold text-white/75 transition hover:bg-white/[0.09]"
              >
                <Play className="mr-2 size-4" />
                Ver exemplo
              </a>
            </div>
            <div className="mt-7 flex flex-wrap gap-2">
              {socialProof.map((item) => (
                <span key={item} className="rounded-full border border-white/10 bg-white/[0.045] px-3 py-2 text-xs text-white/56">
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div id="preview" className="relative">
            <GlassCard className="rounded-[36px] p-4">
              <div className="rounded-[28px] border border-white/10 bg-black/35 p-4">
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <p className="text-xs text-white/40">Análise ao vivo</p>
                    <p className="text-sm font-semibold text-white">Instagram DM</p>
                  </div>
                  <span className="rounded-full bg-rose-300/15 px-3 py-1 text-xs font-semibold text-rose-100">Interesse 72</span>
                </div>
                <div className="space-y-3">
                  <Bubble side="left">kkkk você é convencido assim mesmo?</Bubble>
                  <Bubble side="right">Só quando tenho bons motivos.</Bubble>
                  <Bubble side="left">sei 😅</Bubble>
                </div>
                <div className="mt-5 rounded-3xl bg-white/[0.06] p-4">
                  <p className="text-xs uppercase tracking-[0.22em] text-white/35">Veredito</p>
                  <p className="mt-2 text-xl font-bold text-white">Ela está provocando. Não entre em modo entrevista.</p>
                  <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs">
                    <Metric label="Tom" value="Brincalhão" />
                    <Metric label="Risco" value="Baixo" />
                    <Metric label="Date" value="61%" />
                  </div>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>
      </Section>

      <Section id="analisar" className="pt-4">
        <Analyzer />
      </Section>

      <Section>
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <Eyebrow>Como funciona</Eyebrow>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">Sem ritual. Só cola, lê e age.</h2>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {steps.map(([title, text], index) => (
            <GlassCard key={title} className="rounded-[28px]">
              <div className="mb-5 grid size-11 place-items-center rounded-2xl bg-white text-base font-black text-black">{index + 1}</div>
              <h3 className="text-xl font-bold text-white">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/58">{text}</p>
            </GlassCard>
          ))}
        </div>
      </Section>

      <Section id="pricing">
        <div className="mb-7 text-center">
          <Eyebrow>Planos</Eyebrow>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white">Teste grátis. Desbloqueie quando ficar viciante.</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <PlanCard
            title="Grátis"
            price="R$0"
            description="Para matar a dúvida uma vez."
            features={["1 análise grátis", "Score de interesse", "Melhor próxima mensagem", "Sem login obrigatório"]}
            action="Começar agora"
            onClick={() => document.querySelector("#analisar")?.scrollIntoView({ behavior: "smooth" })}
          />
          <PlanCard
            title="Premium"
            price="R$19/mês"
            description="Para analisar cada print antes de responder."
            features={["Análises ilimitadas", "Leitura emocional profunda", "Sugestões premium de flerte", "Pronto para Stripe"]}
            action="Ativar mock checkout"
            highlighted
            onClick={mockCheckout}
          />
        </div>
      </Section>

      <Section>
        <div className="grid gap-4 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <Eyebrow>FAQ</Eyebrow>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white">Perguntas antes de colar o papo.</h2>
          </div>
          <div className="space-y-3">
            {faqs.map(([question, answer]) => (
              <GlassCard key={question} className="rounded-[24px]">
                <h3 className="font-semibold text-white">{question}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/58">{answer}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </Section>

      <footer className="border-t border-white/8 px-4 py-8 text-center text-xs text-white/38">
        <Lock className="mx-auto mb-2 size-4" />
        Cole apenas conversas que você tem direito de analisar. MVP pronto para Supabase, OpenAI e Vercel.
      </footer>
    </main>
  );
}

function Bubble({ side, children }: { side: "left" | "right"; children: React.ReactNode }) {
  return (
    <div className={`flex ${side === "right" ? "justify-end" : "justify-start"}`}>
      <div className={`max-w-[82%] rounded-3xl px-4 py-3 text-sm ${side === "right" ? "bg-rose-400 text-white" : "bg-white/10 text-white/78"}`}>
        {children}
      </div>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-black/30 p-2">
      <p className="font-bold text-white">{value}</p>
      <p className="mt-1 text-white/36">{label}</p>
    </div>
  );
}

function PlanCard({
  title,
  price,
  description,
  features,
  action,
  highlighted,
  onClick,
}: {
  title: string;
  price: string;
  description: string;
  features: string[];
  action: string;
  highlighted?: boolean;
  onClick: () => void;
}) {
  return (
    <GlassCard className={`rounded-[32px] ${highlighted ? "border-rose-300/35 bg-rose-300/[0.08]" : ""}`}>
      <div className="mb-5 flex items-start justify-between">
        <div>
          <p className="text-lg font-bold text-white">{title}</p>
          <p className="mt-1 text-sm text-white/55">{description}</p>
        </div>
        {highlighted ? <Flame className="size-5 text-rose-200" /> : <Shield className="size-5 text-white/35" />}
      </div>
      <p className="text-4xl font-black tracking-tight text-white">{price}</p>
      <div className="mt-6 space-y-3">
        {features.map((feature) => (
          <div key={feature} className="flex items-center gap-3 text-sm text-white/68">
            <Check className="size-4 text-emerald-300" />
            {feature}
          </div>
        ))}
      </div>
      <PrimaryButton onClick={onClick} className="mt-7 w-full">
        {action}
        <Zap className="ml-2 size-4" />
      </PrimaryButton>
    </GlassCard>
  );
}
