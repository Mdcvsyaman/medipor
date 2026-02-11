import { InventoryPort } from "../inventoryPort";
import { InventoryItem } from "../inventoryTypes";
import { createCoreError } from "../../shared/coreError";

export class StaticInventoryAdapter implements InventoryPort {
  constructor(private data: InventoryItem[]) {}

  async create() {
    return createCoreError("STATIC_ADAPTER", "Static adapter does not support create()");
  }

  async getById(id: string) {
    const found = this.data.find((i) => i.id === id);
    if (!found) {
      return createCoreError("INVENTORY_NOT_FOUND", "Inventory item not found", { id });
    }
    return found;
  }

  async list() {
    return this.data;
  }
}
