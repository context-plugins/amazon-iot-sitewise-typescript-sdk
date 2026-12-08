import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  batchGetAssetPropertyAggregatesErrorEntrySchema,
  type BatchGetAssetPropertyAggregatesErrorEntry,
} from "./batch-get-asset-property-aggregates-error-entry.js";
import {
  batchGetAssetPropertyAggregatesSkippedEntrySchema,
  type BatchGetAssetPropertyAggregatesSkippedEntry,
} from "./batch-get-asset-property-aggregates-skipped-entry.js";
import {
  batchGetAssetPropertyAggregatesSuccessEntrySchema,
  type BatchGetAssetPropertyAggregatesSuccessEntry,
} from "./batch-get-asset-property-aggregates-success-entry.js";

export type BatchGetAssetPropertyAggregatesResponse = {
  /**
   * A list of the errors (if any) associated with the batch request. Each error entry contains the
   * entryId of the entry that failed.
   */
  errorEntries: BatchGetAssetPropertyAggregatesErrorEntry[];
  /**
   * A list of entries that were processed successfully by this batch request. Each success entry
   * contains the entryId of the entry that succeeded and the latest query result.
   */
  successEntries: BatchGetAssetPropertyAggregatesSuccessEntry[];
  /**
   * A list of entries that were not processed by this batch request. because these entries had been
   * completely processed by previous paginated requests. Each skipped entry contains the entryId of
   * the entry that skipped.
   */
  skippedEntries: BatchGetAssetPropertyAggregatesSkippedEntry[];
  /** The token for the next set of results, or null if there are no additional results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetAssetPropertyAggregatesResponseSchema: Schema<BatchGetAssetPropertyAggregatesResponse> =
  s.object<BatchGetAssetPropertyAggregatesResponse>(
    {
      errorEntries: s.array(s.lazy(() => batchGetAssetPropertyAggregatesErrorEntrySchema)),
      successEntries: s.array(s.lazy(() => batchGetAssetPropertyAggregatesSuccessEntrySchema)),
      skippedEntries: s.array(s.lazy(() => batchGetAssetPropertyAggregatesSkippedEntrySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
