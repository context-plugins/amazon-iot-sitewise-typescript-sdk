import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AssetModelPropertyBindingValue = {
  /** The ID of the asset model, in UUID format. */
  assetModelId: string;
  /** The ID of the asset model property used in data binding value. */
  propertyId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assetModelPropertyBindingValueSchema: Schema<AssetModelPropertyBindingValue> =
  s.object<AssetModelPropertyBindingValue>(
    {
      assetModelId: s.string(),
      propertyId: s.string(),
    },
    { additionalProperties: s.json() },
  );
