import { EngineTemplate } from "../shared/engineTemplate";
import { InventoryPort } from "./inventoryPort";
import { InventoryItem, CreateInventoryItemInput } from "./inventoryTypes";
import { CoreError } from "../shared/coreError";

export class InventoryEngine extends EngineTemplate {
  constructor(
    private port: InventoryPort,
    telemetry,
    events
  ) {
    super(telemetry, events);
  }

  async create(input: CreateInventoryItemInput): Promise<InventoryItem | CoreError> {
    this.log("info", "inventory.create.started", input);

    const result = await this.port.create(input);

    if ("code" in result) {
      return this.error("INVENTORY_CREATE_FAILED", "Inventory item creation failed", { details: result });
    }

    this.event("inventory.created", { id: result.id });
    return result;
  }

  async getById(id: string): Promise<InventoryItem | CoreError> {
    this.log("info", "inventory.get.started", { id });

    const result = await this.port.getById(id);

    if ("code" in result) {
      return this.error("INVENTORY_NOT_FOUND", "Inventory item not found", { id });
    }

    return result;
  }

  async list(): Promise<InventoryItem[] | CoreError> {
    this.log("info", "inventory.list.started");

    const result = await this.port.list();

    if ("code" in result) {
      return this.error("INVENTORY_LIST_FAILED", "Inventory list failed", { details: result });
    }

    return result;
  }
}
