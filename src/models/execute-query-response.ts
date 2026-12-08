import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { columnInfoSchema, type ColumnInfo } from "./column-info.js";
import { rowSchema, type Row } from "./row.js";

export type ExecuteQueryResponse = {
  /** Represents a single column in the query results. */
  columns?: ColumnInfo[];
  /** Represents a single row in the query results. */
  rows?: Row[];
  /** The string that specifies the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const executeQueryResponseSchema: Schema<ExecuteQueryResponse> = s.object<ExecuteQueryResponse>(
  {
    columns: s.optional(s.array(s.lazy(() => columnInfoSchema))),
    rows: s.optional(s.array(s.lazy(() => rowSchema))),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
