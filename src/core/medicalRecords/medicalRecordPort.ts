import { MedicalRecord, CreateMedicalRecordInput } from "./medicalRecordTypes";
import { CoreError } from "../shared/coreError";

export interface MedicalRecordPort {
  create(input: CreateMedicalRecordInput): Promise<MedicalRecord | CoreError>;
  getById(id: string): Promise<MedicalRecord | CoreError>;
  listByPatient(patientId: string): Promise<MedicalRecord[] | CoreError>;
}
