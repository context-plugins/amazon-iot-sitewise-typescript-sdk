import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  assetPropertyPathSegmentSchema,
  type AssetPropertyPathSegment,
} from "./asset-property-path-segment.js";
import { propertyNotificationSchema, type PropertyNotification } from "./property-notification.js";

export type AssetPropertySummary = {
  /** The ID of the property. */
  id: string;
  /**
   * The external ID of the property. For more information, see Using external IDs in the IoT
   * SiteWise User Guide.
   */
  externalId?: string;
  /**
   * The alias that identifies the property, such as an OPC-UA server data stream path (for example,
   * /company/windfarm/3/turbine/7/temperature). For more information, see Mapping industrial data
   * streams to asset properties in the IoT SiteWise User Guide.
   */
  alias?: string;
  /** The unit of measure (such as Newtons or RPM) of the asset property. */
  unit?: string;
  notification?: PropertyNotification;
  /** The ID of the composite model that contains the asset property. */
  assetCompositeModelId?: string;
  /** The structured path to the property from the root of the asset. */
  path?: AssetPropertyPathSegment[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assetPropertySummarySchema: Schema<AssetPropertySummary> = s.object<AssetPropertySummary>(
  {
    id: s.string(),
    externalId: s.optional(s.string()),
    alias: s.optional(s.string()),
    unit: s.optional(s.string()),
    notification: s.optional(s.lazy(() => propertyNotificationSchema)),
    assetCompositeModelId: s.optional(s.string()),
    path: s.optional(s.array(s.lazy(() => assetPropertyPathSegmentSchema))),
  },
  { additionalProperties: s.json() },
);
