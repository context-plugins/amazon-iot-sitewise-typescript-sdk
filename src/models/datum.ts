import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { rowSchema, type Row } from "./row.js";

export type Datum = {
  /** Indicates if the data point is a scalar value such as integer, string, double, or Boolean. */
  scalarValue?: string;
  /** Indicates if the data point is an array. */
  arrayValue?: Datum[];
  rowValue?: Row;
  /** Indicates if the data point is null. */
  nullValue?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const datumSchema: Schema<Datum> = s.object<Datum>(
  {
    scalarValue: s.optional(s.string()),
    arrayValue: s.optional(s.array(s.lazy(() => datumSchema))),
    rowValue: s.optional(s.lazy(() => rowSchema)),
    nullValue: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
