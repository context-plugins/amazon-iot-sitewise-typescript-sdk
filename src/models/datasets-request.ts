import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { datasetConfigSchema, type DatasetConfig } from "./dataset-config.js";
import { datasetSourceSchema, type DatasetSource } from "./dataset-source.js";
import { datasetTypeSchema, type DatasetType } from "./dataset-type.js";

export type DatasetsRequest = {
  /** The ID of the dataset. */
  datasetId?: string;
  /** The name of the dataset. */
  datasetName: string;
  /** A description about the dataset, and its functionality. */
  datasetDescription?: string;
  /**
   * The type of dataset: a session dataset, a curated dataset, or a connection to an external
   * datasource.
   */
  datasetType?: DatasetType;
  datasetConfig?: DatasetConfig;
  /**
   * The name of the workspace that contains the dataset. Required for session and curated datasets.
   * Omit this field for datasets that connect to an external datasource.
   */
  workspaceName?: string;
  /** The metadata for the dataset, provided as key-value pairs. */
  metadata?: Record<string, string>;
  datasetSource: DatasetSource;
  /**
   * A unique case-sensitive identifier that you can provide to ensure the idempotency of the
   * request. Don't reuse this client token if a new idempotent request is required.
   */
  clientToken?: string;
  /**
   * A list of key-value pairs that contain metadata for the access policy. For more information,
   * see Tagging your IoT SiteWise resources in the IoT SiteWise User Guide.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const datasetsRequestSchema: Schema<DatasetsRequest> = s.object<DatasetsRequest>(
  {
    datasetId: s.optional(s.string()),
    datasetName: s.string(),
    datasetDescription: s.optional(s.string()),
    datasetType: s.optional(s.lazy(() => datasetTypeSchema)),
    datasetConfig: s.optional(s.lazy(() => datasetConfigSchema)),
    workspaceName: s.optional(s.string()),
    metadata: s.optional(s.record(s.string(), s.string())),
    datasetSource: datasetSourceSchema,
    clientToken: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
