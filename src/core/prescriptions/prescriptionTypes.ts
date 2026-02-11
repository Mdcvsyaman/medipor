export type Prescription = {
  id: string;
  patientId: string;
  doctorId: string;
  medication: string;
  dosage: string;
  createdAt: string;
};

export type CreatePrescriptionInput = {
  patientId: string;
  doctorId: string;
  medication: string;
  dosage: string;
};
