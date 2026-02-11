// core/integrations/adapters/ehrAdapter.ts

import { IntegrationPort } from "../integrationPort";
import { ExternalPatient, ExternalAppointment, ExternalImageStudy } from "../integrationTypes";

export class EhrAdapter implements IntegrationPort {
  async fetchPatient(id: string): Promise<ExternalPatient | null> {
    return {
      id,
      name: "John Doe",
      birthDate: "1980-01-01",
      gender: "male",
    };
  }

  async fetchAppointments(): Promise<ExternalAppointment[]> {
    return [];
  }

  async fetchImageStudies(): Promise<ExternalImageStudy[]> {
    return [];
  }
}

export const ehrAdapter = new EhrAdapter();
