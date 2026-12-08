import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataBindingValueSchema, type DataBindingValue } from "./data-binding-value.js";

export type MatchedDataBinding = {
  value: DataBindingValue;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const matchedDataBindingSchema: Schema<MatchedDataBinding> = s.object<MatchedDataBinding>(
  {
    value: dataBindingValueSchema,
  },
  { additionalProperties: s.json() },
);
