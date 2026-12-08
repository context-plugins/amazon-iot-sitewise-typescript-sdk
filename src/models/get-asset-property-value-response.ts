import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { assetPropertyValueSchema, type AssetPropertyValue } from "./asset-property-value.js";

export type GetAssetPropertyValueResponse = {
  propertyValue?: AssetPropertyValue;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAssetPropertyValueResponseSchema: Schema<GetAssetPropertyValueResponse> =
  s.object<GetAssetPropertyValueResponse>(
    {
      propertyValue: s.optional(s.lazy(() => assetPropertyValueSchema)),
    },
    { additionalProperties: s.json() },
  );
