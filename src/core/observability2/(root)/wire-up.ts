// core/observability2/wire-up.ts

import { obsEventBus } from "./event-bus";
import { addEvent } from "./events";
import { addMetric } from "./metrics";
import { addIncident } from "./incidents";
import { EVENT_TYPES } from "./event-schema";

obsEventBus.subscribe(EVENT_TYPES.SYSTEM, addEvent);
obsEventBus.subscribe(EVENT_TYPES.METRIC, addMetric);
obsEventBus.subscribe(EVENT_TYPES.INCIDENT, addIncident);
