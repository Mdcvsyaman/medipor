import { StaffPort } from "../staffPort";
import { Staff, CreateStaffInput } from "../staffTypes";
import { createCoreError } from "../../shared/coreError";

export class InMemoryStaffAdapter implements StaffPort {
  private staff: Staff[] = [];

  async create(input: CreateStaffInput): Promise<Staff> {
    const member: Staff = {
      id: crypto.randomUUID(),
      name: input.name,
      role: input.role,
      createdAt: new Date().toISOString(),
    };

    this.staff.push(member);
    return member;
  }

  async getById(id: string) {
    const found = this.staff.find((s) => s.id === id);
    if (!found) {
      return createCoreError("STAFF_NOT_FOUND", "Staff not found", { id });
    }
    return found;
  }

  async list() {
    return this.staff;
  }
}
