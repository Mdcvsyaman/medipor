import { PatientPort } from "../patientPort";
import { Patient, CreatePatientInput } from "../patientTypes";
import { createCoreError } from "../../shared/coreError";

export class StaticPatientAdapter implements PatientPort {
  constructor(private data: Patient[]) {}

  async create(): Promise<ReturnType<typeof createCoreError>> {
    return createCoreError("STATIC_ADAPTER", "Static adapter does not support create()");
  }

  async getById(id: string): Promise<Patient | ReturnType<typeof createCoreError>> {
    const found = this.data.find((p) => p.id === id);
    if (!found) {
      return createCoreError("PATIENT_NOT_FOUND", "Patient not found", { id });
    }
    return found;
  }

  async list(): Promise<Patient[]> {
    return this.data;
  }
}
