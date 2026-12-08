import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAwsIoTSiteWiseDataSegmentsApiSchema,
  type StatusAwsIoTSiteWiseDataSegmentsApi,
} from "./status-aws-io-tsite-wise-data-segments-api.js";

export type DataSegmentEnrichment = {
  /** The enrichment status of the data segment. */
  status: StatusAwsIoTSiteWiseDataSegmentsApi;
  /** The date the data segment was last enriched, in Unix epoch time. */
  lastEnrichedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataSegmentEnrichmentSchema: Schema<DataSegmentEnrichment> = s.object<DataSegmentEnrichment>(
  {
    status: statusAwsIoTSiteWiseDataSegmentsApiSchema,
    lastEnrichedAt: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
