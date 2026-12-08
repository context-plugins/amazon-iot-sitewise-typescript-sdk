import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The data source type of the dataset. */
export const SourceTypeDatasetSummary = {
  Kendra: "KENDRA",
  Sitewise: "SITEWISE",
} as const;
export type SourceTypeDatasetSummary =
  | (typeof SourceTypeDatasetSummary)[keyof typeof SourceTypeDatasetSummary]
  | (string & {});

export const sourceTypeDatasetSummarySchema: EnumSchema<SourceTypeDatasetSummary> =
  s.enumOf<SourceTypeDatasetSummary>(SourceTypeDatasetSummary);
