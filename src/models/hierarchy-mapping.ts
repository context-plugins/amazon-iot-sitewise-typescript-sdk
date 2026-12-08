import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type HierarchyMapping = {
  /** The ID of the hierarchy in the asset model where the interface is applied. */
  assetModelHierarchyId: string;
  /** The ID of the hierarchy in the interface asset model. */
  interfaceAssetModelHierarchyId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hierarchyMappingSchema: Schema<HierarchyMapping> = s.object<HierarchyMapping>(
  {
    assetModelHierarchyId: s.string(),
    interfaceAssetModelHierarchyId: s.string(),
  },
  { additionalProperties: s.json() },
);
