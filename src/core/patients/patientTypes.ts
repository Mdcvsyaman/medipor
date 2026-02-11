export type Patient = {
  id: string;
  name: string;
  birthDate: string;
  gender: "male" | "female" | "other";
  createdAt: string;
};

export type CreatePatientInput = {
  name: string;
  birthDate: string;
  gender: "male" | "female" | "other";
};
