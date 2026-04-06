// ---------------------------------------------------------------------------
// Shared application-level TypeScript types
// ---------------------------------------------------------------------------

// Re-export Prisma model types for convenience
export type { User, Post } from "@prisma/client";

// ---------------------------------------------------------------------------
// API response wrapper
// ---------------------------------------------------------------------------

export type ApiSuccess<T> = {
  success: true;
  data: T;
};

export type ApiError = {
  success: false;
  error: string;
  details?: unknown;
};

export type ApiResponse<T> = ApiSuccess<T> | ApiError;

// ---------------------------------------------------------------------------
// Pagination
// ---------------------------------------------------------------------------

export type PaginationParams = {
  page?: number;
  limit?: number;
};

export type PaginatedResult<T> = {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
};
