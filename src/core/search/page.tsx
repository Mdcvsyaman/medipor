// core/search/page.tsx

"use client";

import React, { useState } from "react";
import { SearchEngine } from "./searchEngine";
import { keywordSearchAdapter } from "./adapters/keywordSearchAdapter";

const engine = new SearchEngine(keywordSearchAdapter);

const demoDocs = [
  { id: "1", title: "Billing Error", content: "Patient billing error occurred in subsystem A" },
  { id: "2", title: "Auth Failure", content: "Authentication failed due to token mismatch" },
  { id: "3", title: "Latency Spike", content: "Service latency increased by 300ms" },
];

engine.indexDocuments(demoDocs);

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<any>(null);

  async function runSearch() {
    const r = await engine.search({ q: query });
    setResults(r);
  }

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-xl font-semibold">Search Demo</h1>

      <input
        className="border p-2 w-full"
        placeholder="search query"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <button className="px-4 py-2 bg-blue-600 text-white" onClick={runSearch}>
        Search
      </button>

      {results && (
        <pre className="text-xs bg-gray-100 p-4 rounded">
          {JSON.stringify(results, null, 2)}
        </pre>
      )}
    </div>
  );
}
