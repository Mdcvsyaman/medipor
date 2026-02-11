// core/search/searchPort.ts

import { SearchQuery, SearchResult, SearchDocument } from "./searchTypes";

export interface SearchPort {
  index(docs: SearchDocument[]): Promise<void>;
  search(query: SearchQuery): Promise<SearchResult[]>;
}
