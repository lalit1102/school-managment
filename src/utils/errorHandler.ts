import type { FetchBaseQueryError } from "@reduxjs/toolkit/query";

export function getErrorMessage(error: unknown): string {
  if (typeof error === "string") return error;
  if (error instanceof Error) return error.message;

  const safeError = error as
    | {
        data?: { message?: string; error?: string };
        error?: string;
      }
    | undefined;

  if (safeError?.data?.message) return safeError.data.message;
  if (safeError?.data?.error) return safeError.data.error;
  if (typeof safeError?.error === "string") return safeError.error;

  return "Something went wrong. Please try again.";
}

export function getApiErrorMessage(error: unknown): string {
  if (typeof error === "string") return error;
  if (error instanceof Error) return error.message;

  const rtkError = error as FetchBaseQueryError | { data?: unknown } | undefined;

  if (!rtkError) return "Something went wrong. Please try again.";

  if ("data" in rtkError && rtkError.data) {
    const data = rtkError.data as { message?: string; error?: string };
    if (data.message) return data.message;
    if (data.error) return data.error;
  }

  if ("error" in rtkError && typeof rtkError.error === "string") {
    return rtkError.error;
  }

  return "Something went wrong. Please try again.";
}
