import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { assetPropertySummarySchema, type AssetPropertySummary } from "./asset-property-summary.js";

export type ListAssetPropertiesResponse = {
  /** A list that summarizes the properties associated with the specified asset. */
  assetPropertySummaries: AssetPropertySummary[];
  /** The token for the next set of results, or null if there are no additional results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAssetPropertiesResponseSchema: Schema<ListAssetPropertiesResponse> =
  s.object<ListAssetPropertiesResponse>(
    {
      assetPropertySummaries: s.array(s.lazy(() => assetPropertySummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
