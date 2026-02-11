import { Staff, CreateStaffInput } from "./staffTypes";
import { CoreError } from "../shared/coreError";

export interface StaffPort {
  create(input: CreateStaffInput): Promise<Staff | CoreError>;
  getById(id: string): Promise<Staff | CoreError>;
  list(): Promise<Staff[] | CoreError>;
}
