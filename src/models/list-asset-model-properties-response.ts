import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  assetModelPropertySummarySchema,
  type AssetModelPropertySummary,
} from "./asset-model-property-summary.js";

export type ListAssetModelPropertiesResponse = {
  /** A list that summarizes the properties associated with the specified asset model. */
  assetModelPropertySummaries: AssetModelPropertySummary[];
  /** The token for the next set of results, or null if there are no additional results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAssetModelPropertiesResponseSchema: Schema<ListAssetModelPropertiesResponse> =
  s.object<ListAssetModelPropertiesResponse>(
    {
      assetModelPropertySummaries: s.array(s.lazy(() => assetModelPropertySummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
