import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The completion status of each entry that is associated with the BatchGetAssetPropertyValue
 * request.
 */
export const CompletionStatusBatchGetAssetPropertyValueSkippedEntry = {
  Success: "SUCCESS",
  Error: "ERROR",
} as const;
export type CompletionStatusBatchGetAssetPropertyValueSkippedEntry =
  | (typeof CompletionStatusBatchGetAssetPropertyValueSkippedEntry)[keyof typeof CompletionStatusBatchGetAssetPropertyValueSkippedEntry]
  | (string & {});

export const completionStatusBatchGetAssetPropertyValueSkippedEntrySchema: EnumSchema<CompletionStatusBatchGetAssetPropertyValueSkippedEntry> =
  s.enumOf<CompletionStatusBatchGetAssetPropertyValueSkippedEntry>(
    CompletionStatusBatchGetAssetPropertyValueSkippedEntry,
  );
