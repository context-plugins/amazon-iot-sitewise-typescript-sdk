import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { propertyValueNullValueSchema, type PropertyValueNullValue } from "./property-value-null-value.js";

export type Variant = {
  /**
   * Asset property data of type string (sequence of characters). The allowed pattern:
   * "^$|[^\u0000-\u001F\u007F]+". The max length is 1024.
   */
  stringValue?: string;
  /** Asset property data of type integer (whole number). */
  integerValue?: number;
  /**
   * Asset property data of type double (floating point number). The min value is -10^10. The max
   * value is 10^10. Double.NaN is allowed.
   */
  doubleValue?: number;
  /** Asset property data of type Boolean (true or false). */
  booleanValue?: boolean;
  nullValue?: PropertyValueNullValue;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const variantSchema: Schema<Variant> = s.object<Variant>(
  {
    stringValue: s.optional(s.string()),
    integerValue: s.optional(s.int()),
    doubleValue: s.optional(s.float64()),
    booleanValue: s.optional(s.boolean()),
    nullValue: s.optional(s.lazy(() => propertyValueNullValueSchema)),
  },
  { additionalProperties: s.json() },
);
