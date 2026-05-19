import type { AnalysisResult, AnalyzeRequest } from "@/lib/types";
import { getSupabaseAdminClient } from "@/services/supabase";

export async function canRunFreeAnalysis(anonymousId?: string) {
  const supabase = getSupabaseAdminClient();
  if (!supabase || !anonymousId) return { allowed: true, remaining: 1 };

  const { count } = await supabase
    .from("analyses")
    .select("id", { count: "exact", head: true })
    .eq("anonymous_id", anonymousId);

  return { allowed: (count ?? 0) < 1, remaining: Math.max(0, 1 - (count ?? 0)) };
}

export async function saveAnalysis(input: AnalyzeRequest, result: AnalysisResult) {
  const supabase = getSupabaseAdminClient();
  if (!supabase) return;

  await supabase.from("analyses").insert({
    anonymous_id: input.anonymousId,
    platform: input.platform,
    plan: input.plan ?? "free",
    conversation_preview: input.conversation.slice(0, 500),
    result,
  });
}
