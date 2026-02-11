import { Patient, CreatePatientInput } from "./patientTypes";
import { CoreError } from "../shared/coreError";

export interface PatientPort {
  create(input: CreatePatientInput): Promise<Patient | CoreError>;
  getById(id: string): Promise<Patient | CoreError>;
  list(): Promise<Patient[] | CoreError>;
}
