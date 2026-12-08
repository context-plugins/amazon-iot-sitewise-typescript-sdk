import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  qualityAssetPropertyValueSchema,
  type QualityAssetPropertyValue,
} from "./quality-asset-property-value.js";
import { timeInNanosSchema, type TimeInNanos } from "./time-in-nanos.js";
import { variantSchema, type Variant } from "./variant.js";

export type AssetPropertyValue = {
  value: Variant;
  timestamp: TimeInNanos;
  /** The quality of the asset property value. */
  quality?: QualityAssetPropertyValue;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assetPropertyValueSchema: Schema<AssetPropertyValue> = s.object<AssetPropertyValue>(
  {
    value: variantSchema,
    timestamp: timeInNanosSchema,
    quality: s.optional(s.lazy(() => qualityAssetPropertyValueSchema)),
  },
  { additionalProperties: s.json() },
);
