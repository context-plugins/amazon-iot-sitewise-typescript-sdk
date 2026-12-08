import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current query status. */
export const StatusCancelQueryResponse = {
  Submitted: "SUBMITTED",
  Running: "RUNNING",
  Completed: "COMPLETED",
  Failed: "FAILED",
  Canceled: "CANCELED",
  Canceling: "CANCELING",
} as const;
export type StatusCancelQueryResponse =
  | (typeof StatusCancelQueryResponse)[keyof typeof StatusCancelQueryResponse]
  | (string & {});

export const statusCancelQueryResponseSchema: EnumSchema<StatusCancelQueryResponse> =
  s.enumOf<StatusCancelQueryResponse>(StatusCancelQueryResponse);
