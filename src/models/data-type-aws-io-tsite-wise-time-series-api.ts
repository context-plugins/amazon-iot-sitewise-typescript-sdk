import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The data type of the time series. If you specify STRUCT, you must also specify dataTypeSpec to
 * identify the type of the structure for this time series.
 */
export const DataTypeAwsIoTSiteWiseTimeSeriesApi = {
  String: "STRING",
  Integer: "INTEGER",
  Double: "DOUBLE",
  Boolean: "BOOLEAN",
  Struct: "STRUCT",
  Video: "VIDEO",
  Annotation: "ANNOTATION",
  Json: "JSON",
} as const;
export type DataTypeAwsIoTSiteWiseTimeSeriesApi =
  | (typeof DataTypeAwsIoTSiteWiseTimeSeriesApi)[keyof typeof DataTypeAwsIoTSiteWiseTimeSeriesApi]
  | (string & {});

export const dataTypeAwsIoTSiteWiseTimeSeriesApiSchema: EnumSchema<DataTypeAwsIoTSiteWiseTimeSeriesApi> =
  s.enumOf<DataTypeAwsIoTSiteWiseTimeSeriesApi>(DataTypeAwsIoTSiteWiseTimeSeriesApi);
