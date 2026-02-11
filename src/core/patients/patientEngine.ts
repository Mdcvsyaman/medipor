import { EngineTemplate } from "../shared/engineTemplate";
import { PatientPort } from "./patientPort";
import { Patient, CreatePatientInput } from "./patientTypes";
import { CoreError } from "../shared/coreError";

export class PatientEngine extends EngineTemplate {
  constructor(
    private port: PatientPort,
    telemetry,
    events
  ) {
    super(telemetry, events);
  }

  async create(input: CreatePatientInput): Promise<Patient | CoreError> {
    this.log("info", "patient.create.started", input);

    const result = await this.port.create(input);

    if ("code" in result) {
      return this.error("PATIENT_CREATE_FAILED", "Patient creation failed", { details: result });
    }

    this.event("patient.created", { id: result.id });
    return result;
  }

  async getById(id: string): Promise<Patient | CoreError> {
    this.log("info", "patient.get.started", { id });

    const result = await this.port.getById(id);

    if ("code" in result) {
      return this.error("PATIENT_NOT_FOUND", "Patient not found", { id });
    }

    return result;
  }

  async list(): Promise<Patient[] | CoreError> {
    this.log("info", "patient.list.started");

    const result = await this.port.list();

    if ("code" in result) {
      return this.error("PATIENT_LIST_FAILED", "Patient list failed", { details: result });
    }

    return result;
  }
}
