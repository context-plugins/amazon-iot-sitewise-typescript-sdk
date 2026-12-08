import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  failedDataSegmentDeletionSchema,
  type FailedDataSegmentDeletion,
} from "./failed-data-segment-deletion.js";

export type BatchDeleteDatasetDataSegmentsResponse = {
  /** The ID of the dataset. */
  datasetId: string;
  /** The version of the dataset after deletion. */
  datasetVersion: string;
  /** A list of data segment deletions that failed. */
  errors: FailedDataSegmentDeletion[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchDeleteDatasetDataSegmentsResponseSchema: Schema<BatchDeleteDatasetDataSegmentsResponse> =
  s.object<BatchDeleteDatasetDataSegmentsResponse>(
    {
      datasetId: s.string(),
      datasetVersion: s.string(),
      errors: s.array(s.lazy(() => failedDataSegmentDeletionSchema)),
    },
    { additionalProperties: s.json() },
  );
