import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { datumSchema, type Datum } from "./datum.js";

export type Row = {
  /** List of data points in a single row of the result set. */
  data: Datum[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rowSchema: Schema<Row> = s.object<Row>(
  {
    data: s.array(s.lazy(() => datumSchema)),
  },
  { additionalProperties: s.json() },
);
