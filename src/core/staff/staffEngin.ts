import { EngineTemplate } from "../shared/engineTemplate";
import { StaffPort } from "./staffPort";
import { Staff, CreateStaffInput } from "./staffTypes";
import { CoreError } from "../shared/coreError";

export class StaffEngine extends EngineTemplate {
  constructor(
    private port: StaffPort,
    telemetry,
    events
  ) {
    super(telemetry, events);
  }

  async create(input: CreateStaffInput): Promise<Staff | CoreError> {
    this.log("info", "staff.create.started", input);

    const result = await this.port.create(input);

    if ("code" in result) {
      return this.error("STAFF_CREATE_FAILED", "Staff creation failed", { details: result });
    }

    this.event("staff.created", { id: result.id });
    return result;
  }

  async getById(id: string): Promise<Staff | CoreError> {
    this.log("info", "staff.get.started", { id });

    const result = await this.port.getById(id);

    if ("code" in result) {
      return this.error("STAFF_NOT_FOUND", "Staff not found", { id });
    }

    return result;
  }

  async list(): Promise<Staff[] | CoreError> {
    this.log("info", "staff.list.started");

    const result = await this.port.list();

    if ("code" in result) {
      return this.error("STAFF_LIST_FAILED", "Staff list failed", { details: result });
    }

    return result;
  }
}
