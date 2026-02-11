import { BillingPort } from "../billingPort";
import { Invoice } from "../billingTypes";
import { createCoreError } from "../../shared/coreError";

export class StaticBillingAdapter implements BillingPort {
  constructor(private data: Invoice[]) {}

  async create() {
    return createCoreError("STATIC_ADAPTER", "Static adapter does not support create()");
  }

  async getById(id: string) {
    const found = this.data.find((i) => i.id === id);
    if (!found) {
      return createCoreError("INVOICE_NOT_FOUND", "Invoice not found", { id });
    }
    return found;
  }

  async listByPatient(patientId: string) {
    return this.data.filter((i) => i.patientId === patientId);
  }
}
