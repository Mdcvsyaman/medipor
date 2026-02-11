// core/crm/crmPort.ts

export type CrmCustomerId = string;

export type CrmTimestamp = string; // ISO 8601

export type CrmTag = {
  key: string;
  value: string;
};

export type CrmCustomerStatus = "active" | "inactive" | "prospect" | "churned";

export type CrmContactChannel = "email" | "phone" | "sms" | "portal";

export type CrmCustomer = {
  id: CrmCustomerId;
  externalId?: string;
  name: string;
  email?: string;
  phone?: string;
  organization?: string;
  status: CrmCustomerStatus;
  tags: CrmTag[];
  createdAt: CrmTimestamp;
  updatedAt: CrmTimestamp;
};

export type CrmActivityType =
  | "note"
  | "call"
  | "meeting"
  | "email"
  | "system";

export type CrmActivity = {
  id: string;
  customerId: CrmCustomerId;
  type: CrmActivityType;
  title: string;
  description?: string;
  createdBy?: string;
  createdAt: CrmTimestamp;
  channel?: CrmContactChannel;
  metadata?: Record<string, unknown>;
};

export type CrmPagination = {
  page: number;
  pageSize: number;
};

export type CrmPaginatedResult<T> = {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
};

export type CrmCustomerFilter = {
  search?: string;
  status?: CrmCustomerStatus[];
  tagKeys?: string[];
};

export type CrmCustomerInput = {
  name: string;
  email?: string;
  phone?: string;
  organization?: string;
  status?: CrmCustomerStatus;
  tags?: CrmTag[];
};

export type CrmCustomerUpdateInput = Partial<CrmCustomerInput>;

export interface CrmPort {
  // Customers
  listCustomers(
    filter: CrmCustomerFilter,
    pagination: CrmPagination
  ): Promise<CrmPaginatedResult<CrmCustomer>>;

  getCustomerById(id: CrmCustomerId): Promise<CrmCustomer | null>;

  createCustomer(input: CrmCustomerInput): Promise<CrmCustomer>;

  updateCustomer(
    id: CrmCustomerId,
    input: CrmCustomerUpdateInput
  ): Promise<CrmCustomer>;

  deleteCustomer(id: CrmCustomerId): Promise<void>;

  // Activities
  listActivities(
    customerId: CrmCustomerId,
    pagination: CrmPagination
  ): Promise<CrmPaginatedResult<CrmActivity>>;

  addActivity(
    customerId: CrmCustomerId,
    activity: Omit<CrmActivity, "id" | "createdAt">
  ): Promise<CrmActivity>;
}
