import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { datasetEnrichmentSchema, type DatasetEnrichment } from "./dataset-enrichment.js";
import { datasetStatusSchema, type DatasetStatus } from "./dataset-status.js";
import { datasetTypeSchema, type DatasetType } from "./dataset-type.js";
import {
  sourceTypeDatasetSummarySchema,
  type SourceTypeDatasetSummary,
} from "./source-type-dataset-summary.js";

export type DatasetSummary = {
  /** The ID of the dataset. */
  id: string;
  /**
   * The ARN of the dataset. The format is
   * arn:${Partition}:iotsitewise:${Region}:${Account}:dataset/${DatasetId}.
   */
  arn: string;
  /** The name of the dataset. */
  name: string;
  /** A description about the dataset, and its functionality. */
  description: string;
  /** The data source type of the dataset. */
  sourceType?: SourceTypeDatasetSummary;
  /**
   * The type of dataset: a session dataset, a curated dataset, or a connection to an external
   * datasource.
   */
  datasetType?: DatasetType;
  /** The dataset creation date, in Unix epoch time. */
  creationDate: Date;
  /** The date the dataset was last updated, in Unix epoch time. */
  lastUpdateDate: Date;
  status: DatasetStatus;
  enrichmentStatus?: DatasetEnrichment;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const datasetSummarySchema: Schema<DatasetSummary> = s.object<DatasetSummary>(
  {
    id: s.string(),
    arn: s.string(),
    name: s.string(),
    description: s.string(),
    sourceType: s.optional(s.lazy(() => sourceTypeDatasetSummarySchema)),
    datasetType: s.optional(s.lazy(() => datasetTypeSchema)),
    creationDate: s.dateTime(),
    lastUpdateDate: s.dateTime(),
    status: datasetStatusSchema,
    enrichmentStatus: s.optional(s.lazy(() => datasetEnrichmentSchema)),
  },
  { additionalProperties: s.json() },
);
