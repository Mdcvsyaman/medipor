import { EngineTemplate } from "../shared/engineTemplate";
import { AnalyticsPort } from "./analyticsPort";
import { AnalyticsEvent, TrackEventInput } from "./analyticsTypes";
import { CoreError } from "../shared/coreError";

export class AnalyticsEngine extends EngineTemplate {
  constructor(
    private port: AnalyticsPort,
    telemetry,
    events
  ) {
    super(telemetry, events);
  }

  async track(input: TrackEventInput): Promise<AnalyticsEvent | CoreError> {
    this.log("info", "analytics.track.started", input);

    const result = await this.port.track(input);

    if ("code" in result) {
      return this.error("ANALYTICS_TRACK_FAILED", "Analytics track failed", { details: result });
    }

    this.event("analytics.tracked", { id: result.id });
    return result;
  }

  async list(): Promise<AnalyticsEvent[] | Core