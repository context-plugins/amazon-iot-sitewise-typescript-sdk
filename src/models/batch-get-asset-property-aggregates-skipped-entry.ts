import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  batchGetAssetPropertyAggregatesErrorInfoSchema,
  type BatchGetAssetPropertyAggregatesErrorInfo,
} from "./batch-get-asset-property-aggregates-error-info.js";
import { completionStatusSchema, type CompletionStatus } from "./completion-status.js";

export type BatchGetAssetPropertyAggregatesSkippedEntry = {
  /** The ID of the entry. */
  entryId: string;
  /**
   * The completion status of each entry that is associated with the BatchGetAssetPropertyAggregates
   * API.
   */
  completionStatus: CompletionStatus;
  errorInfo?: BatchGetAssetPropertyAggregatesErrorInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetAssetPropertyAggregatesSkippedEntrySchema: Schema<BatchGetAssetPropertyAggregatesSkippedEntry> =
  s.object<BatchGetAssetPropertyAggregatesSkippedEntry>(
    {
      entryId: s.string(),
      completionStatus: completionStatusSchema,
      errorInfo: s.optional(s.lazy(() => batchGetAssetPropertyAggregatesErrorInfoSchema)),
    },
    { additionalProperties: s.json() },
  );
