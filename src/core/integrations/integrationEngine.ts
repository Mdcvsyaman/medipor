// core/integrations/integrationEngine.ts

import { IntegrationPort } from "./integrationPort";
import { ExternalPatient, ExternalAppointment, ExternalImageStudy } from "./integrationTypes";

export class IntegrationEngine {
  private adapter: IntegrationPort;

  constructor(adapter: IntegrationPort) {
    this.adapter = adapter;
  }

  async getPatient(id: string): Promise<ExternalPatient | null> {
    return this.adapter.fetchPatient(id);
  }

  async getAppointments(patientId: string): Promise<ExternalAppointment[]> {
    return this.adapter.fetchAppointments(patientId);
  }

  async getImageStudies(patientId: string): Promise<ExternalImageStudy[]> {
    return this.adapter.fetchImageStudies(patientId);
  }
}
