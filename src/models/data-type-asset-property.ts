import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The data type of the asset property. */
export const DataTypeAssetProperty = {
  String: "STRING",
  Integer: "INTEGER",
  Double: "DOUBLE",
  Boolean: "BOOLEAN",
  Struct: "STRUCT",
  Video: "VIDEO",
  Annotation: "ANNOTATION",
  Json: "JSON",
} as const;
export type DataTypeAssetProperty =
  | (typeof DataTypeAssetProperty)[keyof typeof DataTypeAssetProperty]
  | (string & {});

export const dataTypeAssetPropertySchema: EnumSchema<DataTypeAssetProperty> =
  s.enumOf<DataTypeAssetProperty>(DataTypeAssetProperty);
