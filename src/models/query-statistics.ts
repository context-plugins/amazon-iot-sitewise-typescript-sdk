import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type QueryStatistics = {
  /** The total number of rows returned by the query. */
  rowCount: number;
  /** The total number of bytes scanned during query execution. */
  bytesScanned: number;
  /** The total query execution time, in milliseconds. */
  executionTimeInMillis: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const queryStatisticsSchema: Schema<QueryStatistics> = s.object<QueryStatistics>(
  {
    rowCount: s.int(),
    bytesScanned: s.int(),
    executionTimeInMillis: s.int(),
  },
  { additionalProperties: s.json() },
);
