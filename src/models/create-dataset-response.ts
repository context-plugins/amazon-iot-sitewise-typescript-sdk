import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { datasetStatusSchema, type DatasetStatus } from "./dataset-status.js";

export type CreateDatasetResponse = {
  /** The ID of the dataset. */
  datasetId: string;
  /**
   * The ARN of the dataset. The format is
   * arn:${Partition}:iotsitewise:${Region}:${Account}:dataset/${DatasetId}.
   */
  datasetArn: string;
  datasetStatus: DatasetStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createDatasetResponseSchema: Schema<CreateDatasetResponse> = s.object<CreateDatasetResponse>(
  {
    datasetId: s.string(),
    datasetArn: s.string(),
    datasetStatus: datasetStatusSchema,
  },
  { additionalProperties: s.json() },
);
