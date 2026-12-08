import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusCancelQueryResponseSchema,
  type StatusCancelQueryResponse,
} from "./status-cancel-query-response.js";

export type CancelQueryResponse = {
  /** The unique identifier for the cancelled query. */
  queryId: string;
  /** The current query status. */
  status: StatusCancelQueryResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cancelQueryResponseSchema: Schema<CancelQueryResponse> = s.object<CancelQueryResponse>(
  {
    queryId: s.string(),
    status: statusCancelQueryResponseSchema,
  },
  { additionalProperties: s.json() },
);
