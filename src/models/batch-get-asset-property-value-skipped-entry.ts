import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  batchGetAssetPropertyValueErrorInfoSchema,
  type BatchGetAssetPropertyValueErrorInfo,
} from "./batch-get-asset-property-value-error-info.js";
import {
  completionStatusBatchGetAssetPropertyValueSkippedEntrySchema,
  type CompletionStatusBatchGetAssetPropertyValueSkippedEntry,
} from "./completion-status-batch-get-asset-property-value-skipped-entry.js";

export type BatchGetAssetPropertyValueSkippedEntry = {
  /** The ID of the entry. */
  entryId: string;
  /**
   * The completion status of each entry that is associated with the BatchGetAssetPropertyValue
   * request.
   */
  completionStatus: CompletionStatusBatchGetAssetPropertyValueSkippedEntry;
  errorInfo?: BatchGetAssetPropertyValueErrorInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetAssetPropertyValueSkippedEntrySchema: Schema<BatchGetAssetPropertyValueSkippedEntry> =
  s.object<BatchGetAssetPropertyValueSkippedEntry>(
    {
      entryId: s.string(),
      completionStatus: completionStatusBatchGetAssetPropertyValueSkippedEntrySchema,
      errorInfo: s.optional(s.lazy(() => batchGetAssetPropertyValueErrorInfoSchema)),
    },
    { additionalProperties: s.json() },
  );
