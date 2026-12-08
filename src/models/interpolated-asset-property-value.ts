import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { timeInNanosSchema, type TimeInNanos } from "./time-in-nanos.js";
import { variantSchema, type Variant } from "./variant.js";

export type InterpolatedAssetPropertyValue = {
  timestamp: TimeInNanos;
  value: Variant;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const interpolatedAssetPropertyValueSchema: Schema<InterpolatedAssetPropertyValue> =
  s.object<InterpolatedAssetPropertyValue>(
    {
      timestamp: timeInNanosSchema,
      value: variantSchema,
    },
    { additionalProperties: s.json() },
  );
