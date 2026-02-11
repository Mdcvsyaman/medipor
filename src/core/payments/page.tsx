"use client";

import React, { useState } from "react";
import { PaymentEngine } from "./paymentEngine";
import { StripeAdapter } from "./adapters/stripeAdapter";
import { IyzicoAdapter } from "./adapters/iyzicoAdapter";

import { MockTelemetryAdapter } from "../shared/adapters/mockTelemetryAdapter";
import { MockEventBusAdapter } from "../shared/adapters/mockEventBusAdapter";

const telemetry = new MockTelemetryAdapter();
const events = new MockEventBusAdapter();

const stripe = new StripeAdapter();
const iyzico = new IyzicoAdapter();

export default function PaymentDemoPage() {
  const [amount, setAmount] = useState(100);
  const [provider, setProvider] = useState<"stripe" | "iyzico">("stripe");
  const [result, setResult] = useState<any>(null);

  const engine = new PaymentEngine(
    provider === "stripe" ? stripe : iyzico,
    telemetry,
    events
  );

  async function handleCharge() {
    const res = await engine.charge({
      amount,
      currency: "USD",
      provider,
    });
    setResult(res);
  }

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-xl font-semibold">Payments Demo</h1>

      <input
        type="number"
        className="border p-2 w-full"
        value={amount}
        onChange={(e) => setAmount(Number(e.target.value))}
      />

      <select
        className="border p-2 w-full"
        value={provider}
        onChange={(e) => setProvider(e.target.value as any)}
      >
        <option value="stripe">Stripe</option>
        <option value="iyzico">Iyzico</option>
      </select>

      <button
        className="px-4 py-2 bg-green-600 text-white"
        onClick={handleCharge}
      >
        Charge
      </button>

      {result && (
        <pre className="text-xs bg-gray-100 p-4 rounded">
          {JSON.stringify(result, null, 2)}
        </pre>
      )}
    </div>
  );
}
