import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { greengrassV2Schema, type GreengrassV2 } from "./greengrass-v2.js";
import { greengrassSchema, type Greengrass } from "./greengrass.js";
import { siemensIeSchema, type SiemensIe } from "./siemens-ie.js";

export type GatewayPlatform = {
  greengrass?: Greengrass;
  greengrassV2?: GreengrassV2;
  siemensIe?: SiemensIe;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gatewayPlatformSchema: Schema<GatewayPlatform> = s.object<GatewayPlatform>(
  {
    greengrass: s.optional(s.lazy(() => greengrassSchema)),
    greengrassV2: s.optional(s.lazy(() => greengrassV2Schema)),
    siemensIe: s.optional(s.lazy(() => siemensIeSchema)),
    _keysMap: {
      siemensIe: "siemensIE",
    },
  },
  { additionalProperties: s.json() },
);
