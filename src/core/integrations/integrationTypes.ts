// core/integrations/integrationTypes.ts

export type ExternalPatient = {
  id: string;
  name: string;
  birthDate?: string;
  gender?: string;
  metadata?: Record<string, unknown>;
};

export type ExternalAppointment = {
  id: string;
  patientId: string;
  date: string;
  department?: string;
  metadata?: Record<string, unknown>;
};

export type ExternalImageStudy = {
  id: string;
  patientId: string;
  modality: string;
  url: string;
  metadata?: Record<string, unknown>;
};
