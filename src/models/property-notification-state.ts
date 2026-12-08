import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The MQTT notification state (enabled or disabled) for this asset property. When the notification
 * state is enabled, IoT SiteWise publishes property value updates to a unique MQTT topic. For more
 * information, see Interacting with other services in the IoT SiteWise User Guide. If you omit this
 * parameter, the notification state is set to DISABLED.
 */
export const PropertyNotificationState = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type PropertyNotificationState =
  | (typeof PropertyNotificationState)[keyof typeof PropertyNotificationState]
  | (string & {});

export const propertyNotificationStateSchema: EnumSchema<PropertyNotificationState> =
  s.enumOf<PropertyNotificationState>(PropertyNotificationState);
