import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statePropertyNotificationSchema,
  type StatePropertyNotification,
} from "./state-property-notification.js";

export type PropertyNotificationAwsIoTSiteWiseCompositeModelsApi = {
  /** The MQTT topic to which IoT SiteWise publishes property value update notifications. */
  topic: string;
  /** The current notification state. */
  state: StatePropertyNotification;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const propertyNotificationAwsIoTSiteWiseCompositeModelsApiSchema: Schema<PropertyNotificationAwsIoTSiteWiseCompositeModelsApi> =
  s.object<PropertyNotificationAwsIoTSiteWiseCompositeModelsApi>(
    {
      topic: s.string(),
      state: statePropertyNotificationSchema,
    },
    { additionalProperties: s.json() },
  );
