import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  batchGetAssetPropertyValueHistoryErrorEntrySchema,
  type BatchGetAssetPropertyValueHistoryErrorEntry,
} from "./batch-get-asset-property-value-history-error-entry.js";
import {
  batchGetAssetPropertyValueHistorySkippedEntrySchema,
  type BatchGetAssetPropertyValueHistorySkippedEntry,
} from "./batch-get-asset-property-value-history-skipped-entry.js";
import {
  batchGetAssetPropertyValueHistorySuccessEntrySchema,
  type BatchGetAssetPropertyValueHistorySuccessEntry,
} from "./batch-get-asset-property-value-history-success-entry.js";

export type BatchGetAssetPropertyValueHistoryResponse = {
  /**
   * A list of the errors (if any) associated with the batch request. Each error entry contains the
   * entryId of the entry that failed.
   */
  errorEntries: BatchGetAssetPropertyValueHistoryErrorEntry[];
  /**
   * A list of entries that were processed successfully by this batch request. Each success entry
   * contains the entryId of the entry that succeeded and the latest query result.
   */
  successEntries: BatchGetAssetPropertyValueHistorySuccessEntry[];
  /**
   * A list of entries that were not processed by this batch request. because these entries had been
   * completely processed by previous paginated requests. Each skipped entry contains the entryId of
   * the entry that skipped.
   */
  skippedEntries: BatchGetAssetPropertyValueHistorySkippedEntry[];
  /** The token for the next set of results, or null if there are no additional results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetAssetPropertyValueHistoryResponseSchema: Schema<BatchGetAssetPropertyValueHistoryResponse> =
  s.object<BatchGetAssetPropertyValueHistoryResponse>(
    {
      errorEntries: s.array(s.lazy(() => batchGetAssetPropertyValueHistoryErrorEntrySchema)),
      successEntries: s.array(s.lazy(() => batchGetAssetPropertyValueHistorySuccessEntrySchema)),
      skippedEntries: s.array(s.lazy(() => batchGetAssetPropertyValueHistorySkippedEntrySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
