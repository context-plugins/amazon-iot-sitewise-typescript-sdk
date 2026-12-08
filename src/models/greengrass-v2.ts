import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  coreDeviceOperatingSystemSchema,
  type CoreDeviceOperatingSystem,
} from "./core-device-operating-system.js";

export type GreengrassV2 = {
  /** The name of the IoT thing for your IoT Greengrass V2 core device. */
  coreDeviceThingName: string;
  /**
   * The operating system of the core device in IoT Greengrass V2. Specifying the operating system
   * is required for MQTT-enabled, V3 gateways (gatewayVersion 3) and not applicable for Classic
   * stream, V2 gateways (gatewayVersion 2).
   */
  coreDeviceOperatingSystem?: CoreDeviceOperatingSystem;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const greengrassV2Schema: Schema<GreengrassV2> = s.object<GreengrassV2>(
  {
    coreDeviceThingName: s.string(),
    coreDeviceOperatingSystem: s.optional(s.lazy(() => coreDeviceOperatingSystemSchema)),
  },
  { additionalProperties: s.json() },
);
