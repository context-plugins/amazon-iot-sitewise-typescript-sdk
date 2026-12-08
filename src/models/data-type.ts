import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The data type of the asset model property. The VIDEO, ANNOTATION, and JSON data types aren't
 * supported for asset model properties. These types are used only by time series that store data
 * for datasets in a workspace. If you specify STRUCT, you must also specify dataTypeSpec to
 * identify the type of the structure for this property.
 */
export const DataType = {
  String: "STRING",
  Integer: "INTEGER",
  Double: "DOUBLE",
  Boolean: "BOOLEAN",
  Struct: "STRUCT",
  Video: "VIDEO",
  Annotation: "ANNOTATION",
  Json: "JSON",
} as const;
export type DataType = (typeof DataType)[keyof typeof DataType] | (string & {});

export const dataTypeSchema: EnumSchema<DataType> = s.enumOf<DataType>(DataType);
