import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { valueTypeSchema, type ValueType } from "./value-type.js";

export type PropertyValueNullValue = {
  /** The type of null asset property data. */
  valueType: ValueType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const propertyValueNullValueSchema: Schema<PropertyValueNullValue> = s.object<PropertyValueNullValue>(
  {
    valueType: valueTypeSchema,
  },
  { additionalProperties: s.json() },
);
