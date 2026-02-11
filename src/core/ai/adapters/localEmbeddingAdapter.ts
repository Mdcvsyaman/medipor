// core/ai/adapters/localEmbeddingAdapter.ts

import { AiPort } from "../aiPort";
import {
  AiCompletionRequest,
  AiCompletionResponse,
  EmbeddingRequest,
  EmbeddingResponse,
} from "../aiTypes";

export class LocalEmbeddingAdapter implements AiPort {
  async generateCompletion(req: AiCompletionRequest): Promise<AiCompletionResponse> {
    return {
      id: `local-${Math.random().toString(36).slice(2, 10)}`,
      content: `Local model response: ${req.messages[req.messages.length - 1].content}`,
      createdAt: new Date().toISOString(),
    };
  }

  async generateEmbedding(req: EmbeddingRequest): Promise<EmbeddingResponse> {
    const vector = req.input.split("").map((c) => c.charCodeAt(0) / 255);
    return { vector };
  }
}

export const localEmbeddingAdapter = new LocalEmbeddingAdapter();
