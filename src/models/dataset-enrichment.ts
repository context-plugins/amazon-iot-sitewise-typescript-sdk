import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { datasetEnrichmentEntrySchema, type DatasetEnrichmentEntry } from "./dataset-enrichment-entry.js";

export type DatasetEnrichment = {
  video?: DatasetEnrichmentEntry;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const datasetEnrichmentSchema: Schema<DatasetEnrichment> = s.object<DatasetEnrichment>(
  {
    video: s.optional(s.lazy(() => datasetEnrichmentEntrySchema)),
  },
  { additionalProperties: s.json() },
);
