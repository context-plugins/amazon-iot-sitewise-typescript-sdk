import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { scalarTypeSchema, type ScalarType } from "./scalar-type.js";

export type ColumnType = {
  /** The allowed data types that the column has as it's value. */
  scalarType?: ScalarType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const columnTypeSchema: Schema<ColumnType> = s.object<ColumnType>(
  {
    scalarType: s.optional(s.lazy(() => scalarTypeSchema)),
  },
  { additionalProperties: s.json() },
);
