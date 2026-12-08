import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { assetPropertyValueSchema, type AssetPropertyValue } from "./asset-property-value.js";

export type BatchGetAssetPropertyValueSuccessEntry = {
  /** The ID of the entry. */
  entryId: string;
  assetPropertyValue?: AssetPropertyValue;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetAssetPropertyValueSuccessEntrySchema: Schema<BatchGetAssetPropertyValueSuccessEntry> =
  s.object<BatchGetAssetPropertyValueSuccessEntry>(
    {
      entryId: s.string(),
      assetPropertyValue: s.optional(s.lazy(() => assetPropertyValueSchema)),
    },
    { additionalProperties: s.json() },
  );
