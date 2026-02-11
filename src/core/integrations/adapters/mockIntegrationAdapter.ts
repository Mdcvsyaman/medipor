// core/integrations/adapters/mockIntegrationAdapter.ts

import { IntegrationPort } from "../integrationPort";
import { ExternalPatient, ExternalAppointment, ExternalImageStudy } from "../integrationTypes";

export class MockIntegrationAdapter implements IntegrationPort {
  async fetchPatient(id: string): Promise<ExternalPatient | null> {
    return {
      id,
      name: "Mock Patient",
    };
  }

  async fetchAppointments(patientId: string): Promise<ExternalAppointment[]> {
    return [
      {
        id: "mock-apt",
        patientId,
        date: new Date().toISOString(),
      },
    ];
  }

  async fetchImageStudies(patientId: string): Promise<ExternalImageStudy[]> {
    return [
      {
        id: "mock-study",
        patientId,
        modality: "XRAY",
        url: "https://mock.fake/xray/1",
      },
    ];
  }
}

export const mockIntegrationAdapter = new MockIntegrationAdapter();
