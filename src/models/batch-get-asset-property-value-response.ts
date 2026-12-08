import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  batchGetAssetPropertyValueErrorEntrySchema,
  type BatchGetAssetPropertyValueErrorEntry,
} from "./batch-get-asset-property-value-error-entry.js";
import {
  batchGetAssetPropertyValueSkippedEntrySchema,
  type BatchGetAssetPropertyValueSkippedEntry,
} from "./batch-get-asset-property-value-skipped-entry.js";
import {
  batchGetAssetPropertyValueSuccessEntrySchema,
  type BatchGetAssetPropertyValueSuccessEntry,
} from "./batch-get-asset-property-value-success-entry.js";

export type BatchGetAssetPropertyValueResponse = {
  /**
   * A list of the errors (if any) associated with the batch request. Each error entry contains the
   * entryId of the entry that failed.
   */
  errorEntries: BatchGetAssetPropertyValueErrorEntry[];
  /**
   * A list of entries that were processed successfully by this batch request. Each success entry
   * contains the entryId of the entry that succeeded and the latest query result.
   */
  successEntries: BatchGetAssetPropertyValueSuccessEntry[];
  /**
   * A list of entries that were not processed by this batch request. because these entries had been
   * completely processed by previous paginated requests. Each skipped entry contains the entryId of
   * the entry that skipped.
   */
  skippedEntries: BatchGetAssetPropertyValueSkippedEntry[];
  /** The token for the next set of results, or null if there are no additional results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetAssetPropertyValueResponseSchema: Schema<BatchGetAssetPropertyValueResponse> =
  s.object<BatchGetAssetPropertyValueResponse>(
    {
      errorEntries: s.array(s.lazy(() => batchGetAssetPropertyValueErrorEntrySchema)),
      successEntries: s.array(s.lazy(() => batchGetAssetPropertyValueSuccessEntrySchema)),
      skippedEntries: s.array(s.lazy(() => batchGetAssetPropertyValueSkippedEntrySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
