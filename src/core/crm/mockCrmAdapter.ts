// core/crm/mockCrmAdapter.ts

import {
  CrmActivity,
  CrmCustomer,
  CrmCustomerFilter,
  CrmCustomerId,
  CrmCustomerInput,
  CrmCustomerUpdateInput,
  CrmPaginatedResult,
  CrmPagination,
  CrmPort,
} from "./crmPort";

function nowIso(): string {
  return new Date().toISOString();
}

function matchesFilter(customer: CrmCustomer, filter: CrmCustomerFilter): boolean {
  if (filter.search) {
    const s = filter.search.toLowerCase();
    const haystack = [
      customer.name,
      customer.email,
      customer.phone,
      customer.organization,
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();

    if (!haystack.includes(s)) return false;
  }

  if (filter.status && filter.status.length > 0) {
    if (!filter.status.includes(customer.status)) return false;
  }

  if (filter.tagKeys && filter.tagKeys.length > 0) {
    const customerTagKeys = customer.tags.map((t) => t.key);
    const hasAny = filter.tagKeys.some((k) => customerTagKeys.includes(k));
    if (!hasAny) return false;
  }

  return true;
}

export class MockCrmAdapter implements CrmPort {
  private customers: CrmCustomer[] = [];
  private activities: CrmActivity[] = [];

  constructor(seed: Partial<CrmCustomer>[] = []) {
    const now = nowIso();

    this.customers =
      seed.length > 0
        ? seed.map((c, index) => ({
            id: `cust-${index + 1}`,
            name: c.name ?? `Customer ${index + 1}`,
            email: c.email,
            phone: c.phone,
            organization: c.organization,
            status: c.status ?? "active",
            tags: c.tags ?? [],
            createdAt: c.createdAt ?? now,
            updatedAt: c.updatedAt ?? now,
            externalId: c.externalId,
          }))
        : [
            {
              id: "cust-1",
              name: "Acme Health",
              email: "ops@acmehealth.com",
              phone: "+90 555 000 0001",
              organization: "Acme Health",
              status: "active",
              tags: [{ key: "segment", value: "enterprise" }],
              createdAt: now,
              updatedAt: now,
              externalId: "ACME-001",
            },
            {
              id: "cust-2",
              name: "Beta Clinic",
              email: "it@betaclinic.com",
              phone: "+90 555 000 0002",
              organization: "Beta Clinic",
              status: "prospect",
              tags: [{ key: "segment", value: "mid-market" }],
              createdAt: now,
              updatedAt: now,
              externalId: "BETA-001",
            },
          ];

    this.activities = [
      {
        id: "act-1",
        customerId: "cust-1",
        type: "meeting",
        title: "Kickoff meeting",
        description: "Initial onboarding and requirements gathering.",
        createdBy: "system",
        createdAt: now,
        channel: "portal",
        metadata: { source: "mock" },
      },
      {
        id: "act-2",
        customerId: "cust-2",
        type: "call",
        title: "Discovery call",
        description: "Discussed DRP and Observability modules.",
        createdBy: "system",
        createdAt: now,
        channel: "phone",
        metadata: { source: "mock" },
      },
    ];
  }

  async listCustomers(
    filter: CrmCustomerFilter,
    pagination: CrmPagination
  ): Promise<CrmPaginatedResult<CrmCustomer>> {
    const filtered = this.customers.filter((c) => matchesFilter(c, filter));

    const start = (pagination.page - 1) * pagination.pageSize;
    const end = start + pagination.pageSize;
    const items = filtered.slice(start, end);

    return {
      items,
      total: filtered.length,
      page: pagination.page,
      pageSize: pagination.pageSize,
    };
  }

  async getCustomerById(id: CrmCustomerId): Promise<CrmCustomer | null> {
    return this.customers.find((c) => c.id === id) ?? null;
  }

  async createCustomer(input: CrmCustomerInput): Promise<CrmCustomer> {
    const now = nowIso();
    const id = `cust-${this.customers.length + 1}`;

    const customer: CrmCustomer = {
      id,
      name: input.name,
      email: input.email,
      phone: input.phone,
      organization: input.organization,
      status: input.status ?? "active",
      tags: input.tags ?? [],
      createdAt: now,
      updatedAt: now,
    };

    this.customers.push(customer);
    return customer;
  }

  async updateCustomer(
    id: CrmCustomerId,
    input: CrmCustomerUpdateInput
  ): Promise<CrmCustomer> {
    const idx = this.customers.findIndex((c) => c.id === id);
    if (idx === -1) {
      throw new Error(`Customer not found: ${id}`);
    }

    const existing = this.customers[idx];
    const updated: CrmCustomer = {
      ...existing,
      ...input,
      updatedAt: nowIso(),
    };

    this.customers[idx] = updated;
    return updated;
  }

  async deleteCustomer(id: CrmCustomerId): Promise<void> {
    this.customers = this.customers.filter((c) => c.id !== id);
    this.activities = this.activities.filter((a) => a.customerId !== id);
  }

  async listActivities(
    customerId: CrmCustomerId,
    pagination: CrmPagination
  ): Promise<CrmPaginatedResult<CrmActivity>> {
    const filtered = this.activities.filter(
      (a) => a.customerId === customerId
    );

    const start = (pagination.page - 1) * pagination.pageSize;
    const end = start + pagination.pageSize;
    const items = filtered.slice(start, end);

    return {
      items,
      total: filtered.length,
      page: pagination.page,
      pageSize: pagination.pageSize,
    };
  }

  async addActivity(
    customerId: CrmCustomerId,
    activity: Omit<CrmActivity, "id" | "createdAt">
  ): Promise<CrmActivity> {
    const id = `act-${this.activities.length + 1}`;
    const createdAt = nowIso();

    const full: CrmActivity = {
      ...activity,
      id,
      customerId,
      createdAt,
    };

    this.activities.push(full);
    return full;
  }
}
