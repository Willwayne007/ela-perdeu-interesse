"use client";

const lines = [
  "Lendo o tom da conversa...",
  "Detectando sinais de interesse...",
  "Calculando chance de resposta...",
  "Gerando a melhor próxima mensagem...",
];

export function LoadingAnalysis() {
  return (
    <div className="glass rounded-[28px] p-5">
      <div className="mb-5 flex items-center gap-3">
        <div className="size-3 animate-pulse rounded-full bg-rose-400" />
        <p className="text-sm font-medium text-white/80">Analisando como ela leu você</p>
      </div>
      <div className="space-y-4">
        {lines.map((line, index) => (
          <div key={line}>
            <div className="mb-2 flex justify-between text-xs text-white/45">
              <span>{line}</span>
              <span>{Math.min(97, 32 + index * 18)}%</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-white/10">
              <div className="thinking-line h-full rounded-full bg-gradient-to-r from-rose-400 to-sky-300" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
