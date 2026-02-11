// core/observability2/EnterpriseObservabilityPanel.tsx

"use client";

import React from "react";

export function EnterpriseObservabilityPanel({ title, children }: any) {
  return (
    <div className="border rounded-md p-4 mb-4">
      <h2 className="font-semibold mb-2">{title}</h2>
      {children}
    </div>
  );
}
