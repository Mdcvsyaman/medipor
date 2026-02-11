// core/ai/adapters/mockAiAdapter.ts

import { AiPort } from "../aiPort";
import {
  AiCompletionRequest,
  AiCompletionResponse,
  EmbeddingRequest,
  EmbeddingResponse,
} from "../aiTypes";

export class MockAiAdapter implements AiPort {
  async generateCompletion(req: AiCompletionRequest): Promise<AiCompletionResponse> {
    return {
      id: `mock-${Math.random().toString(36).slice(2, 10)}`,
      content: `Mock AI says: ${req.messages[req.messages.length - 1].content}`,
      createdAt: new Date().toISOString(),
    };
  }

  async generateEmbedding(): Promise<EmbeddingResponse> {
    return { vector: [0.1, 0.2, 0.3] };
  }
}

export const mockAiAdapter = new MockAiAdapter();
