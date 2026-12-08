import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { datasetStatusSchema, type DatasetStatus } from "./dataset-status.js";

export type UpdateDatasetResponse = {
  /** The ID of the dataset. */
  datasetId?: string;
  /**
   * The ARN of the dataset. The format is
   * arn:${Partition}:iotsitewise:${Region}:${Account}:dataset/${DatasetId}.
   */
  datasetArn?: string;
  datasetStatus?: DatasetStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateDatasetResponseSchema: Schema<UpdateDatasetResponse> = s.object<UpdateDatasetResponse>(
  {
    datasetId: s.optional(s.string()),
    datasetArn: s.optional(s.string()),
    datasetStatus: s.optional(s.lazy(() => datasetStatusSchema)),
  },
  { additionalProperties: s.json() },
);
