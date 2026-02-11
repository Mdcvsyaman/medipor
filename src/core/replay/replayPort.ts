// core/replay/replayPort.ts

import { DomainEvent, ReplayResult } from "./replayTypes";

export interface ReplayPort {
  loadEvents(streamId: string): Promise<DomainEvent[]>;
  replay(events: DomainEvent[]): Promise<ReplayResult>;
}
