"use client";

import React, { useState } from "react";
import { NotificationEngine } from "./notificationEngine";
import { EmailNotificationAdapter } from "./adapters/emailNotificationAdapter";
import { SmsNotificationAdapter } from "./adapters/smsNotificationAdapter";

import { MockTelemetryAdapter } from "../shared/adapters/mockTelemetryAdapter";
import { MockEventBusAdapter } from "../shared/adapters/mockEventBusAdapter";

const telemetry = new MockTelemetryAdapter();
const events = new MockEventBusAdapter();

const email = new EmailNotificationAdapter();
const sms = new SmsNotificationAdapter();

export default function NotificationDemoPage() {
  const [channel, setChannel] = useState<"email" | "sms">("email");
  const [message, setMessage] = useState("Hello!");

  const engine = new NotificationEngine(
    channel === "email" ? email : sms,
    telemetry,
    events
  );

  async function handleSend() {
    await engine.send({
      to: "test@example.com",
      message,
      channel,
    });
  }

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-xl font-semibold">Notifications Demo</h1>

      <select
        className="border p-2 w-full"
        value={channel}
        onChange={(e) => setChannel(e.target.value as any)}
      >
        <option value="email">Email</option>
        <option value="sms">SMS</option>
      </select>

      <textarea
        className="border p-2 w-full"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <button
        className="px-4 py-2 bg-blue-600 text-white"
        onClick={handleSend}
      >
        Send
      </button>
    </div>
  );
}
