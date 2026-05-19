export type Plan = "free" | "premium";

export type AnalysisResult = {
  interestScore: number;
  detectedSignals: string[];
  mainMistake: string;
  recommendedAction: string;
  suggestedMessage: string;
  summary: string;
};

export type AnalyzeRequest = {
  conversation: string;
  platform: "whatsapp" | "instagram" | "tinder" | "other";
  plan?: Plan;
  anonymousId?: string;
};
