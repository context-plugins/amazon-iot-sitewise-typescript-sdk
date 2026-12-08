import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The data type of the asset property. */
export const DataTypeAwsIoTSiteWiseAssetsApi = {
  String: "STRING",
  Integer: "INTEGER",
  Double: "DOUBLE",
  Boolean: "BOOLEAN",
  Struct: "STRUCT",
  Video: "VIDEO",
  Annotation: "ANNOTATION",
  Json: "JSON",
} as const;
export type DataTypeAwsIoTSiteWiseAssetsApi =
  | (typeof DataTypeAwsIoTSiteWiseAssetsApi)[keyof typeof DataTypeAwsIoTSiteWiseAssetsApi]
  | (string & {});

export const dataTypeAwsIoTSiteWiseAssetsApiSchema: EnumSchema<DataTypeAwsIoTSiteWiseAssetsApi> =
  s.enumOf<DataTypeAwsIoTSiteWiseAssetsApi>(DataTypeAwsIoTSiteWiseAssetsApi);
