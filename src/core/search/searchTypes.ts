// core/search/searchTypes.ts

export type SearchDocument = {
  id: string;
  title: string;
  content: string;
  metadata?: Record<string, unknown>;
};

export type SearchQuery = {
  q: string;
  limit?: number;
};

export type SearchResult = {
  id: string;
  score: number;
  snippet?: string;
  metadata?: Record<string, unknown>;
};
