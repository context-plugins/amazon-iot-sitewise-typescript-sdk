import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { aggregatedValueSchema, type AggregatedValue } from "./aggregated-value.js";

export type BatchGetAssetPropertyAggregatesSuccessEntry = {
  /** The ID of the entry. */
  entryId: string;
  /**
   * The requested aggregated asset property values (for example, average, minimum, and maximum).
   */
  aggregatedValues: AggregatedValue[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetAssetPropertyAggregatesSuccessEntrySchema: Schema<BatchGetAssetPropertyAggregatesSuccessEntry> =
  s.object<BatchGetAssetPropertyAggregatesSuccessEntry>(
    {
      entryId: s.string(),
      aggregatedValues: s.array(s.lazy(() => aggregatedValueSchema)),
    },
    { additionalProperties: s.json() },
  );
