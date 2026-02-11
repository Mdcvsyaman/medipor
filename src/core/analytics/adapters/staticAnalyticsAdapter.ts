import { AnalyticsPort } from "../analyticsPort";
import { AnalyticsEvent } from "../analyticsTypes";
import { createCoreError } from "../../shared/coreError";

export class StaticAnalyticsAdapter implements AnalyticsPort {
  constructor(private data: AnalyticsEvent[]) {}

  async track() {
    return createCoreError("STATIC_ADAPTER", "Static adapter does not support track()");
  }

  async list() {
    return this.data;
  }
}
