// src/context/SlaContext.ts
import React, { createContext, useContext, useEffect, useState } from "react";
import { eventBus } from "../core/events/eventBus";

interface SlaState {
  [id: string]: {
    remainingMs: number;
    breached: boolean;
  };
}

interface SlaContextValue {
  sla: SlaState;
}

const SlaContext = createContext<SlaContextValue>({ sla: {} });

export function SlaProvider({ children }: { children: React.ReactNode }) {
  const [sla, setSla] = useState<SlaState>({});

  useEffect(() => {
    const unsubTick = eventBus.subscribe("APPOINTMENT_SLA_TICK", (msg) => {
      const { id, remainingMs } = msg.payload;
      setSla((prev) => ({
        ...prev,
        [id]: {
          remainingMs,
          breached: remainingMs <= 0
        }
      }));
    });

    const unsubBreach = eventBus.subscribe("APPOINTMENT_SLA_BREACHED", (msg) => {
      const { id } = msg.payload;
      setSla((prev) => ({
        ...prev,
        [id]: {
          remainingMs: 0,
          breached: true
        }
      }));
    });

    return () => {
      unsubTick();
      unsubBreach();
    };
  }, []);

  return (
    <SlaContext.Provider value={{ sla }}>
      {children}
    </SlaContext.Provider>
  );
}

export function useSla() {
  return useContext(SlaContext);
}
