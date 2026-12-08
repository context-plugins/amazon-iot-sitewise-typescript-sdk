import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SiemensIe = {
  /** The name of the IoT Thing for your SiteWise Edge gateway. */
  iotCoreThingName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const siemensIeSchema: Schema<SiemensIe> = s.object<SiemensIe>(
  {
    iotCoreThingName: s.string(),
  },
  { additionalProperties: s.json() },
);
