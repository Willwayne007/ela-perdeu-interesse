"use client";

import { useMemo, useState } from "react";
import { ArrowRight, Clipboard, Crown, Instagram, MessageCircle, Sparkles } from "lucide-react";
import type { AnalysisResult as Result, AnalyzeRequest } from "@/lib/types";
import { useAnonymousId } from "@/hooks/use-anonymous-id";
import { AnalysisResult } from "@/components/analysis-result";
import { LoadingAnalysis } from "@/components/loading-analysis";
import { GlassCard, PrimaryButton } from "@/components/ui";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

const examples = [
  {
    label: "Tinder",
    platform: "tinder",
    text: "Eu: você parece ser problema.\nEla: depende do quanto você aguenta kkk\nEu: aguento bastante. o que faz da vida?\nEla: trabalho com marketing\nEu: legal. mora onde?\nEla: perto de pinheiros\nEu: entendi. quer sair qualquer dia?\nEla: vamos ver kkk",
  },
  {
    label: "WhatsApp",
    platform: "whatsapp",
    text: "Eu: bom dia sumida\nEla: bom diaa\nEu: achei que tinha me esquecido\nEla: nada kkk tava corrida\nEu: você anda diferente comigo\nEla: diferente como?\nEu: sei lá, parece fria\nEla: nossa, só estava ocupada mesmo",
  },
] as const;

const platforms = [
  { value: "whatsapp", label: "WhatsApp", icon: MessageCircle },
  { value: "instagram", label: "Instagram", icon: Instagram },
  { value: "tinder", label: "Tinder", icon: Sparkles },
] as const;

export function Analyzer() {
  const anonymousId = useAnonymousId();
  const [conversation, setConversation] = useState("");
  const [platform, setPlatform] = useState<AnalyzeRequest["platform"]>("whatsapp");
  const [plan, setPlan] = useState<AnalyzeRequest["plan"]>("free");
  const [result, setResult] = useState<Result>();
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const canAnalyze = useMemo(() => conversation.trim().length >= 30 && !isLoading, [conversation, isLoading]);

  async function analyze() {
    setError("");
    setResult(undefined);

    if (!canAnalyze) {
      setError("Cole uma conversa real com pelo menos 30 caracteres.");
      return;
    }

    setIsLoading(true);
    trackEvent("analysis_started", {
      platform,
      plan,
      characterCount: conversation.trim().length,
    });

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ conversation, platform, plan, anonymousId }),
      });
      const data = await response.json();

      if (!response.ok) {
        setError(data.error ?? "Não consegui analisar agora. Tente de novo em alguns segundos.");
        return;
      }

      setResult(data.result);
      trackEvent("analysis_completed", {
        platform,
        plan,
        interestScore: data.result?.interestScore,
      });
      window.setTimeout(() => document.querySelector("#resultado")?.scrollIntoView({ behavior: "smooth" }), 80);
    } catch {
      setError("A conexão falhou. Verifique o ambiente e tente novamente.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="grid gap-5 lg:grid-cols-[1.02fr_.98fr] lg:items-start">
      <GlassCard className="rounded-[32px]">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-white">Cole a conversa</p>
            <p className="text-xs text-white/45">Sem cadastro. Um diagnóstico grátis.</p>
          </div>
          <button
            onClick={() => setPlan(plan === "premium" ? "free" : "premium")}
            className={cn(
              "inline-flex min-h-10 items-center gap-2 rounded-full border px-4 text-xs font-semibold transition",
              plan === "premium" ? "border-amber-200/50 bg-amber-200/15 text-amber-100" : "border-white/12 bg-white/7 text-white/65",
            )}
          >
            <Crown className="size-4" />
            {plan === "premium" ? "Premium ativo" : "Modo grátis"}
          </button>
        </div>

        <div className="mb-4 grid grid-cols-3 gap-2">
          {platforms.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.value}
                onClick={() => setPlatform(item.value)}
                className={cn(
                  "flex min-h-11 items-center justify-center gap-2 rounded-2xl border text-xs font-semibold transition",
                  platform === item.value
                    ? "border-rose-300/50 bg-rose-300/15 text-white"
                    : "border-white/10 bg-white/[0.04] text-white/55 hover:bg-white/[0.08]",
                )}
              >
                <Icon className="size-4" />
                {item.label}
              </button>
            );
          })}
        </div>

        <textarea
          value={conversation}
          onChange={(event) => setConversation(event.target.value)}
          placeholder={"Exemplo:\nEu: você sumiu...\nEla: kkk tava ocupada\nEu: senti que você ficou diferente\nEla: nossa, nada a ver"}
          className="min-h-[260px] w-full resize-none rounded-[24px] border border-white/10 bg-black/25 p-4 text-base leading-relaxed text-white outline-none transition placeholder:text-white/28 focus:border-rose-300/45"
        />

        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
          <PrimaryButton onClick={analyze} disabled={!canAnalyze} className="w-full sm:flex-1">
            Analisar conversa
            <ArrowRight className="ml-2 size-4" />
          </PrimaryButton>
          <button
            onClick={() => setConversation(examples[0].text)}
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/12 bg-white/[0.05] px-5 text-sm font-semibold text-white/75 transition hover:bg-white/[0.09]"
          >
            <Clipboard className="mr-2 size-4" />
            Usar exemplo
          </button>
        </div>

        {error ? <p className="mt-3 rounded-2xl bg-rose-500/12 p-3 text-sm text-rose-100">{error}</p> : null}

        <div className="mt-5 grid gap-2 sm:grid-cols-2">
          {examples.map((example) => (
            <button
              key={example.label}
              onClick={() => {
                setConversation(example.text);
                setPlatform(example.platform);
              }}
              className="rounded-2xl border border-white/10 bg-white/[0.04] p-3 text-left transition hover:bg-white/[0.08]"
            >
              <span className="text-xs font-semibold text-rose-200">{example.label}</span>
              <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-white/50">{example.text}</p>
            </button>
          ))}
        </div>
      </GlassCard>

      <div id="resultado" className="min-h-[420px]">
        {isLoading ? <LoadingAnalysis /> : result ? <AnalysisResult result={result} /> : <PreviewCard />}
      </div>
    </div>
  );
}

function PreviewCard() {
  return (
    <GlassCard className="relative overflow-hidden rounded-[32px]">
      <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-rose-400/20 blur-3xl" />
      <p className="text-sm text-white/50">Prévia do diagnóstico</p>
      <h3 className="mt-2 text-2xl font-bold text-white">Ela ainda está curiosa, mas você perdeu ritmo.</h3>
      <div className="mt-6 space-y-3">
        {[
          ["Interesse", "67%"],
          ["Qualidade da resposta", "58%"],
          ["Chance de date", "44%"],
        ].map(([label, value]) => (
          <div key={label}>
            <div className="mb-2 flex justify-between text-sm text-white/65">
              <span>{label}</span>
              <span>{value}</span>
            </div>
            <div className="h-2 rounded-full bg-white/10">
              <div className="h-full rounded-full bg-gradient-to-r from-rose-400 to-sky-300" style={{ width: value }} />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 rounded-3xl bg-black/25 p-4">
        <p className="text-xs uppercase tracking-[0.22em] text-white/35">Próxima mensagem</p>
        <p className="mt-2 text-lg font-semibold text-white">
          “Ok, então vamos testar essa química fora do chat. Café rápido essa semana?”
        </p>
      </div>
    </GlassCard>
  );
}
