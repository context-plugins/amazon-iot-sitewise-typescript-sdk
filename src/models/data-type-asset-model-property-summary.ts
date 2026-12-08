import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The data type of the property. */
export const DataTypeAssetModelPropertySummary = {
  String: "STRING",
  Integer: "INTEGER",
  Double: "DOUBLE",
  Boolean: "BOOLEAN",
  Struct: "STRUCT",
  Video: "VIDEO",
  Annotation: "ANNOTATION",
  Json: "JSON",
} as const;
export type DataTypeAssetModelPropertySummary =
  | (typeof DataTypeAssetModelPropertySummary)[keyof typeof DataTypeAssetModelPropertySummary]
  | (string & {});

export const dataTypeAssetModelPropertySummarySchema: EnumSchema<DataTypeAssetModelPropertySummary> =
  s.enumOf<DataTypeAssetModelPropertySummary>(DataTypeAssetModelPropertySummary);
