// core/search/adapters/keywordSearchAdapter.ts

import { SearchPort } from "../searchPort";
import { SearchDocument, SearchQuery, SearchResult } from "../searchTypes";

export class KeywordSearchAdapter implements SearchPort {
  private docs: SearchDocument[] = [];

  async index(docs: SearchDocument[]): Promise<void> {
    this.docs = docs;
  }

  async search(query: SearchQuery): Promise<SearchResult[]> {
    const q = query.q.toLowerCase();

    const results = this.docs
      .filter((d) => d.content.toLowerCase().includes(q) || d.title.toLowerCase().includes(q))
      .map((d) => ({
        id: d.id,
        score: Math.random(),
        snippet: d.content.slice(0, 120),
        metadata: d.metadata,
      }))
      .sort((a, b) => b.score - a.score);

    return results.slice(0, query.limit ?? 10);
  }
}

export const keywordSearchAdapter = new KeywordSearchAdapter();
