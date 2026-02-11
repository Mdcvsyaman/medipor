import { AppointmentPort } from "../appointmentPort";
import { Appointment, CreateAppointmentInput } from "../appointmentTypes";
import { createCoreError } from "../../shared/coreError";

export class InMemoryAppointmentAdapter implements AppointmentPort {
  private appointments: Appointment[] = [];

  async create(input: CreateAppointmentInput): Promise<Appointment> {
    const appointment: Appointment = {
      id: crypto.randomUUID(),
      patientId: input.patientId,
      doctorId: input.doctorId,
      date: input.date,
      reason: input.reason,
      createdAt: new Date().toISOString(),
    };

    this.appointments.push(appointment);
    return appointment;
  }

  async getById(id: string): Promise<Appointment | ReturnType<typeof createCoreError>> {
    const found = this.appointments.find((a) => a.id === id);
    if (!found) {
      return createCoreError("APPOINTMENT_NOT_FOUND", "Appointment not found", { id });
    }
    return found;
  }

  async list(): Promise<Appointment[]> {
    return this.appointments;
  }
}
