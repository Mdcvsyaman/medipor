// core/integrations/adapters/pacsAdapter.ts

import { IntegrationPort } from "../integrationPort";
import { ExternalPatient, ExternalAppointment, ExternalImageStudy } from "../integrationTypes";

export class PacsAdapter implements IntegrationPort {
  async fetchPatient(): Promise<ExternalPatient | null> {
    return null;
  }

  async fetchAppointments(): Promise<ExternalAppointment[]> {
    return [];
  }

  async fetchImageStudies(patientId: string): Promise<ExternalImageStudy[]> {
    return [
      {
        id: "study-1",
        patientId,
        modality: "CT",
        url: "https://pacs.fake/ct/123",
      },
    ];
  }
}

export const pacsAdapter = new PacsAdapter();
