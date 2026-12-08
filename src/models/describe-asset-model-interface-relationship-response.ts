import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { hierarchyMappingSchema, type HierarchyMapping } from "./hierarchy-mapping.js";
import { propertyMappingSchema, type PropertyMapping } from "./property-mapping.js";

export type DescribeAssetModelInterfaceRelationshipResponse = {
  /** The ID of the asset model. */
  assetModelId: string;
  /** The ID of the interface asset model. */
  interfaceAssetModelId: string;
  /**
   * A list of property mappings between the interface asset model and the asset model where the
   * interface is applied.
   */
  propertyMappings: PropertyMapping[];
  /**
   * A list of hierarchy mappings between the interface asset model and the asset model where the
   * interface is applied.
   */
  hierarchyMappings: HierarchyMapping[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeAssetModelInterfaceRelationshipResponseSchema: Schema<DescribeAssetModelInterfaceRelationshipResponse> =
  s.object<DescribeAssetModelInterfaceRelationshipResponse>(
    {
      assetModelId: s.string(),
      interfaceAssetModelId: s.string(),
      propertyMappings: s.array(s.lazy(() => propertyMappingSchema)),
      hierarchyMappings: s.array(s.lazy(() => hierarchyMappingSchema)),
    },
    { additionalProperties: s.json() },
  );
