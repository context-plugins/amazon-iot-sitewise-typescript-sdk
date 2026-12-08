import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The IoT SiteWise logging verbosity level. */
export const Level = {
  Error: "ERROR",
  Info: "INFO",
  Off: "OFF",
} as const;
export type Level = (typeof Level)[keyof typeof Level] | (string & {});

export const levelSchema: EnumSchema<Level> = s.enumOf<Level>(Level);
