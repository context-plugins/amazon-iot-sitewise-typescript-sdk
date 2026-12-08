import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The initial status of the search. A newly started search is QUEUED. */
export const StatusStartSearchResponse = {
  Queued: "QUEUED",
  Running: "RUNNING",
  Succeeded: "SUCCEEDED",
  Failed: "FAILED",
} as const;
export type StatusStartSearchResponse =
  | (typeof StatusStartSearchResponse)[keyof typeof StatusStartSearchResponse]
  | (string & {});

export const statusStartSearchResponseSchema: EnumSchema<StatusStartSearchResponse> =
  s.enumOf<StatusStartSearchResponse>(StatusStartSearchResponse);
