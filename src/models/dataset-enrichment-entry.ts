import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAwsIoTSiteWiseDatasetsApiSchema,
  type StatusAwsIoTSiteWiseDatasetsApi,
} from "./status-aws-io-tsite-wise-datasets-api.js";

export type DatasetEnrichmentEntry = {
  /** The enrichment status of the data type in the dataset. */
  status: StatusAwsIoTSiteWiseDatasetsApi;
  /** The date the data was last enriched, in Unix epoch time. */
  lastEnrichedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const datasetEnrichmentEntrySchema: Schema<DatasetEnrichmentEntry> = s.object<DatasetEnrichmentEntry>(
  {
    status: statusAwsIoTSiteWiseDatasetsApiSchema,
    lastEnrichedAt: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
