import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { assetBindingValueFilterSchema, type AssetBindingValueFilter } from "./asset-binding-value-filter.js";
import {
  assetModelBindingValueFilterSchema,
  type AssetModelBindingValueFilter,
} from "./asset-model-binding-value-filter.js";
import {
  assetModelPropertyBindingValueFilterSchema,
  type AssetModelPropertyBindingValueFilter,
} from "./asset-model-property-binding-value-filter.js";
import {
  assetPropertyBindingValueFilterSchema,
  type AssetPropertyBindingValueFilter,
} from "./asset-property-binding-value-filter.js";

export type DataBindingValueFilter = {
  asset?: AssetBindingValueFilter;
  assetModel?: AssetModelBindingValueFilter;
  assetProperty?: AssetPropertyBindingValueFilter;
  assetModelProperty?: AssetModelPropertyBindingValueFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataBindingValueFilterSchema: Schema<DataBindingValueFilter> = s.object<DataBindingValueFilter>(
  {
    asset: s.optional(s.lazy(() => assetBindingValueFilterSchema)),
    assetModel: s.optional(s.lazy(() => assetModelBindingValueFilterSchema)),
    assetProperty: s.optional(s.lazy(() => assetPropertyBindingValueFilterSchema)),
    assetModelProperty: s.optional(s.lazy(() => assetModelPropertyBindingValueFilterSchema)),
  },
  { additionalProperties: s.json() },
);
