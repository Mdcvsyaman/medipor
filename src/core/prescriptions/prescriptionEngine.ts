import { EngineTemplate } from "../shared/engineTemplate";
import { PrescriptionPort } from "./prescriptionPort";
import { Prescription, CreatePrescriptionInput } from "./prescriptionTypes";
import { CoreError } from "../shared/coreError";

export class PrescriptionEngine extends EngineTemplate {
  constructor(
    private port: PrescriptionPort,
    telemetry,
    events
  ) {
    super(telemetry, events);
  }

  async create(input: CreatePrescriptionInput): Promise<Prescription | CoreError> {
    this.log("info", "prescription.create.started", input);

    const result = await this.port.create(input);

    if ("code" in result) {
      return this.error("PRESCRIPTION_CREATE_FAILED", "Prescription creation failed", { details: result });
    }

    this.event("prescription.created", { id: result.id });
    return result;
  }

  async getById(id: string): Promise<Prescription | CoreError> {
    this.log("info", "prescription.get.started", { id });

    const result = await this.port.getById(id);

    if ("code" in result) {
      return this.error("PRESCRIPTION_NOT_FOUND", "Prescription not found", { id });
    }

    return result;
  }

  async listByPatient(patientId: string): Promise<Prescription[] | CoreError> {
    this.log("info", "prescription.list.started", { patientId });

    const result = await this.port.listByPatient(patientId);

    if ("code" in result) {
      return this.error("PRESCRIPTION_LIST_FAILED", "Prescription list failed", { details: result });
    }

    return result;
  }
}
