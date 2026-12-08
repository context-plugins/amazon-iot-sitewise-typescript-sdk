import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AggregateType = {
  Average: "AVERAGE",
  Count: "COUNT",
  Maximum: "MAXIMUM",
  Minimum: "MINIMUM",
  Sum: "SUM",
  StandardDeviation: "STANDARD_DEVIATION",
} as const;
export type AggregateType = (typeof AggregateType)[keyof typeof AggregateType] | (string & {});

export const aggregateTypeSchema: EnumSchema<AggregateType> = s.enumOf<AggregateType>(AggregateType);
