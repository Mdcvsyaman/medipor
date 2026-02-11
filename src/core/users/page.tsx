// core/users/page.tsx

"use client";

import React, { useState } from "react";
import { UserEngine } from "./userEngine";
import { mockUserAdapter } from "./mockUserAdapter";

const engine = new UserEngine(mockUserAdapter);

export default function UsersPage() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [result, setResult] = useState<any>(null);

  async function handleCreate() {
    const user = await engine.createUser(email, name);
    setResult(user);
  }

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-xl font-semibold">Users Demo</h1>

      <input
        className="border p-2 w-full"
        placeholder="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        className="border p-2 w-full"
        placeholder="name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <button className="px-4 py-2 bg-blue-600 text-white" onClick={handleCreate}>
        Create User
      </button>

      {result && (
        <pre className="text-xs bg-gray-100 p-4 rounded">
          {JSON.stringify(result, null, 2)}
        </pre>
      )}
    </div>
  );
}
