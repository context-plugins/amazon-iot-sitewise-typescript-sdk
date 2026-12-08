import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataTypeAwsIoTSiteWiseTimeSeriesApiSchema,
  type DataTypeAwsIoTSiteWiseTimeSeriesApi,
} from "./data-type-aws-io-tsite-wise-time-series-api.js";

export type DescribeTimeSeriesResponse = {
  /** The ID of the asset in which the asset property was created. */
  assetId?: string;
  /** The ID of the asset property, in UUID format. */
  propertyId?: string;
  /** The alias that identifies the time series. */
  alias?: string;
  /** The ID of the time series. */
  timeSeriesId: string;
  /**
   * The data type of the time series. If you specify STRUCT, you must also specify dataTypeSpec to
   * identify the type of the structure for this time series.
   */
  dataType: DataTypeAwsIoTSiteWiseTimeSeriesApi;
  /**
   * The data type of the structure for this time series. This parameter is required for time series
   * that have the STRUCT data type. The options for this parameter depend on the type of the
   * composite model in which you created the asset property that is associated with your time
   * series. Use AWS/ALARM_STATE for alarm state in alarm composite models.
   */
  dataTypeSpec?: string;
  /** The date that the time series was created, in Unix epoch time. */
  timeSeriesCreationDate: Date;
  /** The date that the time series was last updated, in Unix epoch time. */
  timeSeriesLastUpdateDate: Date;
  /**
   * The ARN of the time series, which has the following format.
   * arn:${Partition}:iotsitewise:${Region}:${Account}:time-series/${TimeSeriesId}
   */
  timeSeriesArn: string;
  /** The name of the workspace. */
  workspaceName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeTimeSeriesResponseSchema: Schema<DescribeTimeSeriesResponse> =
  s.object<DescribeTimeSeriesResponse>(
    {
      assetId: s.optional(s.string()),
      propertyId: s.optional(s.string()),
      alias: s.optional(s.string()),
      timeSeriesId: s.string(),
      dataType: dataTypeAwsIoTSiteWiseTimeSeriesApiSchema,
      dataTypeSpec: s.optional(s.string()),
      timeSeriesCreationDate: s.dateTime(),
      timeSeriesLastUpdateDate: s.dateTime(),
      timeSeriesArn: s.string(),
      workspaceName: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
