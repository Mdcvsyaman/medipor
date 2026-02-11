import { AnalyticsPort } from "../analyticsPort";
import { AnalyticsEvent, TrackEventInput } from "../analyticsTypes";
import { createCoreError } from "../../shared/coreError";

export class InMemoryAnalyticsAdapter implements AnalyticsPort {
  private events: AnalyticsEvent[] = [];

  async track(input: TrackEventInput): Promise<AnalyticsEvent> {
    const event: AnalyticsEvent = {
      id: crypto.randomUUID(),
      type: input.type,
      payload: input.payload,
      createdAt: new Date().toISOString(),
    };

    this.events.push(event);
    return event;
  }

  async list() {
    return this.events;
  }
}
