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

export type ComputationModelDataBindingValue = {
  assetModelProperty?: AssetModelPropertyBindingValue;
  assetProperty?: AssetPropertyBindingValue;
  /** Specifies a list of data binding value. */
  list?: ComputationModelDataBindingValue[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const computationModelDataBindingValueSchema: Schema<ComputationModelDataBindingValue> =
  s.object<ComputationModelDataBindingValue>(
    {
      assetModelProperty: s.optional(s.lazy(() => assetModelPropertyBindingValueSchema)),
      assetProperty: s.optional(s.lazy(() => assetPropertyBindingValueSchema)),
      list: s.optional(s.array(s.lazy(() => computationModelDataBindingValueSchema))),
    },
    { additionalProperties: s.json() },
  );
