import OpenAI from "openai";
import { z } from "zod";
import { RELATIONSHIP_ANALYSIS_SYSTEM_PROMPT } from "@/lib/prompts";
import type { AnalysisResult, AnalyzeRequest } from "@/lib/types";

export class AnalysisServiceError extends Error {
  constructor(
    message: string,
    public status = 500,
  ) {
    super(message);
    this.name = "AnalysisServiceError";
  }
}

const analysisResultSchema = z.object({
  interestScore: z.number().min(0).max(100),
  detectedSignals: z.array(z.string()).min(1).max(6),
  mainMistake: z.string().min(3),
  recommendedAction: z.string().min(3),
  suggestedMessage: z.string().min(3),
  summary: z.string().min(3),
});

const fallbackResult: AnalysisResult = {
  interestScore: 63,
  detectedSignals: [
    "Ela ainda responde, mas com menos iniciativa.",
    "Existe abertura para humor, desde que voce conduza com calma.",
    "A conversa perdeu ritmo quando voce buscou confirmacao demais.",
  ],
  mainMistake: "Voce transformou a tensao em cobranca e deixou a conversa mais pesada do que precisava.",
  recommendedAction:
    "Volte com uma mensagem leve, segura e direta. Pare de perguntar se ela perdeu interesse e proponha um proximo passo simples.",
  suggestedMessage:
    "Ok, gostei da sua energia. Vamos fazer assim: cafe rapido essa semana e eu descubro se voce e tao perigosa pessoalmente quanto por mensagem.",
  summary:
    "Ainda nao parece fim de jogo. O interesse esta morno, mas recuperavel se voce sair do modo inseguro e liderar com leveza.",
};

function parseAnalysis(content: string): AnalysisResult {
  try {
    const parsedJson = JSON.parse(content);
    const parsed = analysisResultSchema.safeParse(parsedJson);

    if (!parsed.success) {
      throw new AnalysisServiceError("A IA respondeu em um formato inesperado. Tente novamente.", 502);
    }

    return parsed.data;
  } catch (error) {
    if (error instanceof AnalysisServiceError) throw error;
    throw new AnalysisServiceError("Nao consegui interpretar a resposta da IA. Tente novamente.", 502);
  }
}

export async function analyzeConversation(input: AnalyzeRequest): Promise<AnalysisResult> {
  if (!process.env.OPENAI_API_KEY) {
    if (process.env.NODE_ENV === "production") {
      throw new AnalysisServiceError("OPENAI_API_KEY nao configurada no servidor.", 500);
    }

    return fallbackResult;
  }

  const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

  try {
    const completion = await client.chat.completions.create({
      model: process.env.OPENAI_MODEL || "gpt-4o-mini",
      temperature: 0.65,
      response_format: { type: "json_object" },
      messages: [
        {
          role: "system",
          content: RELATIONSHIP_ANALYSIS_SYSTEM_PROMPT,
        },
        { role: "user", content: input.conversation.slice(0, 12000) },
      ],
    });

    const content = completion.choices[0]?.message.content;
    if (!content) {
      throw new AnalysisServiceError("A IA nao retornou conteudo. Tente novamente.", 502);
    }

    return parseAnalysis(content);
  } catch (error) {
    if (error instanceof AnalysisServiceError) throw error;
    throw new AnalysisServiceError("Falha ao conectar com a OpenAI. Tente novamente em alguns segundos.", 502);
  }
}
