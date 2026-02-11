// src/types/api.ts

export type ApiResponse<T> = {
  success: boolean;
  data?: T;
  error?: string;
  status: number;
};

export type PaginatedResponse<T> = {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
};

export type ApiError = {
  status: number;
  message: string;
};
