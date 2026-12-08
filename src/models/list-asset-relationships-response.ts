import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  assetRelationshipSummarySchema,
  type AssetRelationshipSummary,
} from "./asset-relationship-summary.js";

export type ListAssetRelationshipsResponse = {
  /** A list that summarizes each asset relationship. */
  assetRelationshipSummaries: AssetRelationshipSummary[];
  /** The token for the next set of results, or null if there are no additional results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAssetRelationshipsResponseSchema: Schema<ListAssetRelationshipsResponse> =
  s.object<ListAssetRelationshipsResponse>(
    {
      assetRelationshipSummaries: s.array(s.lazy(() => assetRelationshipSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
