import { InventoryPort } from "../inventoryPort";
import { InventoryItem, CreateInventoryItemInput } from "../inventoryTypes";
import { createCoreError } from "../../shared/coreError";

export class InMemoryInventoryAdapter implements InventoryPort {
  private items: InventoryItem[] = [];

  async create(input: CreateInventoryItemInput): Promise<InventoryItem> {
    const item: InventoryItem = {
      id: crypto.randomUUID(),
      name: input.name,
      quantity: input.quantity,
      createdAt: new Date().toISOString(),
    };

    this.items.push(item);
    return item;
  }

  async getById(id: string) {
    const found = this.items.find((i) => i.id === id);
    if (!found) {
      return createCoreError("INVENTORY_NOT_FOUND", "Inventory item not found", { id });
    }
    return found;
  }

  async list() {
    return this.items;
  }
}
