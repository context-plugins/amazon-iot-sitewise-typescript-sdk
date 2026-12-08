import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  assetModelPropertyPathSegmentSchema,
  type AssetModelPropertyPathSegment,
} from "./asset-model-property-path-segment.js";

export type VariableValue = {
  /**
   * The ID of the property to use as the variable. You can use the property name if it's from the
   * same asset model. If the property has an external ID, you can specify externalId: followed by
   * the external ID. For more information, see Using external IDs in the IoT SiteWise User Guide.
   */
  propertyId?: string;
  /**
   * The ID of the hierarchy to query for the property ID. You can use the hierarchy's name instead
   * of the hierarchy's ID. If the hierarchy has an external ID, you can specify externalId:
   * followed by the external ID. For more information, see Using external IDs in the IoT SiteWise
   * User Guide. You use a hierarchy ID instead of a model ID because you can have several
   * hierarchies using the same model and therefore the same propertyId. For example, you might have
   * separately grouped assets that come from the same asset model. For more information, see Asset
   * hierarchies in the IoT SiteWise User Guide.
   */
  hierarchyId?: string;
  /** The path of the property. */
  propertyPath?: AssetModelPropertyPathSegment[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const variableValueSchema: Schema<VariableValue> = s.object<VariableValue>(
  {
    propertyId: s.optional(s.string()),
    hierarchyId: s.optional(s.string()),
    propertyPath: s.optional(s.array(s.lazy(() => assetModelPropertyPathSegmentSchema))),
  },
  { additionalProperties: s.json() },
);
