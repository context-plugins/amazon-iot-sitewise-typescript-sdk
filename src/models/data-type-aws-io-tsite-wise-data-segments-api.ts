import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The data type of the time series. */
export const DataTypeAwsIoTSiteWiseDataSegmentsApi = {
  String: "STRING",
  Integer: "INTEGER",
  Double: "DOUBLE",
  Boolean: "BOOLEAN",
  Struct: "STRUCT",
  Video: "VIDEO",
  Annotation: "ANNOTATION",
  Json: "JSON",
} as const;
export type DataTypeAwsIoTSiteWiseDataSegmentsApi =
  | (typeof DataTypeAwsIoTSiteWiseDataSegmentsApi)[keyof typeof DataTypeAwsIoTSiteWiseDataSegmentsApi]
  | (string & {});

export const dataTypeAwsIoTSiteWiseDataSegmentsApiSchema: EnumSchema<DataTypeAwsIoTSiteWiseDataSegmentsApi> =
  s.enumOf<DataTypeAwsIoTSiteWiseDataSegmentsApi>(DataTypeAwsIoTSiteWiseDataSegmentsApi);
