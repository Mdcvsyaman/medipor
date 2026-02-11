import { MedicalRecordPort } from "../medicalRecordPort";
import { MedicalRecord } from "../medicalRecordTypes";
import { createCoreError } from "../../shared/coreError";

export class StaticMedicalRecordAdapter implements MedicalRecordPort {
  constructor(private data: MedicalRecord[]) {}

  async create() {
    return createCoreError("STATIC_ADAPTER", "Static adapter does not support create()");
  }

  async getById(id: string) {
    const found = this.data.find((r) => r.id === id);
    if (!found) {
      return createCoreError("MEDICAL_RECORD_NOT_FOUND", "Medical record not found", { id });
    }
    return found;
  }

  async listByPatient(patientId: string) {
    return this.data.filter((r) => r.patientId === patientId);
  }
}
