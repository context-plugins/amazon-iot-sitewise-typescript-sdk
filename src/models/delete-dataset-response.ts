import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { datasetStatusSchema, type DatasetStatus } from "./dataset-status.js";

export type DeleteDatasetResponse = {
  datasetStatus: DatasetStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteDatasetResponseSchema: Schema<DeleteDatasetResponse> = s.object<DeleteDatasetResponse>(
  {
    datasetStatus: datasetStatusSchema,
  },
  { additionalProperties: s.json() },
);
