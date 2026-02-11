// core/search/adapters/vectorSearchAdapter.ts

import { SearchPort } from "../searchPort";
import { SearchDocument, SearchQuery, SearchResult } from "../searchTypes";

export class VectorSearchAdapter implements SearchPort {
  private docs: SearchDocument[] = [];

  async index(docs: SearchDocument[]): Promise<void> {
    this.docs = docs;
  }

  async search(query: SearchQuery): Promise<SearchResult[]> {
    const q = query.q.toLowerCase();

    const results = this.docs.map((d) => ({
      id: d.id,
      score: Math.random(),
      snippet: d.content.slice(0, 120),
      metadata: d.metadata,
    }));

    return results.sort((a, b) => b.score - a.score).slice(0, query.limit ?? 10);
  }
}

export const vectorSearchAdapter = new VectorSearchAdapter();
