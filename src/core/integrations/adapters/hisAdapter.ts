// core/integrations/adapters/hisAdapter.ts

import { IntegrationPort } from "../integrationPort";
import { ExternalPatient, ExternalAppointment, ExternalImageStudy } from "../integrationTypes";

export class HisAdapter implements IntegrationPort {
  async fetchPatient(id: string): Promise<ExternalPatient | null> {
    return {
      id,
      name: "Jane Smith",
      gender: "female",
    };
  }

  async fetchAppointments(patientId: string): Promise<ExternalAppointment[]> {
    return [
      {
        id: "apt-1",
        patientId,
        date: new Date().toISOString(),
        department: "Cardiology",
      },
    ];
  }

  async fetchImageStudies(): Promise<ExternalImageStudy[]> {
    return [];
  }
}

export const hisAdapter = new HisAdapter();
