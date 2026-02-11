// core/ai/aiTypes.ts

export type AiMessage = {
  role: "system" | "user" | "assistant";
  content: string;
};

export type AiCompletionRequest = {
  messages: AiMessage[];
  temperature?: number;
  maxTokens?: number;
};

export type AiCompletionResponse = {
  id: string;
  content: string;
  createdAt: string;
};

export type EmbeddingRequest = {
  input: string;
};

export type EmbeddingResponse = {
  vector: number[];
};
