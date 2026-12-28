export type ApiErrorKind =
  | "offline"
  | "timeout"
  | "rate_limit"
  | "not_found"
  | "unavailable"
  | "unauthorized"
  | "server"
  | "validation";

export class ApiError extends Error {
  readonly kind: ApiErrorKind;
  readonly status?: number;

  constructor(kind: ApiErrorKind, message: string, status?: number) {
    super(message);
    this.name = "ApiError";
    this.kind = kind;
    this.status = status;
  }
}

export function mapHttpError(status: number, detail?: string): ApiError {
  if (status === 401) {
    return new ApiError(
      "unauthorized",
      detail || "SafeMigrate could not authorize this check. Call SLBFE 1989 if you need urgent help.",
      status,
    );
  }
  if (status === 404) {
    return new ApiError("not_found", detail || "The requested record was not found.", status);
  }
  if (status === 429) {
    return new ApiError(
      "rate_limit",
      detail || "Too many requests. Please wait a minute and try again.",
      status,
    );
  }
  if (status === 503) {
    return new ApiError(
      "unavailable",
      detail || "SafeMigrate is temporarily unavailable. Call SLBFE 1989 if you need urgent help.",
      status,
    );
  }
  if (status === 422) {
    return new ApiError("validation", detail || "Please check the form and try again.", status);
  }
  return new ApiError("server", detail || "SafeMigrate could not complete this request.", status);
}
