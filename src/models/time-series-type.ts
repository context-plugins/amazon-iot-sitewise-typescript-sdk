import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TimeSeriesType = {
  Associated: "ASSOCIATED",
  Disassociated: "DISASSOCIATED",
} as const;
export type TimeSeriesType = (typeof TimeSeriesType)[keyof typeof TimeSeriesType] | (string & {});

export const timeSeriesTypeSchema: EnumSchema<TimeSeriesType> = s.enumOf<TimeSeriesType>(TimeSeriesType);
