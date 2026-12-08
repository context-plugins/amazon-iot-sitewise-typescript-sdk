import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The completion status of each entry that is associated with the BatchGetAssetPropertyAggregates
 * API.
 */
export const CompletionStatus = {
  Success: "SUCCESS",
  Error: "ERROR",
} as const;
export type CompletionStatus = (typeof CompletionStatus)[keyof typeof CompletionStatus] | (string & {});

export const completionStatusSchema: EnumSchema<CompletionStatus> =
  s.enumOf<CompletionStatus>(CompletionStatus);
