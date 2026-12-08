import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The quality of the aggregated data. */
export const Quality = {
  Good: "GOOD",
  Bad: "BAD",
  Uncertain: "UNCERTAIN",
} as const;
export type Quality = (typeof Quality)[keyof typeof Quality] | (string & {});

export const qualitySchema: EnumSchema<Quality> = s.enumOf<Quality>(Quality);
