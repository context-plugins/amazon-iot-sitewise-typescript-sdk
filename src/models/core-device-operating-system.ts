import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The operating system of the core device in IoT Greengrass V2. Specifying the operating system is
 * required for MQTT-enabled, V3 gateways (gatewayVersion 3) and not applicable for Classic stream,
 * V2 gateways (gatewayVersion 2).
 */
export const CoreDeviceOperatingSystem = {
  LinuxAarch64: "LINUX_AARCH64",
  LinuxAmd64: "LINUX_AMD64",
  WindowsAmd64: "WINDOWS_AMD64",
} as const;
export type CoreDeviceOperatingSystem =
  | (typeof CoreDeviceOperatingSystem)[keyof typeof CoreDeviceOperatingSystem]
  | (string & {});

export const coreDeviceOperatingSystemSchema: EnumSchema<CoreDeviceOperatingSystem> =
  s.enumOf<CoreDeviceOperatingSystem>(CoreDeviceOperatingSystem);
