import { StaffPort } from "../staffPort";
import { Staff } from "../staffTypes";
import { createCoreError } from "../../shared/coreError";

export class StaticStaffAdapter implements StaffPort {
  constructor(private data: Staff[]) {}

  async create() {
    return createCoreError("STATIC_ADAPTER", "Static adapter does not support create()");
  }

  async getById(id: string) {
    const found = this.data.find((s) => s.id === id);
    if (!found) {
      return createCoreError("STAFF_NOT_FOUND", "Staff not found", { id });
    }
    return found;
  }

  async list() {
    return this.data;
  }
}
