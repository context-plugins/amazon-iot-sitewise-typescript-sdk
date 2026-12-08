import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  assetModelCompositeModelSummarySchema,
  type AssetModelCompositeModelSummary,
} from "./asset-model-composite-model-summary.js";

export type ListAssetModelCompositeModelsResponse = {
  /** A list that summarizes each composite model. */
  assetModelCompositeModelSummaries: AssetModelCompositeModelSummary[];
  /** The token for the next set of results, or null if there are no additional results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAssetModelCompositeModelsResponseSchema: Schema<ListAssetModelCompositeModelsResponse> =
  s.object<ListAssetModelCompositeModelsResponse>(
    {
      assetModelCompositeModelSummaries: s.array(s.lazy(() => assetModelCompositeModelSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
