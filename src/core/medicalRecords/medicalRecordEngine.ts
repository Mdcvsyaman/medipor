import { EngineTemplate } from "../shared/engineTemplate";
import { MedicalRecordPort } from "./medicalRecordPort";
import { MedicalRecord, CreateMedicalRecordInput } from "./medicalRecordTypes";
import { CoreError } from "../shared/coreError";

export class MedicalRecordEngine extends EngineTemplate {
  constructor(
    private port: MedicalRecordPort,
    telemetry,
    events
  ) {
    super(telemetry, events);
  }

  async create(input: CreateMedicalRecordInput): Promise<MedicalRecord | CoreError> {
    this.log("info", "medicalRecord.create.started", input);

    const result = await this.port.create(input);

    if ("code" in result) {
      return this.error("MEDICAL_RECORD_CREATE_FAILED", "Medical record creation failed", { details: result });
    }

    this.event("medicalRecord.created", { id: result.id });
    return result;
  }

  async getById(id: string): Promise<MedicalRecord | CoreError> {
    this.log("info", "medicalRecord.get.started", { id });

    const result = await this.port.getById(id);

    if ("code" in result) {
      return this.error("MEDICAL_RECORD_NOT_FOUND", "Medical record not found", { id });
    }

    return result;
  }

  async listByPatient(patientId: string): Promise<MedicalRecord[] | CoreError> {
    this.log("info", "medicalRecord.list.started", { patientId });

    const result = await this.port.listByPatient(patientId);

    if ("code" in result) {
      return this.error("MEDICAL_RECORD_LIST_FAILED", "Medical record list failed", { details: result });
    }

    return result;
  }
}
