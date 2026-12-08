import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { columnNameSchema, type ColumnName } from "./column-name.js";

export type Csv = {
  /** The column names specified in the .csv file. */
  columnNames: ColumnName[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const csvSchema: Schema<Csv> = s.object<Csv>(
  {
    columnNames: s.array(s.lazy(() => columnNameSchema)),
  },
  { additionalProperties: s.json() },
);
