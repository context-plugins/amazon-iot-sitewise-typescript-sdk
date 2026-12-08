import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InterfaceSummary = {
  /** The ID of the interface asset model that contains this property. */
  interfaceAssetModelId: string;
  /** The ID of the property in the interface asset model that corresponds to this property. */
  interfaceAssetModelPropertyId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const interfaceSummarySchema: Schema<InterfaceSummary> = s.object<InterfaceSummary>(
  {
    interfaceAssetModelId: s.string(),
    interfaceAssetModelPropertyId: s.string(),
  },
  { additionalProperties: s.json() },
);
