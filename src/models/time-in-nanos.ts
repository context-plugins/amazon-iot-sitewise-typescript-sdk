import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TimeInNanos = {
  /**
   * The timestamp date, in seconds, in the Unix epoch format. Fractional nanosecond data is
   * provided by offsetInNanos.
   */
  timeInSeconds: number;
  /** The nanosecond offset from timeInSeconds. */
  offsetInNanos?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const timeInNanosSchema: Schema<TimeInNanos> = s.object<TimeInNanos>(
  {
    timeInSeconds: s.int(),
    offsetInNanos: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
