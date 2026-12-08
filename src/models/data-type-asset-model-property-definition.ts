import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The data type of the property definition. The VIDEO, ANNOTATION, and JSON data types aren't
 * supported for asset model properties. These types are used only by time series that store data
 * for datasets in a workspace. If you specify STRUCT, you must also specify dataTypeSpec to
 * identify the type of the structure for this property.
 */
export const DataTypeAssetModelPropertyDefinition = {
  String: "STRING",
  Integer: "INTEGER",
  Double: "DOUBLE",
  Boolean: "BOOLEAN",
  Struct: "STRUCT",
  Video: "VIDEO",
  Annotation: "ANNOTATION",
  Json: "JSON",
} as const;
export type DataTypeAssetModelPropertyDefinition =
  | (typeof DataTypeAssetModelPropertyDefinition)[keyof typeof DataTypeAssetModelPropertyDefinition]
  | (string & {});

export const dataTypeAssetModelPropertyDefinitionSchema: EnumSchema<DataTypeAssetModelPropertyDefinition> =
  s.enumOf<DataTypeAssetModelPropertyDefinition>(DataTypeAssetModelPropertyDefinition);
