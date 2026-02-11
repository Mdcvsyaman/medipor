import { MedicalRecordPort } from "../medicalRecordPort";
import { MedicalRecord, CreateMedicalRecordInput } from "../medicalRecordTypes";
import { createCoreError } from "../../shared/coreError";

export class InMemoryMedicalRecordAdapter implements MedicalRecordPort {
  private records: MedicalRecord[] = [];

  async create(input: CreateMedicalRecordInput): Promise<MedicalRecord> {
    const record: MedicalRecord = {
      id: crypto.randomUUID(),
      patientId: input.patientId,
      doctorId: input.doctorId,
      notes: input.notes,
      createdAt: new Date().toISOString(),
    };

    this.records.push(record);
    return record;
  }

  async getById(id: string) {
    const found = this.records.find((r) => r.id === id);
    if (!found) {
      return createCoreError("MEDICAL_RECORD_NOT_FOUND", "Medical record not found", { id });
    }
    return found;
  }

  async listByPatient(patientId: string) {
    return this.records.filter((r) => r.patientId === patientId);
  }
}
