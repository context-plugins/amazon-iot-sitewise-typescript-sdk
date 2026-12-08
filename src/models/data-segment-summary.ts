import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataSegmentEnrichmentSchema, type DataSegmentEnrichment } from "./data-segment-enrichment.js";
import {
  dataTypeAwsIoTSiteWiseDataSegmentsApiSchema,
  type DataTypeAwsIoTSiteWiseDataSegmentsApi,
} from "./data-type-aws-io-tsite-wise-data-segments-api.js";
import { timeInNanosSchema, type TimeInNanos } from "./time-in-nanos.js";

export type DataSegmentSummary = {
  /** The ID of the source dataset that contains the data segment. */
  sourceDatasetId: string;
  /** The ID of the time series. */
  timeSeriesId: string;
  startTimestamp: TimeInNanos;
  endTimestamp: TimeInNanos;
  /** The alias of the time series. */
  alias: string;
  /** The data type of the time series. */
  dataType: DataTypeAwsIoTSiteWiseDataSegmentsApi;
  enrichment?: DataSegmentEnrichment;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataSegmentSummarySchema: Schema<DataSegmentSummary> = s.object<DataSegmentSummary>(
  {
    sourceDatasetId: s.string(),
    timeSeriesId: s.string(),
    startTimestamp: timeInNanosSchema,
    endTimestamp: timeInNanosSchema,
    alias: s.string(),
    dataType: dataTypeAwsIoTSiteWiseDataSegmentsApiSchema,
    enrichment: s.optional(s.lazy(() => dataSegmentEnrichmentSchema)),
  },
  { additionalProperties: s.json() },
);
