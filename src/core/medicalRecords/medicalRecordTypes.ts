export type MedicalRecord = {
  id: string;
  patientId: string;
  doctorId: string;
  notes: string;
  createdAt: string;
};

export type CreateMedicalRecordInput = {
  patientId: string;
  doctorId: string;
  notes: string;
};
