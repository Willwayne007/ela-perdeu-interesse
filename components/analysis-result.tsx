"use client";

import { CalendarHeart, LockKeyhole, MessageCircleHeart, Share2, ShieldAlert, Sparkles, Target } from "lucide-react";
import { useEffect } from "react";
import type { AnalysisResult as Result } from "@/lib/types";
import { trackEvent } from "@/lib/analytics";
import { GlassCard, PrimaryButton, ScoreRing } from "@/components/ui";

function SignalList({ items }: { items: string[] }) {
  return (
    <div className="space-y-3">
      {items.map((item) => (
        <p key={item} className="rounded-2xl bg-white/[0.06] p-3 text-sm leading-relaxed text-white/75">
          {item}
        </p>
      ))}
    </div>
  );
}

export function AnalysisResult({ result }: { result: Result }) {
  useEffect(() => {
    trackEvent("paywall_viewed", {
      interestScore: result.interestScore,
    });
  }, [result.interestScore]);

  async function shareResult() {
    const text = `Meu score em "Ela Perdeu Interesse?": ${result.interestScore}/100. ${result.summary}`;
    if (navigator.share) {
      await navigator.share({ title: "Ela Perdeu Interesse?", text });
      return;
    }
    await navigator.clipboard.writeText(text);
  }

  async function startCheckout() {
    trackEvent("checkout_clicked", {
      source: "analysis_result_paywall",
      interestScore: result.interestScore,
    });

    const response = await fetch("/api/checkout", { method: "POST" });
    const data = await response.json().catch(() => null);

    if (data?.checkoutUrl) {
      window.history.replaceState(null, "", data.checkoutUrl);
    }
  }

  return (
    <div className="space-y-4">
      <GlassCard className="overflow-hidden rounded-[32px]">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <p className="text-sm text-rose-200/80">Diagnóstico</p>
            <h3 className="mt-1 text-2xl font-bold tracking-tight text-white">{result.summary}</h3>
          </div>
          <PrimaryButton onClick={shareResult} className="min-h-10 px-4 text-xs">
            <Share2 className="mr-2 size-4" />
            Compartilhar
          </PrimaryButton>
        </div>

        <ScoreRing value={result.interestScore} label="Interesse" tone="rose" />

        <div className="mt-6 rounded-3xl bg-black/25 p-4">
          <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-white">
            <MessageCircleHeart className="size-4 text-rose-300" />
            Sinais detectados
          </div>
          <SignalList items={result.detectedSignals} />
        </div>
      </GlassCard>

      <div className="grid gap-4 lg:grid-cols-2">
        <GlassCard className="rounded-3xl">
          <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-white">
            <ShieldAlert className="size-4 text-rose-300" />
            Principal erro
          </div>
          <p className="text-sm leading-relaxed text-white/74">{result.mainMistake}</p>
        </GlassCard>

        <GlassCard className="rounded-3xl">
          <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-white">
            <Target className="size-4 text-sky-300" />
            Ação recomendada
          </div>
          <p className="text-sm leading-relaxed text-white/74">{result.recommendedAction}</p>
        </GlassCard>
      </div>

      <GlassCard className="rounded-[32px] border-rose-300/25 bg-rose-300/[0.08]">
        <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-white">
          <CalendarHeart className="size-4 text-rose-200" />
          Mensagem sugerida
        </div>
        <p className="text-xl font-semibold leading-snug text-white">&quot;{result.suggestedMessage}&quot;</p>
        <div className="mt-4 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.22em] text-white/35">
          <Sparkles className="size-3" />
          pronta para copiar
        </div>
      </GlassCard>

      <GlassCard className="rounded-[32px] border-amber-200/25 bg-amber-200/[0.08]">
        <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-white">
          <LockKeyhole className="size-4 text-amber-200" />
          Quer a análise completa?
        </div>
        <p className="text-sm leading-relaxed text-white/68">
          Desbloqueie o plano de recuperação, mensagens alternativas e leitura detalhada dos sinais.
        </p>
        <PrimaryButton onClick={startCheckout} className="mt-5 w-full bg-amber-100 text-black hover:bg-amber-50">
          Desbloquear análise completa
        </PrimaryButton>
      </GlassCard>
    </div>
  );
}
