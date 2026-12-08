import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The quality of the asset property value. */
export const QualityAssetPropertyValue = {
  Good: "GOOD",
  Bad: "BAD",
  Uncertain: "UNCERTAIN",
} as const;
export type QualityAssetPropertyValue =
  | (typeof QualityAssetPropertyValue)[keyof typeof QualityAssetPropertyValue]
  | (string & {});

export const qualityAssetPropertyValueSchema: EnumSchema<QualityAssetPropertyValue> =
  s.enumOf<QualityAssetPropertyValue>(QualityAssetPropertyValue);
