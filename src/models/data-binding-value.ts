import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  assetModelPropertyBindingValueSchema,
  type AssetModelPropertyBindingValue,
} from "./asset-model-property-binding-value.js";
import {
  assetPropertyBindingValueSchema,
  type AssetPropertyBindingValue,
} from "./asset-property-binding-value.js";

export type DataBindingValue = {
  assetModelProperty?: AssetModelPropertyBindingValue;
  assetProperty?: AssetPropertyBindingValue;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataBindingValueSchema: Schema<DataBindingValue> = s.object<DataBindingValue>(
  {
    assetModelProperty: s.optional(s.lazy(() => assetModelPropertyBindingValueSchema)),
    assetProperty: s.optional(s.lazy(() => assetPropertyBindingValueSchema)),
  },
  { additionalProperties: s.json() },
);
