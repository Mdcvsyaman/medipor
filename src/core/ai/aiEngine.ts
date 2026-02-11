// core/ai/aiEngine.ts

import {
  AiCompletionRequest,
  AiCompletionResponse,
  EmbeddingRequest,
  EmbeddingResponse,
} from "./aiTypes";
import { AiPort } from "./aiPort";

export class AiEngine {
  private adapter: AiPort;

  constructor(adapter: AiPort) {
    this.adapter = adapter;
  }

  async chat(req: AiCompletionRequest): Promise<AiCompletionResponse> {
    return this.adapter.generateCompletion(req);
  }

  async embed(req: EmbeddingRequest): Promise<EmbeddingResponse> {
    return this.adapter.generateEmbedding(req);
  }
}
