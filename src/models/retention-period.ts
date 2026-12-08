import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RetentionPeriod = {
  /**
   * The number of days that your data is kept. If you specified a value for this parameter, the
   * unlimited parameter must be false.
   */
  numberOfDays?: number;
  /**
   * If true, your data is kept indefinitely. If configured to true, you must not specify a value
   * for the numberOfDays parameter.
   */
  unlimited?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const retentionPeriodSchema: Schema<RetentionPeriod> = s.object<RetentionPeriod>(
  {
    numberOfDays: s.optional(s.int()),
    unlimited: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
