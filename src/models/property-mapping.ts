import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PropertyMapping = {
  /** The ID of the property in the asset model where the interface is applied. */
  assetModelPropertyId: string;
  /** The ID of the property in the interface asset model. */
  interfaceAssetModelPropertyId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const propertyMappingSchema: Schema<PropertyMapping> = s.object<PropertyMapping>(
  {
    assetModelPropertyId: s.string(),
    interfaceAssetModelPropertyId: s.string(),
  },
  { additionalProperties: s.json() },
);
