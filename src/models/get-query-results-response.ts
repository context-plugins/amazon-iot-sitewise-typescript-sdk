import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { columnInformationSchema, type ColumnInformation } from "./column-information.js";

export type GetQueryResultsResponse = {
  /**
   * A list of column metadata for the query results. Each entry contains the column name and data
   * type. Present when the query status is COMPLETED.
   */
  columnInfo?: ColumnInformation[];
  /**
   * The result rows. Each row is a list of string column values, positional to match the columnInfo
   * order. Present when the query status is COMPLETED.
   */
  rows?: string[][];
  /** The token for the next set of results, or null if there are no additional results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getQueryResultsResponseSchema: Schema<GetQueryResultsResponse> =
  s.object<GetQueryResultsResponse>(
    {
      columnInfo: s.optional(s.array(s.lazy(() => columnInformationSchema))),
      rows: s.optional(s.array(s.array(s.string()))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
