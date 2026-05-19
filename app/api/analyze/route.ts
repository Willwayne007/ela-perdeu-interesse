import { NextResponse } from "next/server";
import { z } from "zod";
import { isNonsenseConversation } from "@/lib/input-validation";
import { getClientIp, rateLimitByIp } from "@/lib/rate-limit";
import { AnalysisServiceError, analyzeConversation } from "@/services/openai";
import { saveAnalysis } from "@/services/usage";

const requestSchema = z.object({
  conversation: z.string().trim().min(30).max(15000),
  platform: z.enum(["whatsapp", "instagram", "tinder", "other"]).default("other"),
  plan: z.enum(["free", "premium"]).default("free"),
  anonymousId: z.string().optional(),
});

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = requestSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Cole uma conversa real com pelo menos 30 caracteres para eu conseguir analisar." },
      { status: 400 },
    );
  }

  const input = parsed.data;
  if (isNonsenseConversation(input.conversation)) {
    return NextResponse.json(
      { error: "Esse texto nao parece uma conversa. Cole mensagens reais, com contexto dos dois lados." },
      { status: 400 },
    );
  }

  const ip = getClientIp(request.headers);
  const limit =
    input.plan === "premium"
      ? { allowed: true, limit: 0, remaining: 0, retryAfter: 0, resetAt: 0 }
      : rateLimitByIp(`free-analyze:${ip}`, {
          limit: 3,
          windowMs: 24 * 60 * 60 * 1000,
        });

  if (!limit.allowed) {
    return NextResponse.json(
      {
        error: "Voce atingiu o limite de 3 analises gratis hoje. Desbloqueie a analise completa para continuar.",
        retryAfter: limit.retryAfter,
      },
      {
        status: 429,
        headers: {
          "Retry-After": String(limit.retryAfter),
          "X-RateLimit-Limit": String(limit.limit),
          "X-RateLimit-Remaining": "0",
          "X-RateLimit-Reset": String(limit.resetAt),
        },
      },
    );
  }

  try {
    const result = await analyzeConversation(input);
    await saveAnalysis(input, result);

    return NextResponse.json(
      { result },
      {
        headers: {
          "X-RateLimit-Limit": String(limit.limit),
          "X-RateLimit-Remaining": String(limit.remaining),
          "X-RateLimit-Reset": String(limit.resetAt),
        },
      },
    );
  } catch (error) {
    if (error instanceof AnalysisServiceError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }

    return NextResponse.json(
      { error: "Nao consegui analisar agora. Tente novamente em alguns segundos." },
      { status: 500 },
    );
  }
}
