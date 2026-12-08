import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  assetPropertyPathSegmentSchema,
  type AssetPropertyPathSegment,
} from "./asset-property-path-segment.js";
import { dataTypePropertySchema, type DataTypeProperty } from "./data-type-property.js";
import { propertyNotificationSchema, type PropertyNotification } from "./property-notification.js";
import { propertyTypeSchema, type PropertyType } from "./property-type.js";

export type Property = {
  /** The ID of the asset property. */
  id: string;
  /**
   * The external ID of the asset property. For more information, see Using external IDs in the IoT
   * SiteWise User Guide.
   */
  externalId?: string;
  /** The name of the property. */
  name: string;
  /**
   * The alias that identifies the property, such as an OPC-UA server data stream path (for example,
   * /company/windfarm/3/turbine/7/temperature). For more information, see Mapping industrial data
   * streams to asset properties in the IoT SiteWise User Guide.
   */
  alias?: string;
  notification?: PropertyNotification;
  /** The property data type. */
  dataType: DataTypeProperty;
  /** The unit (such as Newtons or RPM) of the asset property. */
  unit?: string;
  type?: PropertyType;
  /** The structured path to the property from the root of the asset. */
  path?: AssetPropertyPathSegment[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const propertySchema: Schema<Property> = s.object<Property>(
  {
    id: s.string(),
    externalId: s.optional(s.string()),
    name: s.string(),
    alias: s.optional(s.string()),
    notification: s.optional(s.lazy(() => propertyNotificationSchema)),
    dataType: dataTypePropertySchema,
    unit: s.optional(s.string()),
    type: s.optional(s.lazy(() => propertyTypeSchema)),
    path: s.optional(s.array(s.lazy(() => assetPropertyPathSegmentSchema))),
  },
  { additionalProperties: s.json() },
);
