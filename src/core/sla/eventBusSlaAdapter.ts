// src/core/sla/eventBusSlaAdapter.ts
import { eventBus } from "../events/eventBus";
import type { SlaPort } from "./slaPort";

export const eventBusSlaAdapter: SlaPort = {
  onSlaTick(id, remainingMs) {
    eventBus.publish({
      type: "APPOINTMENT_SLA_TICK",
      payload: { id, remainingMs }
    });
  },

  onSlaBreached(id) {
    eventBus.publish({
      type: "APPOINTMENT_SLA_BREACHED",
      payload: { id }
    });
  }
};
