import { NotificationPort } from "../notificationPort";
import { NotificationPayload, NotificationResult } from "../notificationTypes";
import { createCoreError } from "../../shared/coreError";

export class SmsNotificationAdapter implements NotificationPort {
  async send(payload: NotificationPayload): Promise<NotificationResult | ReturnType<typeof createCoreError>> {
    try {
      return {
        id: "sms-" + crypto.randomUUID(),
        status: "sent",
        channel: "sms",
        raw: { payload },
      };
    } catch (err) {
      return createCoreError("NOTIFICATION_FAILED", "SMS notification failed", { err });
    }
  }
}
