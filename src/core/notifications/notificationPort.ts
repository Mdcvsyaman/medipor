import { NotificationPayload, NotificationResult } from "./notificationTypes";
import { CoreError } from "../shared/coreError";

export interface NotificationPort {
  send(payload: NotificationPayload): Promise<NotificationResult | CoreError>;
}
