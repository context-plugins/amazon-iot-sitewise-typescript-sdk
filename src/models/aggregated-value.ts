import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { aggregatesSchema, type Aggregates } from "./aggregates.js";
import { qualitySchema, type Quality } from "./quality.js";

export type AggregatedValue = {
  /** The date the aggregating computations occurred, in Unix epoch time. */
  timestamp: Date;
  /** The quality of the aggregated data. */
  quality?: Quality;
  value: Aggregates;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const aggregatedValueSchema: Schema<AggregatedValue> = s.object<AggregatedValue>(
  {
    timestamp: s.dateTime(),
    quality: s.optional(s.lazy(() => qualitySchema)),
    value: aggregatesSchema,
  },
  { additionalProperties: s.json() },
);
