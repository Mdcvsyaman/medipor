import { Prescription, CreatePrescriptionInput } from "./prescriptionTypes";
import { CoreError } from "../shared/coreError";

export interface PrescriptionPort {
  create(input: CreatePrescriptionInput): Promise<Prescription | CoreError>;
  getById(id: string): Promise<Prescription | CoreError>;
  listByPatient(patientId: string): Promise<Prescription[] | CoreError>;
}
