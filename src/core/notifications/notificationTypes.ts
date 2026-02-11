export type NotificationPayload = {
  to: string;
  subject?: string;
  message: string;
  channel: "email" | "sms" | "push" | "webhook";
  metadata?: Record<string, unknown>;
};

export type NotificationResult = {
  id: string;
  status: "sent" | "failed";
  channel: string;
  raw: unknown;
};
