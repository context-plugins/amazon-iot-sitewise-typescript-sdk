import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AssetModelPropertyBindingValueFilter = {
  /**
   * The ID of the asset model containing the filter property. This identifies the specific asset
   * model that contains the property of interest.
   */
  assetModelId: string;
  /**
   * The ID of the property within the asset model to filter by. Only data bindings referencing this
   * specific property of the specified asset model are matched.
   */
  propertyId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assetModelPropertyBindingValueFilterSchema: Schema<AssetModelPropertyBindingValueFilter> =
  s.object<AssetModelPropertyBindingValueFilter>(
    {
      assetModelId: s.string(),
      propertyId: s.string(),
    },
    { additionalProperties: s.json() },
  );
