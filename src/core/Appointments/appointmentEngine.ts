import { EngineTemplate } from "../shared/engineTemplate";
import { AppointmentPort } from "./appointmentPort";
import { Appointment, CreateAppointmentInput } from "./appointmentTypes";
import { CoreError } from "../shared/coreError";

export class AppointmentEngine extends EngineTemplate {
  constructor(
    private port: AppointmentPort,
    telemetry,
    events
  ) {
    super(telemetry, events);
  }

  async create(input: CreateAppointmentInput): Promise<Appointment | CoreError> {
    this.log("info", "appointment.create.started", input);

    const result = await this.port.create(input);

    if ("code" in result) {
      return this.error("APPOINTMENT_CREATE_FAILED", "Appointment creation failed", { details: result });
    }

    this.event("appointment.created", { id: result.id });
    return result;
  }

  async getById(id: string): Promise<Appointment | CoreError> {
    this.log("info", "appointment.get.started", { id });

    const result = await this.port.getById(id);

    if ("code" in result) {
      return this.error("APPOINTMENT_NOT_FOUND", "Appointment not found", { id });
    }

    return result;
  }

  async list(): Promise<Appointment[] | CoreError> {
    this.log("info", "appointment.list.started");

    const result = await this.port.list();

    if ("code" in result) {
      return this.error("APPOINTMENT_LIST_FAILED", "Appointment list failed", { details: result });
    }

    return result;
  }
}
