import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  failedDataSegmentDisassociationSchema,
  type FailedDataSegmentDisassociation,
} from "./failed-data-segment-disassociation.js";

export type BatchDisassociateDataSegmentsFromDatasetResponse = {
  /** The ID of the dataset. */
  datasetId: string;
  /** The version of the dataset after disassociation. */
  datasetVersion: string;
  /** A list of data segment disassociations that failed. */
  failedDisassociations: FailedDataSegmentDisassociation[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchDisassociateDataSegmentsFromDatasetResponseSchema: Schema<BatchDisassociateDataSegmentsFromDatasetResponse> =
  s.object<BatchDisassociateDataSegmentsFromDatasetResponse>(
    {
      datasetId: s.string(),
      datasetVersion: s.string(),
      failedDisassociations: s.array(s.lazy(() => failedDataSegmentDisassociationSchema)),
    },
    { additionalProperties: s.json() },
  );
