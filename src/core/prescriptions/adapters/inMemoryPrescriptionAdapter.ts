import { PrescriptionPort } from "../prescriptionPort";
import { Prescription, CreatePrescriptionInput } from "../prescriptionTypes";
import { createCoreError } from "../../shared/coreError";

export class InMemoryPrescriptionAdapter implements PrescriptionPort {
  private prescriptions: Prescription[] = [];

  async create(input: CreatePrescriptionInput): Promise<Prescription> {
    const prescription: Prescription = {
      id: crypto.randomUUID(),
      patientId: input.patientId,
      doctorId: input.doctorId,
      medication: input.medication,
      dosage: input.dosage,
      createdAt: new Date().toISOString(),
    };

    this.prescriptions.push(prescription);
    return prescription;
  }

  async getById(id: string) {
    const found = this.prescriptions.find((p) => p.id === id);
    if (!found) {
      return createCoreError("PRESCRIPTION_NOT_FOUND", "Prescription not found", { id });
    }
    return found;
  }

  async listByPatient(patientId: string) {
    return this.prescriptions.filter((p) => p.patientId === patientId);
  }
}
