import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The allowed data types that the column has as it's value. */
export const ScalarType = {
  Boolean: "BOOLEAN",
  Int: "INT",
  Double: "DOUBLE",
  Timestamp: "TIMESTAMP",
  String: "STRING",
} as const;
export type ScalarType = (typeof ScalarType)[keyof typeof ScalarType] | (string & {});

export const scalarTypeSchema: EnumSchema<ScalarType> = s.enumOf<ScalarType>(ScalarType);
