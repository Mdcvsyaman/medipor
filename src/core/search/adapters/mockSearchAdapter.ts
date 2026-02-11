// core/search/adapters/mockSearchAdapter.ts

import { SearchPort } from "../searchPort";
import { SearchDocument, SearchQuery, SearchResult } from "../searchTypes";

export class MockSearchAdapter implements SearchPort {
  private docs: SearchDocument[] = [];

  async index(docs: SearchDocument[]): Promise<void> {
    this.docs = docs;
  }

  async search(): Promise<SearchResult[]> {
    return this.docs.map((d) => ({
      id: d.id,
      score: 1,
      snippet: d.content.slice(0, 120),
      metadata: d.metadata,
    }));
  }
}

export const mockSearchAdapter = new MockSearchAdapter();
