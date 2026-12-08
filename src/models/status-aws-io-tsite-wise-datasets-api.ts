import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The enrichment status of the data type in the dataset. */
export const StatusAwsIoTSiteWiseDatasetsApi = {
  FullyEnriched: "FULLY_ENRICHED",
  PartiallyEnriched: "PARTIALLY_ENRICHED",
  NotEnriched: "NOT_ENRICHED",
} as const;
export type StatusAwsIoTSiteWiseDatasetsApi =
  | (typeof StatusAwsIoTSiteWiseDatasetsApi)[keyof typeof StatusAwsIoTSiteWiseDatasetsApi]
  | (string & {});

export const statusAwsIoTSiteWiseDatasetsApiSchema: EnumSchema<StatusAwsIoTSiteWiseDatasetsApi> =
  s.enumOf<StatusAwsIoTSiteWiseDatasetsApi>(StatusAwsIoTSiteWiseDatasetsApi);
