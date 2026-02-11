import { Invoice, CreateInvoiceInput } from "./billingTypes";
import { CoreError } from "../shared/coreError";

export interface BillingPort {
  create(input: CreateInvoiceInput): Promise<Invoice | CoreError>;
  getById(id: string): Promise<Invoice | CoreError>;
  listByPatient(patientId: string): Promise<Invoice[] | CoreError>;
}
