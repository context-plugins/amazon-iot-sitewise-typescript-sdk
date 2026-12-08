import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { propertySchema, type Property } from "./property.js";

export type CompositeModelProperty = {
  /** The name of the property. */
  name: string;
  /** The type of the composite model that defines this property. */
  type: string;
  assetProperty: Property;
  /** The ID of the composite model that contains the property. */
  id?: string;
  /**
   * The external ID of the composite model that contains the property. For more information, see
   * Using external IDs in the IoT SiteWise User Guide.
   */
  externalId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const compositeModelPropertySchema: Schema<CompositeModelProperty> = s.object<CompositeModelProperty>(
  {
    name: s.string(),
    type: s.string(),
    assetProperty: propertySchema,
    id: s.optional(s.string()),
    externalId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
