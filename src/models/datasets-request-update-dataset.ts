import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { datasetConfigSchema, type DatasetConfig } from "./dataset-config.js";
import { datasetSourceSchema, type DatasetSource } from "./dataset-source.js";

export type DatasetsRequestUpdateDataset = {
  /** The name of the workspace that contains the dataset. */
  workspaceName?: string;
  /** The name of the dataset. */
  datasetName: string;
  /** A description about the dataset, and its functionality. */
  datasetDescription?: string;
  datasetConfig?: DatasetConfig;
  /** The updated metadata for the dataset. */
  metadata?: Record<string, string>;
  datasetSource: DatasetSource;
  /**
   * A unique case-sensitive identifier that you can provide to ensure the idempotency of the
   * request. Don't reuse this client token if a new idempotent request is required.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const datasetsRequestUpdateDatasetSchema: Schema<DatasetsRequestUpdateDataset> =
  s.object<DatasetsRequestUpdateDataset>(
    {
      workspaceName: s.optional(s.string()),
      datasetName: s.string(),
      datasetDescription: s.optional(s.string()),
      datasetConfig: s.optional(s.lazy(() => datasetConfigSchema)),
      metadata: s.optional(s.record(s.string(), s.string())),
      datasetSource: datasetSourceSchema,
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
