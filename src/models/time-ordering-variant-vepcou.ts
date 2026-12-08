import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TimeOrderingVariantVepcou = {
  Ascending: "ASCENDING",
  Descending: "DESCENDING",
} as const;
export type TimeOrderingVariantVepcou =
  | (typeof TimeOrderingVariantVepcou)[keyof typeof TimeOrderingVariantVepcou]
  | (string & {});

export const timeOrderingVariantVepcouSchema: EnumSchema<TimeOrderingVariantVepcou> =
  s.enumOf<TimeOrderingVariantVepcou>(TimeOrderingVariantVepcou);
