// core/replay/replayEngine.ts

import { ReplayPort } from "./replayPort";
import { ReplayResult } from "./replayTypes";

export class ReplayEngine {
  private adapter: ReplayPort;

  constructor(adapter: ReplayPort) {
    this.adapter = adapter;
  }

  async replayStream(streamId: string): Promise<ReplayResult> {
    const events = await this.adapter.loadEvents(streamId);
    return this.adapter.replay(events);
  }
}
