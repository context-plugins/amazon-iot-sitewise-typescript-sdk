import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GatewaysCapability20200301Request = {
  /**
   * The namespace of the gateway capability configuration to be updated. For example, if you
   * configure OPC UA sources for an MQTT-enabled gateway, your OPC-UA capability configuration has
   * the namespace iotsitewise:opcuacollector:3.
   */
  capabilityNamespace: string;
  /**
   * The JSON document that defines the configuration for the gateway capability. For more
   * information, see Configuring data sources (CLI) in the IoT SiteWise User Guide.
   */
  capabilityConfiguration: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gatewaysCapability20200301RequestSchema: Schema<GatewaysCapability20200301Request> =
  s.object<GatewaysCapability20200301Request>(
    {
      capabilityNamespace: s.string(),
      capabilityConfiguration: s.string(),
    },
    { additionalProperties: s.json() },
  );
