export type Appointment = {
  id: string;
  patientId: string;
  doctorId: string;
  date: string;
  reason: string;
  createdAt: string;
};

export type CreateAppointmentInput = {
  patientId: string;
  doctorId: string;
  date: string;
  reason: string;
};
