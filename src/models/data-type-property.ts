import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The property data type. */
export const DataTypeProperty = {
  String: "STRING",
  Integer: "INTEGER",
  Double: "DOUBLE",
  Boolean: "BOOLEAN",
  Struct: "STRUCT",
  Video: "VIDEO",
  Annotation: "ANNOTATION",
  Json: "JSON",
} as const;
export type DataTypeProperty = (typeof DataTypeProperty)[keyof typeof DataTypeProperty] | (string & {});

export const dataTypePropertySchema: EnumSchema<DataTypeProperty> =
  s.enumOf<DataTypeProperty>(DataTypeProperty);
