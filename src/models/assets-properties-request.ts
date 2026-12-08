import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  propertyNotificationStateSchema,
  type PropertyNotificationState,
} from "./property-notification-state.js";

export type AssetsPropertiesRequest = {
  /**
   * The alias that identifies the property, such as an OPC-UA server data stream path (for example,
   * /company/windfarm/3/turbine/7/temperature). For more information, see Mapping industrial data
   * streams to asset properties in the IoT SiteWise User Guide. If you omit this parameter, the
   * alias is removed from the property.
   */
  propertyAlias?: string;
  /**
   * The MQTT notification state (enabled or disabled) for this asset property. When the
   * notification state is enabled, IoT SiteWise publishes property value updates to a unique MQTT
   * topic. For more information, see Interacting with other services in the IoT SiteWise User
   * Guide. If you omit this parameter, the notification state is set to DISABLED.
   */
  propertyNotificationState?: PropertyNotificationState;
  /**
   * A unique case-sensitive identifier that you can provide to ensure the idempotency of the
   * request. Don't reuse this client token if a new idempotent request is required.
   */
  clientToken?: string;
  /**
   * The unit of measure (such as Newtons or RPM) of the asset property. If you don't specify a
   * value for this parameter, the service uses the value of the assetModelProperty in the asset
   * model.
   */
  propertyUnit?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assetsPropertiesRequestSchema: Schema<AssetsPropertiesRequest> =
  s.object<AssetsPropertiesRequest>(
    {
      propertyAlias: s.optional(s.string()),
      propertyNotificationState: s.optional(s.lazy(() => propertyNotificationStateSchema)),
      clientToken: s.optional(s.string()),
      propertyUnit: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
