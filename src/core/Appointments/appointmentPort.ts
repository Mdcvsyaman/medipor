import { Appointment, CreateAppointmentInput } from "./appointmentTypes";
import { CoreError } from "../shared/coreError";

export interface AppointmentPort {
  create(input: CreateAppointmentInput): Promise<Appointment | CoreError>;
  getById(id: string): Promise<Appointment | CoreError>;
  list(): Promise<Appointment[] | CoreError>;
}
