import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { datasetConfigSchema, type DatasetConfig } from "./dataset-config.js";
import { datasetEnrichmentSchema, type DatasetEnrichment } from "./dataset-enrichment.js";
import { datasetSourceSchema, type DatasetSource } from "./dataset-source.js";
import { datasetStatusSchema, type DatasetStatus } from "./dataset-status.js";
import { datasetTypeSchema, type DatasetType } from "./dataset-type.js";

export type DescribeDatasetResponse = {
  /** The ID of the dataset. */
  datasetId: string;
  /**
   * The ARN of the dataset. The format is
   * arn:${Partition}:iotsitewise:${Region}:${Account}:dataset/${DatasetId}.
   */
  datasetArn: string;
  /** The name of the dataset. */
  datasetName: string;
  /** A description about the dataset, and its functionality. */
  datasetDescription: string;
  /**
   * The type of dataset: a session dataset, a curated dataset, or a connection to an external
   * datasource.
   */
  datasetType?: DatasetType;
  datasetConfig?: DatasetConfig;
  /** The name of the workspace that contains the dataset. */
  workspaceName?: string;
  /** The metadata for the dataset. */
  metadata?: Record<string, string>;
  datasetSource: DatasetSource;
  datasetStatus: DatasetStatus;
  /** The dataset creation date, in Unix epoch time. */
  datasetCreationDate: Date;
  /** The date the dataset was last updated, in Unix epoch time. */
  datasetLastUpdateDate: Date;
  /** The version of the dataset. */
  datasetVersion?: string;
  enrichmentStatus?: DatasetEnrichment;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeDatasetResponseSchema: Schema<DescribeDatasetResponse> =
  s.object<DescribeDatasetResponse>(
    {
      datasetId: s.string(),
      datasetArn: s.string(),
      datasetName: s.string(),
      datasetDescription: s.string(),
      datasetType: s.optional(s.lazy(() => datasetTypeSchema)),
      datasetConfig: s.optional(s.lazy(() => datasetConfigSchema)),
      workspaceName: s.optional(s.string()),
      metadata: s.optional(s.record(s.string(), s.string())),
      datasetSource: datasetSourceSchema,
      datasetStatus: datasetStatusSchema,
      datasetCreationDate: s.dateTime(),
      datasetLastUpdateDate: s.dateTime(),
      datasetVersion: s.optional(s.string()),
      enrichmentStatus: s.optional(s.lazy(() => datasetEnrichmentSchema)),
    },
    { additionalProperties: s.json() },
  );
