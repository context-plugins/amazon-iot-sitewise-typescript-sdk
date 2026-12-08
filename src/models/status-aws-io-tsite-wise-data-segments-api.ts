import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The enrichment status of the data segment. */
export const StatusAwsIoTSiteWiseDataSegmentsApi = {
  Enriched: "ENRICHED",
  NotEnriched: "NOT_ENRICHED",
} as const;
export type StatusAwsIoTSiteWiseDataSegmentsApi =
  | (typeof StatusAwsIoTSiteWiseDataSegmentsApi)[keyof typeof StatusAwsIoTSiteWiseDataSegmentsApi]
  | (string & {});

export const statusAwsIoTSiteWiseDataSegmentsApiSchema: EnumSchema<StatusAwsIoTSiteWiseDataSegmentsApi> =
  s.enumOf<StatusAwsIoTSiteWiseDataSegmentsApi>(StatusAwsIoTSiteWiseDataSegmentsApi);
