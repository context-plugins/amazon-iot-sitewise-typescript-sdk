import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AssetPropertyBindingValue = {
  /**
   * The ID of the asset containing the property. This identifies the specific asset instance's
   * property value used in the computation model.
   */
  assetId: string;
  /**
   * The ID of the property within the asset. This identifies the specific property's value used in
   * the computation model.
   */
  propertyId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assetPropertyBindingValueSchema: Schema<AssetPropertyBindingValue> =
  s.object<AssetPropertyBindingValue>(
    {
      assetId: s.string(),
      propertyId: s.string(),
    },
    { additionalProperties: s.json() },
  );
