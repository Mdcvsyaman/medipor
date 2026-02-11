import { EngineTemplate } from "../shared/engineTemplate";
import { NotificationPort } from "./notificationPort";
import { NotificationPayload, NotificationResult } from "./notificationTypes";
import { CoreError } from "../shared/coreError";

export class NotificationEngine extends EngineTemplate {
  constructor(
    private port: NotificationPort,
    telemetry,
    events
  ) {
    super(telemetry, events);
  }

  async send(payload: NotificationPayload): Promise<NotificationResult | CoreError> {
    this.log("info", "notification.send.started", { channel: payload.channel });
    this.metric("notification_send_attempt", 1);

    const result = await this.port.send(payload);

    if ("code" in result) {
      this.log("error", "notification.send.failed", { reason: result.code });
      return this.error("NOTIFICATION_FAILED", "Notification failed", { details: result });
    }

    this.event("notification.send.success", { notificationId: result.id });
    this.log("info", "notification.send.success", { notificationId: result.id });

    return result;
  }
}
