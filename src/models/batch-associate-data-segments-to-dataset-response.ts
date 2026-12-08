import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  failedDataSegmentAssociationSchema,
  type FailedDataSegmentAssociation,
} from "./failed-data-segment-association.js";

export type BatchAssociateDataSegmentsToDatasetResponse = {
  /** The ID of the dataset. */
  datasetId: string;
  /** The version of the dataset after association. */
  datasetVersion: string;
  /** A list of data segment associations that failed. */
  failedAssociations: FailedDataSegmentAssociation[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchAssociateDataSegmentsToDatasetResponseSchema: Schema<BatchAssociateDataSegmentsToDatasetResponse> =
  s.object<BatchAssociateDataSegmentsToDatasetResponse>(
    {
      datasetId: s.string(),
      datasetVersion: s.string(),
      failedAssociations: s.array(s.lazy(() => failedDataSegmentAssociationSchema)),
    },
    { additionalProperties: s.json() },
  );
