import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { associatedAssetsSummarySchema, type AssociatedAssetsSummary } from "./associated-assets-summary.js";

export type ListAssociatedAssetsResponse = {
  /** A list that summarizes the associated assets. */
  assetSummaries: AssociatedAssetsSummary[];
  /** The token for the next set of results, or null if there are no additional results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAssociatedAssetsResponseSchema: Schema<ListAssociatedAssetsResponse> =
  s.object<ListAssociatedAssetsResponse>(
    {
      assetSummaries: s.array(s.lazy(() => associatedAssetsSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
