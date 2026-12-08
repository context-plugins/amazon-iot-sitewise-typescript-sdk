import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { assetSummarySchema, type AssetSummary } from "./asset-summary.js";

export type ListAssetsResponse = {
  /** A list that summarizes each asset. */
  assetSummaries: AssetSummary[];
  /** The token for the next set of results, or null if there are no additional results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAssetsResponseSchema: Schema<ListAssetsResponse> = s.object<ListAssetsResponse>(
  {
    assetSummaries: s.array(s.lazy(() => assetSummarySchema)),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
