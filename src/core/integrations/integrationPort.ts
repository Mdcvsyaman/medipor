// core/integrations/integrationPort.ts

import { ExternalPatient, ExternalAppointment, ExternalImageStudy } from "./integrationTypes";

export interface IntegrationPort {
  fetchPatient(id: string): Promise<ExternalPatient | null>;
  fetchAppointments(patientId: string): Promise<ExternalAppointment[]>;
  fetchImageStudies(patientId: string): Promise<ExternalImageStudy[]>;
}
