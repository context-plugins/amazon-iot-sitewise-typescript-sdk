import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The chronological sorting order of the requested information. Default: ASCENDING */
export const TimeOrdering = {
  Ascending: "ASCENDING",
  Descending: "DESCENDING",
} as const;
export type TimeOrdering = (typeof TimeOrdering)[keyof typeof TimeOrdering] | (string & {});

export const timeOrderingSchema: EnumSchema<TimeOrdering> = s.enumOf<TimeOrdering>(TimeOrdering);
