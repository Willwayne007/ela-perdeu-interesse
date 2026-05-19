import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Section({
  id,
  className,
  children,
}: {
  id?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={cn("mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:px-8", className)}>
      {children}
    </section>
  );
}

export function GlassCard({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={cn("glass rounded-[28px] p-5 sm:p-6", className)}>{children}</div>;
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <div className="inline-flex items-center rounded-full border border-white/12 bg-white/8 px-3 py-1 text-xs font-medium text-white/75">
      {children}
    </div>
  );
}

export function PrimaryButton({
  children,
  className,
  type = "button",
  onClick,
  disabled,
}: {
  children: ReactNode;
  className?: string;
  type?: "button" | "submit";
  onClick?: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "inline-flex min-h-12 items-center justify-center rounded-full bg-white px-6 text-sm font-semibold text-black transition duration-200 hover:scale-[1.02] hover:bg-white/90 disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
    >
      {children}
    </button>
  );
}

export function ScoreRing({
  value,
  label,
  tone = "rose",
}: {
  value: number;
  label: string;
  tone?: "rose" | "blue" | "green";
}) {
  const color = tone === "rose" ? "#ff4f8b" : tone === "blue" ? "#38bdf8" : "#34d399";
  return (
    <div className="flex items-center gap-3">
      <div
        className="grid size-20 shrink-0 place-items-center rounded-full"
        style={{
          background: `conic-gradient(${color} ${value * 3.6}deg, rgba(255,255,255,.12) 0deg)`,
        }}
      >
        <div className="grid size-[66px] place-items-center rounded-full bg-[#101018] text-xl font-bold">
          {value}
        </div>
      </div>
      <div>
        <p className="text-sm text-white/55">{label}</p>
        <p className="text-lg font-semibold text-white">{value >= 70 ? "quente" : value >= 45 ? "em aberto" : "frio"}</p>
      </div>
    </div>
  );
}
