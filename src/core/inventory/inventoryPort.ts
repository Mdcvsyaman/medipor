import { InventoryItem, CreateInventoryItemInput } from "./inventoryTypes";
import { CoreError } from "../shared/coreError";

export interface InventoryPort {
  create(input: CreateInventoryItemInput): Promise<InventoryItem | CoreError>;
  getById(id: string): Promise<InventoryItem | CoreError>;
  list(): Promise<InventoryItem[] | CoreError>;
}
