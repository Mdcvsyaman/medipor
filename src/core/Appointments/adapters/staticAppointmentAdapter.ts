import { AppointmentPort } from "../appointmentPort";
import { Appointment } from "../appointmentTypes";
import { createCoreError } from "../../shared/coreError";

export class StaticAppointmentAdapter implements AppointmentPort {
  constructor(private data: Appointment[]) {}

  async create() {
    return createCoreError("STATIC_ADAPTER", "Static adapter does not support create()");
  }

  async getById(id: string) {
    const found = this.data.find((a) => a.id === id);
    if (!found) {
      return createCoreError("APPOINTMENT_NOT_FOUND", "Appointment not found", { id });
    }
    return found;
  }

  async list() {
    return this.data;
  }
}
