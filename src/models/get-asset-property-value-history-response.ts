import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { assetPropertyValueSchema, type AssetPropertyValue } from "./asset-property-value.js";

export type GetAssetPropertyValueHistoryResponse = {
  /** The asset property's value history. */
  assetPropertyValueHistory: AssetPropertyValue[];
  /** The token for the next set of results, or null if there are no additional results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAssetPropertyValueHistoryResponseSchema: Schema<GetAssetPropertyValueHistoryResponse> =
  s.object<GetAssetPropertyValueHistoryResponse>(
    {
      assetPropertyValueHistory: s.array(s.lazy(() => assetPropertyValueSchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
