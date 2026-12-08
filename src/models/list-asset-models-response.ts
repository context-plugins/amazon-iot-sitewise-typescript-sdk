import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { assetModelSummarySchema, type AssetModelSummary } from "./asset-model-summary.js";

export type ListAssetModelsResponse = {
  /** A list that summarizes each asset model. */
  assetModelSummaries: AssetModelSummary[];
  /** The token for the next set of results, or null if there are no additional results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAssetModelsResponseSchema: Schema<ListAssetModelsResponse> =
  s.object<ListAssetModelsResponse>(
    {
      assetModelSummaries: s.array(s.lazy(() => assetModelSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
