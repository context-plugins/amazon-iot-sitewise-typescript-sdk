import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  batchGetAssetPropertyValueHistoryErrorInfoSchema,
  type BatchGetAssetPropertyValueHistoryErrorInfo,
} from "./batch-get-asset-property-value-history-error-info.js";
import {
  completionStatusBatchGetAssetPropertyValueHistorySkippedEntrySchema,
  type CompletionStatusBatchGetAssetPropertyValueHistorySkippedEntry,
} from "./completion-status-batch-get-asset-property-value-history-skipped-entry.js";

export type BatchGetAssetPropertyValueHistorySkippedEntry = {
  /** The ID of the entry. */
  entryId: string;
  /**
   * The completion status of each entry that is associated with the
   * BatchGetAssetPropertyValueHistory API.
   */
  completionStatus: CompletionStatusBatchGetAssetPropertyValueHistorySkippedEntry;
  errorInfo?: BatchGetAssetPropertyValueHistoryErrorInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetAssetPropertyValueHistorySkippedEntrySchema: Schema<BatchGetAssetPropertyValueHistorySkippedEntry> =
  s.object<BatchGetAssetPropertyValueHistorySkippedEntry>(
    {
      entryId: s.string(),
      completionStatus: completionStatusBatchGetAssetPropertyValueHistorySkippedEntrySchema,
      errorInfo: s.optional(s.lazy(() => batchGetAssetPropertyValueHistoryErrorInfoSchema)),
    },
    { additionalProperties: s.json() },
  );
