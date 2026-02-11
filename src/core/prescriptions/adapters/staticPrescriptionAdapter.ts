import { PrescriptionPort } from "../prescriptionPort";
import { Prescription } from "../prescriptionTypes";
import { createCoreError } from "../../shared/coreError";

export class StaticPrescriptionAdapter implements PrescriptionPort {
  constructor(private data: Prescription[]) {}

  async create() {
    return createCoreError("STATIC_ADAPTER", "Static adapter does not support create()");
  }

  async getById(id: string) {
    const found = this.data.find((p) => p.id === id);
    if (!found) {
      return createCoreError("PRESCRIPTION_NOT_FOUND", "Prescription not found", { id });
    }
    return found;
  }

  async listByPatient(patientId: string) {
    return this.data.filter((p) => p.patientId === patientId);
  }
}
