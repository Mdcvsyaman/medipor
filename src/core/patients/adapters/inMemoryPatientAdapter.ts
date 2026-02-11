import { PatientPort } from "../patientPort";
import { Patient, CreatePatientInput } from "../patientTypes";
import { createCoreError } from "../../shared/coreError";

export class InMemoryPatientAdapter implements PatientPort {
  private patients: Patient[] = [];

  async create(input: CreatePatientInput): Promise<Patient> {
    const patient: Patient = {
      id: crypto.randomUUID(),
      name: input.name,
      birthDate: input.birthDate,
      gender: input.gender,
      createdAt: new Date().toISOString(),
    };

    this.patients.push(patient);
    return patient;
  }

  async getById(id: string): Promise<Patient | ReturnType<typeof createCoreError>> {
    const found = this.patients.find((p) => p.id === id);
    if (!found) {
      return createCoreError("PATIENT_NOT_FOUND", "Patient not found", { id });
    }
    return found;
  }

  async list(): Promise<Patient[]> {
    return this.patients;
  }
}
