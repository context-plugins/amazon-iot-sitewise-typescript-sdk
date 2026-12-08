import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The initial query status. The value is always SUBMITTED upon creation. */
export const StatusStartQueryResponse = {
  Submitted: "SUBMITTED",
  Running: "RUNNING",
  Completed: "COMPLETED",
  Failed: "FAILED",
  Canceled: "CANCELED",
  Canceling: "CANCELING",
} as const;
export type StatusStartQueryResponse =
  | (typeof StatusStartQueryResponse)[keyof typeof StatusStartQueryResponse]
  | (string & {});

export const statusStartQueryResponseSchema: EnumSchema<StatusStartQueryResponse> =
  s.enumOf<StatusStartQueryResponse>(StatusStartQueryResponse);
