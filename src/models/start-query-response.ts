import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusStartQueryResponseSchema,
  type StatusStartQueryResponse,
} from "./status-start-query-response.js";

export type StartQueryResponse = {
  /** The unique identifier for the query execution. */
  queryId: string;
  /** The initial query status. The value is always SUBMITTED upon creation. */
  status: StatusStartQueryResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startQueryResponseSchema: Schema<StartQueryResponse> = s.object<StartQueryResponse>(
  {
    queryId: s.string(),
    status: statusStartQueryResponseSchema,
  },
  { additionalProperties: s.json() },
);
