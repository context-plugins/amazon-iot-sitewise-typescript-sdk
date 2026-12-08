import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  assetModelPropertyPathSegmentSchema,
  type AssetModelPropertyPathSegment,
} from "./asset-model-property-path-segment.js";
import {
  dataTypeAssetModelPropertySummarySchema,
  type DataTypeAssetModelPropertySummary,
} from "./data-type-asset-model-property-summary.js";
import { interfaceSummarySchema, type InterfaceSummary } from "./interface-summary.js";
import { propertyTypeSchema, type PropertyType } from "./property-type.js";

export type AssetModelPropertySummary = {
  /** The ID of the property. */
  id?: string;
  /**
   * The external ID of the property. For more information, see Using external IDs in the IoT
   * SiteWise User Guide.
   */
  externalId?: string;
  /** The name of the property. */
  name: string;
  /** The data type of the property. */
  dataType: DataTypeAssetModelPropertySummary;
  /**
   * The data type of the structure for this property. This parameter exists on properties that have
   * the STRUCT data type.
   */
  dataTypeSpec?: string;
  /** The unit (such as Newtons or RPM) of the property. */
  unit?: string;
  type: PropertyType;
  /** The ID of the composite model that contains the asset model property. */
  assetModelCompositeModelId?: string;
  /** The structured path to the property from the root of the asset model. */
  path?: AssetModelPropertyPathSegment[];
  /**
   * A list of interface summaries that describe which interfaces this property belongs to,
   * including the interface asset model ID and the corresponding property ID in the interface.
   */
  interfaceSummaries?: InterfaceSummary[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assetModelPropertySummarySchema: Schema<AssetModelPropertySummary> =
  s.object<AssetModelPropertySummary>(
    {
      id: s.optional(s.string()),
      externalId: s.optional(s.string()),
      name: s.string(),
      dataType: dataTypeAssetModelPropertySummarySchema,
      dataTypeSpec: s.optional(s.string()),
      unit: s.optional(s.string()),
      type: propertyTypeSchema,
      assetModelCompositeModelId: s.optional(s.string()),
      path: s.optional(s.array(s.lazy(() => assetModelPropertyPathSegmentSchema))),
      interfaceSummaries: s.optional(s.array(s.lazy(() => interfaceSummarySchema))),
    },
    { additionalProperties: s.json() },
  );
