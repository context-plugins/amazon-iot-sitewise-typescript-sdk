import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The completion status of each entry that is associated with the BatchGetAssetPropertyValueHistory
 * API.
 */
export const CompletionStatusBatchGetAssetPropertyValueHistorySkippedEntry = {
  Success: "SUCCESS",
  Error: "ERROR",
} as const;
export type CompletionStatusBatchGetAssetPropertyValueHistorySkippedEntry =
  | (typeof CompletionStatusBatchGetAssetPropertyValueHistorySkippedEntry)[keyof typeof CompletionStatusBatchGetAssetPropertyValueHistorySkippedEntry]
  | (string & {});

export const completionStatusBatchGetAssetPropertyValueHistorySkippedEntrySchema: EnumSchema<CompletionStatusBatchGetAssetPropertyValueHistorySkippedEntry> =
  s.enumOf<CompletionStatusBatchGetAssetPropertyValueHistorySkippedEntry>(
    CompletionStatusBatchGetAssetPropertyValueHistorySkippedEntry,
  );
