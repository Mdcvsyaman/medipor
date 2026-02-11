import { NotificationPort } from "../notificationPort";
import { NotificationPayload, NotificationResult } from "../notificationTypes";
import { createCoreError } from "../../shared/coreError";

export class EmailNotificationAdapter implements NotificationPort {
  async send(payload: NotificationPayload): Promise<NotificationResult | ReturnType<typeof createCoreError>> {
    try {
      return {
        id: "email-" + crypto.randomUUID(),
        status: "sent",
        channel: "email",
        raw: { payload },
      };
    } catch (err) {
      return createCoreError("NOTIFICATION_FAILED", "Email notification failed", { err });
    }
  }
}
