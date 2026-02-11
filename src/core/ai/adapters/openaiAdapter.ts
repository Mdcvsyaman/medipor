// core/ai/adapters/openaiAdapter.ts

import {
  AiCompletionRequest,
  AiCompletionResponse,
  EmbeddingRequest,
  EmbeddingResponse,
} from "../aiTypes";
import { AiPort } from "../aiPort";

export class OpenAiAdapter implements AiPort {
  async generateCompletion(req: AiCompletionRequest): Promise<AiCompletionResponse> {
    return {
      id: `openai-${Math.random().toString(36).slice(2, 10)}`,
      content: `Mock OpenAI response to: ${req.messages[req.messages.length - 1].content}`,
      createdAt: new Date().toISOString(),
    };
  }

  async generateEmbedding(req: EmbeddingRequest): Promise<EmbeddingResponse> {
    return {
      vector: Array.from({ length: 8 }, () => Math.random()),
    };
  }
}

export const openAiAdapter = new OpenAiAdapter();
