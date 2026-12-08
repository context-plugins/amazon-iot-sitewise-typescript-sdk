import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  assetPropertyPathSegmentSchema,
  type AssetPropertyPathSegment,
} from "./asset-property-path-segment.js";
import { dataTypeAssetPropertySchema, type DataTypeAssetProperty } from "./data-type-asset-property.js";
import {
  propertyNotificationAwsIoTSiteWiseCompositeModelsApiSchema,
  type PropertyNotificationAwsIoTSiteWiseCompositeModelsApi,
} from "./property-notification-aws-io-tsite-wise-composite-models-api.js";

export type AssetPropertyAwsIoTSiteWiseCompositeModelsApi = {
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
  notification?: PropertyNotificationAwsIoTSiteWiseCompositeModelsApi;
  /** The data type of the asset property. */
  dataType: DataTypeAssetProperty;
  /**
   * The data type of the structure for this property. This parameter exists on properties that have
   * the STRUCT data type.
   */
  dataTypeSpec?: string;
  /** The unit (such as Newtons or RPM) of the asset property. */
  unit?: string;
  /** The structured path to the property from the root of the asset. */
  path?: AssetPropertyPathSegment[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assetPropertyAwsIoTSiteWiseCompositeModelsApiSchema: Schema<AssetPropertyAwsIoTSiteWiseCompositeModelsApi> =
  s.object<AssetPropertyAwsIoTSiteWiseCompositeModelsApi>(
    {
      id: s.string(),
      externalId: s.optional(s.string()),
      name: s.string(),
      alias: s.optional(s.string()),
      notification: s.optional(s.lazy(() => propertyNotificationAwsIoTSiteWiseCompositeModelsApiSchema)),
      dataType: dataTypeAssetPropertySchema,
      dataTypeSpec: s.optional(s.string()),
      unit: s.optional(s.string()),
      path: s.optional(s.array(s.lazy(() => assetPropertyPathSegmentSchema))),
    },
    { additionalProperties: s.json() },
  );
