import { BillingPort } from "../billingPort";
import { Invoice, CreateInvoiceInput } from "../billingTypes";
import { createCoreError } from "../../shared/coreError";

export class InMemoryBillingAdapter implements BillingPort {
  private invoices: Invoice[] = [];

  async create(input: CreateInvoiceInput): Promise<Invoice> {
    const invoice: Invoice = {
      id: crypto.randomUUID(),
      patientId: input.patientId,
      amount: input.amount,
      status: "unpaid",
      createdAt: new Date().toISOString(),
    };

    this.invoices.push(invoice);
    return invoice;
  }

  async getById(id: string) {
    const found = this.invoices.find((i) => i.id === id);
    if (!found) {
      return createCoreError("INVOICE_NOT_FOUND", "Invoice not found", { id });
    }
    return found;
  }

  async listByPatient(patientId: string) {
    return this.invoices.filter((i) => i.patientId === patientId);
  }
}
