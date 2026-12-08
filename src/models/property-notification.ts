import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateAwsIoTSiteWiseAssetsApiSchema,
  type StateAwsIoTSiteWiseAssetsApi,
} from "./state-aws-io-tsite-wise-assets-api.js";

export type PropertyNotification = {
  /** The MQTT topic to which IoT SiteWise publishes property value update notifications. */
  topic: string;
  /** The current notification state. */
  state: StateAwsIoTSiteWiseAssetsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const propertyNotificationSchema: Schema<PropertyNotification> = s.object<PropertyNotification>(
  {
    topic: s.string(),
    state: stateAwsIoTSiteWiseAssetsApiSchema,
  },
  { additionalProperties: s.json() },
);
