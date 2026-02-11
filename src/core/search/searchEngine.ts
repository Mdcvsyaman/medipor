// core/search/searchEngine.ts

import { SearchPort } from "./searchPort";
import { SearchDocument, SearchQuery, SearchResult } from "./searchTypes";

export class SearchEngine {
  private adapter: SearchPort;

  constructor(adapter: SearchPort) {
    this.adapter = adapter;
  }

  async indexDocuments(docs: SearchDocument[]): Promise<void> {
    return this.adapter.index(docs);
  }

  async search(query: SearchQuery): Promise<SearchResult[]> {
    return this.adapter.search(query);
  }
}
