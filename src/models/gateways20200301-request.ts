import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { gatewayPlatformSchema, type GatewayPlatform } from "./gateway-platform.js";

export type Gateways20200301Request = {
  /** A unique name for the gateway. */
  gatewayName: string;
  gatewayPlatform: GatewayPlatform;
  /**
   * The version of the gateway to create. Specify 3 to create an MQTT-enabled, V3 gateway and 2 to
   * create a Classic streams, V2 gateway. If not specified, the default is 2 (Classic streams, V2
   * gateway). When creating a V3 gateway (gatewayVersion=3) with the GreengrassV2 platform, you
   * must also specify the coreDeviceOperatingSystem parameter. We recommend creating an
   * MQTT-enabled gateway for self-hosted gateways and Siemens Industrial Edge gateways. For more
   * information on gateway versions, see Use Amazon Web Services IoT SiteWise Edge Edge gateways.
   */
  gatewayVersion?: string;
  /**
   * A list of key-value pairs that contain metadata for the gateway. For more information, see
   * Tagging your IoT SiteWise resources in the IoT SiteWise User Guide.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gateways20200301RequestSchema: Schema<Gateways20200301Request> =
  s.object<Gateways20200301Request>(
    {
      gatewayName: s.string(),
      gatewayPlatform: gatewayPlatformSchema,
      gatewayVersion: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
