import { AnalyticsEvent, TrackEventInput } from "./analyticsTypes";
import { CoreError } from "../shared/coreError";

export interface AnalyticsPort {
  track(input: TrackEventInput): Promise<AnalyticsEvent | CoreError>;
  list(): Promise<AnalyticsEvent[] | CoreError>;
}
