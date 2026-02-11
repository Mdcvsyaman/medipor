export type InventoryItem = {
  id: string;
  name: string;
  quantity: number;
  createdAt: string;
};

export type CreateInventoryItemInput = {
  name: string;
  quantity: number;
};
