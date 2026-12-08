import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { aggregatedValueSchema, type AggregatedValue } from "./aggregated-value.js";

export type GetAssetPropertyAggregatesResponse = {
  /** The requested aggregated values. */
  aggregatedValues: AggregatedValue[];
  /** The token for the next set of results, or null if there are no additional results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAssetPropertyAggregatesResponseSchema: Schema<GetAssetPropertyAggregatesResponse> =
  s.object<GetAssetPropertyAggregatesResponse>(
    {
      aggregatedValues: s.array(s.lazy(() => aggregatedValueSchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
