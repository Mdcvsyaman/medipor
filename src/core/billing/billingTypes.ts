export type Invoice = {
  id: string;
  patientId: string;
  amount: number;
  status: "paid" | "unpaid";
  createdAt: string;
};

export type CreateInvoiceInput = {
  patientId: string;
  amount: number;
};
