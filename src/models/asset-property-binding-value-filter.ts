import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AssetPropertyBindingValueFilter = {
  /**
   * The ID of the asset containing the property to filter by. This identifies the specific asset
   * instance containing the property of interest.
   */
  assetId: string;
  /**
   * The ID of the property within the asset to filter by. Only data bindings referencing this
   * specific property of the specified asset are matched.
   */
  propertyId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assetPropertyBindingValueFilterSchema: Schema<AssetPropertyBindingValueFilter> =
  s.object<AssetPropertyBindingValueFilter>(
    {
      assetId: s.string(),
      propertyId: s.string(),
    },
    { additionalProperties: s.json() },
  );
