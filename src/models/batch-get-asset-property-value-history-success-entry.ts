import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { assetPropertyValueSchema, type AssetPropertyValue } from "./asset-property-value.js";

export type BatchGetAssetPropertyValueHistorySuccessEntry = {
  /** The ID of the entry. */
  entryId: string;
  /** The requested historical values for the specified asset property. */
  assetPropertyValueHistory: AssetPropertyValue[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetAssetPropertyValueHistorySuccessEntrySchema: Schema<BatchGetAssetPropertyValueHistorySuccessEntry> =
  s.object<BatchGetAssetPropertyValueHistorySuccessEntry>(
    {
      entryId: s.string(),
      assetPropertyValueHistory: s.array(s.lazy(() => assetPropertyValueSchema)),
    },
    { additionalProperties: s.json() },
  );
