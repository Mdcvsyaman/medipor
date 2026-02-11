import { EngineTemplate } from "../shared/engineTemplate";
import { BillingPort } from "./billingPort";
import { Invoice, CreateInvoiceInput } from "./billingTypes";
import { CoreError } from "../shared/coreError";

export class BillingEngine extends EngineTemplate {
  constructor(
    private port: BillingPort,
    telemetry,
    events
  ) {
    super(telemetry, events);
  }

  async create(input: CreateInvoiceInput): Promise<Invoice | CoreError> {
    this.log("info", "billing.create.started", input);

    const result = await this.port.create(input);

    if ("code" in result) {
      return this.error("INVOICE_CREATE_FAILED", "Invoice creation failed", { details: result });
    }

    this.event("invoice.created", { id: result.id });
    return result;
  }

  async getById(id: string): Promise<Invoice | CoreError> {
    this.log("info", "billing.get.started", { id });

    const result = await this.port.getById(id);

    if ("code" in result) {
      return this.error("INVOICE_NOT_FOUND", "Invoice not found", { id });
    }

    return result;
  }

  async listByPatient(patientId: string): Promise<Invoice[] | CoreError> {
    this.log("info", "billing.list.started", { patientId });

    const result = await this.port.listByPatient(patientId);

    if ("code" in result) {
      return this.error("INVOICE_LIST_FAILED", "Invoice list failed", { details: result });
    }

    return result;
  }
}
