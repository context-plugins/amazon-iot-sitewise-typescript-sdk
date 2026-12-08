import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  batchPutAssetPropertyErrorEntrySchema,
  type BatchPutAssetPropertyErrorEntry,
} from "./batch-put-asset-property-error-entry.js";

export type BatchPutAssetPropertyValueResponse = {
  /**
   * A list of the errors (if any) associated with the batch put request. Each error entry contains
   * the entryId of the entry that failed.
   */
  errorEntries: BatchPutAssetPropertyErrorEntry[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchPutAssetPropertyValueResponseSchema: Schema<BatchPutAssetPropertyValueResponse> =
  s.object<BatchPutAssetPropertyValueResponse>(
    {
      errorEntries: s.array(s.lazy(() => batchPutAssetPropertyErrorEntrySchema)),
    },
    { additionalProperties: s.json() },
  );
