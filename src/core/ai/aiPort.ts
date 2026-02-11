// core/ai/aiPort.ts

import {
  AiCompletionRequest,
  AiCompletionResponse,
  EmbeddingRequest,
  EmbeddingResponse,
} from "./aiTypes";

export interface AiPort {
  generateCompletion(req: AiCompletionRequest): Promise<AiCompletionResponse>;
  generateEmbedding(req: EmbeddingRequest): Promise<EmbeddingResponse>;
}
