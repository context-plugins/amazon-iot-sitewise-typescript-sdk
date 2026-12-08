import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Aggregates = {
  /** The average (mean) value of the time series over a time interval window. */
  average?: number;
  /** The count of data points in the time series over a time interval window. */
  count?: number;
  /** The maximum value of the time series over a time interval window. */
  maximum?: number;
  /** The minimum value of the time series over a time interval window. */
  minimum?: number;
  /** The sum of the time series over a time interval window. */
  sum?: number;
  /** The standard deviation of the time series over a time interval window. */
  standardDeviation?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const aggregatesSchema: Schema<Aggregates> = s.object<Aggregates>(
  {
    average: s.optional(s.float64()),
    count: s.optional(s.float64()),
    maximum: s.optional(s.float64()),
    minimum: s.optional(s.float64()),
    sum: s.optional(s.float64()),
    standardDeviation: s.optional(s.float64()),
  },
  { additionalProperties: s.json() },
);
