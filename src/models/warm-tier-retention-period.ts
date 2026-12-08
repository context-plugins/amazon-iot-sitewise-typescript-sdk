import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WarmTierRetentionPeriod = {
  /** The number of days the data is stored in the warm tier. */
  numberOfDays?: number;
  /** If set to true, the data is stored indefinitely in the warm tier. */
  unlimited?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const warmTierRetentionPeriodSchema: Schema<WarmTierRetentionPeriod> =
  s.object<WarmTierRetentionPeriod>(
    {
      numberOfDays: s.optional(s.int()),
      unlimited: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
